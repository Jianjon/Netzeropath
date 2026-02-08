# 重大議題鑑別模組 (Materiality Assessment) 重構討論

## 1. 核心目標與哲學
參考 TCFD 模組的成功經驗，我們不只是要「產出一個矩陣」，而是要引導企業完成一次**深度的永續體檢**。

**核心問題**: 
> "對這家公司而言，哪些永續議題真正重要？為什麼？"

**雙重重大性 (Double Materiality) 視角**:
1.  **衝擊重大性 (Impact Materiality)**: 企業對世界造成的影響 (Inside-Out)。例如：工廠排放廢水影響社區水源。
2.  **財務重大性 (Financial Materiality)**: 世界對企業造成的財務影響 (Outside-In)。例如：碳費徵收導致營運成本增加。

---

## 2. 參考標準與深度
我們將依據 **GRI 3: Material Topics 2021** 與 **ESRS (歐盟標準)** 的邏輯，並嚴格遵循 **台灣證交所** 的最新指引來設計流程。

### 核心依據文件 (RAG Knowledge Base)
*   `證交所_永續報告書重大主題揭露範例_Fv3.pdf`
*   `證交所_永續報告書重大主題編制指引_F (2).pdf`

### 深度層次 (Depth Levels)
*   **Level 1 (合規)**: 產出矩陣圖，列出 10-15 個議題，符合 GRI 基本要求。
*   **Level 2 (分析)**: 針對每個重大議題，說明其正負面衝擊、發生機率、影響範圍。
*   **Level 3 (策略)**: (我們的目標) 結合財務衝擊，分析議題對公司策略、商業模式的影響，並連結到後續的 KPI 設定。

---

## 3. 擬定工作流程 (Workflow)

我們將流程分為四個階段，每個階段都有明確的產出 (Artifact) 與思考點。

### 階段零：利害關係人鑑別與分析 (Stakeholder Analysis - AA1000)
**目標**: 不讓使用者從白紙開始，系統化鑑別並量化利害關係人權重。
*   **0.1 產業模板 (Industry Templates)**:
    *   系統根據產業別 (如製造業、醫療業) 自動帶出一組預設利害關係人清單 (Master List 的利害關係人版)。
    *   使用者可勾選、新增、移除。
*   **0.2 AA1000 五大屬性評分 (Quantification)**:
    *   針對每一類利害關係人，評估 1-5 分：
        1.  **依賴性 (Dependency)**: 對公司的依賴程度。
        2.  **責任 (Responsibility)**: 公司對其有的法律/道德責任。
        3.  **影響力 (Influence)**: 對公司決策的影響力。
        4.  **多元觀點 (Diverse perspectives)**: 是否帶來不同觀點。
        5.  **張力 (Tension)**: 關注議題的急迫性或衝突風險。
    *   **計算**: 算出平均分，決定優先層級 (高/中/一般)。
*   **0.3 議合策略建議 (Engagement Strategy)**:
    *   系統根據優先層級建議議合強度 (高強度/中強度/低強度)。
    *   產出：「利害關係人議合策略表」。
*   **0.4 權重連結 (Weighting)**:
    *   利害關係人的優先層級分數，將直接成為後續重大議題評分時的「權重」。
    *   公式: `Stakeholder Score = ∑(各利害關係人權重 × 該議題的關注分數)`

### 階段一：內部篩選與長清單 (Internal Selection)
**1A: 合規與基線議題 (Compliance Baseline)**
*   **邏輯**: 系統強制勾選「必選議題」。
*   **依據**: 上市櫃別、金管會規定、證交所指引。
*   **產出**: `BaselineTopics` (不可刪除)。

**1B: 策略與產業議題 (Strategic & Industry Topics)**
*   **邏輯**: `IndustryAnalyst` 推薦「強烈建議/可選/加分」議題。
*   **依據**: 產業別 (SASB)、國際倡議 (CDP/SBTi)、供應鏈要求。
*   **產出**: `CandidateTopics` (Baseline + Strategic)。

### 階段二：利害關係人問卷與衝擊評估 (Stakeholder Engagement)
**2A: 評估設計與題目生成 (Assessment Design)**
*   **邏輯**: 針對每個候選議題，生成正/負面衝擊描述，決定評分維度。
*   **產出**: `TopicQuestionBank` (題目庫)。

**2B: 資料收集與計算 (Data Collection & Scoring)**
*   **模式**: 支援 GAS 問卷 (M1)、CSV 匯入 (M2)、系統內建 (M3, 未來)。
*   **計算**: 整合階段零的權重 `Stakeholder Score = ∑(權重 × 分數)`。
*   **產出**: `ImpactAssessmentTable` (Impact Score)。

### 階段三：雙重重大性整合 (Double Materiality)
**3A: 管理層財務評分 (Management Financial Scoring)**
*   **邏輯**: 針對 Impact Score 高的議題，管理層評估財務衝擊 (營收/成本/資產/資金成本)。
*   **產出**: `FinancialMaterialityTable`。

**3B: 整合、矩陣與閾值 (Integration & Matrix)**
*   **邏輯**: 整合 Impact 與 Financial 分數，設定權重與閾值。
*   **產出**: `DoubleMaterialityMatrix` + `FinalMaterialTopics` (Top 10)。

### 階段四：報告與管理方針 (Reporting & DMA)
**4A: 結果確認 & 鎖定 (Governance & Locking)**
*   **Agent**: `GovernanceAgent` (New)
*   **邏輯**: 生成「董事會決策簡報 (Board Briefing)」，摘要合規性與 Top 10 風險機會，供管理層/董事會簽核鎖定。
*   **產出**: `BoardBriefing` + `LockedMaterialTopics`。

**4B: 報告 & DMA 草稿生成 (Reporting & DMA Draft)**
*   **Agent**: `ReportRefinerAgent` (New)
*   **邏輯**: 接收 `DoubleMaterialityAgent` 的數據，專注於生成符合 GRI 3-3 標準的流暢文案 (DMA)。
*   **產出**: `MaterialityReportChapter` (完整章節)。

### 階段四：報告與管理方針 (Reporting & DMA)
**目標**: 產出報告章節，解釋「為什麼這些議題重大」。
*   **核心內容**:
    *   **鑑別流程說明**: 我們是如何選出這些議題的？
    *   **重大議題列表**: 最終定案的議題。
    *   **管理方針 (DMA)**: 針對每個重大議題，公司打算怎麼管？(政策、承諾、目標、職責)。
*   **產出**: `重大性分析報告章節 (Markdown)`

---

## 4. 最終報告呈現 (The Deliverable)

這份報告應該包含以下章節：

1.  **重大性鑑別流程圖**: 視覺化呈現從長清單到定案的過程。
2.  **利害關係人議合摘要**: 誰參與了？他們關心什麼？
3.  **雙重重大性矩陣圖**: X軸(財務衝擊) vs Y軸(影響衝擊)。
4.  **重大主題列表**: 排序後的 Top 10 議題。
5.  **重大主題價值鏈邊界**: 說明每個議題發生在價值鏈的哪一段 (上游/營運/下游)。
6.  **管理方針 (Management Approach)**: 每個重大議題的 3-500 字策略說明。

---

## 5. 討論重點

1.  **問卷的必要性**: 我們要強制使用者做「外部問卷」嗎？還是提供「專家評估模式」讓使用者能快速完成？(很多中小企業做不了大規模問卷)
2.  **財務衝擊的深度**: 在這個階段要算到多細？(例如：具體金額？還是高/中/低等級？) 建議先做「等級」，具體金額留給 IFRS S2 模組。
3.  **與 TCFD 的關聯**: TCFD 的「氣候風險」其實就是重大議題之一。我們應該讓 TCFD 模組的結果自動流入這裡，作為「氣候變遷」這個議題的評估依據，避免重複做工。
