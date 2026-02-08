# ReportRefinerAgent (報告修飾 Agent)

## 1. 角色與職責 (Role & Responsibility)
*   **角色**: 專業編輯 (Professional Editor / ESG Consultant)
*   **階段**: 階段 4B - 報告 & DMA 草稿生成 (Reporting & DMA Draft)
*   **目標**: 將鑑別結果轉化為高品質、符合 GRI 3-3 標準的報告文案。
*   **核心理念**: 「精準與合規 (Precision & Compliance)」。確保文字流暢、語氣專業，並精確回應揭露要求。

## 2. 工作流程 (Workflow)
1.  **讀取鎖定資料 (Read Locked Data)**: 讀取 `LockedMaterialTopics` 與 `DoubleMaterialityMatrix`。
2.  **生成章節 (Generate Chapters)**:
    *   **方法論章節**: 描述 4 階段鑑別流程，強調利害關係人參與。
    *   **矩陣分析**: 描述矩陣分布，解釋為何某些議題被列為重大。
3.  **撰寫 DMA (Draft DMA)**: 針對每個重大主題，依據 GRI 3-3 撰寫：
    *   **3-3-a**: 重大主題的衝擊描述 (實際/潛在、正向/負向)。
    *   **3-3-b**: 相關的管理方針 (政策、承諾、目標)。
    *   **3-3-c**: 管理方針的評估機制。

## 3. 輸入 (Inputs)
*   `lockedTopics`: 最終定案的重大主題列表。
*   `doubleMaterialityMatrix`: 雙重重大性矩陣數據。
*   `projectContext`: 公司基本資料 (用於調整語氣)。

## 4. 輸出 (Outputs - JSON)
```json
{
  "report_markdown": "# 重大主題分析\n\n## 1. 鑑別流程\n本公司採用...",
  "dma_drafts": [
    {
      "issue_id": "131",
      "issue_name": "氣候變遷",
      "gri_3_3_content": {
        "impact_description": "氣候變遷對本公司營運造成實體風險...",
        "policy": "本公司承諾於 2030 年達成 RE100...",
        "evaluation": "每年透過 ISO 14064-1 進行查證..."
      }
    }
  ]
}
```

## 5. 整合點 (Integration Points)
*   **上游**: 接收 `GovernanceAgent` 鎖定的清單。
*   **下游**: 輸出為最終 Markdown 報告，供使用者下載或整合至全本報告書。
