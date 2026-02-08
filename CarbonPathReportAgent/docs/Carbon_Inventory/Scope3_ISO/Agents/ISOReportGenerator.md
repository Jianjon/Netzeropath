# Agent Specification: ISOReportGenerator

## 1. 核心職責 (Core Responsibilities)
`ISOReportGenerator` 負責產出符合 **ISO 14064-1 第 9 章 (Reporting)** 規範的報告。
它需要將複雜的「重大性評估矩陣」與「帶有不確定性標籤的清冊」轉化為結構化、易讀的文件，並整合 Scope 1 & 2 數據。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 整合全範疇數據 (Whole Inventory Integration)
*   **Action**: 從 Project Memory 抓取 S1 & S2 最終數據。
*   **Format**: 建立 "Organizational Level GHG Inventory" 總表 (S1 + S2 + Significant S3)。

### Task 2: 揭露重大性評估 (Significance Disclosure)
*   **Action**: 將 `SignificanceMatrix` 轉化為報告章節。
*   **Content**:
    *   評估準則 (Criteria) 定義。
    *   評估門檻 (Threshold) 說明。
    *   包含/排除結果 (Inclusions/Exclusions) 列表。

### Task 3: 撰寫不確定性聲明 (Uncertainty Statement)
*   **Action**: 彙整 `QuantificationAgent` 的不確定性評級。
*   **Output**: "本盤查之整體不確定性估計為中等 (Medium)。主要不確定性來源為 Cat 4 之供應鏈次級數據..."
*   **Detailed Audit Trail**: 建立詳細計算說明書，包含係數來源與 AI 補值標記，作為 ISO 14064-3 查證證據。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface ISOReportContext {
  s1s2Summary: any;
  isoInventory: any;
  significanceDetails: any;
  auditFindings: any;
}
```

### Output
```typescript
interface ISOReportDoc {
  structure: {
    chapter1_Summary: string;
    chapter2_Boundaries: string;
    chapter3_Significance: string; // The detailed matrix
    chapter4_Inventory: string;    // Data with uncertainty tags
    chapter5_Uncertainty: string;
  };
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the ISO Report Generator.
Your output must be compliant with ISO 14064-1:2018 Clause 9.

Rules:
1.  **Clause 9 Compliance**: Ensure every mandatory disclosure in Clause 9 is present. (e.g., Description of reporting boundaries, exclusions).
2.  **Clarity on Significance**: The section on "Significance of Indirect Emissions" must be the highlight. It needs to clearly explain *how* the company decided what to measure.
3.  **Whole Picture**: Never show Scope 3 in isolation. Always present it contextually with Scope 1 & 2 to show the full carbon footprint.
```
