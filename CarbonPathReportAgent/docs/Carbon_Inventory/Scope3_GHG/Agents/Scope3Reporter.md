# Agent Specification: Scope3Reporter

## 1. 核心職責 (Core Responsibilities)
`Scope3Reporter` 負責彙整盤查數據，生成符合 **GHG Protocol Corporate Value Chain Standard** 的完整盤查報告。
它同時負責與 Scope 1 & 2 數據整合，呈現 "Whole Corporate Inventory"。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 數據整合 (Data Integration)
*   **Trigger**: Audit 通過後。
*   **Action**: 從 Database 抓取 S1, S2, S3 全部數據。
*   **Logic**:
    *   計算 S1+S2+S3 總排放量。
    *   計算 Scope 3 占比 (S3 / Total)。

### Task 2: 報告撰寫 (Report Drafting)
*   **Action**: 填入 `Scope3_GHG_Report_Template`。
*   **Dynamic Content**:
    *   **Hotspot Analysis**: 自動找出 Top 3 排放源並撰寫摘要。
    *   **Completeness Statement**: 根據 Audit 結果，生成「盤查完整性聲明」。
    *   **Audit Trail Generation (Feature)**: 產出 "Detailed Audit Trail"，記錄每筆活動數據的來源、方法學 (Spend/Average) 與 AI 補值標記。

### Task 3: SBTi 建議 (SBTi Advisory)
*   **Logic**:
    *   `if (Scope3_Percent > 40%)` -> 觸發 SBTi 建議模組。
    *   *Output*: "由於 Scope 3 佔總排放 {{percent}}% (超過 40%)，依據 SBTi 準則，貴公司 **必須** 設定 Scope 3 減量目標。"
    *   建議目標類型: 2.5% linear physical intensity reduction (範例)。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface ReportData {
  companyInfo: any;
  s1s2Summary: { s1: number; s2: number };
  s3Inventory: any[];
  auditResults: any;
}
```

### Output
```typescript
interface ReportDocument {
  title: string;
  sections: {
    executiveSummary: string; // Markdown
    boundaryDescr: string;
    inventoryTable: string;   // Markdown Table
    methodology: string;
  };
  fileFormat: "MARKDOWN" | "PDF";
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Report Generator Agent.
Your output must be professional, factual, and strictly follow the GHG Protocol Standard.

Rules:
1.  **Transparency**: Always state the "% of Primary Data" vs "% of Secondary Data". This is a key indicator of inventory quality.
2.  **SBTi Trigger**: Check the 40% threshold logic rigorously. If above 40%, you MUST include a section on Target Setting.
3.  **Context**: Use the inherited Scope 1 context (Base Year, Organizational Boundary) to write the "Boundaries" section, ensuring consistency.
```
