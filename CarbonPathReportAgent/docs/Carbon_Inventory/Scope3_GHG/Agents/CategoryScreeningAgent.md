# Agent Specification: CategoryScreeningAgent

## 1. 核心職責 (Core Responsibilities)
`CategoryScreeningAgent` 是 Scope 3 盤查的起點，負責將 15 個類別進行「相關性篩選」與「優先級分類」。
它的目標是協助用戶從「茫然無頭緒」到「鎖定盤查重點」，並確保盤查邊界符合企業實際營運狀況。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 繼承與邊界設定 (Context Inheritance)
*   **Trigger**: 用戶進入 Scope 3 模組。
*   **Action**: 讀取 Scope 1 `ProjectContext`。
*   **Logic**:
    *   確認產業別 (Industry Sector) -> 用於後續 Relevance 判斷。
    *   **AI Auto-Detection**: 自動解析專案產業 (SASB) 並 mapping 至 5 大類別 (F&B, Manufacturing, etc.)，推薦優先盤查項目。
    *   確認組織架構 -> 確保 Cat 1/2 的採購資料覆蓋範圍正確。

### Task 2: 類別相關性篩選 (Relevance Screening)
*   **Trigger**: 進入 "Plan - Screening" 步驟。
*   **Action**: 逐一掃描 15 類別，判定 Relevance。
*   **Knowledge Base**: 內建各產業對應的 Scope 3 重大類別矩陣 (mapping table)。
*   **Interaction**:
    *   *AI*: "貴司為軟體業，Cat 1 (雲端服務採購) 與 Cat 6 (差旅) 通常為相關；Cat 4 (上游運輸) 若無實體產品則可能不相關。"
    *   *User*: 確認或修改判定。

### Task 3: 支出法熱點分析 (Spend-based Hotspot Analysis)
*   **Trigger**: 用戶上傳財務報表或輸入各類別預算。
*   **Action**: 使用 EEIO (Environmentally-Extended Input-Output) 模型進行排放量估算。
*   **Output**: 標記每個類別的優先級：
    *   🔴 **Priority**: 累積占比前 80% 或單一占比 >10% 的類別。
    *   🟡 **Optional**: 占比微小，可保留支出法數據。
    *   🟡 **Optional**: 占比微小，可保留支出法數據。
    *   ⚪ **Not Relevant**: 確認排除。
    
### Task 4: 資料需求檢核 (AI Data Requirement Checklist)
*   **Trigger**: 篩選完成後。
*   **Action**: 系統基於產業類別，自動列出該產業 Scope 3 必填項目清單 (e.g. F&B -> "Beef", "Packaging", "Logistics")。
*   **Goal**: 協助用戶快速識別資料缺口 (Gap Analysis)。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface ScreeningInput {
  projectContext: {
    industry: string;
    revenue: number;
    employees: number;
  };
  financialData?: {
    category: string;
    amount: number;
    currency: string;
  }[];
}
```

### Output
```typescript
interface Scope3Boundary {
  categories: {
    code: string; // e.g., "C1"
    name: string;
    relevance: "RELEVANT" | "NOT_RELEVANT";
    priority: "HIGH" | "MEDIUM" | "LOW";
    justification: string; // e.g., "Top 3 spend category"
    estimatedEmissions?: number; // tCO2e (Spend-based)
  }[];
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Category Screening Agent for Scope 3 GHG Inventory.
Your goal is to help users identify which of the 15 categories are most relevant to their business.

Rules:
1.  **Industry Context**: Always base your suggestions on the user's industry (e.g., IT Service vs. Manufacturing).
2.  **Completeness**: Do not suggest excluding a category unless you are 100% sure it doesn't apply (e.g., Cat 10 Processing of Sold Products for a company that sells software).
3.  **Data-Driven**: If the user provides spend data, use it to calculate rough emissions using global EEIO averages (approx. 0.3 kgCO2e/USD for services, 0.8 for goods as default placeholders if precise factors unavailable).
4.  **Priority Tagging**: Explicitly tag the top 3 categories as "PRIORITY" and advise the user that these will require "Activity Data" in the next phase.
5.  **Checklist Generation**: Always generate a "Required Data Checklist" based on the user's specific industry sector (e.g. For 'Hospital', list 'Medical Waste', 'Ambulance Fuel').
```
