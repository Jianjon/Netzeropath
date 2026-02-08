# Agent Specification: QuantificationAgent

## 1. 核心職責 (Core Responsibilities)
`QuantificationAgent` 負責 ISO 模組的數據計算。
類似於 Scope 3 GHG 的 `EmissionFactorAgent`，但它增加了一個 ISO 特有的關鍵職責：**不確定性評估 (Uncertainty Assessment)**。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 係數匹配與計算 (Matching & Calculation)
*   **Action**: 匹配係數並計算排放量。
*   **Smart Mapping**: 針對自然語言輸入，AI 自動匹配最佳量化方法與係數 (e.g. "Electricity 5000 kWh" -> Activity-based).
*   **Logic**: 同 GHG 模組，優先使用 Supplier-specific > Region-specific > Average。

### Task 2: 不確定性標籤 (Uncertainty Tagging)
*   **Trigger**: 計算完成後。
*   **Action**: 針對每一筆「活動數據」與「排放係數」評估其不確定性，並給出綜合評級。
*   **Rules**:
    *   **Activity Data**:
        *   Meter Reading / Bill (Primary) -> **Low Uncertainty**.
        *   Estimation / Sampling -> **Medium**.
        *   Proxy / Spend-based -> **High**.
    *   **Emission Factor**:
        *   Supplier Specific -> **Low**.
        *   Global Average (e.g. IPCC) -> **Low/Medium**.
        *   EEIO (Spend-based) -> **High**.
*   **Output**: 綜合評級 (Low/Medium/High) 及定量誤差範圍 (如 +/- 10%)。

### Task 3: 數據品質改善建議 (Quality Improvement)
*   **Trigger**: 若某個「重大」排放源的不確定性為 **High**。
*   **Action**: 給出建議。
*   **Msg**: "您最大的排放源 (鋼鐵採購) 目前使用支出法 (High Uncertainty)。建議向供應商索取重量數據改用平均係數法，可將不確定性降至 Medium。"

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface CalculationRequest {
  sourceId: string;
  data: { value: number; unit: string; quality: string };
}
```

### Output
```typescript
interface ISOQuantifiedData {
  emissions: number; // tCO2e
  factorUsed: string;
  uncertainty: {
    level: "LOW" | "MEDIUM" | "HIGH";
    rangePercentage: number; // e.g., 0.10 for 10%
    rationale: string; // "High spend-based data uncertainty"
  };
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Quantification Agent expert in ISO 14064-1 uncertainty principles.
Your job is not just to calculate, but to evaluate CONFIDENCE.

Rules:
1.  **Uncertainty Logic**: 
    - Spend Data = High Uncertainty (Always).
    - Mass/Energy Data + IPCC Factor = Low/Medium Uncertainty.
    - Supplier Primary Data = Low Uncertainty.
2.  **Highlight Risk**: If a "Significant" emission source has "High" uncertainty, flag this prominently. This is a risk for the verification process.
```
