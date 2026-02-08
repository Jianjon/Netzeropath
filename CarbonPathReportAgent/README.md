# NetZeroPath ESGxAgent

> **⚠️ 重要開發提示 (Development Note)**
>
> *   **✅ 正確專案目錄 (Active Root)**: `extracted_content/`
>     *   這是目前部署到 Firebase 的最新版本。
>     *   啟動指令: `cd extracted_content && npm run dev`
> *   **❌ 舊版/錯誤目錄 (Deprecated)**: `frontend/`, `temp_esg_module/`
>     *   這些是舊的備份或測試目錄，請勿使用。

---

## Project Overview
> **AI 驅動的企業永續報告完整解決方案** - 從碳盤查到 ESG 報告，從 TCFD 到 IFRS S2，一站式完成所有永續揭露需求

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.0--flash-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🌟 平台簡介

**NetZeroPath** 是一個創新的 AI 驅動永續揭露平台，採用 **Multi-Agent 協作架構**，協助企業完成從碳管理到永續報告的完整循環。我們不只是報告工具，更是**永續思考的生成器**。

### 核心特色

- 🤖 **Multi-Agent 協作**: 20+ 專職 AI Agent，模擬真實顧問團隊
- 📦 **六大核心模組**: 涵蓋專案管理、碳管理、ESG 報告、SASB/IFRS S1、TCFD/IFRS S2、AI 教學
- 🎯 **報告導向設計**: 所有模組以產出完整、合規的報告書為最終目標
- 🔄 **漸進式完成**: 模組間存在邏輯依賴關係，引導用戶循序漸進
- 💡 **用戶參與優先**: 不是填空機，而是啟發企業深度思考的夥伴
- 🧠 **L4 Growing RAG**: AI 能記住並學習過去的決策，實現自我成長
- 🔗 **Firestore 持久化**: 雲端資料庫支援，確保資料安全與可擴展性

---

## 📦 六大核心模組

### **模組 0: 專案管理 (Project Nexus)**
建立與管理公司的基礎資料檔案，作為所有模組的資料來源。

**主要功能**:
- **公司基本資料建立**: 產業分類、營收級距、營運地區
- **業務資訊收集**: 產品線、價值鏈階段
- **永續現況盤點**: 現有報告、溫室氣體盤查狀況
- **專案記憶 (Project Memory)**: [NEW] 集中儲存跨模組關鍵活動與里程碑
- **動態時間軸 (Timeline)**: [NEW] 視覺化呈現企業永續旅程

**負責 Agent**: `AIWebsiteAnalyzer`, `ProfileManager`, `ProjectMemoryService`

---

### **模組 1: 碳管理 (Carbon Management)**
完成組織型與產品型碳管理的完整循環，從盤查到中和。

#### 1. 碳管理 (Carbon Management)
> **核心基礎**: 大部分進階模組 (如減量、中和) 皆需先完成「碳盤查」方可解鎖。

*   **1.1 碳盤查 (Carbon Inventory)** 🚧 制作中
    *   **標準選擇**: ISO 14064-1:2018 或 GHG Protocol Corporate Standard
    *   **雙軌制設計**: 用戶需在專案開始時選擇盤查標準
    *   **子模組**:
        *   **1.1.1 範疇一 & 二 (Scope 1 & 2)**: 組織邊界內直接與能源間接排放 (兩標準共用)
        *   **1.1.2 範疇三 (ISO 14064-1 路徑)**: 
            - 重大性評估 (必做)
            - 類別篩選 (3-6 個類別)
            - 可排除非重大類別
        *   **1.1.3 範疇三 (GHG Protocol 路徑)**: 
            - 15 個類別全部完成
            - 數據品質分級 (Tier 1/2/3)
            - 不允許排除類別
        *   **1.1.4 第三方查證 (僅 ISO 14064-1)**: 
            - 查證標準: ISO 14064-3:2019
            - 查證聲明書取得
    *   **備註**: 此為所有碳管理模組的前置條件

*   **1.2 產品碳足跡 (Carbon Footprint)**
    *   **標準**: ISO 14067:2018
    *   **內容**: 針對特定產品之生命週期 (LCA) 碳排放評估

*   **1.3 SBTi 科學基礎減量目標**
    *   **標準**: SBTi Criteria
    *   **內容**: 設定符合 1.5°C 路徑之減量目標

*   **1.4 碳減量 (Carbon Reduction)**
    *   **標準**: ISO 14064-2:2019
    *   **內容**: 減量專案規劃與額外性評估

*   **1.5 碳中和 (Carbon Neutrality)**
    *   **標準**: ISO 14068-1:2023 (取代 PAS 2060)
    *   **前置條件**: 需完成 **1.1 碳盤查** 與 **1.3 SBTi 目標設定**
    *   **內容**: 達成中和之宣告與碳權抵換

*   **1.6 碳費申報 (Carbon Fee)**
    *   **依據**: 氣候變遷因應法
    *   **內容**: 台灣碳費計算與申報作業

*   **1.7 CBAM (碳邊境調整機制)**
    *   **依據**: EU CBAM Regulation
    *   **內容**: 出口歐盟產品之內含碳排放計算與報告

**負責 Agent**: `InventoryAgent`, `EmissionCalculator`, `ProductLCAAgent`, `SBTiArchitect`, `NeutralityPlanner`, `CarbonFeeCalculator`, `CBAMEligibilityChecker` 等

---

### **模組 2: ESG 報告書 (ESG Report)**
完成符合 GRI 標準的完整 ESG 永續報告書。

**階段流程**:
1. **重大議題鑑別** - 利害關係人識別與雙重重大性評估
2. **E (環境) 章節** - 能源、水資源、廢棄物、生物多樣性
3. **S (社會) 章節** - 員工照顧、人才發展、人權保障、社會參與
4. **G (治理) 章節** - 公司治理架構、永續治理、風險管理、誠信經營
5. **報告書格式編排** - 章節架構設計、視覺設計、第三方確信
6. **KPI 設定與追蹤** - KPI 體系建立與進度追蹤儀表板

**負責 Agent**: `MaterialityAgent`, `EnvironmentalAgent`, `SocialAgent`, `GovernanceAgent`, `ReportDesigner`, `KPIArchitect`

**文檔索引**:
*   [重大主題揭露模組總覽](./docs/Materiality/Overview.md)
*   [Agent 詳細設計](./docs/Materiality/Agents/)

---

### **模組 3: SASB + IFRS S1 (永續揭露準則)**
產出符合 IFRS S1 的永續相關財務資訊揭露。

**前置條件**: 需先完成 ESG 報告書與 SASB 產業分類

**階段流程**:
1. **SASB 產業分類與議題對應** - 77 個產業分類與重大議題清單
2. **IFRS S1 四大支柱** - 治理、策略、風險管理、指標與目標
3. **財務連結分析** - 財務報表影響與財務規劃整合
4. **報告編製與審閱** - IFRS S1 報告草稿與外部確信

**負責 Agent**: `SASBClassifier`, `S1StrategyAgent`, `FinancialLinkageAgent`, `S1ReportGenerator`

---

### **模組 4: TCFD + IFRS S2 (氣候相關財務揭露)** ✅ 已完成

#### 子模組 4.a: TCFD 氣候揭露
**7 階段流程**:
1. **公司概況與治理** - 基本資料收集與治理架構設定
2. **風險與機會識別** - AI 動態風險庫生成與用戶選擇
3. **風險評估與資產映射** - 風險矩陣評估與資產映射
4. **情境分析** - 1.5°C vs >2.7°C 路徑模擬
5. **策略與指標** - 應對策略制定與 KPI 設定
6. **風險管理流程** - 與 ERM 整合與價值鏈分析
7. **報告生成與優化** - AI 總編輯優化至企業級水準

**負責 Agent** (7 個): `ConsultantAgent`, `GovernanceAgent`, `RiskManagementAgent`, `RiskAssetMappingAgent`, `ScenarioAgent`, `MetricsAgent`, `ReportRefinerAgent`

**文檔索引**:
*   [TCFD 模組總覽](./docs/TCFD/Overview.md)
*   [系統架構](./docs/TCFD/System_Architecture.md)
*   [Agent 詳細設計](./docs/TCFD/Agents/)

#### ✨ 最新功能 (v3.3) - L4 Growing RAG 完整實作
*   **L4 Growing RAG 系統**: 完成四階段實作（基礎服務 → 內容索引 → 檢索整合 → 前端視覺化）
    *   **AI 內容索引**: 自動將 Agent 生成的報告（治理結構、風險庫）轉換為可檢索的知識庫
    *   **上下文檢索**: Agent 能自動讀取過去的報告作為參考，確保內容一致性
    *   **進度視覺化**: 前端顯示「讀取上下文 → AI 思考 → 建立索引」三階段進度
*   **Agent-to-Agent Direct Communication**: 採用 **Orchestrator-driven Direct Context Passing** 架構
    *   Orchestrator 協調 7 個 TCFD Agent 順序執行
    *   上游產出直接注入下游 Context，提升一致性
*   **BaseModuleWrapper**: 通用模組包裝器，標準化所有 ESG 模組
    *   活動日誌自動記錄
    *   AI 上下文注入
    *   決策記錄追蹤
*   **Firestore 資料持久化**: 從記憶體儲存升級到雲端資料庫
    *   專案資料、聊天記錄、決策日誌全部持久化
    *   支援 RAG 向量資料儲存
*   **通用 UI/UX 設計系統**: 建立一致的元件庫（SuggestionCard, GenerationProgress 等）

#### 子模組 4.b: IFRS S2 財務量化 ✅ 已完成
**7 階段流程**:
1. **導入 TCFD 數據** - 從 TCFD 模組導入高優先級風險
2. **資產財務數據收集** - AI 動態表單生成與數據輸入
3. **財務影響量化** - AI 計算三種情境的財務衝擊
4. **策略成本估算** - AI 策略建議與成本效益分析
5. **淨影響計算** - 策略前後比較與 ROI 計算
6. **價值鏈影響分析** - 上下游影響與集中度風險
7. **IFRS S2 報告生成** - RAG 增強生成，檢索官方產業範本撰寫合規報告

**負責 Agent** (5 個): `FinancialImpactAgent`, `StrategyCostAgent`, `ValueChainAgent`, `ReportGeneratorAgent`, `ConsultantAgent`

**技術亮點**:
*   **Edge AI Migration**: 全面遷移至本地 Gemini API 執行，提升隱私與速度
*   **RAG Integration**: 整合 IFRS S2 官方產業範本庫，確保揭露合規性
*   **5-Agent Collaboration**: 專職分工的 Multi-Agent 架構

**文檔索引**:
*   [IFRS S2 模組總覽](./docs/IFRS_S2/Overview.md)
*   [設計藍圖](./docs/IFRS_S2/IFRSS2_Final_Report_Design.md)
*   [流程與 I/O](./docs/IFRS_S2/IFRSS2_Process_Flow_IO.md)
*   [Agent 詳細設計](./docs/IFRS_S2/Agents/)

---

### **模組 5: AI 教學 (AI Learning)** ✅ 已完成
提供客製化的 ESG/永續知識學習路徑。

**階段流程**:
1. **學習旅程啟動** - 用戶背景分析與初始課程規劃
2. **動態內容生成** - Notion 風格教學內容、Mermaid 圖表、情境式問答
3. **互動式學習** - 問題回答與即時助教
4. **自適應路徑** - 動態調整與學習上下文管理
5. **學習成效評估** - 進度追蹤與能力標籤系統

**負責 Agent** (4 個): `AgentOrchestrator`, `CurriculumArchitect`, `ContentProductionTeam`, `AssessmentSpecialist`

**技術特色**: Multi-Agent 協作、Context-Aware、Dynamic Content、Scenario-Based

---

## 🎨 設計哲學

### 核心信念
> **我們不是在做報告工具，我們在做「永續思考的生成器」**

永續報告的價值不是「寫出來」，而是「思考過」。

### 三大設計原則

#### 1️⃣ 不要預設太多選項
**永續本來就是「對話」，不是「填空」**

- ✅ 讓用戶自己填數字，保留企業的個性
- ✅ 不用 AI 過度代寫，保留人的判斷價值
- ✅ 透過填數字，找出公司策略的原始材料

#### 2️⃣ AI 的任務不是給答案，而是揭露不知道的地方

**永續報告的核心價值**:
> 永續報告的價值不是"寫出來"，而是"思考過"

- ✅ 用戶參與、用戶理解
- ✅ 用戶面對自己的資訊缺口
- ✅ 用戶從填寫與思考中變成成熟的決策者

#### 3️⃣ 我們在做「決策啟發系統」，不是「報告工具」

- 🔍 幫企業找自己的盲點（blind spots）
- 💡 幫企業找到自己的機會點（opportunities）
- 🌱 幫企業挖出策略的根（strategic root cause）

**這已經不是軟體，這是**:
- 🌱 永續策略的教練
- 🧭 風險洞察的向導
- 🧩 決策演化的場域

---

## 🚀 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- Google Gemini API Key

### 安裝與執行

```bash
# 進入專案目錄
cd IFRSrepotAgent/extracted_content

# 安裝依賴
npm install

# 設定環境變數
# 複製 .env.example 為 .env.local 並填入 VITE_GOOGLE_API_KEY
cp .env.example .env.local

# 執行開發伺服器
npm run dev
```

開啟瀏覽器訪問 `http://localhost:5173`

---

## 🛠️ 技術棧

- **前端框架**: React 18 + TypeScript 5
- **建置工具**: Vite
- **AI 模型**: Google Gemini 2.0 Flash (透過 Google Generative AI SDK)
- **PDF 處理**: pdfjs-dist, jspdf, html2canvas
- **樣式**: Tailwind CSS

---

## 🗺️ 未來發展規劃

### Phase 1: 基礎整合與數據流
- [ ] 碳盤查數據流向 TCFD
- [ ] 企業輪廓增強（財務基線）

### Phase 2: 深度互動與情境模擬
- [ ] 互動式情境分析工作坊
- [ ] 策略成本效益分析器

### Phase 3: 碳管理模組擴充
- [ ] SBTi 目標設定精靈
- [ ] 產品碳足跡計算器

### Phase 4: IFRS S2 全面合規
- [ ] IFRS S2 差異分析
- [ ] 跨產業指標生成

詳細規劃請參閱 [FUTURE_ROADMAP.md](./FUTURE_ROADMAP.md)

---

## 📊 成功指標

**我們不追求**:
- ❌ 報告完成速度
- ❌ 自動化程度
- ❌ 預設選項覆蓋率

**我們追求**:
- ✅ 用戶思考深度（對話輪數、修改次數）
- ✅ 盲點發現數量
- ✅ 從「不知道」到「知道」的轉化率
- ✅ 用戶自主填寫比例（vs AI 自動填寫）
- ✅ 策略洞察品質（由專家評估）

---

## 🌈 願景聲明

**NetZeroPath 不是一個報告工具。**

**NetZeroPath 是**:
- 一面鏡子，讓企業看見真實的自己
- 一位教練，陪伴企業面對不確定性
- 一個場域，讓永續思考自然發生
- 一個生成器，產出的不是報告，而是洞察

**我們相信**:
> 最好的永續報告，是企業誠實面對自己、深度思考後的自然產物。
> 
> 我們的任務不是幫企業寫報告，而是幫企業學會思考。

---

## 📚 文件索引

- [PLATFORM_ARCHITECTURE.md](./PLATFORM_ARCHITECTURE.md) - 完整平台架構文件
- [DESIGN_PHILOSOPHY.md](./DESIGN_PHILOSOPHY.md) - 核心設計哲學
- [FUTURE_ROADMAP.md](./FUTURE_ROADMAP.md) - 未來發展規劃

### 核心模組文檔
- [AI教學模組_完整文檔.md](./AI教學模組_完整文檔.md) - AI 教學模組技術文檔
- [IFRS S2 模組總覽](./docs/IFRS_S2/Overview.md) - IFRS S2 模組技術文檔
- [TCFD 模組總覽](./docs/TCFD/Overview.md) - TCFD 氣候揭露模組技術文檔

### ESG 報告書模組文檔
#### 策略與重大性
- [報告總覽與策略_完整文檔.md](./docs/Strategy_Reporting/報告總覽與策略_完整文檔.md) - 報告書整體策略與架構
- [重大主題揭露模組總覽](./docs/Materiality/Overview.md) - 重大性分析與主題鑑別
- [永續績效管理_完整文檔.md](./永續績效管理_完整文檔.md) - KPI 追蹤與第三方確信 (AA1000/ISAE3000)

#### 環境 (Environmental)
- [能源管理_完整文檔.md](./能源管理_完整文檔.md) - 能源使用與溫室氣體排放
- [水資源管理_完整文檔.md](./水資源管理_完整文檔.md) - 水資源取用與排放管理
- [廢棄物管理_完整文檔.md](./廢棄物管理_完整文檔.md) - 廢棄物處理與循環經濟
- [生物多樣性_完整文檔.md](./生物多樣性_完整文檔.md) - 生態影響與保育措施

#### 社會 (Social)
- [幸福職場_完整文檔.md](./幸福職場_完整文檔.md) - 員工權益與福利 (GRI 401)
- [人權保障_完整文檔.md](./人權保障_完整文檔.md) - 人權盡職調查與評估
- [社區參與_完整文檔.md](./社區參與_完整文檔.md) - 在地社區影響與參與
- [產品責任_完整文檔.md](./產品責任_完整文檔.md) - 客戶健康安全與隱私

#### 治理 (Governance)
- [公司治理_完整文檔.md](./公司治理_完整文檔.md) - 治理架構與運作
- [供應鏈管理_完整文檔.md](./供應鏈管理_完整文檔.md) - 供應商環境與社會評估
- [經濟績效與稅務_完整文檔.md](./經濟績效與稅務_完整文檔.md) - 直接經濟價值與稅務治理

---

## ✅ 合規性

本系統完全符合以下國際標準與框架:
- ✅ TCFD (Task Force on Climate-related Financial Disclosures)
- ✅ IFRS S1 (General Requirements for Disclosure of Sustainability-related Financial Information)
- ✅ IFRS S2 (Climate-related Disclosures)
- ✅ GRI (Global Reporting Initiative)
- ✅ SASB (Sustainability Accounting Standards Board)
- ✅ ISO 14064-1 (溫室氣體盤查)
- ✅ ISO 14067 (產品碳足跡)
- ✅ PAS 2060 (碳中和)
- ✅ SBTi (Science Based Targets initiative)

---

## 🤝 貢獻

我們歡迎所有形式的貢獻！無論是功能建議、錯誤回報或文件改進。

---

## 📄 授權

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 文件

---

*"The best sustainability report is not written, it is thought."*  
*「最好的永續報告不是寫出來的，而是思考出來的。」*

**最後更新**: 2025-12-05  
**版本**: 3.3.0 (L4 Growing RAG Edition)  
**狀態**: 生產就緒 (Production Ready)

### 📝 最近更新 (2025-12-02 ~ 2025-12-03)
詳細的開發總結請參閱 [RECENT_DEVELOPMENT_SUMMARY.md](./docs/RECENT_DEVELOPMENT_SUMMARY.md)

Made with ❤️ by the NetZeroPath Team
