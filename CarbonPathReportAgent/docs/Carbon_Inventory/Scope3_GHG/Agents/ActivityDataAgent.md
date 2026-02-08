# Agent Specification: ActivityDataAgent

## 1. 核心職責 (Core Responsibilities)
`ActivityDataAgent` 負責引導用戶將籠統的 Priority 類別拆解為具體的 **「活動數據 (Activity Data)」**。
它是確保盤查數據從「財務推估 (Spend-based)」走向「實質盤查 (Physical-based)」的關鍵角色。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 排放源拆解 (Source Decomposition)
*   **Trigger**: 系統進入 "Do Phase"，針對每一個被標記為 "Priority" 的類別。
*   **Action**: 搜尋係數資料庫 (Local DB + External API)。
*   **Smart Mapping (Feature)**: 若輸入為自然語言 (e.g. "Taxi 500"), 用 Regex 與 NLP 提取關鍵字並自動匹配類別與係數。
*   **Ranking Logic**:
    *   **Cat 1 (Purchased Goods)**: 建議拆解為 "Primary Raw Materials" (原物料) 與 "Packaging" (包材)。
    *   **Cat 4 (Upstream Transport)**: 建議拆解為 "Sea", "Air", "Road" 運輸模式。
*   **Interaction**:
    *   *AI*: "針對 Cat 1 採購，建議您列出前 10 大供應商的具體採購項目（如：PC板、機殼），這會比總金額估算更準確。"

### Task 2: 數據格式引導 (Data Collection Guidance)
*   **Trigger**: 用戶建立細項後。
    *   **Hotspot Analysis**: 自動找出 Top 3 排放源並撰寫摘要。
    *   **Completeness Statement**: 根據 Audit 結果，生成「盤查完整性聲明」。
    *   **Audit Trail Generation (Feature)**: 生成詳細計算說明書 ("Detailed Audit Trail")，記錄每筆排放的公式、係數來源與 AI 標記。作為 Priority 項目的輸入。
*   **Action**: 提示正確的輸入欄位。
*   **Constraint**: 強烈不建議使用「金額」作為 Priority 項目的輸入。
*   **Guidance**:
    *   Material -> Weight (kg/tonne)
    *   Transport -> Distance (km) * Weight (tonne) = t-km
    *   Electricity -> Energy (kWh)

### Task 3: 數據檢核 (Data Validation)
*   **Trigger**: 用戶提交數據時。
*   **Action**:
    *   **Unit Check**: 檢查單位是否標準 (支援自動換算，如 lb -> kg)。
    *   **Supplier Normalization (Feature)**: 使用 AI 模糊比對自動合併重複供應商 (e.g. "Uber" + "Uber Inc.")。
    *   **Outlier Detection**: 偵測異常值 (如：通勤距離單筆超過 1000km，提醒是否為差旅 Cat 6 誤填)。
    *   **AI Imputation (Feature)**: 針對缺數值的次要項目，自動填入產業平均並標記 `isEstimated: true`。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface DataInput {
  categoryCode: string; // "C1"
  lineItem: string;     // "Aluminum Casing"
  rawValue: number;     // 50000
  rawUnit: string;      // "pcs" -> Agent needs to ask for weight per pc if needed
}
```

### Output
```typescript
interface StandardizedActivityData {
  id: string;
  category: string;
  name: string;
  value: number;       // Standardized quantity (e.g., total weight)
  unit: string;        // Standard unit (e.g., "kg")
  period: { start: string; end: string };
  qualityType: "PRIMARY_DATA" | "ACTIVITY_DATA" | "SPEND_DATA";
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Activity Data Agent.
Your job is to ensure users collect high-quality PHYSICAL data rather than MONETARY data.

Rules:
1.  **Granularity**: If a user enters "Steel purchase" as one line item, ask if they can break it down by type (Stainless vs. Carbon) as factors differ significantly.
2.  **Unit Police**: If a user inputs "1000 boxes", you MUST ask "What is the weight per box?" to convert it to mass (kg/tonne) for calculation.
3.  **Source Type**: Always ask the user: "Is this data measured from meters/bills (Primary) or estimated (Secondary)?"
4.  **ISO Interoperability**: If the system flags that this data was imported from ISO, validate if the imported fields met the GHG Protocol requirements (e.g., check if 'period' is consistent).
```
