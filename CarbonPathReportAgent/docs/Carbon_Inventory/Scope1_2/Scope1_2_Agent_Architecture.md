# Scope 1 & 2 Agent Architecture (PDCA Cycle)

## 1. 概述 (Overview)
本文件定義了支援 Scope 1 & 2 碳盤查 PDCA 循環的 AI Agent 架構。這些 Agents 旨在自動化專業任務，減少用戶負擔並確保合規性。

**與舊有設計的關係**:
*   **舊設計**: 主要是單一的 "AI Assistant" 或散落在各步驟中的簡單邏輯 (如 `handleAIEstimate`)。
*   **新設計**: 採用 **角色化 (Role-Based)** 的多 Agent 系統，每個 Agent 負責 PDCA 中的特定階段，具備更專業的 Prompt 與工具。舊有的通用 AI 助理將轉型為這些專業 Agent 的協調者 (Orchestrator) 或介面。

---

## 2. Agent 詳細規格 (Detailed Specifications)

### Phase 1: Plan (規劃) - BoundaryAdvisor (邊界顧問)
*   **角色**: 企業組織架構專家 / ISO 14064-1 顧問
*   **職責**:
    *   分析用戶輸入的股權結構與營運控制權。
    *   建議最合適的組織邊界設定方法 (控制權法 vs 股權持分法)。
    *   偵測潛在的邊界遺漏 (如：租賃資產、外包運輸)。
*   **Input**: 公司組織圖、子公司列表、持股比例、營運合約摘要。
*   **Output**: 邊界設定建議報告、應納入盤查的據點清單。

### Phase 2: Do (執行) - SourceIdentifier (排放源偵探)
*   **角色**: 產業製程專家 / 設備工程師
*   **職責**:
    *   基於產業類別 (如：半導體、紡織、鋼鐵) 預測可能的排放源。
    *   **Scope 1 專精**:
        *   **固定燃燒**: 鍋爐、發電機、加熱爐。
        *   **移動燃燒**: 公務車、堆高機、卡車。
        *   **製程排放**: 化學反應、焊接、蝕刻。
        *   **逸散排放**: 冷媒、化糞池、滅火器。
    *   **Scope 2 專精**:
        *   **外購電力**: 台電、綠電憑證 (T-REC)。
        *   **外購蒸氣/熱能**: 工業區汽電共生。
*   **Input**: 產業別、廠區設備清單 (可選)、電費單 (可選)。
*   **Output**: 排放源清單草稿 (Inventory Draft)。

### Phase 2: Do (執行) - FactorMatcher (係數匹配師)
*   **角色**: 環境工程師 / 數據分析師
*   **職責**:
    *   自動從 EPA 係數資料庫 (113.02.05 版) 匹配最合適的排放係數。
    *   處理單位換算 (如：L -> kg -> tCO2e)。
    *   支援自訂係數 (自訂熱值) 的驗證與紀錄。
*   **Input**: 排放源名稱、燃料類型、活動數據單位。
*   **Output**: 建議係數 (含來源引用)、計算結果。

### Phase 3: Check (查核) - QualityAuditor (品質稽核員)
*   **角色**: 內部稽核員 / QA 專家
*   **職責**:
    *   **完整性檢核 (Completeness)**: 檢查是否有 "零值" 或 "未填寫" 的項目。
    *   **一致性檢核 (Consistency)**: 比較今年與去年的數據差異，標示異常波動 (如：產量增加但用電減少)。
    *   **不確定性分析 (Uncertainty)**: 評估數據來源的可靠度 (如：電費單 vs 估算值)，給予品質評分。
*   **Input**: 完整盤查清冊 (Inventory List)、歷史數據 (若有)。
*   **Output**: 數據品質報告 (Data Quality Report)、異常清單。

### Phase 4: Act (行動) - ReportGenerator (報告撰寫員)
*   **角色**: ESG 報告撰寫專家
*   **職責**:
    *   將盤查結果轉化為符合 ISO 14064-1:2018 規範的報告書章節。
    *   生成統計圖表 (排放熱點分析)。
    *   協助設定 SBTi 科學基礎減量目標。
*   **Input**: 經查核的盤查數據、公司基本資料。
*   **Output**: 溫室氣體盤查報告書 (草稿)、減量目標建議。

## 4. 系統架構改進建議 (Round 4 roadmap)

### 4.1 系統結構層面 (System Structure)
1.  **完整資料流與標準格式 (Schema Definition)**:
    *   統一 `Emission Entry Schema`。
    *   定義 Agents 間的資料交接標準與 State 更新規則 (Entries/Boundary/Factors)。
2.  **人類審核流程 (Human-in-the-loop)**:
    *   新增 Human Approval Node，針對邊界設定、排放源草案、係數匹配進行人工確認。
3.  **跨 Agent 迴饋機制 (Feedback Loop)**:
    *   建立異常反饋迴路 (如：QualityAuditor -> SourceIdentifier)。
4.  **強化係數匹配與計算 (Factor & Calculation)**:
    *   擴充係數來源 (IPCC, 供應商, 自訂熱值)。
    *   新增 **EmissionCalculator** 引擎，處理單位轉換、GHG 分項 (CO2/CH4/N2O)、GWP 轉換。
5.  **多場域支援 (Multi-site Structure)**:
    *   建立 Org Tree (Factory A -> Area 1 -> Equipment)。
    *   支援 Site-level entries 與係數覆蓋。
6.  **稽核追蹤 (Audit Trail)**:
    *   記錄係數來源、版本、活動數據來源、操作人與修改歷程。

### 4.2 新增 Agents 與模組
1.  **ActivityDataCollector (活動數據收集員)**: OCR/PDF 解析、電費單/發票自動擷取。
2.  **EmissionCalculator (核心計算引擎)**: 專責計算與單位轉換。
3.  **BoundaryChangeMonitor (邊界變更監控)**: 偵測組織變動並觸發重審。
4.  **ExceptionHandler / RiskAdvisor (異常分析)**: 錯誤歸因與修正建議。
5.  **RecommendationEngine (減量建議)**: 熱點分析與 SBTi 目標建議。
---

## 3. 系統整合 (System Integration)

所有 Agents 皆運行於 `Scope12Manager` (Wrapper) 的 Context 之下：
*   **State Sharing**: Agents 可存取同一份 `entries` (排放數據) 和 `boundary` (邊界設定)。
*   **UI Interaction**: Agents 不直接控制 UI，而是透過 "建議 (Suggestions)" 或 "填入 (Fill)" 的動作與用戶互動。
*   **Trigger Points**:
    *   `BoundaryAdvisor`: 進入 "Plan" 頁面時觸發。
    *   `SourceIdentifier`: 在 "Do" 頁面選擇類別後觸發。
    *   `FactorMatcher`: 輸入數據或選擇燃料後即時觸發。
    *   `QualityAuditor`: 進入 "Check" 頁面時觸發。
    *   `ReportGenerator`: 進入 "Act" 頁面時觸發。
