# ADK Platform: Future Development Roadmap
# ADK 平台未來開發規劃

本文件規劃了 ADK ESG 暨碳管理平台的階段性開發任務，重點在於**用戶參與**、**上下文關聯生成**以及**Multi-Agent ADK**的深度應用。

---

## 🛠️ 設計哲學 (Design Philosophy)

在開發下列任務時，必須遵循以下三大原則：

1.  **用戶參與 (User Participation)**
    *   **原則**: AI 不應是黑盒子。所有關鍵決策（如風險門檻、財務假設、減量目標）都應提供互動介面，讓用戶調整參數，AI 再根據調整即時重新計算。
    *   **實作**: 廣泛使用 `Editors` (如 `FinancialImpactEditor`)，讓用戶能「修正」AI 的建議，並將修正後的數據作為後續步驟的輸入。

2.  **上下文關聯生成 (Context-Aware Generation)**
    *   **原則**: 後續步驟的生成必須嚴格依賴前續步驟的產出。
    *   **實作**:
        *   *策略制定 (Step 5)* 必須針對 *風險評估 (Step 3)* 中識別出的「高風險項目」。
        *   *財務影響 (Step 4)* 必須基於 *企業輪廓* 中的營收規模與 *碳盤查* 的排放熱點。
        *   *SBTi 目標* 必須基於 *基準年盤查數據*。

3.  **Multi-Agent ADK 架構**
    *   **原則**: 讓專業的 Agent 做專業的事。避免一個巨大的 Prompt 處理所有邏輯。
    *   **實作**: 拆分任務給 `RiskAgent`, `FinanceAgent`, `StrategyAgent`，並透過 `ConsultantAgent` 進行協調與總結。

---

## 📅 階段性開發任務 (Phased Tasks)

### Phase 1: 基礎整合與數據流 (Foundation & Data Flow)
**目標**: 確保「企業輪廓」、「碳盤查」與「TCFD 報告」之間的數據無縫串接。

- [x] **Task 1.1: 碳盤查數據流向 TCFD** (v3.2 完成)
    - **描述**: 確保在 `CarbonManagement` 模組完成的盤查數據 (Scope 1/2/3)，能自動填入 TCFD 報告的 "Metrics and Targets" 章節。
    - **ADK 重點**: `MetricsAgent` 需具備讀取 `InventoryData` 的能力。
- [x] **Task 1.2: 企業輪廓增強 (Profile Enhancement)** (v3.2 完成)
    - **描述**: 在企業輪廓中增加「財務基線」欄位 (如營收、營業成本、資產總額)，作為後續財務衝擊量化的基礎。
    - **用戶參與**: 用戶填寫財務數據，AI 自動分析其財務體質對氣候風險的敏感度。

### Phase 1.5: TCFD 模組完整整合 (v3.2 Milestone) ✅
**目標**: 完成 TCFD 模組的端對端整合，實現 Agent-to-Agent 通訊與統一前端架構。

- [x] **Task 1.5.1: Agent-to-Agent Direct Communication**
    - **描述**: 實作 Orchestrator 驅動的直接上下文傳遞，確保上游產出 (如風險庫) 準確無誤地流入下游。
- [x] **Task 1.5.2: Unified Frontend Architecture**
    - **描述**: 全新 TCFD Wizard，整合狀態管理與即時 AI 生成，提供流暢的「點擊即生成」體驗。

### Phase 2: 深度互動與情境模擬 (Interaction & Simulation)
**目標**: 提升 TCFD 報告的深度，從「定性描述」轉向「定量分析」。

- [ ] **Task 2.1: 互動式情境分析工作坊 (Scenario Workshop)**
    - **描述**: 開發一個互動介面，讓用戶調整氣候參數 (如碳價 $50 -> $100, 溫度上升 1.5°C -> 2°C)。
    - **ADK 重點**: `ScenarioAgent` 根據用戶調整的參數，即時重新計算財務衝擊 (EBITDA 影響)。
    - **上下文**: 引用 Phase 1 的財務基線數據。
- [ ] **Task 2.2: 策略成本效益分析器 (Strategy ROI)**
    - **描述**: 針對每個高風險項目，AI 建議 3 個策略，用戶選擇一個並輸入預算。
    - **ADK 重點**: `StrategyCostAgent` 評估用戶預算的合理性，並預測減量效益 (ROI)。

### Phase 3: 碳管理模組擴充 (Carbon Modules Expansion)
**目標**: 完善碳管理中心的七大模組，支援更複雜的減量需求。

- [ ] **Task 3.1: SBTi 目標設定精靈**
    - **描述**: 引導用戶設定符合 SBTi 標準的短期與長期減量目標。
    - **上下文**: 必須基於 Phase 1 的盤查數據與 Phase 2 的情境模擬結果。
    - **ADK 重點**: `SBTiAgent` 驗證目標是否符合 1.5°C 路徑。
- [ ] **Task 3.2: 產品碳足跡計算器 (Product Footprint)**
    - **描述**: 針對製造業，提供 BOM 表導入功能，計算單一產品碳足跡。
    - **用戶參與**: 用戶上傳 BOM 表，AI 自動匹配係數，用戶手動修正不準確的係數。

### Phase 4: IFRS S2 全面合規 (Full Compliance)
**目標**: 將 TCFD 報告無痛轉換為 IFRS S2 法定揭露格式。

- [ ] **Task 4.1: IFRS S2 差異分析 (Gap Analysis)**
    - **描述**: 自動比對目前的 TCFD 報告與 IFRS S2 要求，列出缺失項目。
    - **ADK 重點**: `ComplianceAgent` 掃描報告，標記出 "符合", "部分符合", "不符合" 的項目。
- [ ] **Task 4.2: 跨產業指標生成**
    - **描述**: 根據 IFRS S2 的產業準則 (SASB 基礎)，自動生成特定產業的強制揭露指標。

---

### Phase 5: Growing Agentic RAG Evolution (Strategic Architecture) ✅ 已完成
**目標**: 構建具備自我成長能力的 5 層式代理決策系統，從「查詢工具」進化為「智慧顧問」。

- [x] **Task 5.1: L4 Growing RAG 完整實作** (v3.3 完成)
    - **描述**: 完成四階段實作（基礎服務 → 內容索引 → 檢索整合 → 前端視覺化）
    - **Phase 1 - 基礎 RAG 服務**: PDFProcessor, SemanticChunker, RAGService, DocumentController
    - **Phase 2 - AI 內容索引**: ContentIndexer 自動將 Agent 生成內容轉為可檢索文本塊
    - **Phase 3 - 檢索整合**: TCFDOrchestrator 整合 RAGService，Agent 自動讀取上游報告
    - **Phase 4 - 前端視覺化**: GenerationProgress 元件，顯示三階段進度與上下文標示
- [x] **Task 5.2: Firestore 資料持久化** (v3.3 完成)
    - **描述**: 從記憶體儲存升級到雲端資料庫
    - **實作**: Firebase Admin SDK, MemoryManagerAgent, ChatService, DecisionLogger
    - **資料結構**: project_memory, chat_history, user_decisions, document_embeddings
- [x] **Task 5.3: BaseModuleWrapper 通用架構** (v3.3 完成)
    - **描述**: 標準化所有 ESG 模組的 AI 互動與資料記錄
    - **功能**: 活動日誌、AI 上下文注入、決策記錄追蹤
- [ ] **Task 5.4: 決策 DNA 與模式識別** (L5 Pattern RAG)
    - **描述**: 分析 L4 累積的決策數據，識別跨企業的成功模式
    - **目標**: 提供主動式策略建議，實現「越用越聰明」

---

### Phase 6: 系統優化與擴展 (System Optimization) [NEW]
**目標**: 優化現有系統效能，擴展更多產業應用場景。

- [ ] **Task 6.1: Firestore Composite Index 優化**
    - **描述**: 建立 document_embeddings 的複合索引，優化檢索效能
    - **優先級**: 高（目前使用客戶端排序）
- [ ] **Task 6.2: 使用者認證系統**
    - **描述**: 整合 Firebase Auth，支援多使用者與權限管理
    - **功能**: 登入/註冊、專案權限、團隊協作
- [ ] **Task 6.3: 報告匯出功能**
    - **描述**: 將 TCFD/ESG 報告匯出為 PDF/Word 格式
    - **技術**: jsPDF, docx, 自訂模板系統
- [ ] **Task 6.4: 多語言支援**
    - **描述**: 支援繁中/英文切換
    - **範圍**: UI 介面、Agent 生成內容、報告模板
- [ ] **Task 6.5: 行動版優化**
    - **描述**: RWD 設計優化，支援平板與手機瀏覽
    - **重點**: 觸控友善、簡化導航

---

## 🤖 ADK Agent 設計藍圖

為了支援上述任務，我們需要擴充現有的 Agent 能力：

### 1. DataCollector Agent (新)
- **職責**: 負責從 PDF、Excel 或用戶輸入中提取結構化數據。
- **應用**: 讀取用戶上傳的電費單或盤查清冊。

### 2. Validation Agent (增強)
- **職責**: 專門負責「找碴」。在用戶輸入數據或 AI 生成草稿後，進行邏輯驗證。
- **規則**: 例如「Scope 1 + Scope 2 不應小於 0」、「減量目標不應高於總排放量」。

### 3. Visualization Agent (新)
- **職責**: 將複雜的數據轉換為圖表配置 (Charts config)。
- **應用**: 自動生成情境分析的瀑布圖 (Waterfall Chart) 或減量路徑圖。

---

## 📈 版本歷史

### v3.3.0 (2025-12-03) - L4 Growing RAG Edition
- ✅ L4 Growing RAG 四階段完整實作
- ✅ Firestore 資料持久化
- ✅ BaseModuleWrapper 通用架構
- ✅ 通用 UI/UX 設計系統
- ✅ 系統完整性驗證

### v3.2.0 (2025-11-26) - Multi-Agent Edition
- ✅ Agent-to-Agent 直接通訊
- ✅ TCFD Wizard 統一前端架構
- ✅ 生成式 UI 實作

---

**文件狀態**: v2.0  
**最後更新**: 2025-12-03
