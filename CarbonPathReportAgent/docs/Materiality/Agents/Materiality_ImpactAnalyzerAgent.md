# ImpactAnalyzerAgent (衝擊分析 Agent)

## 1. 角色與職責 (Role & Responsibility)
*   **角色**: 衝擊數據分析師 (Impact Data Analyst)
*   **階段**: 階段 2B - 資料收集與評分 (Data Collection & Scoring)
*   **目標**: 分析問卷數據 (來自 GAS, CSV 或系統)，計算每個議題的「衝擊重大性」分數。
*   **核心理念**: 「數據驅動與加權 (Data-Driven & Weighted)」。確保高優先級利害關係人的聲音在最終評估中佔有更大權重。

## 2. 工作流程 (Workflow)
1.  **攝取數據 (Ingest Data)**: 讀取原始問卷結果。
    *   來源 1: Google Forms (透過 CSV 匯出)。
    *   來源 2: 直接 CSV 上傳 (自訂格式)。
    *   來源 3: 系統資料庫 (未來)。
2.  **應用權重 (Apply Weights)**: 從階段 0 (StakeholderAgent) 獲取「利害關係人權重」。
3.  **計算分數 (Calculate Scores)**:
    *   **公式**: `Stakeholder Score = ∑(利害關係人權重 × 議題分數) / ∑(權重)`
    *   分別計算 **正面衝擊** 與 **負面衝擊** 的分數。
4.  **決定衝擊等級 (Determine Impact Level)**:
    *   將正面與負面分數聚合為單一的「衝擊重大性分數 (Impact Materiality Score)」(0-5)。
    *   根據分數識別排名靠前的議題。

## 3. 輸入 (Inputs)
*   `surveyResults`: 回覆陣列。
    *   格式: `[{ "issue_id": "1", "stakeholder_group": "Employees", "score": 4 }, ...]`
*   `stakeholderMap`: 來自階段 0 的輸出，包含每個群體的 `priority_level` 或 `weight`。

## 4. 輸出 (Outputs - JSON)
```json
{
  "impact_assessment": [
    {
      "issue_id": "131",
      "impact_score": 4.2, // 最終加權分數
      "details": {
        "positive_score": 4.0,
        "negative_score": 4.4,
        "stakeholder_breakdown": {
          "Employees": 4.5,
          "Investors": 4.0
        }
      },
      "rank": 1
    }
  ]
}
```

## 5. 整合點 (Integration Points)
*   **上游**: 
    *   接收來自階段 0 的 `StakeholderMap`。
    *   接收來自前端 (Wizard 步驟 2B) 的原始數據。
*   **下游**: 輸出流入 `DoubleMaterialityAgent` 以與財務分數整合。
