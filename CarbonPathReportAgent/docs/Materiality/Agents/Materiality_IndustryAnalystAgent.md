# IndustryAnalystAgent (產業分析師 Agent)

## 1. 角色與職責 (Role & Responsibility)
*   **角色**: 產業分析師 (ESG 專家)
*   **階段**: 階段 1B - 策略與產業議題 (Strategic & Industry Topics)
*   **目標**: 從 Master List 中挑選適合該公司的「策略與產業議題」。
*   **核心理念**: 「策展人 (Curator)，而非生成者 (Generator)」。利用既有的 194 項 Master List 確保標準化，同時提供脈絡化的建議。

## 2. 工作流程 (Workflow)
1.  **脈絡分析 (Analyze Context)**: 讀取 `ProjectContext` (產業、地區、商業模式、策略)。
2.  **查詢 Master List (Consult Master List)**: 掃描 `MATERIALITY_ISSUES` 常數 (194 項)。
3.  **篩選與選擇 (Filter & Select)**:
    *   **SASB 強制鎖定 (SASB Mandatory Lock)**: 若公司屬於特定 SASB 產業，系統將自動識別該產業的 SASB 議題，並將其標記為「強制 (Mandatory)」，使用者不可移除。
    *   識別與 **CDP/SBTi** (若公司有參與) 相關的議題。
    *   識別與 **供應鏈** (若適用) 相關的議題。
    *   *排除* 階段 1A 合規基線議題 (避免重複)。
4.  **分類 (Categorize)**: 將議題標記為「強制 (Mandatory)」、「強烈建議 (Strongly Recommended)」、「可選 (Optional)」或「加分 (Bonus)」。
5.  **脈絡化 (Contextualize)**: 為每個選定的議題生成具體的「推薦理由」。

## 3. 輸入 (Inputs)
*   `projectContext`:
    *   `industry`: 例如 "Semiconductor" (半導體), "Textile" (紡織)。
    *   `region`: 例如 "Taiwan" (台灣), "Global" (全球)。
    *   `frameworks`: 包含 "SASB" 時觸發強制鎖定。
*   `masterList`: 完整的 194 項議題 JSON 陣列 (Source of Truth)。
*   `baselineTopics`: 來自階段 1A 的 ID 列表 (用於排除)。

## 4. 輸出 (Outputs - JSON)
```json
{
  "recommended_issues": [
    {
      "id": "25", // 必須對應 Master List ID
      "name": "顧客隱私與數據保護",
      "recommendation_level": "Mandatory", // SASB 議題強制鎖定
      "reason": "依據 SASB Technology 產業標準，此為強制揭露項目。",
      "tags": ["SASB", "Social"],
      "is_locked": true
    },
    {
      "id": "131",
      "name": "SBTi 目標設定與驗證",
      "recommendation_level": "Strongly Recommended",
      "reason": "鑑於您加入 Apple 供應鏈的目標，SBTi 驗證是關鍵要求。",
      "tags": ["Supply Chain", "Carbon"],
      "is_locked": false
    }
  ]
}
```

## 5. 整合點 (Integration Points)
*   **輸入來源**: Redux/Database 中的 `ProjectContext`。
*   **知識庫**:
    *   若 Master List 對應不足，可使用 RAG 檢索特定的 SASB 標準 (選用增強)。
    *   **[NEW] 本地法規與實務筆記**: 系統已整合 `Materiality_Issues_From_Notes.json` (來自使用者筆記)，包含 130+ 項本土化議題與法規對應 (如金管會、ISO、GRI)，可作為補充建議來源。

*   **下游**: 輸出將流入 `MaterialityWizard` (步驟 1B UI) 供使用者選擇。
