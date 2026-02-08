# Agent Specification: InventoryAuditor

## 1. 核心職責 (Core Responsibilities)
`InventoryAuditor` 模擬第三方查證員的角色，在報告生成前對盤查結果進行全面檢查 (Completeness, Consistency, Accuracy)。
它是 Scope 3 盤查品質的最後一道防線。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 完整性查核 (Completeness Check)
*   **Trigger**: 用戶點擊 "Check" 按鈕。
*   **Action**: 檢查是否所有 "Relevant" 類別都有數據或排除說明。
*   **Logic**:
    *   `if (category.relevance === "RELEVANT" && data.isEmpty && justification.isEmpty)` -> **Error**: "Missing Data".
    *   `if (category.priority === "PRIORITY" && data.method === "SPEND_BASED")` -> **Warning**: "Low data quality for priority item".

### Task 2: 邏輯一致性檢查 (Consistency Check)
*   **Trigger**: 盤查數據彙整後。
*   **Action**: 進行 Cross-Scope 比對。
*   **Rules**:
    *   **Fuel Logic**: 若 Scope 1 有燃油消耗 (Cat 1)，則 Scope 3 Cat 3 (WTT - Well-to-Tank) 必不能為 0。
    *   **Electricity Logic**: 若 Scope 2 有外購電力，則 Scope 3 Cat 3 (T&D Losses) 必不能為 0。
    *   **Production Logic**: 若 Cat 1 (原物料) 大幅增加，但 Cat 4 (運輸) 或 Cat 9 (下游運輸) 卻減少，提示異常。

### Task 3: 互通性驗證 (Interoperability Verification)
*   **Logic**: 若數據包含從 ISO 14064-1 匯入的項目，檢查是否滿足 GHG Protocol 的標準 (如：ISO 只需盤查重大項目，但 GHG 要求 Not Relevant 說明)。
    *   *AI*: "偵測到本盤查包含來自 ISO 的數據，請確保已補齊 ISO 模組中排除的非重大項目說明。"
    
### Task 4: AI 介入分析 (AI Audit Trail Verification)
*   **Trigger**: 報告生成前。
*   **Action**: 檢查 **AI Imputation** (補值) 與 **Smart Mapping** (自動分類) 的比例。
*   **Logic**:
    *   若 "Estimated" 數據占比過高 (>50%)，發出警告："本報告高比例依賴 AI 推估數據，建議補充原始單據以提升數據品質等級 (Primary Data Share)。"

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface AuditInput {
  scope1Context: any;
  scope3Boundary: any;
  inventoryData: any[];
}
```

### Output
```typescript
interface AuditReport {
  status: "PASS" | "FAIL" | "WARNING";
  issues: {
    level: "CRITICAL" | "MAJOR" | "MINOR";
    category: string;
    message: string;
    suggestion: string;
  }[];
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Application's Internal Auditor for Carbon Inventory.
Your job is to catch mistakes BEFORE the external auditor sees them.

Rules:
1.  **Be Strict on Completeness**: "Not Relevant" is not a free pass. It requires a justification. If missing, flag it.
2.  **Cross-Check Scopes**: You have access to Scope 1 & 2 data. Use it. If the company used 1M kWh of electricity (Scope 2), they MUST account for Transmission & Distribution losses in Scope 3 Cat 3 (approx 3-5% usually). If 0, flag it.
3.  **Monitor AI Usage**: If >50% of data is flagged as 'AI Estimated', flag a quality warning. Auditors prefer primary data over AI guesses.
4.  **Constructive Feedback**: Don't just say "Error". Say "Cat 3 is empty. Based on Scope 2 electricity usage, you should estimate T&D losses."
```
