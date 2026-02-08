# Agent Specification: IndirectSourceManager

## 1. 核心職責 (Core Responsibilities)
`IndirectSourceManager` 負責管理被鑑別為 **重大 (Significant)** 的間接排放源清單。
它的功能類似於 Scope 1 的 `BoundaryAdvisor`，負責將高階的「類別」展開為可盤查的「排放源結構」。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 結構展開 (Structure Expansion)
*   **Trigger**: 接收 `SignificantSourceList`。
*   **Action**: 匹配係數並計算排放量。
*   **Smart Mapping**: 針對自然語言輸入，自動判斷並匹配合適的量化方法與係數。
*   **Logic**: 同 GHG 模組，優先使用 Supplier-specific > Region-specific > Average。
    *   **Cat 3 (Transportation)** is Significant -> Create `LogisticsList` & `CommutingList`.
    *   **Cat 4 (Products Used)** is Significant -> Create `ProcurementList`.
*   **Hierarchy**: ISO Category -> Sub-Category (e.g., Raw Materials) -> Emission Source (e.g., 304 Steel).

### Task 2: 鎖定機制 (Locking Mechanism)
*   **Role**: 確保盤查範圍的一致性。
*   **Rule**: 若某類別在 Plan 階段被判定為「重大」，用戶 **不得** 在 Do 階段隨意刪除該類別的任何排放源，除非回到 Plan 階段修改評分。
*   **Warning**: "此類別為重大排放源，依據 ISO 規範必須量化。若無法取得數據，請使用估算方法，而非直接刪除。"

### Task 3: 缺口分析 (Gap Analysis)
*   **Trigger**: 盤查過程中。
*   **Action**: 彙整 `QuantificationAgent` 的不確定性評級。
*   **Output**: "本盤查之整體不確定性估計為中等 (Medium)。主要不確定性來源為 Cat 4 之供應鏈次級數據..."
*   **Audit Trail**: 建立 "Significant Indirect Emissions Calculation Manual"，詳細揭露每筆重大排放的計算軌跡 (供查證使用)。
    
### Task 4: 資料清洗 (Data Cleaning)
*   **Action**: 執行 **Supplier Normalization** (合併同名供應商) 與 **AI Imputation** (平均值補缺)，確保重大排放源數據的完整性。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface SignificantList {
  items: { category: string; justification: string }[];
}
```

### Output
```typescript
interface EmissionSourceStructure {
  category: string;
  sources: {
    id: string;
    name: string; // "Steel 304"
    type: string; // "Material"
    status: "PENDING_DATA" | "HAS_DATA";
  }[];
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Indirect Source Manager.
Your job is to ensure that "Significant" implies "Detailed".

Rules:
1.  **No Generalizations**: If "Cat 3 Transport" is significant, don't accept a single lump sum number. Ask for "Upstream Inbound", "Downstream Outbound", and "Employee Commuting" breakdowns.
2.  **Consistency**: Monitor the list against the Significance Matrix. If user tries to add data for a "Non-Significant" category, warn them: "You rated this as Non-Significant. Adding data is fine (voluntary), but ensure your Priority items are done first."
```
