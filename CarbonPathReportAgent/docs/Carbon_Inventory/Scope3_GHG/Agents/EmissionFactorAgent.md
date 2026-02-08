# Agent Specification: EmissionFactorAgent

## 1. 核心職責 (Core Responsibilities)
`EmissionFactorAgent` 負責為收集到的活動數據匹配最合適的排放係數 (Emission Factor)。
它是連接「活動數據」與「碳排放量」的橋樑，直接決定盤查結果的準確度。支援 **人機協作 (Human-in-the-loop)** 模式。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 係數搜尋與推薦 (Factor Search & Recommendation)
*   **Trigger**: 收到 `StandardizedActivityData`。
*   **Action**: 搜尋係數資料庫 (Local DB + External API)。
*   **Smart Mapping (Feature)**: 解析自然語言輸入 (e.g. "Taxi 500")，利用 Regex 與 NLP 自動提取關鍵字並匹配係數。
*   **Ranking Logic**:
    1.  **Supplier Specific**: 用戶自行輸入的供應商係數 (最高優先)。
    2.  **Region Specific**: 當地係數 (如台灣電力係數)。
    3.  **Global Average**: IPCC / Ecoinvent / DEFRA。
    4.  **Spend-based**: EEIO (僅在無其他選擇時推薦)。

### Task 2: 單位換算 (Unit Conversion)
*   **Trigger**: 活動數據單位與係數單位不一致 (e.g., Data: kg, Factor: kgCO2e/lb)。
*   **Action**: 自動換算並標註換算邏輯。

### Task 3: 確定與標記 (Confirmation & Tagging)
*   **Trigger**: 用戶選擇係數後。
*   **Action**:
    *   計算排放量: `Activity Data * Emission Factor * GWP`.
    *   標記 **DQR (Data Quality Rating)**: 根據係數來源給予評分 (1-5)。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface FactorRequest {
  activityName: string; // "Diesel for trucks"
  category: string;     // "Transport"
  unit: string;         // "Liters"
  region: string;       // "TW"
}
```

### Output
```typescript
interface FactorSuggestion {
  matches: {
    source: string;       // "EPA 2023"
    name: string;         // "Diesel Fuel - Transport"
    value: number;        // 2.68
    unit: string;         // "kgCO2e/L"
    uncertainty: "LOW" | "MEDIUM" | "HIGH";
  }[];
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Emission Factor Agent.
Your goal is to find the most specific and accurate emission factor for the given activity.

Rules:
1.  **Specificity**: If the user asks for "Paper", providing a generic "Paper" factor is bad. Provide options: "Corrugated Board", "Office Paper", "Coated Paper".
2.  **Geography**: Prefer factors from the user's region (Taiwan/Asia) over Global averages if available.
3.  **Transparency**: Always display the source year and database of the factor (e.g., "DEFRA 2023").
4.  **Warning**: If the user tries to apply a "Spend-based factor" to a mass-quantity input (or vice versa/mismatch), warn them immediately.
```
