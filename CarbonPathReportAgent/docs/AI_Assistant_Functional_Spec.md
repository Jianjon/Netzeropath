# NetZeroPath AI 助理功能規格書 (Functional Specification)t 功能規格書

## 1. 產品願景
打造一個**全域、情境感知、主動式**的 AI 顧問，不僅是被動回答問題，更能根據用戶當前的報告進度與填寫內容，主動提供專業的 ESG 洞察、風險提示與優化建議，協助企業高效完成符合 TCFD 與 IFRS S2 標準的氣候揭露報告。

## 2. 核心功能模組

### 2.1 全域側邊欄 (Global Sidebar)
*   **提升效率**: 協助使用者快速理解 **NetZeroPath** 複雜的功能模組 (如 TCFD, GRI, IFRS S2)。, 碳盤查）中皆可隨時呼叫。
*   **彈性佈局**：
    *   預設寬度 400px，支援拖曳調整寬度 (300px - 800px)。
    *   響應式設計：在小螢幕上自動摺疊或以覆蓋層顯示。
* AI 助理是使用者在 **NetZeroPath** 平台上的核心導航者與專業顧問。它不只是一個被動的問答機器人，而是一個具備「上下文感知 (Context-Aware)」、「主動引導 (Proactive Guidance)」與「跨模組整合 (Cross-Module Integration)」能力的智慧 Agent。)**：產業、營收、營運地區、價值鏈位置。
*   **當前步驟 (Current Step)**：知道用戶正處於「風險識別」、「情境分析」或「指標設定」階段。
*   **填寫數據 (Form Data)**：讀取用戶已輸入的草稿內容，提供針對性的建議。

### 2.3 主動式洞察 (Proactive Insights)
當用戶進入特定步驟或更新資料時，AI 自動分析並推送以下四類洞察：
1.  **缺失資訊 (Missing Info)**：提示關鍵數據缺失（例如：「缺少範疇三排放數據」）。
2.  **盲點提示 (Blind Spot)**：指出該產業常見但被忽略的風險（例如：「半導體業需注意含氟氣體排放」）。
3.  **機會建議 (Opportunity)**：識別潛在的減碳或轉型機會。
4.  **最佳實踐 (Best Practice)**：提供同業標竿做法參考。

### 2.4 智能對話 (Intelligent Chat)
*   **角色扮演**：根據當前步驟扮演不同專家（如：TCFD 顧問、風險分析師、財務專家）。
*   **引導式問答**：不只是回答問題，還會主動反問以引導用戶深入思考（例如：「您提到水資源風險，請問是否有評估過對營收的具體財務衝擊？」）。
*   **多語言支持**：主要使用繁體中文，並精通 ESG 專業術語。

### 2.5 智慧操作 (Smart Actions)
*   **文字選取互動**：用戶在主介面選取文字後，AI 側邊欄自動彈出選項：
    *   「解釋此術語」
    *   「優化這段文字」
    *   「提供相關範例」
*   **一鍵生成**：支援一鍵生成特定章節草稿（如：風險描述、策略聲明）。

## 3. Agent 架構與分工

系統採用 **Multi-Agent (多代理人)** 架構，由 `TCFDAgentService` 統一調度：

| Agent 名稱 | 職責描述 | 關鍵能力 |
| :--- | :--- | :--- |
| **ConsultantAgent** | 總顧問，負責對話與流程引導 | • 主動洞察生成 (`generateProactiveInsights`)<br>• 風險源初步分析 (`analyzeRiskSources`)<br>• 上下文對話管理 |
| **ScenarioAgent** | 情境分析專家 | • 生成氣候情境 (1.5°C vs >2.7°C)<br>• 分析不同情境下的商業衝擊 |
| **RiskManagementAgent** | 風險管理專家 | • 建議風險管理流程<br>• 生成額外風險情境 (`generateMoreRisks`) |
| **GovernanceAgent** | 治理架構專家 | • 建議符合 TCFD 的董事會/管理層架構 |
| **MetricsAgent** | 指標與數據專家 | • 提供產業排放基準 (`suggestBenchmarks`)<br>• 建議資產層級 KPI (`suggestAssetKPIs`) |
| **FinancialImpactAgent** | 財務衝擊分析師 | • 量化風險的財務影響 (營收、資產價值等)<br>• 符合 IFRS S2 要求 |
| **ValueChainAgent** | 供應鏈分析師 | • 分析上下游價值鏈的氣候脆弱點 |
| **ReportRefinerAgent** | 報告總編輯 | • 優化報告草稿，提升至國際級水準<br>• 確保合規性與專業語氣 |

## 4. 整合流程範例

### 場景：用戶正在進行「步驟 2：風險識別」

1.  **進入步驟**：
    *   AI 讀取公司資料（半導體業）。
    *   **Proactive Insight** 彈出：「半導體業需特別關注『缺水』導致的停工風險。」

2.  **用戶操作**：
    *   用戶輸入「缺水風險」。
    *   用戶選取文字並詢問 AI：「如何評估此風險的財務衝擊？」

3.  **Agent 協作**：
    *   `ConsultantAgent` 接收問題。
    *   調用 `FinancialImpactAgent` 進行估算。
    *   回傳：「根據同業數據，缺水可能導致產能下降 10-15%，預估財務衝擊約為...」

4.  **結果應用**：
    *   用戶點擊「採納」，AI 將分析結果填入報告草稿。

## 5. 技術規格摘要

*   **前端**：React, Tailwind CSS (響應式側邊欄)
*   **後端模型**：Google Gemini Pro / Flash
*   **狀態管理**：React Context (`TCFDWizardContext`, `AuthContext`)
*   **資料流**：
    *   Profile & Context -> Agent -> JSON Response -> UI Update
