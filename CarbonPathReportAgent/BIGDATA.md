# BIGDATA: Project Documentation Aggregation

> This file is auto-generated and contains the content of all markdown documentation in the project.

## Table of Contents

- [DESIGN_PHILOSOPHY.md](#file-design_philosophy-md)
- [FUTURE_ROADMAP.md](#file-future_roadmap-md)
- [PLATFORM_ARCHITECTURE.md](#file-platform_architecture-md)
- [README.md](#file-readme-md)
- [模組清單與報告規範.md](#file-模組清單與報告規範-md)
- [RAG_Knowledge_Base/RAG_Implementation_Roadmap.md](#file-rag_knowledge_base-rag_implementation_roadmap-md)
- [RAG_Knowledge_Base/RAG_Management_Rules.md](#file-rag_knowledge_base-rag_management_rules-md)
- [backend/README.md](#file-backend-readme-md)
- [docs/AI_Assistant_Functional_Spec.md](#file-docs-ai_assistant_functional_spec-md)
- [frontend/README.md](#file-frontend-readme-md)
- [.agent/workflows/get_benchmarks.md](#file--agent-workflows-get_benchmarks-md)
- [.agent/workflows/governance_examples.md](#file--agent-workflows-governance_examples-md)
- [.agent/workflows/suggest_emission_target.md](#file--agent-workflows-suggest_emission_target-md)
- [.agent/workflows/suggest_risk_measures.md](#file--agent-workflows-suggest_risk_measures-md)
- [.agent/workflows/suggest_strategy_adjustments.md](#file--agent-workflows-suggest_strategy_adjustments-md)
- [.agent/workflows/validate_governance.md](#file--agent-workflows-validate_governance-md)
- [docs/AI_Teaching/AI教學_Firebase部署指南.md](#file-docs-ai_teaching-ai教學_firebase部署指南-md)
- [docs/AI_Teaching/AI教學_Phase1_部署指南.md](#file-docs-ai_teaching-ai教學_phase1_部署指南-md)
- [docs/AI_Teaching/AI教學_側邊欄介面設計.md](#file-docs-ai_teaching-ai教學_側邊欄介面設計-md)
- [docs/AI_Teaching/AI教學_實作狀態.md](#file-docs-ai_teaching-ai教學_實作狀態-md)
- [docs/AI_Teaching/AI教學_深度範例.md](#file-docs-ai_teaching-ai教學_深度範例-md)
- [docs/AI_Teaching/AI教學_課程主題清單.md](#file-docs-ai_teaching-ai教學_課程主題清單-md)
- [docs/AI_Teaching/AI教學_課程設計指南.md](#file-docs-ai_teaching-ai教學_課程設計指南-md)
- [docs/AI_Teaching/AI教學模組_完整文檔.md](#file-docs-ai_teaching-ai教學模組_完整文檔-md)
- [docs/AI_Teaching/學習中心課程清單.md](#file-docs-ai_teaching-學習中心課程清單-md)
- [docs/Carbon_Inventory/溫室氣體盤查_範疇一與二_完整文檔.md](#file-docs-carbon_inventory-溫室氣體盤查_範疇一與二_完整文檔-md)
- [docs/Carbon_Inventory/溫室氣體盤查_範疇三_GHG_Protocol_完整文檔.md](#file-docs-carbon_inventory-溫室氣體盤查_範疇三_ghg_protocol_完整文檔-md)
- [docs/Carbon_Inventory/溫室氣體盤查_範疇三_ISO_14064_完整文檔.md](#file-docs-carbon_inventory-溫室氣體盤查_範疇三_iso_14064_完整文檔-md)
- [docs/Carbon_Inventory/溫室氣體盤查_總結與報告_完整文檔.md](#file-docs-carbon_inventory-溫室氣體盤查_總結與報告_完整文檔-md)
- [docs/Environment/IFRSS2_完整文檔.md](#file-docs-environment-ifrss2_完整文檔-md)
- [docs/Environment/SBTi_完整文檔.md](#file-docs-environment-sbti_完整文檔-md)
- [docs/Environment/TCFD_完整文檔.md](#file-docs-environment-tcfd_完整文檔-md)
- [docs/Environment/廢棄物管理_完整文檔.md](#file-docs-environment-廢棄物管理_完整文檔-md)
- [docs/Environment/水資源管理_完整文檔.md](#file-docs-environment-水資源管理_完整文檔-md)
- [docs/Environment/生物多樣性_完整文檔.md](#file-docs-environment-生物多樣性_完整文檔-md)
- [docs/Environment/產品碳足跡_完整文檔.md](#file-docs-environment-產品碳足跡_完整文檔-md)
- [docs/Environment/碳中和_完整文檔.md](#file-docs-environment-碳中和_完整文檔-md)
- [docs/Environment/碳減量_完整文檔.md](#file-docs-environment-碳減量_完整文檔-md)
- [docs/Environment/碳盤查_完整文檔.md](#file-docs-environment-碳盤查_完整文檔-md)
- [docs/Environment/碳費與CBAM_完整文檔.md](#file-docs-environment-碳費與cbam_完整文檔-md)
- [docs/Environment/能源管理_完整文檔.md](#file-docs-environment-能源管理_完整文檔-md)
- [docs/Governance/公司治理_完整文檔.md](#file-docs-governance-公司治理_完整文檔-md)
- [docs/Governance/專案管理_完整文檔.md](#file-docs-governance-專案管理_完整文檔-md)
- [docs/Governance/經濟績效與稅務_完整文檔.md](#file-docs-governance-經濟績效與稅務_完整文檔-md)
- [docs/Governance/風險管理_完整文檔.md](#file-docs-governance-風險管理_完整文檔-md)
- [docs/Marketing/AI_Value_Proposition_Analysis.md](#file-docs-marketing-ai_value_proposition_analysis-md)
- [docs/Marketing/Module_Marketing_Content_Enhanced.md](#file-docs-marketing-module_marketing_content_enhanced-md)
- [docs/Marketing/Platform_Comparison_Benefits.md](#file-docs-marketing-platform_comparison_benefits-md)
- [docs/Social/人權保障_完整文檔.md](#file-docs-social-人權保障_完整文檔-md)
- [docs/Social/供應鏈管理_完整文檔.md](#file-docs-social-供應鏈管理_完整文檔-md)
- [docs/Social/幸福職場_完整文檔.md](#file-docs-social-幸福職場_完整文檔-md)
- [docs/Social/產品責任_完整文檔.md](#file-docs-social-產品責任_完整文檔-md)
- [docs/Social/社區參與_完整文檔.md](#file-docs-social-社區參與_完整文檔-md)
- [docs/Standards/Regulatory_Standards_Comparison.md](#file-docs-standards-regulatory_standards_comparison-md)
- [docs/Standards/SASB_完整文檔.md](#file-docs-standards-sasb_完整文檔-md)
- [docs/Strategy_Reporting/ESG_Report_Integration_完整文檔.md](#file-docs-strategy_reporting-esg_report_integration_完整文檔-md)
- [docs/Strategy_Reporting/GRI_模組規劃建議.md](#file-docs-strategy_reporting-gri_模組規劃建議-md)
- [docs/Strategy_Reporting/IFRS_S1_完整文檔.md](#file-docs-strategy_reporting-ifrs_s1_完整文檔-md)
- [docs/Strategy_Reporting/報告總覽與策略_完整文檔.md](#file-docs-strategy_reporting-報告總覽與策略_完整文檔-md)
- [docs/Strategy_Reporting/永續績效管理_完整文檔.md](#file-docs-strategy_reporting-永續績效管理_完整文檔-md)
- [docs/Strategy_Reporting/重大主題揭露_完整文檔.md](#file-docs-strategy_reporting-重大主題揭露_完整文檔-md)
- [docs/System_Architecture/Data_Privacy_and_Learning_Strategy.md](#file-docs-system_architecture-data_privacy_and_learning_strategy-md)
- [docs/System_Architecture/Firestore_Integration_Plan.md](#file-docs-system_architecture-firestore_integration_plan-md)
- [docs/System_Architecture/Module_Integration_Strategy.md](#file-docs-system_architecture-module_integration_strategy-md)
- [docs/System_Architecture/RAG_and_Memory_Strategy.md](#file-docs-system_architecture-rag_and_memory_strategy-md)
- [docs/System_Architecture/Search_Notification_Architecture.md](#file-docs-system_architecture-search_notification_architecture-md)
- [.gemini/antigravity/brain/TASK_ADK_TCFD_IMPLEMENTATION.md](#file--gemini-antigravity-brain-task_adk_tcfd_implementation-md)

---

<a id="file-design_philosophy-md"></a>
# File: DESIGN_PHILOSOPHY.md

```markdown
# NetZeroPath 設計哲學 (Design Philosophy)永續思考的生成器，而非報告填空機

---

## 🌟 核心信念

> **我們不是在做報告工具，我們在做「永續思考的生成器」**

永續報告的價值不是「寫出來」，而是「思考過」。

---

## 三大設計原則

### 1️⃣ 不要預設太多選項
**永續本來就是「對話」，不是「填空」**

❌ **傳統 ESG 工具的問題：**
- 預設太多情境
- 預設用戶知道數據
- 預設「共同的標準答案」
- 結果：生成一堆漂亮但空洞的報告

✅ **我們的做法：**
- 讓用戶自己填數字，因為每一個填進去的東西就是企業的真實人生
- 保留企業的個性
- 不用 AI 過度代寫，保留人的判斷價值
- 透過填數字，找出公司策略的原始材料

**我們不是在做 AI 填空系統，我們是在做：**
> "讓企業重新理解自己的故事的工具"

---

### 2️⃣ AI 的任務不是給答案，而是揭露不知道的地方

**TCFD / IFRS S2 的最終目的：**
- 不是預測未來
- 不是寫好看的揭露
- 而是讓企業遇到不知道的東西時，有能力思考風險

**永續報告的核心價值：**
> 永續報告的價值不是"寫出來"，而是"思考過"

✅ **我們要做到：**
- 用戶參與
- 用戶理解
- 用戶面對自己的資訊缺口
- 用戶知道自己不確定的部分在哪裡
- 用戶從填寫與思考中變成成熟的決策者

---

### 3️⃣ 我們在做「決策啟發系統」，不是「報告工具」

**我們的方向：**
- ✅ 不給太多預設值 → 保留企業的個性
- ✅ 不幫忙「蓋掉不知道」 → 逼迫企業誠實
- ✅ 不用 AI 過度代寫 → 保留人的判斷價值
- ✅ 透過填數字 → 找出公司策略的原始材料

**我們在做的是：**
- 🔍 幫企業找自己的盲點（blind spots）
- 💡 幫企業找到自己的機會點（opportunities）
- 🌱 幫企業挖出策略的根（strategic root cause）

**這已經不是軟體，這是：**
- 🌱 永續策略的教練
- 🧭 風險洞察的向導
- 🧩 決策演化的場域

### 4️⃣ 適應性引導 (Adaptive Guidance)
**標準化的產出，客製化的過程**

*   **動態流程生成**: 報告格式是死的（法規要求），但企業樣態是活的。系統應根據產業（如製造業 vs 服務業）動態調整流程。
*   **情境式指導**: 不只給定義，而是給「場景」。針對不同產業提供具體的資料來源指引（e.g., "查看廚房瓦斯表" vs "查看車隊加油單"）。
*   **最大公約數設計**: 後端資料結構以「最複雜情境」為底，向下兼容。簡單產業只需「隱藏」不需要的欄位。

### 5️⃣ Agent-to-Agent 協作
**模擬真實顧問團隊的運作**

*   **專業分工**: 不同 Agent 扮演不同角色（如 `InventoryArchitect` 規劃流程，`DataCollector` 引導填寫）。
*   **協作對話**: Agent 之間可以互相溝通（e.g., 盤查 Agent 告訴 風險 Agent 發現了高排放熱點）。
*   **Human-in-the-loop**: AI 提供草稿與建議，但最終決策權永遠在用戶手中（手動覆寫機制）。

---

## 🌀 三個視角的詮釋

### 哲學家
> "讓他人參與真實感，就是讓他們在報告書裡看見自己，而不是看見模板。"

### 科學家
> "數據填寫是 cognitive trigger，用戶每填一個未知，就啟動一次深層推理 (system 2 thinking)。"

### 藝術家
> "你讓報告書像是一面鏡子，企業透過填寫，第一次清楚看到自己的樣子。"

---

## 💎 核心創新：Unknown Mode（不知道清單）

### 概念
當用戶遇到：
- 沒有數據
- 不確定
- 不知道影響

**我們不要幫他填答案。**

### 系統回應
```
「太好了，你找到了影響企業策略的盲點。」
```

### 觸發機制
1. **類控制台交互**
   - 視覺化呈現「不知道」的領域
   - 標記為「策略盲點」而非「缺失」

2. **AI 補充資料**
   - 提供產業案例
   - 說明為什麼這個「不知道」很重要
   - 建議如何開始探索

3. **多代理討論**
   - 風險專家視角
   - 機會專家視角
   - 策略顧問視角
   - 財務影響視角

4. **行動建議**
   - 企業應該如何面對這個「不知道」
   - 建議的資料收集方向
   - 可能的合作夥伴或資源

---

## 🎯 實作方向

### Phase 1: 建立「不知道」的文化
- [ ] 在每個輸入欄位旁邊添加「我不確定」選項
- [ ] 將「不確定」標記為正面的探索起點，而非負面的缺失
- [ ] 建立「盲點儀表板」，視覺化呈現企業的知識缺口

### Phase 2: Unknown Mode 互動系統
- [ ] 當用戶標記「不確定」時，觸發專門的 AI 對話
- [ ] AI 不是給答案，而是問更深的問題
- [ ] 幫助用戶理解「為什麼這個不知道很重要」

### Phase 3: 盲點轉化為策略
- [ ] 將「不知道」轉化為「待探索的策略機會」
- [ ] 生成「知識缺口行動計畫」
- [ ] 追蹤企業從「不知道」到「知道」的演化

### Phase 4: 社群學習
- [ ] 匿名化的「共同盲點」資料庫
- [ ] 產業別的「常見不確定性」地圖
- [ ] 企業間的學習網絡（保護隱私）

---

## 📊 成功指標

**傳統指標（我們不追求）：**
- ❌ 報告完成速度
- ❌ 自動化程度
- ❌ 預設選項覆蓋率

**我們的指標：**
- ✅ 用戶思考深度（對話輪數、修改次數）
- ✅ 盲點發現數量
- ✅ 從「不知道」到「知道」的轉化率
- ✅ 用戶自主填寫比例（vs AI 自動填寫）
- ✅ 策略洞察品質（由專家評估）

---

## 🌈 願景聲明

**CarbonPath 不是一個報告工具。**

> **NetZeroPath 的核心信念：**
> 永續不應是企業的負擔，而是驅動創新的引擎。我們透過 AI Agent，將複雜的合規要求轉化為清晰的策略洞察。陪伴企業面對不確定性
- 一個場域，讓永續思考自然發生
- 一個生成器，產出的不是報告，而是洞察

**我們相信：**
> 最好的永續報告，是企業誠實面對自己、深度思考後的自然產物。
> 
> 我們的任務不是幫企業寫報告，而是幫企業學會思考。

---

## 🎨 設計美學

### 視覺語言
- **不用「錯誤」紅色**標記未填寫欄位
- **用「探索」藍色**標記待思考區域
- **用「洞察」金色**標記重要發現
- **用「演化」綠色**標記進步軌跡

### 互動語言
- 不說「請填寫」→ 說「讓我們一起思考」
- 不說「資料不完整」→ 說「發現了有趣的盲點」
- 不說「錯誤」→ 說「這是一個重要的問題」
- 不說「必填」→ 說「這會幫助您看得更清楚」

### AI 語氣
- 不是「專家」→ 是「思考夥伴」
- 不是「評判者」→ 是「探索者」
- 不是「答案提供者」→ 是「問題引導者」

---

## 🚀 這是一個作品，不只是產品

**這個系統的目標：**
- 不是成為最快的報告工具
- 不是成為最便宜的解決方案
- 不是成為最自動化的系統

**而是成為：**
- 最能啟發思考的平台
- 最誠實的永續夥伴
- 最有深度的決策工具

**這是會被誠品擺放的那種作品。**

---

## 📝 開發者守則

每當我們開發新功能時，問自己：

1. **這個功能是在幫用戶思考，還是在幫用戶逃避思考？**
2. **這個 AI 回應是在給答案，還是在引發更深的問題？**
3. **這個設計是在保留企業的個性，還是在強加標準模板？**
4. **這個互動是在揭露盲點，還是在掩蓋盲點？**
5. **用戶完成這個步驟後，會更了解自己嗎？**

**如果答案是後者，重新設計。**

---

## 🌍 致未來的我們

當這個系統被廣泛使用時，
我們希望看到的不是：
- 一堆漂亮的報告書

而是：
- 一群更了解自己的企業
- 一個更誠實的永續生態
- 一個更有深度的商業世界

**這才是 **NetZeroPath** 不僅僅是一個 ESG 報告生成工具，我們致力於打造一個 **「AI 驅動的永續策略夥伴 (AI-Driven Sustainability Strategy Partner)」**。 is not written, it is thought."*
*「最好的永續報告不是寫出來的，而是思考出來的。」*

— CarbonPath Team

```

---

<a id="file-future_roadmap-md"></a>
# File: FUTURE_ROADMAP.md

```markdown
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

- [ ] **Task 1.1: 碳盤查數據流向 TCFD**
    - **描述**: 確保在 `CarbonManagement` 模組完成的盤查數據 (Scope 1/2/3)，能自動填入 TCFD 報告的 "Metrics and Targets" 章節。
    - **ADK 重點**: `MetricsAgent` 需具備讀取 `InventoryData` 的能力。
- [ ] **Task 1.2: 企業輪廓增強 (Profile Enhancement)**
    - **描述**: 在企業輪廓中增加「財務基線」欄位 (如營收、營業成本、資產總額)，作為後續財務衝擊量化的基礎。
    - **用戶參與**: 用戶填寫財務數據，AI 自動分析其財務體質對氣候風險的敏感度。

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

### Phase 5: Growing Agentic RAG Evolution (Strategic Architecture)
**目標**: 構建具備自我成長能力的 5 層式代理決策系統，從「查詢工具」進化為「智慧顧問」。

- [ ] **Task 5.1: 5-Layer RAG 架構實作**
    - **描述**: 實作 Hybrid (L1), Corrective (L2), Agentic (L3), Growing (L4), Pattern (L5) 五層架構。
    - **ADK 重點**: 讓 Agent 具備 "Learning by Doing" 能力，記錄決策推理過程 (Chain-of-Thought)。
- [ ] **Task 5.2: 決策 DNA 與模式識別**
    - **描述**: 分析 L4 累積的決策數據，識別跨企業的成功模式 (L5)，提供主動式策略建議。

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

**文件狀態**: Draft v1.0
**建立日期**: 2025-11-26

```

---

<a id="file-platform_architecture-md"></a>
# File: PLATFORM_ARCHITECTURE.md

```markdown
# CarbonPath 永續揭露平台 - 完整架構文件

> **設計理念**: 以「完成範圍報告書」為核心，透過多階段流程與專門 AI Agent 協作，協助企業完成各類永續揭露要求。

---

## 🏗️ 平台架構總覽

### 核心設計原則
1. **模組化設計**: 每個模組獨立運作，但共享公司基礎資料
2.本文檔詳細描述 **NetZeroPath** 平台的技術架構、模組劃分以及 AI Agent 的協作模式。負責引導與內容生成
3. **報告導向**: 所有模組以產出完整、合規的報告書為最終目標
4. **漸進式完成**: 模組間存在邏輯依賴關係，引導用戶循序漸進

### 使用者體驗層 (UX Layer) - Workiva Inspired
> **設計目標**: 結合 Workiva 的「清晰簡潔」與 NetZeroPath 的「深度執行力」。

1.  **三階段視圖 (The "Power of 3" View)**:
    *   在進入詳細的 7 步驟之前，先展示高層次的 3 階段循環，降低認知負擔。
    *   **通用模式**: 數據與識別 (Identify) -> 分析與策略 (Analyze) -> 報告與揭露 (Report)。

2.  **查證就緒指數 (Audit Readiness)**:
    *   量化用戶的合規準備程度，提供明確的目標感。
    *   當完成佐證文件上傳、數據源標記後，指數上升。

3.  **Agent 擬人化引導**:
    *   使用 Agent Avatar (頭像) 代表功能模組，強化「AI 團隊」的服務感。
    *   標題採用「行動 + 價值」格式 (例如：「建立排放基線」而非僅「範疇一」)。

---

## 📦 六大核心模組

### **模組 0: 專案管理 (Project Nexus)**
**目標**: 建立與管理公司的基礎資料檔案，作為所有模組的資料來源

#### 階段流程
1. **公司基本資料建立**
   - 公司名稱、產業分類 (SASB)、營收級距
   - 營運地區、員工數、組織架構
   
2. **業務資訊收集**
   - 產品線/服務項目
   - 價值鏈階段 (上游/直接營運/下游)
   - 主要供應商與客戶類型

3. **永續現況盤點**
   - 現有 ESG 報告書/認證
   - 溫室氣體盤查狀況
   - 永續目標與承諾

#### 負責 Agent
- **AIWebsiteAnalyzer**: 自動分析官網與上傳文件，提取企業資訊
- **ProfileManager**: 管理公司檔案的 CRUD 操作與版本控制

#### 輸出成果
- 結構化的公司檔案 (JSON)
- 自動填入各模組的初始資料

#### 核心數據模型 (CoreDataModel)
> **目的**: 支援 GRI/SASB/TCFD 跨準則揭露的基礎數據中台。
- **組織資訊**: 營收、資本額、總部位置 (供 GRI 2-1, 201 使用)
- **人力資源**: 員工總數 (按性別/地區/合約)、新進/離職數 (供 GRI 2-7, 401, 403, 404, 405 使用)
- **營運據點**: 廠區列表、經緯度、面積 (供 GRI 303, 304, 413 使用)
- **價值鏈**: 主要供應商與客戶名單 (供 GRI 2-6, 204, 308, 414 使用)

#### 專案記憶與時間軸 (Project Memory & Timeline) [NEW]
> **目的**: 提升跨模組資訊的可讀性與連貫性，自動記錄關鍵活動，打造「企業永續履歷」。

**1. 核心組件**:
- **ProjectMemory Service**: 
    - 集中式資料存儲，記錄所有模組的關鍵產出 (Key Outputs)。
    - 支援跨模組查詢 (e.g., TCFD 模組可查詢碳管理模組的盤查結果)。
- **Activity Log (活動日誌)**:
    - 自動記錄用戶操作與 Agent 產出 (e.g., "完成範疇一盤查", "識別 5 項氣候風險")。
    - 支援標籤系統 (Tags) 與重要性分級。
- **Project Timeline (動態時間軸)**:
    - UI 元件，以時間序呈現企業的永續旅程。
    - 整合 `lucide-react` 圖示，提供直觀的視覺反饋。
- **Module Summaries (模組摘要)**:
    - 在專案首頁 (Dashboard) 顯示各模組的即時狀態。
    - 包含：碳排總量、ESG 報告進度、TCFD 高風險項目數、AI 學習等級。

**2. 數據流向**:
```mermaid
graph LR
    A[碳管理模組] -->|Log Activity| M(Project Memory)
    B[TCFD 模組] -->|Log Activity| M
    C[ESG 報告模組] -->|Log Activity| M
    M -->|Render| D[Project Timeline]
    M -->|Render| E[Summary Cards]
```

---

### **模組 1: 碳管理 (Carbon Management)**
**前置條件**: 需先完成模組 0 的公司基本資料設定
**目標**: 完成組織型與產品型碳管理的完整循環，從盤查到中和

> **核心基礎**: 大部分進階模組 (如減量、中和) 皆需先完成「碳盤查」方可解鎖。

#### 子模組 1.1: 碳盤查 (Carbon Inventory)
**標準選擇**: ISO 14064-1:2018 或 GHG Protocol Corporate Standard

> **雙軌制設計**: 用戶需在專案開始時選擇盤查標準，兩者在範疇三的處理方式有顯著差異。

##### 子模組 1.1.1: 範疇一 & 二盤查
**適用標準**: ISO 14064-1 或 GHG Protocol (兩者差異不大，共用流程)

**階段流程**:
1. **組織邊界設定**
   - 營運控制法 / 財務控制法 / 股權比例法
   - 報告期間與基準年設定
   
2. **範疇一排放源鑑別與量化**
   - 固定燃燒源 (鍋爐、加熱爐)
   - 移動燃燒源 (公務車、堆高機)
   - 製程排放 (化學反應)
   - 逸散排放 (冷媒洩漏)
   
3. **範疇二排放源鑑別與量化**
   - 外購電力 (市場基礎法 vs 地點基礎法)
   - 外購蒸汽、熱能、冷能
   
4. **排放強度計算**
   - tCO2e / 營收
   - tCO2e / 員工數
   - tCO2e / 產量

**負責 Agent**: `InventoryAgent`, `EmissionCalculator`

**輸出成果**: 範疇一 & 二盤查報告

---

##### 子模組 1.1.2: 範疇三盤查 (ISO 14064-1 路徑) 🚧 制作中
**適用標準**: ISO 14064-1:2018

**核心特色**:
- ✅ **重大性評估**: 必須進行，可排除非重大類別
- ✅ **類別數量**: 3-6 個類別 (彈性選擇)
- ✅ **排除說明**: 需文件化排除理由

**階段流程**:
1. **重大性評估**
   - 評估方法: 影響程度 × 數據可得性
   - 評估矩陣繪製
   - 納入/排除決策
   
2. **類別篩選** (選擇 3-6 個)
   - 上游類別 (採購、資本財、能源相關)
   - 下游類別 (運輸、使用、廢棄)
   - 其他類別 (員工通勤、商務旅行)
   
3. **納入類別量化**
   - 活動數據收集
   - 排放係數選擇
   - 排放量計算
   
4. **排除類別說明**
   - 排除理由文件化
   - 未來納入計畫

**負責 Agent**: `Scope3Agent_ISO`, `MaterialityAssessor`

**輸出成果**: 範疇三盤查報告 (ISO 14064-1 格式)

---

##### 子模組 1.1.3: 範疇三盤查 (GHG Protocol 路徑) 🚧 制作中
**適用標準**: GHG Protocol Scope 3 Standard

**核心特色**:
- ✅ **15 個類別全部完成**: 不允許排除
- ✅ **詳細計算指引**: 每個類別都有專門工具
- ✅ **數據品質分級**: Tier 1/2/3

**階段流程**:
1. **15 個類別逐一量化**
   - 類別 1: 採購商品與服務
   - 類別 2: 資本財
   - 類別 3: 燃料與能源相關活動
   - 類別 4: 上游運輸與配送
   - 類別 5: 營運產生的廢棄物
   - 類別 6: 商務旅行
   - 類別 7: 員工通勤
   - 類別 8: 上游租賃資產
   - 類別 9: 下游運輸與配送
   - 類別 10: 售出產品加工
   - 類別 11: 售出產品使用
   - 類別 12: 售出產品最終處理
   - 類別 13: 下游租賃資產
   - 類別 14: 加盟
   - 類別 15: 投資
   
2. **數據品質評估**
   - Tier 1: 供應商特定數據
   - Tier 2: 次級數據 (產業平均)
   - Tier 3: 支出基礎估算
   
3. **熱點分析**
   - 識別高排放類別
   - 減量機會評估

**負責 Agent**: `Scope3Agent_GHG`, `DataQualityAssessor`

**輸出成果**: 範疇三盤查報告 (GHG Protocol 格式)

---

##### 子模組 1.1.4: 第三方查證 (僅 ISO 14064-1) 🚧 制作中
**適用標準**: ISO 14064-3:2019

**前置條件**: 必須選擇 ISO 14064-1 路徑

**階段流程**:
1. **查證準備**
   - 證據文件整理
   - 數據追溯性建立
   - 內部查核
   
2. **查證執行**
   - 查證範圍確認 (Scope 1, 2, 3)
   - 查證等級選擇 (合理保證 vs 有限保證)
   - 查證機構執行查證
   
3. **查證報告取得**
   - 查證聲明書
   - 不符合項改善
   - 查證意見回應

**負責 Agent**: `VerificationPrep`, `ComplianceChecker`

**輸出成果**: 第三方查證聲明書

**備註**: 此為所有碳管理模組的前置條件。

---

#### 子模組 1.2: 產品碳足跡 (Carbon Footprint)
**標準**: ISO 14067:2018

##### 階段流程
1. **生命週期盤查 (LCI)**
   - 原料取得階段
   - 製造生產階段
   - 配送銷售階段
   - 使用與廢棄階段 (若適用)

2. **衝擊評估 (LCIA)**
   - 碳足跡計算
   - 熱點分析

3. **減量方案規劃**
   - 減量潛力評估
   - 成本效益分析

##### 負責 Agent
- **ProductLCAAgent**: 引導生命週期評估流程
- **HotspotAnalyzer**: 識別碳排放熱點
- **ReductionPlanner**: 建議減量方案

##### 輸出成果
- ISO 14067 產品碳足跡報告書
- 碳足跡標籤申請文件

---

#### 子模組 1.c: SBTi 科學基礎減量目標

##### 階段流程
1. **基準年設定**
   - 選擇基準年 (建議近 3 年內)
   - 確認基準年排放數據完整性

2. **目標設定方法選擇**
   - 絕對減量法 (Absolute Contraction)
   - 部門脫碳法 (SDA)
   - 經濟強度法 / 實體強度法

3. **野心等級選擇**
   - 1.5°C 路徑 (Scope 1+2: 4.2%/年)
   - 遠低於 2°C 路徑
   - Net-Zero 目標 (2050)

4. **目標計算與驗證**
   - Scope 1+2 目標計算
   - Scope 3 目標計算 (若 >40% 總排放)
   - SBTi 提交文件準備

##### 負責 Agent
- **SBTiArchitect**: 引導目標設定流程
- **TargetCalculator**: 計算符合 SBTi 的減量目標
- **ValidationPrep**: 準備 SBTi 驗證文件

##### 輸出成果
- SBTi 目標承諾書
- 目標驗證提交文件
- 年度進度追蹤儀表板

---

#### 子模組 1.d: 碳減量 (ISO 14064-2) & 減碳方法學

##### 階段流程
1. **減量專案規劃**
   - 專案邊界設定
   - 基線情境設定
   - 額外性證明

2. **方法學選擇**
   - 適用方法學篩選 (CDM/VCS/Gold Standard)
   - 監測計畫設計

3. **減量量化**
   - 實際減量計算
   - 不確定性評估

4. **查證與註冊**
   - 減量查證報告
   - 碳權註冊申請

##### 負責 Agent
- **ProjectDesigner**: 設計減量專案
- **MethodologyMatcher**: 匹配適用方法學
- **CreditCalculator**: 計算可註冊碳權量

##### 輸出成果
- ISO 14064-2 減量專案報告書
- 碳權註冊文件 (PDD)

---

#### 子模組 1.e: 碳中和 (ISO 14068)

##### 階段流程
1. **碳中和承諾**
   - 宣告範疇 (組織/產品/活動)
   - 目標年設定

2. **減量優先**
   - 減量計畫執行
   - 減量績效證明

3. **剩餘排放抵換**
   - 高品質碳權選擇 (VCS/Gold Standard)
   - 碳權註銷證明

4. **碳中和宣告**
   - 第三方查證
   - 碳中和聲明書

##### 負責 Agent
- **NeutralityPlanner**: 規劃碳中和路徑
- **OffsetAdvisor**: 建議碳權抵換策略
- **DeclarationGenerator**: 生成碳中和宣告

##### 輸出成果
- ISO 14068-1 碳中和聲明書
- 碳權註銷證明文件

---

#### 子模組 1.f: 碳費申報

##### 階段流程
1. **應繳對象判定**
   - 排放量門檻確認
   - 行業別判定

2. **碳費計算**
   - 應繳排放量計算
   - 費率適用判定
   - 優惠減免評估

3. **申報文件準備**
   - 排放數據彙整
   - 佐證文件準備

4. **繳費與追蹤**
   - 繳費證明
   - 年度追蹤

##### 負責 Agent
- **CarbonFeeCalculator**: 計算應繳碳費
- **ComplianceChecker**: 檢查合規性
- **FilingAssistant**: 協助申報流程

##### 輸出成果
- 碳費申報表
- 繳費證明文件

---

#### 子模組 1.g: CBAM (碳邊境調整機制)

##### 階段流程
1. **適用性評估**
   - 產品類別判定 (鋼鐵/水泥/鋁/肥料/電力/氫)
   - 出口歐盟數量確認

2. **內含碳排放計算**
   - 直接排放 (製程)
   - 間接排放 (電力)
   - 前驅物排放

3. **CBAM 報告編製**
   - 排放數據彙整
   - 查證要求符合

4. **憑證購買規劃**
   - 應購憑證量計算
   - 成本影響評估

##### 負責 Agent
- **CBAMEligibilityChecker**: 判定適用性
- **EmbeddedEmissionCalculator**: 計算內含碳排
- **CertificatePlanner**: 規劃憑證購買

##### 輸出成果
- CBAM 季度報告
- 內含碳排放計算書

---

### **模組 2: ESG 報告書 (ESG Report)**
**目標**: 完成符合 GRI 標準的完整 ESG 永續報告書

#### 階段流程

##### 階段 1: 重大議題鑑別 (Materiality Assessment)
1. **利害關係人識別**
   - 內部利害關係人 (員工/股東/管理層)
   - 外部利害關係人 (客戶/供應商/社區/政府)

2. **議題庫建立**
   - GRI 通用準則議題
   - 產業特定議題 (SASB)
   - 新興議題 (氣候變遷/人權/循環經濟)

3. **雙重重大性評估**
   - 財務重大性 (對企業的影響)
   - 衝擊重大性 (企業對社會/環境的影響)

4. **重大議題矩陣**
   - 利害關係人問卷調查
   - 內部評估會議
   - 重大性矩陣繪製

> 詳見: [重大主題揭露_完整文檔.md](./重大主題揭露_完整文檔.md)

##### 階段 2: E (環境) 章節撰寫
1. **能源管理**
   - 能源使用統計
   - 再生能源比例
   - 能源效率提升措施
   - > 詳見: [能源管理_完整文檔.md](./能源管理_完整文檔.md)

2. **水資源管理**
   - 用水量統計
   - 水資源風險評估
   - 節水措施
   - > 詳見: [水資源管理_完整文檔.md](./水資源管理_完整文檔.md)

3. **廢棄物管理**
   - 廢棄物產生量
   - 回收再利用率
   - 循環經濟實踐
   - > 詳見: [廢棄物管理_完整文檔.md](./廢棄物管理_完整文檔.md)

4. **生物多樣性**
   - 營運據點生態影響
   - 保育措施
   - > 詳見: [生物多樣性_完整文檔.md](./生物多樣性_完整文檔.md)

##### 階段 3: S (社會) 章節撰寫
1. **幸福職場與人才發展** (GRI 401/402/403/404/405)
   - 員工結構與福利
   - 職業安全衛生
   - 教育訓練與職涯發展
   - 多元化與平等機會
   - > 詳見: [幸福職場_完整文檔.md](./幸福職場_完整文檔.md)

2. **人權保障**
   - 人權盡職調查
   - 申訴機制
   - > 詳見: [人權保障_完整文檔.md](./人權保障_完整文檔.md)

3. **社會參與**
   - 社區投資
   - 公益活動
   - > 詳見: [社區參與_完整文檔.md](./社區參與_完整文檔.md)

4. **產品責任** (新增)
   - 客戶健康與安全
   - 行銷溝通
   - > 詳見: [產品責任_完整文檔.md](./產品責任_完整文檔.md)

##### 階段 4: G (治理) 章節撰寫
1. **公司治理與誠信經營** (GRI 2/205/206)
   - 董事會組成與運作
   - 薪酬政策
   - 永續治理架構
   - 反貪腐與反競爭行為
   - > 詳見: [公司治理_完整文檔.md](./公司治理_完整文檔.md)

2. **供應鏈管理** (新增)
   - 供應商篩選
   - 供應鏈衝擊評估
   - > 詳見: [供應鏈管理_完整文檔.md](./供應鏈管理_完整文檔.md)

3. **經濟績效** (新增)
   - 直接經濟價值產生與分配
   - 稅務治理
   - > 詳見: [經濟績效與稅務_完整文檔.md](./經濟績效與稅務_完整文檔.md)

##### 階段 5: 報告書格式與績效追蹤
1. **報告書編製**
   - 組織概況與邊界
   - 永續策略聲明
   - 利害關係人議合

2. **KPI 設定與追蹤**
   - 短中長期目標設定
   - 數據收集與儀表板
   - 佐證文件管理 (ISO/憑證)

3. **第三方確信** (新增)
   - AA1000 當責性原則驗證
   - ISAE 3000 確信程序
   - 確信準備包 (Assurance Pack)
   - > 詳見: [永續績效管理_完整文檔.md](./永續績效管理_完整文檔.md)
   - > 詳見: [報告總覽與策略_完整文檔.md](./報告總覽與策略_完整文檔.md)

4. **視覺設計**
   - 封面設計
   - 圖表製作
   - 版面編排

#### 負責 Agent
- **MaterialityAgent**: 引導重大性評估流程
- **EnvironmentalAgent**: 協助環境章節內容生成
- **SocialAgent**: 協助社會章節內容生成
- **GovernanceAgent**: 協助治理章節內容生成
- **ReportDesigner**: 整合所有章節並優化格式
- **KPIArchitect**: 設計 KPI 體系與追蹤機制

#### 輸出成果
- GRI 標準 ESG 永續報告書 (PDF)
- 重大性評估報告
- KPI 追蹤儀表板
- 第三方確信報告 (若完成確信)

---

### **模組 3: SASB + IFRS S1 (永續揭露準則)**
**前置條件**: 需先完成 ESG 報告書與 SASB 產業分類
**目標**: 產出符合 IFRS S1 的永續相關財務資訊揭露

#### 階段流程

##### 階段 1: SASB 產業分類與議題對應
1. **產業分類確認**
   - 11 大部門 77 個產業分類
   - 主要產業與次要產業判定

2. **SASB 議題清單**
   - 該產業的重大永續議題
   - 揭露主題與會計指標

3. **現有資料盤點**
   - ESG 報告書資料對應
   - 缺口分析

##### 階段 2: IFRS S1 四大支柱內容準備
1. **治理 (Governance)**
   - 董事會監督機制
   - 管理階層角色

2. **策略 (Strategy)**
   - 永續相關風險與機會
   - 商業模式影響
   - 財務影響評估

3. **風險管理 (Risk Management)**
   - 永續風險識別流程
   - 風險評估與優先排序
   - 整合至企業風險管理

4. **指標與目標 (Metrics & Targets)**
   - SASB 產業指標
   - 自訂關鍵指標
   - 目標設定與進度

##### 階段 3: 財務連結分析
1. **財務報表影響**
   - 資產負債表影響
   - 損益表影響
   - 現金流量表影響

2. **財務規劃整合**
   - 資本支出計畫
   - 營運成本影響
   - 收入機會評估

##### 階段 4: 報告編製與審閱
1. **IFRS S1 報告草稿**
   - 四大支柱內容整合
   - SASB 指標表格

2. **內部審閱**
   - 財務部門審閱
   - 法務合規審查

3. **外部確信 (可選)**
   - 有限確信 / 合理確信

#### 負責 Agent
- **SASBClassifier**: 自動判定 SASB 產業分類
- **S1StrategyAgent**: 協助策略章節撰寫
- **FinancialLinkageAgent**: 分析永續議題的財務影響
- **S1ReportGenerator**: 整合生成 IFRS S1 報告

#### 輸出成果
- IFRS S1 永續相關財務資訊揭露報告
- SASB 產業指標對照表
- 財務影響分析報告

---

### **模組 4: TCFD + IFRS S2 (氣候相關財務揭露)**
**前置條件**: 獨立模組，可直接使用
**目標**: 產出符合 TCFD 與 IFRS S2 的氣候相關財務揭露報告

#### 子模組 4.a: TCFD 氣候揭露 (已完成 ✅)

##### 階段流程 (7 Steps)

**Step 1: 公司概況與治理 (Company Profile & Governance)**
1. **基本資料收集**
   - 產業分類、營收級距、營運地區
   - 價值鏈階段 (上游/營運/下游)
   - 時間範疇定義 (短/中/長期)

2. **治理架構設定**
   - 董事會監督機制
   - 管理層氣候職責
   - 報告頻率

3. **進階資訊 (可選)**
   - 業務描述 (產品線、客戶)
   - 官網連結
   - 文件上傳 (PDF 自動解析)

**Step 2: 風險與機會識別 (Risk & Opportunity Identification)**
1. **AI 風險來源分析**
   - 根據產業與地區自動分析潛在風險來源
   - 整合上傳文件內容進行客製化分析

2. **動態風險庫生成**
   - 轉型風險 (政策、市場、技術、聲譽)
   - 實體風險 (急性、慢性)
   - 氣候機會 (5 大類別)

3. **用戶選擇與自訂**
   - 從 AI 生成清單中選擇相關項目
   - 支援自訂風險/機會

**Step 3: 風險評估與資產映射 (Risk Assessment & Asset Mapping)**
1. **風險矩陣評估**
   - 可能性 (Likelihood) 評分 (1-5)
   - 衝擊程度 (Impact) 評分 (1-5)
   - 動態閾值調整

2. **資產映射 (Asset Mapping)**
   - AI 建議受影響的具體資產
   - 產品線、工廠、供應商三層級
   - 定性說明風險-資產關聯

3. **高優先級篩選**
   - 自動識別超過閾值的高風險項目
   - 鎖定閾值以進入下一階段

**Step 4: 情境分析 (Scenario Analysis)**
1. **情境設定**
   - 1.5°C 路徑 (積極減碳)
   - >2.7°C 路徑 (高排放)
   - 自訂情境

2. **AI 情境模擬**
   - 針對每個高優先級風險/機會
   - 模擬不同情境下的營運衝擊
   - 財務影響評估 (定性)
   - 策略應對建議

3. **情境比較**
   - 跨情境差異分析
   - 韌性評估

**Step 5: 策略與指標 (Strategy & Metrics)**
1. **應對策略制定**
   - 針對每個風險/機會設計策略
   - 策略類型分類 (減緩/調適/轉型)
   - 時間範疇分配
   - 財務影響估算

2. **KPI 設定**
   - 公司層級 KPI (GHG 排放、能源強度)
   - 資產層級 KPI (AI 自動建議)
   - 基準值與目標值設定
   - 國際認證建議 (ISO 50001, UL 2799 等)

**Step 6: 風險管理流程 (Risk Management Process)**
1. **流程設計**
   - 與 ERM 整合方式
   - 重大性門檻設定
   - 審查頻率

2. **價值鏈分析**
   - 上游風險識別
   - 下游風險識別
   - 集中度風險評估

**Step 7: 報告生成與優化 (Report Generation)**
1. **報告草稿生成**
   - 整合 Step 1-6 所有數據
   - 自動生成 TCFD 四大支柱內容

2. **AI 總編輯優化**
   - 邏輯連貫性檢查
   - 內容深度擴寫
   - 專業語氣提升
   - 合規性確認

3. **報告輸出**
   - HTML 預覽
   - PDF 下載
   - 導出至 IFRS S2 模組

##### 負責 Agent (7 個)
- **ConsultantAgent (首席顧問)**: 全程引導、解釋步驟、收集定性資訊
- **GovernanceAgent (治理專家)**: 建議治理架構 (Step 1)
- **RiskManagementAgent (風控專家)**: 設計風險管理流程 (Step 6)
- **RiskAssetMappingAgent (資產映射師)**: 分析風險-資產關聯 (Step 3)
- **ScenarioAgent (情境模擬師)**: 模擬氣候情境影響 (Step 4)
- **MetricsAgent (指標數據師)**: 建議 KPI 與目標 (Step 5)
- **ReportRefinerAgent (總編輯)**: 優化報告至企業級水準 (Step 7)

##### 輸出成果
- TCFD 氣候相關財務揭露報告 (HTML/PDF)
- 風險矩陣與優先級清單
- 情境分析報告
- KPI 追蹤表

---

#### 子模組 4.b: IFRS S2 財務量化 (已完成 ✅)

##### 階段流程 (7 Steps)

**Step 1: 導入 TCFD 數據**
1. **數據導入**
   - 從 TCFD 模組導入已識別的高優先級風險
   - 載入資產映射關係
   - 載入公司基本資料

2. **風險選擇**
   - 選擇需要進行財務量化的風險/機會
   - 支援部分選擇或全選

**Step 2: 資產財務數據收集**
1. **AI 需求分析**
   - 針對每個受影響資產
   - AI 自動分析需要收集的財務數據欄位
   - 區分必要 (High) 與可選 (Medium/Low) 欄位

2. **動態表單生成**
   - 根據 AI 分析結果生成客製化表單
   - 提供建議值與單位
   - 一鍵套用 AI 建議值

3. **數據輸入**
   - 每日營收、資產價值、保險覆蓋等
   - 支援手動調整

**Step 3: 財務影響量化**
1. **AI 影響計算**
   - 彙總資產財務數據
   - 計算每個風險的財務衝擊
   - 分期影響 (當期/短期/中期/長期)
   - 三種情境 (樂觀/基準/悲觀)

2. **計算邏輯透明化**
   - 顯示 AI 計算公式
   - 列出關鍵假設
   - 提供詳細推理說明

3. **互動式編輯與驗證**
   - 用戶可調整假設與數值
   - AI 自動驗證調整的合理性
   - 提供即時反饋

**Step 4: 策略成本估算**
1. **AI 策略建議**
   - 針對每個風險建議應對策略
   - 估算一次性成本與年度成本
   - 實施期間與預期效益

2. **策略編輯與驗證**
   - 用戶可調整策略內容
   - AI 驗證成本效益合理性
   - 減緩效益百分比設定

**Step 5: 淨影響計算**
1. **策略前後比較**
   - 原始風險影響 (Step 3)
   - 策略減緩效果
   - 淨影響 = 原始影響 × (1 - 減緩比例)

2. **成本效益分析**
   - 策略投入成本
   - 避免損失金額
   - ROI 計算

**Step 6: 價值鏈影響分析**
1. **上游影響**
   - 供應鏈中斷風險
   - 原料成本波動
   - 集中度風險

2. **下游影響**
   - 市場需求變化
   - 產品競爭力
   - 配送成本

3. **AI 驗證與編輯**
   - 驗證影響描述合理性
   - 嚴重程度評估

**Step 7: IFRS S2 報告生成**
1. **財務報表整合**
   - 資產負債表影響
   - 損益表影響
   - 現金流量表影響

2. **報告編製**
   - 整合所有量化數據
   - 生成符合 IFRS S2 的結構化報告
   - 包含假設說明與不確定性分析

##### 負責 Agent (4 個)
- **FinancialImpactAgent (S2 財務量化專家)**: 計算財務影響 (Step 2-3)
- **StrategyCostAgent (策略成本精算師)**: 估算策略成本 (Step 4)
- **ValueChainAgent (S2 價值鏈專家)**: 分析價值鏈影響 (Step 6)
- **ReportGeneratorAgent (S2 報告生成器)**: 生成 IFRS S2 報告 (Step 7)

##### 輸出成果
- IFRS S2 氣候相關財務揭露報告
- 財務影響量化模型
- 策略成本效益分析表
- 價值鏈風險分析報告

---

### **模組 5: AI 教學 (AI Learning)** (已完成 ✅)
**目標**: 提供客製化的 ESG/永續知識學習路徑

#### 階段流程

##### 階段 1: 學習旅程啟動
1. **用戶背景分析**
   - 產業別 (從 Project Nexus 自動帶入)
   - 職位角色
   - 現有知識水平

2. **初始課程規劃**
   - `CurriculumArchitect` 根據用戶背景規劃第一單元
   - 設定學習目標與重點領域

##### 階段 2: 動態內容生成
1. **Notion 風格教學內容**
   - `ContentProductionTeam` 生成結構化 Markdown 內容
   - 使用 emoji、粗體、清晰標題
   - 引言、核心概念、關鍵要點

2. **Mermaid 圖表**
   - 自動生成流程圖、概念圖
   - 視覺化複雜概念

3. **情境式問答**
   - 每單元包含一個情境題
   - 單選或多選題型
   - 每個選項附詳細解釋

##### 階段 3: 互動式學習
1. **問題回答**
   - 用戶選擇答案
   - `AssessmentSpecialist` 分析回答
   - 更新學習標籤 (Tags)

2. **即時助教**
   - `ContentProductionTeam.answerQuestion` 提供即時解答
   - 根據學習進度客製化回答
   - Notion 風格格式

##### 階段 4: 自適應路徑
1. **動態調整**
   - `CurriculumArchitect` 根據答題表現規劃下一單元
   - 識別弱點並補強
   - 調整難度與主題

2. **學習上下文管理**
   - `AgentOrchestrator` 協調所有 Agent
   - 維護完整學習歷史
   - 追蹤已完成單元與標籤

##### 階段 5: 學習成效評估
1. **進度追蹤**
   - 完成單元數
   - 答題正確率
   - 學習時間

2. **能力標籤系統**
   - 掌握主題標記
   - 弱點識別
   - 個人化建議

#### 負責 Agent (4 個)
- **AgentOrchestrator (教學指揮官)**: 協調所有教學 Agent，管理學習上下文
- **CurriculumArchitect (課程架構師)**: 根據用戶背景與進度，動態規劃下一單元的學習主題
- **ContentProductionTeam (內容製作團隊)**: 生成 Notion 風格教學內容、Mermaid 圖表與情境題，並提供即時助教服務
- **AssessmentSpecialist (評量專家)**: 分析用戶的回答，評估理解度並更新學習標籤 (Tags)

#### 技術特色
- **Multi-Agent 協作**: 4 個 Agent 分工合作，模擬真實教學團隊
- **Context-Aware**: 所有 Agent 共享 `LearningContext`，確保教學連貫性
- **Dynamic Content**: 內容根據產業與進度動態生成，非靜態課程
- **Scenario-Based**: 使用情境題而非死記硬背，提升實務應用能力

#### 輸出成果
- 個人化學習儀表板
- 完課證書 (未來功能)
- 能力評估報告 (未來功能)

---

## 🤖 全域 Agent 架構

### GlobalConsultantAgent (全域顧問助理)
**職責**: 跨模組的對話引導、上下文管理與動態組裝

**功能**:
1.  **重大性驅動組裝 (Materiality-Driven Orchestration)**:
    *   依據 M2.17 重大主題揭露的結果，動態決定報告書章節。
    *   例如：若「水資源」非重大主題 -> 自動將 M2.2 切換為「簡要模式」。
2.  **跨模組導航**: 引導用戶在不同模組間切換 (如從 TCFD 導向 GRI 201)。

### 跨準則數據映射 (Cross-Standard Data Mapping)
> **目的**: 實現「一次輸入，多處揭露」，自動同步不同準則間的相同數據。

*   **氣候數據映射 (Climate Data Map)**:
    *   `GRI 305-1 (Scope 1)` <==> `TCFD Metrics (Scope 1)` <==> `ISO 14064-1`
    *   `GRI 201-2 (財務衝擊)` <==> `TCFD Strategy (財務影響)`
*   **人力數據映射 (Human Capital Map)**:
    *   `GRI 403-9 (工傷率)` <==> `SASB (工安指標)`
- 理解用戶當前所在模組與階段
- 提供跨模組的建議 (例如: "您的 ESG 報告已完成,建議進行 SASB 對應")
- 主動洞察 (Proactive Insights)
- 對話歷史管理

**服務範圍**: 所有 6 個模組

---

## 📊 模組間依賴關係

```mermaid
graph TD
    A[專案管理] --> B[碳管理]
    A --> C[ESG 報告書]
    B --> D[TCFD]
    C --> E[SASB + IFRS S1]
    D --> F[IFRS S2]
    A --> G[AI 教學]
    
    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#e8f5e9
    style D fill:#fce4ec
    style E fill:#f3e5f5
    style F fill:#fff9c4
    style G fill:#e0f2f1
```

### 建議完成順序
1. **專案管理** (必須最先完成)
2. **碳管理** → 為 TCFD 提供排放數據
3. **ESG 報告書** → 為 SASB 提供基礎資料
4. **TCFD** → 為 IFRS S2 提供質化分析
5. **SASB + IFRS S1** (需 ESG 完成)
6. **IFRS S2** (需 TCFD 完成)
7. **AI 教學** (隨時可用)

---

## 🎯 報告書輸出總覽

| 模組 | 主要輸出報告 | 國際標準 |
|------|------------|---------|
| 碳管理 - 盤查 | 溫室氣體盤查報告書 | ISO 14064-1 |
| 碳管理 - 足跡 | 產品碳足跡報告書 | ISO 14067 |
| 碳管理 - SBTi | SBTi 目標承諾書 | SBTi 標準 |
| 碳管理 - 減量 | 減量專案報告書 | ISO 14064-2 |
| 碳管理 - 中和 | 碳中和聲明書 | PAS 2060 / ISO 14068 |
| 碳管理 - 碳費 | 碳費申報表 | 台灣氣候法 |
| 碳管理 - CBAM | CBAM 季度報告 | EU CBAM |
| ESG 報告書 | ESG 永續報告書 | GRI 標準 |
| SASB + IFRS S1 | 永續相關財務資訊揭露 | IFRS S1 |
| TCFD + IFRS S2 | 氣候相關財務揭露 | TCFD / IFRS S2 |

---

## 📝 技術實作建議

### 資料庫架構
```
projects/
├── {projectId}/
│   ├── profile.json          (專案管理)
│   ├── carbon/
│   │   ├── inventory.json
│   │   ├── footprint.json
│   │   ├── sbti.json
│   │   └── ...
│   ├── esg/
│   │   ├── materiality.json
│   │   ├── environmental.json
│   │   └── ...
│   ├── tcfd/
│   │   ├── governance.json
│   │   ├── scenarios.json
│   │   └── ...
│   └── reports/
│       ├── esg_report.pdf
│       ├── tcfd_report.pdf
│       └── ...
```

### Agent Service 架構
```
services/
├── GlobalConsultantAgent.ts    (全域)
├── ProfileManagementService.ts (模組 0)
├── CarbonAgentService.ts       (模組 1)
├── ESGAgentService.ts          (模組 2)
├── SASBAgentService.ts         (模組 3)
├── TCFDAgentService.ts         (模組 4)
├── IFRSS2AgentService.ts       (模組 4)
└── AILearningService.ts        (模組 5)
```

---

## 🚀 開發優先順序建議

### Phase 1: 核心基礎 (已完成 ✅)
- ✅ 專案管理 (Project Nexus)
- ✅ TCFD 模組 (7 Steps 完整流程)
- ✅ IFRS S2 模組 (7 Steps 財務量化)
- ✅ AI 教學模組 (Multi-Agent 架構)
- ✅ Global Consultant Agent (跨模組對話助理)

### Phase 2: 碳管理擴充 (進行中 🔄)
- 🔄 碳盤查 (範疇一、二、三) - UI 已完成，Agent 待實作
- ⏳ 碳足跡 - 規劃中
- ⏳ SBTi - UI 已完成，Agent 待實作

### Phase 3: ESG 與合規 (待開發 ⏳)
- ⏳ ESG 報告書
- ⏳ SASB + IFRS S1

### Phase 4: 碳管理進階 (待開發 ⏳)
- ⏳ 碳減量
- ⏳ 碳中和
- ⏳ 碳費/CBAM

---

**文件版本**: v1.0  
**最後更新**: 2025-11-26  
**維護者**:# NetZeroPath 平台架構 (Platform Architecture)am
### **模組 5: AI 永續學習中心 (AI Learning Center)**
**目標**: 提供企業內部 ESG 教育訓練，並透過互動式學習累積企業專屬知識庫 (Growing RAG)

#### 核心架構: 5-Layer Growing Agentic RAG
> **設計理念**: 從靜態知識檢索進化為動態決策輔助，系統隨著用戶的使用而越來越聰明。

1.  **L1: Hybrid RAG (基礎層)**
    *   **功能**: 結合關鍵字與語意搜尋，檢索法規、標準 (GRI/SASB) 等靜態權威文件。
    *   **現狀**: ✅ 已實作 (Mock Vector Store)。

2.  **L2: Corrective RAG (過濾層)**
    *   **功能**: 透過 AI 評估檢索內容的相關性與正確性，過濾幻覺與過時資訊。
    *   **現狀**: ✅ 已整合至 ContentGenerator。

3.  **L3: Agentic RAG (核心層)**
    *   **功能**: 多代理人協作 (Orchestrator, TCFD Agent)，不僅回答問題，還能執行任務 (如生成報告)。
    *   **現狀**: ✅ 已實作 (AgentOrchestrator)。

4.  **L4: Growing RAG (學習層)**
    *   **功能**: 記錄用戶的決策過程 (Decision Process) 與反饋，形成企業專屬的「決策智慧庫」。
    *   **現狀**: 🚧 規劃中 (Phase 5 重點)。

5.  **L5: Pattern RAG (演算法級)**
    *   **功能**: 跨企業分析決策模式，識別最佳實踐 (Best Practices) 與產業趨勢。
    *   **現狀**: 📅 未來規劃。

#### 學習模組功能
1.  **動態背景調查**: 整合 Project Nexus 數據，自動生成客製化問卷。
2.  **適性化課程**: 根據企業 ESG 成熟度推薦學習路徑。
3.  **實戰演練**: 結合模擬情境 (如碳盤查邊界設定) 進行互動式教學。

#### 負責 Agent
- **CurriculumArchitect**: 設計個人化學習路徑
- **TutorAgent**: 進行一對一教學與答疑
- **KnowledgeBaseManager**: 管理 RAG 知識庫索引與更新

---

## 🛠️ 技術架構 (Technical Stack)

### Frontend
- **Framework**: React 18 + Vite + TypeScript
- **UI Library**: Tailwind CSS + Framer Motion
- **State Management**: React Context + Hooks
- **Visualization**: React Flow (流程圖), Recharts (圖表)

### Backend & Services
- **Cloud Platform**: Firebase (Auth, Firestore, Hosting, Functions)
- **AI Model**: Google Gemini Pro 1.5 (via Vertex AI / AI Studio)
- **Vector Database**: Vertex AI Vector Search (規劃中) / Local Vector Store (目前)

### Security
- **Authentication**: Firebase Auth (Email/Password, Google)
- **Data Privacy**: Firestore Security Rules (Row-level security)
- **AI Safety**: PII Redaction, Content Safety Filters

```

---

<a id="file-readme-md"></a>
# File: README.md

```markdown
# NetZeroPath 永續揭露平台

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

#### ✨ 最新功能 (v3.1)
*   **Agent Council (顧問委員會)**: 引入多 Agent 協作架構，模擬真實顧問團隊。
*   **Generative UI (生成式介面)**: AI 動態生成風險情境與策略建議，並提供 "Human-in-the-loop" 修改機制。
*   **Contextual Help (情境式引導)**: 主動式 `ConsultantAgent` 提供欄位級別的填寫建議與評分指導。

#### 子模組 4.b: IFRS S2 財務量化 ✅ 已完成
**7 階段流程**:
1. **導入 TCFD 數據** - 從 TCFD 模組導入高優先級風險
2. **資產財務數據收集** - AI 動態表單生成與數據輸入
3. **財務影響量化** - AI 計算三種情境的財務衝擊
4. **策略成本估算** - AI 策略建議與成本效益分析
5. **淨影響計算** - 策略前後比較與 ROI 計算
6. **價值鏈影響分析** - 上下游影響與集中度風險
7. **IFRS S2 報告生成** - 財務報表整合與結構化報告

**負責 Agent** (4 個): `FinancialImpactAgent`, `StrategyCostAgent`, `ValueChainAgent`, `ReportGeneratorAgent`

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

- [Platform_architecture.md](./Platform_architecture.md) - 完整平台架構文件
- [DESIGN_PHILOSOPHY.md](./DESIGN_PHILOSOPHY.md) - 核心設計哲學
- [FUTURE_ROADMAP.md](./FUTURE_ROADMAP.md) - 未來發展規劃

### 核心模組文檔
- [AI教學模組_完整文檔.md](./AI教學模組_完整文檔.md) - AI 教學模組技術文檔
- [IFRSS2_完整文檔.md](./IFRSS2_完整文檔.md) - IFRS S2 模組技術文檔
- [TCFD_完整文檔.md](./TCFD_完整文檔.md) - TCFD 氣候揭露模組技術文檔

### ESG 報告書模組文檔
#### 策略與重大性
- [報告總覽與策略_完整文檔.md](./報告總覽與策略_完整文檔.md) - 報告書整體策略與架構
- [重大主題揭露_完整文檔.md](./重大主題揭露_完整文檔.md) - 重大性分析與主題鑑別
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

**最後更新**: 2025-11-26  
**版本**: 3.0.0 (Platform Edition)  
**狀態**: 生產就緒 (Production Ready)

Made with ❤️ by the NetZeroPath Team

```

---

<a id="file-模組清單與報告規範-md"></a>
# File: 模組清單與報告規範.md

```markdown
# NetZeroPath 平台 - 模組清單與報告規範

> **設計原則**: 本文檔依據 **「上市櫃公司永續報告書模板及參考範例手冊 (114.11.21 修訂版)」** 之架構編排。確保產出的報告書完全符合台灣證交所與 GRI 標準要求。

**最後更新**: 2025-11-27
**版本**: v3.0 (證交所模板對齊版)

---

## 📖 第一章：關於本報告書 (About this Report)

確立報告的邊界、期間與可信度。

### 1.1 經營者的話 (Message from Management)
*   **模組來源**: M2.0 報告總覽與策略
*   **對應標準**: GRI 2-22

### 1.2 公司概況與報告範疇 (Company Profile & Report Scope)
*   **模組來源**: M2.0 報告總覽與策略
*   **對應標準**: 
    *   GRI 2-1 (組織詳細資訊)
    *   GRI 2-2 (報告實體)
    *   GRI 2-3 (報導期間)
    *   GRI 2-4 (資訊重編)
    *   GRI 2-5 (外部查證)
    *   GRI 2-6 (活動與價值鏈)

---

## 🏛️ 第二章：永續策略與治理 (Sustainability Strategy & Governance)

本章整合策略、重大性分析與公司治理。

### 2.1 永續策略與利害關係人 (Strategy & Stakeholders)
*   **模組來源**: M2.0 報告總覽與策略
*   **對應標準**: 
    *   GRI 2-22 (永續策略聲明)
    *   GRI 2-29 (利害關係人議合)

### 2.2 重大主題分析 (Material Topics)
*   **模組來源**: M2.17 重大主題揭露
*   **對應標準**: 
    *   GRI 3-1 (鑑別流程)
    *   GRI 3-2 (重大主題列表)
    *   GRI 3-3 (重大主題管理方針)

### 2.3 公司治理 (Corporate Governance)
*   **模組來源**: M2.9 公司治理
*   **對應標準**: 
    *   GRI 2-9 ~ 2-21 (治理架構)
    *   GRI 205 (反貪腐)
    *   GRI 206 (反競爭行為)
    *   GRI 415 (公共政策)

### 2.4 風險管理 (Risk Management)
*   **模組來源**: M2.10 風險管理 (待開發) / M4.1 TCFD
*   **對應標準**: GRI 2-12, 2-25

---

## 💰 第三章：經濟績效 (Economic Performance)

### 3.1 經濟績效與稅務 (Economic & Tax)
*   **模組來源**: M2.15 經濟績效與稅務
*   **對應標準**: 
    *   GRI 201 (直接經濟價值)
    *   GRI 202 (市場表現)
    *   GRI 203 (間接經濟衝擊)
    *   GRI 207 (稅務)

---

## 🔗 第四章：價值鏈與產品責任 (Value Chain & Product Responsibility)

### 4.1 供應鏈管理 (Supply Chain Management)
*   **模組來源**: M2.12 供應鏈永續管理
*   **對應標準**: 
    *   GRI 204 (採購實務)
    *   GRI 308 (供應商環境評估)
    *   GRI 414 (供應商社會評估)

### 4.2 產品責任與客戶隱私 (Product Responsibility)
*   **模組來源**: M2.13 產品責任
*   **對應標準**: 
    *   GRI 416 (客戶健康安全)
    *   GRI 417 (行銷與標示)
    *   GRI 418 (客戶隱私)

---

## 👥 第五章：社會共融 (Social Inclusion)

### 5.1 人力資源與幸福職場 (Human Capital)
*   **模組來源**: M2.5 幸福職場
*   **對應標準**: 
    *   GRI 401 (勞雇關係)
    *   GRI 402 (勞資關係)
    *   GRI 404 (教育訓練)
    *   GRI 405 (多元化與平等機會)

### 5.2 職業安全衛生 (Occupational Health & Safety)
*   **模組來源**: M2.5 幸福職場 (職安衛子模組)
*   **對應標準**: GRI 403 (職業安全衛生)

### 5.3 人權保障 (Human Rights)
*   **模組來源**: M2.7 人權保障
*   **對應標準**: GRI 406-412 (反歧視、童工、強迫勞動、原住民權利)

### 5.4 社會參與 (Social Engagement)
*   **模組來源**: M2.8 社區參與
*   **對應標準**: GRI 413 (當地社區)

---

## 🌍 第六章：環境永續 (Environmental Sustainability)

### 6.1 氣候變遷與能源 (Climate & Energy)
*   **模組來源**: M2.16 氣候變遷與能源
*   **對應標準**: 
    *   GRI 302 / GRI 103 (能源)
    *   GRI 305 / GRI 102 (排放)
    *   TCFD 氣候相關財務揭露

### 6.2 水資源管理 (Water Management)
*   **模組來源**: M2.2 水資源管理
*   **對應標準**: GRI 303 (水與放流水)

### 6.3 廢棄物與循環經濟 (Waste & Circular Economy)
*   **模組來源**: M2.3 循環經濟與廢棄物
*   **對應標準**: 
    *   GRI 306 (廢棄物)
    *   GRI 301 (物料)

### 6.4 生物多樣性 (Biodiversity)
*   **模組來源**: M2.4 生物多樣性
*   **對應標準**: GRI 304 / GRI 101 (生物多樣性)

---

## 📊 第七章：附錄 (Appendices)

### 7.1 GRI 內容索引表 (GRI Content Index)
> **功能**: 自動彙整全書各模組的揭露項目，生成符合 GRI 要求的索引表。

*   **GRI 1 使用聲明**: (如 "ABC公司已依據 GRI 準則報導...")
*   **GRI 2 一般揭露索引**: 對應第一、二章內容。
*   **GRI 3 重大主題索引**: 對應第二章內容。
*   **特定主題索引 (Topic Standards)**: 
    *   經濟 (200 series): 對應第三、四章。
    *   環境 (300 series): 對應第六章。
    *   社會 (400 series): 對應第五章。

### 7.2 其他索引表
*   **TCFD 索引表**: 對應 M4.1 與 M2.16。
*   **SASB 索引表**: 對應 M3.1。
*   **確信意見書**: 第三方查證聲明。


```

---

<a id="file-rag_knowledge_base-rag_implementation_roadmap-md"></a>
# File: RAG_Knowledge_Base/RAG_Implementation_Roadmap.md

```markdown
# RAG 向量資料庫 - 學習與實作規劃

> **注意**: 本文檔已遷移至 `RAG_Knowledge_Base` 目錄。
> 關於檔案分類與命名規則，請參閱 [RAG_Management_Rules.md](./RAG_Management_Rules.md)。

## 📚 學習目標

掌握如何將 PDF 文件上傳到 Firestore 並轉換為向量資料庫，以支援：
1. **AI 教學模組** - 深度課程內容生成
2. **合法合規模組** - 法規文件查詢
3. **問答機器人** - 智能客服與諮詢

---

## 🎯 核心概念

### 什麼是 RAG (Retrieval-Augmented Generation)？

RAG = **檢索增強生成**

```mermaid
graph LR
    A[用戶問題] --> B[向量化查詢]
    B --> C[向量資料庫搜尋]
    C --> D[檢索相關文件]
    D --> E[組合 Prompt]
    E --> F[LLM 生成答案]
    F --> G[回應用戶]
```

**核心流程**：
1. 將文件切分成小段（Chunks）
2. 每段文字轉換為向量（Embeddings）
3. 儲存向量到資料庫
4. 用戶提問時，將問題也轉換為向量
5. 搜尋最相似的文件段落
6. 將相關段落提供給 LLM 作為上下文
7. LLM 基於這些上下文生成答案

---

## 🔧 技術選型

### 選項 1: Firebase + Vertex AI (推薦)

**優點**：
- ✅ 與現有 Firebase 生態系統整合
- ✅ Google Cloud 原生支援
- ✅ Vertex AI Embeddings API 品質高
- ✅ Firestore 可直接儲存向量（支援向量搜尋）

**架構**：
```
PDF 文件 
  → Cloud Storage (儲存原始檔)
  → Cloud Functions (處理 PDF)
  → 文字提取 (pdfjs-dist)
  → 文字分段 (Chunking)
  → Vertex AI Embeddings API (向量化)
  → Firestore (儲存向量 + Metadata)
```

### 選項 2: Supabase + OpenAI

**優點**：
- ✅ 已有 Supabase 基礎設施
- ✅ pgvector 擴充功能成熟
- ✅ OpenAI Embeddings 易於使用

**架構**：
```
PDF 文件
  → Supabase Storage
  → Edge Function (處理 PDF)
  → OpenAI Embeddings API
  → PostgreSQL + pgvector
```

### 選項 3: Pinecone (專用向量資料庫)

**優點**：
- ✅ 專為向量搜尋優化
- ✅ 高效能、可擴展
- ✅ 簡單易用的 API

**缺點**：
- ❌ 額外的服務成本
- ❌ 需要管理另一個服務

---

## 📖 學習路徑

### 階段 1: 基礎概念 (1-2 天)

**學習資源**：
1. **向量嵌入 (Embeddings) 基礎**
   - [OpenAI Embeddings Guide](https://platform.openai.com/docs/guides/embeddings)
   - [Google Vertex AI Embeddings](https://cloud.google.com/vertex-ai/docs/generative-ai/embeddings/get-text-embeddings)

2. **向量相似度搜尋**
   - 餘弦相似度 (Cosine Similarity)
   - 歐氏距離 (Euclidean Distance)

3. **文件分段策略 (Chunking)**
   - 固定長度分段
   - 語意分段
   - 重疊分段 (Overlapping)

**實作練習**：
```typescript
// 簡單的文字向量化範例
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'embedding-001' });

async function getEmbedding(text: string) {
    const result = await model.embedContent(text);
    return result.embedding.values; // 向量陣列
}
```

### 階段 2: PDF 處理 (2-3 天)

**學習重點**：
1. PDF 文字提取
2. 文件結構分析
3. Metadata 提取

**推薦工具**：
- `pdfjs-dist` (已在專案中)
- `pdf-parse` (Node.js)
- `PyPDF2` (Python，如需要)

**實作範例**：
```typescript
import * as pdfjsLib from 'pdfjs-dist';

async function extractTextFromPDF(pdfUrl: string): Promise<string> {
    const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
            .map((item: any) => item.str)
            .join(' ');
        fullText += pageText + '\n';
    }
    
    return fullText;
}
```

### 階段 3: 向量資料庫實作 (3-5 天)

**選擇方案並實作**：

#### 方案 A: Firestore + Vertex AI

```typescript
// 1. 文字分段
function chunkText(text: string, chunkSize: number = 500): string[] {
    const words = text.split(' ');
    const chunks: string[] = [];
    
    for (let i = 0; i < words.length; i += chunkSize) {
        chunks.push(words.slice(i, i + chunkSize).join(' '));
    }
    
    return chunks;
}

// 2. 向量化並儲存
async function processAndStoreDocument(
    documentId: string,
    text: string,
    metadata: any
) {
    const chunks = chunkText(text);
    
    for (let i = 0; i < chunks.length; i++) {
        const embedding = await getEmbedding(chunks[i]);
        
        await db.collection('document_embeddings').add({
            documentId,
            chunkIndex: i,
            text: chunks[i],
            embedding,
            metadata,
            createdAt: new Date()
        });
    }
}

// 3. 向量搜尋
async function searchSimilarChunks(query: string, topK: number = 5) {
    const queryEmbedding = await getEmbedding(query);
    
    // Firestore 向量搜尋 (需要 Firestore Vector Search)
    const results = await db.collection('document_embeddings')
        .findNearest('embedding', queryEmbedding, {
            limit: topK,
            distanceMeasure: 'COSINE'
        })
        .get();
    
    return results.docs.map(doc => doc.data());
}
```

#### 方案 B: Supabase + pgvector

```typescript
// 1. 啟用 pgvector
// 在 Supabase SQL Editor 執行：
// CREATE EXTENSION vector;

// 2. 建立資料表
/*
CREATE TABLE document_embeddings (
    id BIGSERIAL PRIMARY KEY,
    document_id TEXT,
    chunk_index INTEGER,
    content TEXT,
    embedding vector(768),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX ON document_embeddings 
USING ivfflat (embedding vector_cosine_ops);
*/

// 3. 儲存向量
// ... (略，類似 Firestore 邏輯，改用 SQL Insert)
```

### 階段 4: 整合與優化 (2-3 天)

**重點任務**：
1. 批次處理多個 PDF
2. 進度追蹤
3. 錯誤處理與重試
4. 快取機制
5. 搜尋結果排序優化

---

## 🏗️ 實作架構建議

### 通用 RAG Service 架構

```typescript
// services/rag/RAGService.ts
export class RAGService {
    private embeddingModel: any;
    private vectorStore: any;
    
    // 1. 文件上傳與處理
    async uploadDocument(file: File, metadata: DocumentMetadata): Promise<string> {
        // 上傳到 Storage
        // 提取文字
        // 分段
        // 向量化
        // 儲存
    }
    
    // 2. 向量搜尋
    async search(query: string, filters?: SearchFilters): Promise<SearchResult[]> {
        // 查詢向量化
        // 向量搜尋
        // 結果排序
        // 返回相關文件
    }
    
    // 3. RAG 生成
    async generate(query: string, context: SearchResult[]): Promise<string> {
        // 組合 Prompt
        // 呼叫 LLM
        // 返回答案
    }
}
```

### 應用場景整合

```typescript
// 1. AI 教學模組
class ContentProductionTeam {
    async produceUnit(plan: NextStepPlan, context: LearningContext) {
        // 檢索相關教材
        const relevantDocs = await ragService.search(
            plan.topic,
            { category: 'education', industry: context.userProfile.industry }
        );
        
        // 生成深度內容
        const content = await ragService.generate(
            `Generate detailed content about ${plan.topic}`,
            relevantDocs
        );
    }
}

// 2. 合法合規模組
class ComplianceAssistant {
    async answerComplianceQuestion(question: string) {
        // 檢索相關法規
        const regulations = await ragService.search(
            question,
            { category: 'compliance', type: 'regulation' }
        );
        
        // 生成答案
        return await ragService.generate(question, regulations);
    }
}

// 3. 問答機器人
class ChatBot {
    async chat(message: string, context: ChatContext) {
        // 檢索知識庫
        const knowledge = await ragService.search(
            message,
            { category: context.category }
        );
        
        // 生成回應
        return await ragService.generate(message, knowledge);
    }
}
```

### 階段 5: 動態內容 RAG (進階) 🚀

**概念**: 將平台生成的內容轉化為知識庫 (Knowledge Flywheel)

1. **課程內容向量化**:
   - 將 AI 生成的高品質 `learning_curriculums` 自動轉入向量庫
   - 標註產業、難度、主題 Metadata
   - 用途: 避免重複生成，提供經過驗證的教學內容

2. **情境模擬向量化**:
   - 將用戶的 `learning_progress` 中的問答互動轉為案例
   - 用途: 建立「常見問題集」與「實務案例庫」

3. **企業回饋向量化**:
   - 將 `company_feedbacks` 進行**匿名化處理**
   - 轉入「實務經驗向量庫」
   - 用途: 回答「同業都怎麼做？」或「常見痛點是什麼？」

**架構圖**:
```mermaid
graph TD
    A[AI 生成課程] -->|向量化| B(課程知識庫)
    C[用戶互動] -->|向量化| D(問答知識庫)
    E[企業回饋] -->|匿名化+向量化| F(實務經驗庫)
    G[新用戶提問] --> H{RAG 檢索}
    H --> B & D & F
    H --> I[更精準的實務回答]
```

---

## 📝 實作計畫

### 第 1 週：學習與原型

- [ ] 學習向量嵌入基礎概念
- [ ] 研究 Firestore Vector Search 或 Supabase pgvector
- [ ] 建立簡單的 PDF → 向量 → 搜尋 原型
- [ ] 測試不同的 Chunking 策略

### 第 2 週：核心功能開發

- [ ] 實作 PDF 上傳與處理流程
- [ ] 實作向量化 Pipeline
- [ ] 建立向量資料庫 Schema
- [ ] 實作向量搜尋功能

### 第 3 週：整合與優化

- [ ] 整合到 AI 教學模組
- [ ] 整合到合法合規模組
- [ ] 整合到問答機器人
- [ ] 效能優化與測試

### 第 4 週：內容建置

- [ ] 上傳 ESG 相關 PDF (50+ 文件)
- [ ] 上傳法規文件
- [ ] 上傳產業標準文件
- [ ] 建立 Metadata 分類系統
- [ ] **遵循 [RAG_Management_Rules.md](./RAG_Management_Rules.md) 進行檔案分類與命名**

---

## 💰 成本估算

### Vertex AI Embeddings
- **價格**: $0.025 / 1,000 次呼叫
- **估算**: 100 個 PDF，每個 50 chunks = 5,000 chunks
- **成本**: ~$0.125 (一次性)
- **查詢成本**: $0.025 / 1,000 次查詢

### Firestore Storage
- **儲存**: $0.18 / GB / 月
- **估算**: 5,000 chunks × 1KB = 5MB
- **成本**: 幾乎免費

### 總計
- **初始建置**: < $1
- **每月運營**: < $5 (假設 10,000 次查詢/月)

---

## 🎓 推薦學習資源

### 官方文檔
1. [Firestore Vector Search](https://firebase.google.com/docs/firestore/vector-search)
2. [Vertex AI Embeddings](https://cloud.google.com/vertex-ai/docs/generative-ai/embeddings/get-text-embeddings)
3. [Supabase pgvector](https://supabase.com/docs/guides/ai/vector-columns)

### 教學文章
1. [Building RAG with Firestore](https://firebase.blog/posts/2024/05/firestore-vector-search)
2. [LangChain RAG Tutorial](https://js.langchain.com/docs/use_cases/question_answering/)

### 影片教學
1. [Firebase Vector Search Overview](https://www.youtube.com/watch?v=example)
2. [Building RAG Applications](https://www.youtube.com/watch?v=example)

---

## ✅ 下一步行動

1. **選擇技術方案**: Firestore + Vertex AI 或 Supabase + OpenAI
2. **建立學習計畫**: 按照上述學習路徑進行
3. **建立原型**: 先用 1-2 個 PDF 測試完整流程
4. **評估效果**: 測試搜尋品質與回應速度
5. **規模化**: 確認可行後再批次處理所有文件

```

---

<a id="file-rag_knowledge_base-rag_management_rules-md"></a>
# File: RAG_Knowledge_Base/RAG_Management_Rules.md

```markdown
# RAG 知識庫管理規則 (RAG Knowledge Base Management Rules)

> **目的**: 建立標準化的資料夾結構，將「法規標準 (PDFs)」與「生成邏輯 (Generation Logic)」依據業務領域 (Domain) 進行整合管理，以利 AI 學習與內容生成。

## 1. 分類原則 (Classification Principles)

我們採用 **「領域驅動 (Domain-Driven)」** 的分類方式，而非檔案類型。這意味著 ISO 標準與它所指導的報告書生成邏輯會放在一起。

### 核心結構
```text
RAG_Knowledge_Base/
├── [模組編號]_[領域名稱]/
│   ├── Regulations/          # 存放原始 PDF (法規、ISO 標準、公報)
│   └── Generation_Logic/     # 存放 AI 生成指引 (Prompt 模板、範例、邏輯說明)
```

---

## 2. 資料夾結構定義 (Directory Structure)

目前規劃的四大領域：

### 📂 1_Carbon_Management (碳管理)
*   **Regulations**: 
    *   `ISO_14064-1_2018.pdf` (組織層級溫室氣體盤查)
    *   `GHG_Protocol_Corporate_Standard.pdf`
    *   `EPA_Emission_Factors_2024.pdf`
*   **Generation_Logic**:
    *   `Scope1_Calculation_Logic.md` (排放量計算邏輯)
    *   `Inventory_Report_Template.md` (盤查報告書模板)

### 📂 2_ESG_Reporting (ESG 報告書)
*   **Regulations**:
    *   `GRI_Standards_2021.pdf` (通用準則)
    *   `SASB_Technology_Hardware.pdf` (產業準則)
    *   `TW_Stock_Exchange_ESG_Rules.pdf` (證交所作業辦法)
*   **Generation_Logic**:
    *   `Materiality_Assessment_Prompt.md` (重大性分析提示詞)
    *   `Stakeholder_Engagement_Guide.md` (利害關係人議合指引)

### 📂 3_Climate_Risk_TCFD (氣候風險)
*   **Regulations**:
    *   `TCFD_Recommendations_2017.pdf`
    *   `IFRS_S2_Climate_related_Disclosures.pdf`
*   **Generation_Logic**:
    *   `Scenario_Analysis_Parameters.md` (情境分析參數設定)
    *   `Risk_Financial_Impact_Formula.md` (財務衝擊估算公式)

### 📂 4_General_Compliance (通用合規)
*   **Regulations**:
    *   `Climate_Change_Response_Act.pdf` (氣候變遷因應法)
*   **Generation_Logic**:
    *   `Compliance_Checklist_Generator.md` (合規檢核表生成器)

---

## 3. 檔案命名規範 (Naming Convention)

為了讓 AI 更容易識別文件版本與權威性，請遵守以下命名規則：

**格式**: `[年份]_[發布單位]_[文件標題]_[語言].pdf`

*   **年份**: 4 碼西元年 (如 2024)
*   **發布單位**: 縮寫 (如 ISO, GRI, EPA, MOENV)
*   **文件標題**: 英文或中文皆可，底線分隔，避免特殊符號
*   **語言**: EN (英文), TC (繁中)

**範例**:
*   `2018_ISO_14064-1_Organization_Level_TC.pdf`
*   `2021_GRI_Universal_Standards_EN.pdf`
*   `2023_MOENV_Climate_Act_TC.pdf`

---

## 4. RAG 處理流程 (RAG Workflow)

1.  **上傳**: 將 PDF 放入對應的 `Regulations` 資料夾。
2.  **標註**: (選用) 在 `Generation_Logic` 中建立一個 Markdown 檔案，描述該法規對應的生成任務 (例如：「此 ISO 標準用於生成模組 1 的盤查清冊」)。
3.  **索引**: 系統將定期掃描此目錄，將 PDF 內容向量化並存入 Vector DB。

```

---

<a id="file-backend-readme-md"></a>
# File: backend/README.md

```markdown
# IFRS S2 Agent Backend

This is the backend service for the IFRS S2 Agent, built with Node.js, Express, and Google Cloud Platform services.

## Prerequisites

- Node.js (v18+)
- Google Cloud Project with Vertex AI API enabled
- Cloud SQL instance (PostgreSQL)
- Firebase Project

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root directory:
    ```env
    PORT=8080
    GOOGLE_CLOUD_PROJECT_ID=your-project-id
    GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account.json
    DATABASE_URL=postgres://user:password@host:5432/dbname
    ```

3.  **Database Migration**:
    Run the schema script in your Cloud SQL instance:
    ```bash
    psql -h <cloud-sql-ip> -U <user> -d <dbname> -f src/db/schema.sql
    ```

4.  **Run Locally**:
    ```bash
    npm run dev
    ```

## API Endpoints

- `POST /api/ai/impact`: Calculate financial impact
- `POST /api/ai/strategy`: Suggest strategy costs
- `POST /api/ai/value-chain`: Analyze value chain
- `POST /api/ai/report`: Generate report
- `POST /api/ai/validate-financial`: Validate financial adjustments
- `POST /api/ai/analyze-requirements`: Analyze data requirements
- `POST /api/ai/validate-strategy`: Validate strategy
- `POST /api/ai/validate-value-chain`: Validate value chain adjustments

## Deployment

Build and deploy to Cloud Run:

```bash
gcloud run deploy ifrs-s2-backend --source .
```

```

---

<a id="file-docs-ai_assistant_functional_spec-md"></a>
# File: docs/AI_Assistant_Functional_Spec.md

```markdown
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

```

---

<a id="file-frontend-readme-md"></a>
# File: frontend/README.md

```markdown
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1hmr8D1i5Fd014wDzj1EFhGJcR0XiC6MO

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

```

---

<a id="file--agent-workflows-get_benchmarks-md"></a>
# File: .agent/workflows/get_benchmarks.md

```markdown
---
description: 獲取產業標竿數據
---

# 產業標竿數據工具

此 workflow 執行 `get_industry_benchmarks` 工具，獲取同產業的平均排放量、碳強度等標竿數據。

## 使用時機

- 完成排放量盤查或估算後
- 需要判斷自己的排放量是否在合理範圍
- 設定減排目標時參考同業表現
- 準備報告時需要產業比較數據

## 執行步驟

// turbo
1. 執行產業標竿數據工具
   - 工具名稱：`get_industry_benchmarks`
   - 輸入參數：
     - `industry`: 產業類別（如：電子製造業、食品飲料業）
     - `revenue`: 年營收（可選，用於更精確的比較）
   - 輸出：產業平均數據和頂尖企業目標

## 預期結果

```json
{
  "industryBenchmarks": {
    "averageCarbonIntensity": 0.15,
    "averageScope1": 20000,
    "averageScope2": 60000,
    "averageScope3": 20000,
    "topPerformerTargets": [
      "2030 年減少 50% (相較 2020)",
      "2040 年達成碳中和",
      "2050 年淨零排放"
    ],
    "dataSource": "根據 CDP 2023 年電子製造業揭露數據"
  },
  "message": "已取得 電子製造業 的產業標竿數據（根據 CDP 2023 年電子製造業揭露數據）"
}
```

## 產業標竿數據說明

### 電子製造業
- **平均碳強度**：0.15 tCO2e/千美元營收
- **平均 Scope 1**：20,000 tCO2e/年
- **平均 Scope 2**：60,000 tCO2e/年
- **平均 Scope 3**：20,000 tCO2e/年
- **頂尖企業目標**：
  - 2030 年減少 50% (相較 2020)
  - 2040 年達成碳中和
  - 2050 年淨零排放

### 食品飲料業
- **平均碳強度**：0.25 tCO2e/千美元營收
- **平均 Scope 1**：30,000 tCO2e/年
- **平均 Scope 2**：50,000 tCO2e/年
- **平均 Scope 3**：120,000 tCO2e/年（價值鏈排放較高）
- **頂尖企業目標**：
  - 2030 年減少 42% (相較 2020)
  - 2040 年 Scope 1+2 淨零
  - 2050 年全價值鏈淨零

## 如何使用標竿數據

### 1. 評估自身表現
```
您的碳強度 vs 產業平均
- 低於平均：表現優於同業 ✅
- 接近平均：符合產業水準 ⚠️
- 高於平均：有改善空間 ❌
```

### 2. 設定減排目標
- 參考頂尖企業的目標設定
- 確保目標具有競爭力
- 考慮產業特性調整

### 3. 報告中的應用
- 在 TCFD 報告中引用標竿數據
- 展示相對於產業平均的表現
- 說明目標設定的合理性

## 數據來源

標竿數據來自：
- **CDP (Carbon Disclosure Project)**：全球最大的環境揭露平台
- **產業協會報告**：各產業的永續發展報告
- **公開資料**：上市公司的永續報告

## 注意事項

- 標竿數據會隨時間更新，建議每年重新取得
- 不同規模的公司排放量差異大，應考慮營收規模
- 標竿數據僅供參考，不應完全依賴
- 建議結合公司實際情況設定目標

## 相關工具

- `validate_metrics_data`：驗證您的數據是否在合理範圍
- `suggest_emission_target`：根據標竿設定減排目標
- `estimate_emissions`：若無實際數據，可用產業平均值估算

```

---

<a id="file--agent-workflows-governance_examples-md"></a>
# File: .agent/workflows/governance_examples.md

```markdown
---
description: 提供治理範例
---

# 治理範例工具

此 workflow 執行 `provide_governance_examples` 工具，為使用者提供治理架構的範例內容。

## 使用時機

- 使用者不確定如何填寫治理架構
- 需要參考同產業的治理範例
- 想要快速產生初稿再進行修改

## 執行步驟

// turbo
1. 執行工具取得範例
   - 工具名稱：`provide_governance_examples`
   - 輸入參數：產業類別（預設：電子製造業）
   - 輸出：董事會監督、管理層角色、治理流程的範例文字

## 預期結果

工具會返回包含以下內容的範例：
- **董事會監督**：說明董事會如何審閱氣候議題、委員會設置、報告頻率
- **管理層角色**：說明專責職位、組織架構、報告機制
- **治理流程**：說明委員會運作、決策流程、與整體治理的整合

## 範例輸出

```json
{
  "boardOversight": "本公司董事會設有永續發展委員會，每季審閱氣候相關風險評估報告...",
  "managementRole": "永續長負責統籌氣候議題管理，每月向執行長報告...",
  "governanceProcesses": "風險委員會每半年審核氣候情境分析結果...",
  "committeeNames": ["永續發展委員會", "風險委員會"],
  "reportingFrequency": "每季"
}
```

## 注意事項

- 範例僅供參考，使用者應根據公司實際情況修改
- 不同產業的範例會有所差異
- 建議使用範例後執行 `validate_governance_content` 驗證完整性

```

---

<a id="file--agent-workflows-suggest_emission_target-md"></a>
# File: .agent/workflows/suggest_emission_target.md

```markdown
---
description: 建議減排目標
---

# 減排目標建議工具

此 workflow 執行 `suggest_emission_target` 工具，基於科學基礎目標倡議（SBTi）方法論建議減排目標。

## 使用時機

- 完成排放量盤查或估算後
- 需要設定符合科學基礎的減排目標
- 準備 TCFD 指標與目標章節

## 執行步驟

// turbo
1. 執行減排目標建議工具
   - 工具名稱：`suggest_emission_target`
   - 輸入參數：
     - `metrics`: 排放量數據（Scope 1/2/3）
     - `baselineYear`: 基準年（預設：2024）
     - `targetYear`: 目標年（預設：2030）
     - `pathway`: 氣候路徑（'1.5C' 或 '2C'，預設：'1.5C'）
   - 輸出：科學基礎減排目標

## SBTi 方法論

### 1.5°C 路徑（推薦）
- **年均減排率**：4.2%
- **2030 年減排幅度**：約 42%（相較基準年）
- **符合**：將全球升溫控制在 1.5°C 的科學路徑

### 2°C 路徑
- **年均減排率**：2.5%
- **2030 年減排幅度**：約 25%（相較基準年）
- **符合**：將全球升溫控制在 2°C 的科學路徑

## 預期結果

```json
{
  "metrics": {
    "scope1": 16500,
    "scope2": 49500,
    "scope3": 16500,
    "targets": [
      {
        "description": "Scope 1+2 排放量減少 42%（相較 2024 年基準）",
        "targetYear": 2030,
        "reductionPercentage": 42,
        "baseline": 66000,
        "baselineYear": 2024,
        "pathway": "1.5C",
        "targetEmissions": 38280,
        "alignedWith": "SBTi (Science Based Targets initiative)"
      }
    ]
  },
  "message": "已根據 SBTi 1.5C 路徑產生減排目標：\n\n📊 基準年 (2024): 66,000 tCO2e\n🎯 目標年 (2030): 38,280 tCO2e\n📉 減排幅度: 42%\n📈 年均減排率: 4.2%\n\n此目標符合將全球升溫控制在 1.5C 的科學路徑。"
}
```

## 目標設定最佳實踐

### 1. 選擇適當的路徑
- **1.5°C 路徑**：更具雄心，符合巴黎協定最嚴格目標
- **2°C 路徑**：較為寬鬆，但仍符合科學基礎

### 2. 設定範圍
- **必須包含**：Scope 1 + Scope 2
- **建議包含**：Scope 3（如佔總排放量 40% 以上）

### 3. 時間框架
- **短期目標**：5-10 年（如 2030）
- **長期目標**：2050 淨零排放

### 4. 目標類型
- **絕對目標**：減少絕對排放量（推薦）
- **強度目標**：減少單位營收/產出的排放量

## 使用範例

### 範例 1：1.5°C 路徑（推薦）
```javascript
await onToolCall('suggest_emission_target', {
  metrics: { scope1: 16500, scope2: 49500 },
  baselineYear: 2024,
  targetYear: 2030,
  pathway: '1.5C'
});
// 結果：42% 減排目標
```

### 範例 2：2°C 路徑
```javascript
await onToolCall('suggest_emission_target', {
  metrics: { scope1: 16500, scope2: 49500 },
  baselineYear: 2024,
  targetYear: 2030,
  pathway: '2C'
});
// 結果：25% 減排目標
```

### 範例 3：長期淨零目標
```javascript
await onToolCall('suggest_emission_target', {
  metrics: { scope1: 16500, scope2: 49500 },
  baselineYear: 2024,
  targetYear: 2050,
  pathway: '1.5C'
});
// 結果：100% 減排目標（淨零）
```

## TCFD 披露要求

根據 TCFD 建議，組織應描述：
- ✅ 減排目標的具體內容
- ✅ 目標適用的時間範圍
- ✅ 衡量進度情況的基準年份
- ✅ 評估目標進展情況的重要績效指標
- ✅ 目標是否符合科學基礎（如 SBTi）

## 注意事項

- SBTi 目標應每 5 年重新評估一次
- 建議同時設定短期（2030）和長期（2050）目標
- 目標設定後應定期追蹤進度並公開披露
- 可搭配 `link_target_to_compensation` 工具將目標與薪酬掛鉤

```

---

<a id="file--agent-workflows-suggest_risk_measures-md"></a>
# File: .agent/workflows/suggest_risk_measures.md

```markdown
---
description: 建議風險管理措施
---

# 風險管理措施建議工具

此 workflow 執行 `suggest_risk_management_measures` 工具，為高優先級風險提供管理措施建議。

## 使用時機

- 完成風險評估（Stage 3）並識別高優先級風險後
- 需要制定風險管理計畫
- 準備 TCFD 風險管理章節

## 執行步驟

// turbo
1. 執行風險管理措施建議工具
   - 工具名稱：`suggest_risk_management_measures`
   - 輸入參數：
     - `highPriorityRisks`: 高優先級風險清單
   - 輸出：每個風險的管理措施（減緩、轉移、承受、控制）

## 風險管理策略

### 1. 減緩 (Mitigation)
**目的**：降低風險發生的可能性或影響

**範例**：
- 轉型風險：建立內部碳定價機制，投資低碳技術
- 實體風險：強化基礎設施韌性，分散供應鏈地理位置
- 機會：加速低碳產品研發

### 2. 轉移 (Transfer)
**目的**：將風險轉移給第三方

**範例**：
- 轉型風險：購買碳權或參與碳交易市場
- 實體風險：購買氣候相關保險（洪水險、乾旱險）
- 機會：與合作夥伴共同開發，分散研發風險

### 3. 承受 (Acceptance)
**目的**：接受風險並準備應對措施

**範例**：
- 轉型風險：將碳成本納入財務預算
- 實體風險：將氣候災害損失列入風險準備金
- 機會：接受初期市場不確定性

### 4. 控制 (Control)
**目的**：建立監控機制以追蹤風險變化

**範例**：
- 轉型風險：建立碳排放監測系統
- 實體風險：建立早期預警系統
- 機會：建立市場回饋機制

## 預期結果

```json
{
  "riskManagementMeasures": [
    {
      "risk": "碳定價政策導致成本上升",
      "category": "轉型風險",
      "mitigation": "建立內部碳定價機制，提前適應碳稅政策；投資低碳技術研發，降低碳排放依賴。",
      "transfer": "購買碳權或參與碳交易市場，轉移部分碳成本風險。",
      "acceptance": "將碳成本納入財務預算，接受合理範圍內的碳稅支出。",
      "control": "建立碳排放監測系統，定期審核並優化減碳措施。"
    },
    {
      "risk": "極端天氣事件增加",
      "category": "實體風險",
      "mitigation": "強化基礎設施韌性，建立極端天氣應變計畫；分散供應鏈地理位置，降低單點風險。",
      "transfer": "購買氣候相關保險（如洪水險、乾旱險），轉移財產損失風險。",
      "acceptance": "將氣候災害損失列入風險準備金，接受一定程度的營運中斷。",
      "control": "建立早期預警系統，監測氣候風險指標（如降雨量、溫度）。"
    }
  ]
}
```

## TCFD 要求

根據 TCFD 建議，組織應描述：
- ✅ 如何鑑別和評估氣候相關風險
- ✅ 如何管理氣候相關風險
- ✅ 如何將氣候風險整合到整體風險管理制度

此工具產生的措施可直接用於 TCFD 報告的「風險管理」章節。

## 注意事項

- 建議措施應結合公司實際資源和能力調整
- 不同風險可能需要組合使用多種管理策略
- 建議定期（如每年）審核和更新風險管理措施
- 可搭配 `describe_risk_integration` 工具說明如何整合到整體風險管理制度

```

---

<a id="file--agent-workflows-suggest_strategy_adjustments-md"></a>
# File: .agent/workflows/suggest_strategy_adjustments.md

```markdown
---
description: 建議策略調整
---

# 策略調整建議工具

此 workflow 執行 `suggest_strategy_adjustments` 工具，根據情境分析結果產生策略調整建議。

## 使用時機

- 完成情境分析（Stage 4）後
- 需要了解不同情境下的策略調整方向
- 制定應對計畫

## 執行步驟

// turbo
1. 執行策略調整建議工具
   - 工具名稱：`suggest_strategy_adjustments`
   - 輸入參數：
     - `strategies`: 現有策略清單
     - `scenarios`: 情境分析結果
   - 輸出：每個情境的策略調整建議

## 預期結果

工具會為每個情境產生：
- **調整建議**：具體的策略調整方向（3-5 條）
- **影響部門**：受影響的部門清單
- **影響地區**：受影響的地區清單

## 範例輸出

```json
{
  "strategyAdjustments": [
    {
      "scenario": "1.5°C 情境",
      "temperature": "1.5°C",
      "adjustment": "在 1.5°C 情境下（升溫 1.5°C），建議：\n1. 加速低碳技術投資，將研發預算的 15-20% 投入綠色創新\n2. 提前布局再生能源採購，目標 2030 年達 50% 再生能源使用率\n3. 強化供應鏈減碳要求，與主要供應商簽訂減碳協議",
      "impactedDepartments": ["研發部", "採購部", "營運部"],
      "impactedRegions": ["全球所有營運據點"]
    },
    {
      "scenario": "4°C 情境",
      "temperature": "4°C",
      "adjustment": "在 4°C 情境下（升溫 4°C），建議：\n1. 強化實體風險應對，增加氣候韌性基礎設施投資\n2. 建立供應鏈備援機制，降低極端天氣中斷風險\n3. 評估高風險地區的營運調整或撤出計畫",
      "impactedDepartments": ["營運部", "供應鏈管理部", "風險管理部"],
      "impactedRegions": ["高風險地區（如沿海、乾旱區）"]
    }
  ]
}
```

## 使用場景

### 場景 1：低碳轉型情境（1.5°C / 2°C）
建議重點：
- 加速減碳技術投資
- 提升再生能源使用比例
- 強化供應鏈減碳要求
- 開發低碳產品/服務

### 場景 2：高溫情境（4°C）
建議重點：
- 強化實體風險應對
- 建立供應鏈備援
- 評估高風險地區營運
- 增加氣候韌性投資

## 注意事項

- 建議是基於情境分析結果產生的，應結合公司實際情況調整
- 不同情境的建議可能有衝突，需要平衡考量
- 建議定期（如每年）重新執行，因應情境變化更新策略

```

---

<a id="file--agent-workflows-validate_governance-md"></a>
# File: .agent/workflows/validate_governance.md

```markdown
---
description: 驗證治理內容完整性
---

# 治理內容驗證工具

此 workflow 執行 `validate_governance_content` 工具，檢查治理架構內容是否符合 TCFD 要求。

## 使用時機

- 完成治理架構填寫後
- 想確認內容是否符合 TCFD 披露要求
- 需要改進建議

## 執行步驟

// turbo
1. 執行驗證工具
   - 工具名稱：`validate_governance_content`
   - 輸入參數：
     - `boardOversight`: 董事會監督描述
     - `managementRole`: 管理層角色描述
     - `governanceProcesses`: 治理流程描述
   - 輸出：驗證結果與改進建議

## 驗證標準

### 必填項目
- ✅ 董事會監督描述（至少 20 字）
- ✅ 管理層角色描述（至少 20 字）
- ✅ 治理流程描述（至少 20 字）

### 建議項目
- 💡 明確說明負責氣候議題的委員會名稱
- 💡 說明董事會審閱氣候議題的頻率
- 💡 說明管理層向董事會報告的機制

## 預期結果

### 成功（所有必填項目完整）
```json
{
  "success": true,
  "message": "✅ 治理資訊完整且詳盡，完全符合 TCFD 要求！"
}
```

### 部分完整（缺少建議項目）
```json
{
  "success": true,
  "message": "✅ 治理資訊完整，符合 TCFD 基本要求。\n\n💡 改進建議：\n  • 建議明確說明負責氣候議題的委員會名稱\n  • 建議說明董事會審閱氣候議題的頻率"
}
```

### 失敗（缺少必填項目）
```json
{
  "success": false,
  "message": "❌ 缺少以下必填項目：\n  • 董事會監督描述（需至少 20 字）\n  • 管理層角色描述（需至少 20 字）"
}
```

## 使用範例

```bash
# 在 UI 中點擊「驗證完整性」按鈕
# 或在 workflow 中執行
node -e "
const { executeTool } = require('./services/toolExecutor');
const result = await executeTool('metrics', 'validate_governance_content', {
  boardOversight: '董事會每季審閱...',
  managementRole: '永續長負責...',
  governanceProcesses: '風險委員會...'
});
console.log(result.message);
"
```

## 注意事項

- 驗證通過不代表內容品質完美，僅表示符合最低要求
- 建議在提交報告前請專業人士審閱
- 可多次執行驗證，直到所有建議項目都滿足

```

---

<a id="file-docs-ai_teaching-ai教學_firebase部署指南-md"></a>
# File: docs/AI_Teaching/AI教學_Firebase部署指南.md

```markdown
# Firebase 部署指南 - AI 教學模組

## 🚀 快速部署步驟

### 前置條件

確認您已經：
- ✅ 安裝 Firebase CLI: `npm install -g firebase-tools`
- ✅ 登入 Firebase: `firebase login`
- ✅ 初始化 Firebase 專案: `firebase init`

### 步驟 1: 部署 Firestore Security Rules

```bash
cd /Users/jon/Desktop/Antigravity開發/IFRSrepotAgent/extracted_content
firebase deploy --only firestore:rules
```

**預期輸出**:
```
✔ Deploy complete!
```

### 步驟 2: 部署 Firestore Indexes

```bash
firebase deploy --only firestore:indexes
```

**注意**: 索引建立可能需要幾分鐘時間

### 步驟 3: 驗證部署

1. 開啟 [Firebase Console](https://console.firebase.google.com/)
2. 選擇您的專案
3. 進入 **Firestore Database**
4. 檢查 **Rules** 標籤
5. 檢查 **Indexes** 標籤

---

## 📊 Firestore Collections 結構

### 1. learning_setups
儲存用戶的學習設定與背景資訊

**範例文件**:
```json
{
  "userId": "user123",
  "industry": "半導體製造",
  "companySize": "medium",
  "role": "永續經理",
  "knowledgeLevel": {
    "esg": "intermediate",
    "carbon": "beginner",
    "reporting": "intermediate"
  },
  "learningPreferences": {
    "focusAreas": ["碳盤查與碳足跡", "SBTi 科學基礎減量目標"],
    "learningGoals": ["了解基礎概念", "掌握實務操作"],
    "timeCommitment": "30min"
  },
  "companyContext": {
    "hasESGReport": true,
    "hasCarbonInventory": false,
    "hasNetZeroTarget": false,
    "mainChallenges": ["不知從何開始碳盤查", "Scope 3 數據收集困難"]
  },
  "createdAt": "2025-11-26T14:30:00Z",
  "updatedAt": "2025-11-26T14:30:00Z"
}
```

### 2. learning_curriculums
儲存 AI 生成的課綱

**範例文件**:
```json
{
  "setupId": "setup123",
  "userId": "user123",
  "title": "半導體製造業碳管理實務",
  "description": "針對半導體產業的碳盤查與減量課程",
  "totalUnits": 12,
  "estimatedHours": 6,
  "curriculum": {
    "modules": [
      {
        "moduleId": "M1",
        "moduleName": "碳盤查基礎",
        "units": [...]
      }
    ]
  },
  "createdAt": "2025-11-26T14:35:00Z"
}
```

### 3. learning_progress
追蹤用戶學習進度

**範例文件**:
```json
{
  "userId": "user123",
  "curriculumId": "curriculum123",
  "completedUnits": ["U1", "U2", "U3"],
  "currentUnitId": "U4",
  "tags": ["carbon_inventory", "scope_1"],
  "totalTimeMinutes": 90,
  "correctRate": 0.85,
  "updatedAt": "2025-11-26T15:00:00Z"
}
```

### 4. company_feedbacks
收集企業回饋

**範例文件**:
```json
{
  "userId": "user123",
  "industry": "半導體製造",
  "feedbackType": "pain_points",
  "fieldName": "carbon_inventory_challenges",
  "content": "我們公司目前面臨的碳盤查挑戰是：1. 製程氣體的排放係數不確定 2. 供應商不願意提供數據",
  "unitId": "U3",
  "questionId": "Q3_1",
  "collectedAt": "2025-11-26T14:50:00Z"
}
```

---

## 🔒 Security Rules 說明

### 核心原則
- ✅ 用戶只能存取自己的資料
- ✅ 所有操作都需要驗證 (Firebase Auth)
- ✅ 使用 `userId` 欄位進行權限控制

### Helper Functions
```javascript
function isAuthenticated() {
  return request.auth != null;
}

function isOwner(userId) {
  return request.auth.uid == userId;
}
```

### 權限設定
- **learning_setups**: 完整 CRUD (用戶自己的資料)
- **learning_curriculums**: 完整 CRUD (用戶自己的資料)
- **learning_progress**: 完整 CRUD (用戶自己的資料)
- **company_feedbacks**: 只能新增與讀取 (不可修改或刪除)

---

## 📈 Indexes 說明

### 為什麼需要 Indexes？
Firestore 對於複合查詢（多個 where 條件或 where + orderBy）需要建立索引。

### 已建立的 Indexes

1. **learning_setups**
   - `userId` (ASC) + `createdAt` (DESC)
   - 用途：查詢用戶的設定，按建立時間排序

2. **learning_curriculums**
   - `userId` (ASC) + `setupId` (ASC)
   - 用途：根據設定 ID 查詢課綱

3. **learning_progress**
   - `userId` (ASC) + `curriculumId` (ASC)
   - 用途：查詢特定課綱的進度

4. **company_feedbacks** (兩個索引)
   - `userId` (ASC) + `collectedAt` (DESC)
   - `feedbackType` (ASC) + `collectedAt` (DESC)
   - 用途：查詢用戶回饋、按類型分析回饋

---

## 🧪 測試部署

### 1. 測試 Security Rules

在 Firebase Console 的 **Rules Playground** 中測試：

```javascript
// 測試讀取自己的設定 (應該允許)
match /learning_setups/setup123
allow read: if request.auth.uid == "user123"

// 測試讀取別人的設定 (應該拒絕)
match /learning_setups/setup456
allow read: if request.auth.uid == "user123"
```

### 2. 測試資料寫入

在您的應用中測試：

```typescript
import { learningService } from './services/database/learningService';

// 測試儲存設定
const setupId = await learningService.saveLearningSetup({
  industry: '半導體製造',
  companySize: 'medium',
  role: '永續經理',
  knowledgeLevel: {
    esg: 'intermediate',
    carbon: 'beginner',
    reporting: 'intermediate'
  },
  learningPreferences: {
    focusAreas: ['碳盤查與碳足跡'],
    learningGoals: ['了解基礎概念'],
    timeCommitment: '30min'
  },
  companyContext: {
    hasESGReport: false,
    hasCarbonInventory: false,
    hasNetZeroTarget: false,
    mainChallenges: ['不知從何開始']
  }
});

console.log('Setup ID:', setupId);
```

### 3. 驗證 Indexes

在 Firebase Console 檢查索引狀態：
- ✅ **綠色勾勾**: 索引已建立完成
- 🔄 **建立中**: 等待幾分鐘
- ❌ **錯誤**: 檢查 indexes.json 格式

---

## 🔧 常見問題

### Q1: 索引建立失敗
**解決方案**:
1. 檢查 `firestore.indexes.json` 格式是否正確
2. 確認欄位名稱與實際資料一致
3. 重新部署: `firebase deploy --only firestore:indexes`

### Q2: Security Rules 拒絕存取
**解決方案**:
1. 確認用戶已登入 Firebase Auth
2. 檢查文件中的 `userId` 欄位是否正確
3. 在 Firebase Console 的 Rules Playground 測試

### Q3: 查詢速度慢
**解決方案**:
1. 檢查是否有缺少的索引
2. Firebase Console 會提示需要建立的索引
3. 將提示的索引加入 `firestore.indexes.json`

### Q4: 資料未同步
**解決方案**:
1. 檢查網路連線
2. Firestore 支援離線模式，資料會在連線後同步
3. 使用 `.onSnapshot()` 監聽即時更新

---

## 📝 部署檢查清單

部署前確認：
- [ ] Firebase CLI 已安裝並登入
- [ ] `firestore.rules` 檔案存在
- [ ] `firestore.indexes.json` 檔案存在
- [ ] `learningService.ts` 已更新為 Firebase 版本

部署後驗證：
- [ ] Security Rules 已部署
- [ ] Indexes 已建立完成
- [ ] 測試資料寫入成功
- [ ] 測試資料讀取成功
- [ ] 測試權限控制正確

---

## 🎯 與 Supabase 的差異

| 功能 | Supabase (PostgreSQL) | Firebase (Firestore) |
|------|----------------------|---------------------|
| 資料結構 | 關聯式資料表 | NoSQL 文件集合 |
| 查詢語法 | SQL | SDK 方法 |
| 外鍵 | 支援 | 不支援（使用參考） |
| 唯一約束 | 支援 | 需在應用層實作 |
| 即時更新 | Realtime Subscriptions | onSnapshot() |
| 離線支援 | 有限 | 原生支援 |
| 索引 | 自動建立 | 需手動定義 |
| Security | RLS (Row Level Security) | Security Rules |

---

**部署版本**: 1.0  
**最後更新**: 2025-11-26  
**狀態**: ✅ 準備部署

```

---

<a id="file-docs-ai_teaching-ai教學_phase1_部署指南-md"></a>
# File: docs/AI_Teaching/AI教學_Phase1_部署指南.md

```markdown
# AI 教學模組 Phase 1 - 部署指南

## 🚀 快速部署步驟

### 1. 資料庫 Migration

首先需要在 Supabase 中執行資料庫 migration：

```bash
# 方法 1: 使用 Supabase CLI (推薦)
cd /Users/jon/Desktop/Antigravity開發/IFRSrepotAgent/extracted_content
supabase db push

# 方法 2: 手動執行 SQL
# 1. 登入 Supabase Dashboard: https://supabase.com/dashboard
# 2. 選擇您的專案
# 3. 進入 SQL Editor
# 4. 複製貼上 supabase/migrations/20250126_ai_learning_schema.sql 的內容
# 5. 執行 SQL
```

### 2. 驗證資料表建立

在 Supabase Dashboard 中確認以下資料表已建立：

- ✅ `learning_setups`
- ✅ `learning_curriculums`
- ✅ `learning_progress`
- ✅ `company_feedbacks`

### 3. 檢查 RLS 政策

確認每個資料表都啟用了 Row Level Security：

```sql
-- 在 SQL Editor 中執行
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename LIKE 'learning_%' OR tablename = 'company_feedbacks';
```

所有資料表的 `rowsecurity` 應該都是 `true`。

### 4. 測試資料庫連線

確認環境變數已設定：

```bash
# 檢查 .env.local 或 .env
cat .env.local | grep SUPABASE
```

應該要有：
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 5. 重啟開發伺服器

```bash
# 停止現有的 npm run dev (Ctrl+C)
# 重新啟動
npm run dev
```

## 🧪 功能測試

### 測試流程 1: 完整學習旅程

1. **開啟 AI 教學模組**
   - 導航到 AI Learning 頁面
   - 應該看到 LearningSetupWizard

2. **完成設定精靈**
   - 步驟 1: 選擇「手動選擇背景」
   - 步驟 2: 選擇產業、公司規模、職位、知識程度
   - 步驟 3: 選擇學習領域、目標、時間
   - 步驟 4: 勾選企業現況與挑戰
   - 點擊「生成專屬課綱」

3. **查看生成的課綱**
   - 等待 AI 生成課綱 (10-20 秒)
   - 確認課綱顯示模組與單元
   - 測試模組展開/收合
   - 點擊「開始學習」

4. **學習介面測試**
   - 確認側邊欄顯示完整課綱
   - 確認當前單元被高亮
   - 閱讀教學內容
   - 回答問題
   - 如果有回饋欄位，填寫回饋
   - 提交答案

5. **進度追蹤**
   - 確認側邊欄顯示 ✅ (已完成)
   - 確認進度條更新
   - 確認下一單元載入

### 測試流程 2: 資料庫驗證

在 Supabase Dashboard 中檢查：

1. **learning_setups 表**
   ```sql
   SELECT * FROM learning_setups ORDER BY created_at DESC LIMIT 1;
   ```
   應該看到剛才填寫的設定資料

2. **learning_curriculums 表**
   ```sql
   SELECT id, title, total_units, estimated_hours 
   FROM learning_curriculums 
   ORDER BY created_at DESC LIMIT 1;
   ```
   應該看到 AI 生成的課綱

3. **learning_progress 表**
   ```sql
   SELECT * FROM learning_progress ORDER BY updated_at DESC LIMIT 1;
   ```
   應該看到進度記錄，completed_units 陣列應該包含已完成的單元 ID

4. **company_feedbacks 表**
   ```sql
   SELECT * FROM company_feedbacks ORDER BY collected_at DESC LIMIT 5;
   ```
   如果有填寫回饋，應該看到回饋記錄

## 🐛 常見問題排查

### 問題 1: 資料庫連線失敗

**症狀**: Console 顯示 "Failed to save learning setup"

**解決方案**:
1. 檢查 Supabase URL 和 Key 是否正確
2. 確認 RLS 政策已正確設定
3. 檢查使用者是否已登入 (auth.uid() 必須存在)

### 問題 2: AI 課綱生成失敗

**症狀**: Loading 一直轉圈或顯示錯誤

**解決方案**:
1. 檢查 Google API Key 是否有效
2. 確認 API Key 有足夠的配額
3. 查看 Console 錯誤訊息
4. 檢查 CurriculumArchitect.ts 的 prompt 是否正確

### 問題 3: 側邊欄不顯示

**症狀**: 學習介面沒有側邊欄

**解決方案**:
1. 確認 curriculum 物件已正確傳遞
2. 檢查 CSS 是否正確載入
3. 查看 Console 是否有 React 錯誤

### 問題 4: 進度不更新

**症狀**: 完成單元後進度條沒有變化

**解決方案**:
1. 檢查 learning_progress 表的更新權限
2. 確認 updateProgress() 方法被正確呼叫
3. 查看 Network tab 確認 API 請求成功

## 📝 部署檢查清單

部署前確認：

- [ ] 資料庫 migration 已執行
- [ ] 所有資料表已建立
- [ ] RLS 政策已啟用
- [ ] 環境變數已設定
- [ ] 開發伺服器已重啟
- [ ] 完整學習流程測試通過
- [ ] 資料庫記錄正確儲存
- [ ] 側邊欄導航正常運作
- [ ] 進度追蹤功能正常
- [ ] 回饋收集功能正常

## 🎯 下一步

Phase 1 部署完成後，可以開始規劃：

1. **Phase 2: RAG 知識庫**
   - 選擇向量資料庫 (Supabase Vector 或 Pinecone)
   - 收集 PDF 文件
   - 實作 RAG Service

2. **Phase 3: 深度課程開發**
   - 開發第一個完整課程 (碳盤查 24 單元)
   - 建立案例庫
   - 製作 Excel 工具模板

3. **UI/UX 優化**
   - 加入 Toast 通知
   - 改善載入動畫
   - 行動裝置優化

---

**部署日期**: 2025-11-26  
**版本**: Phase 1 v1.0  
**狀態**: 準備部署

```

---

<a id="file-docs-ai_teaching-ai教學_側邊欄介面設計-md"></a>
# File: docs/AI_Teaching/AI教學_側邊欄介面設計.md

```markdown
# AI 教學模組 - 帶側邊欄課綱的學習介面

> 展示帶有側邊欄課綱的學習介面設計

---

## 📐 介面佈局設計

```
┌────────────────────────────────────────────────────────────────────────────────┐
│  🎓# NetZeroPath AI 教學側邊欄介面設計習                                    👤 張經理  [設定] [✕] │
├──────────────────┬─────────────────────────────────────────────────────────────┤
│                  │                                                             │
│  📚 課程大綱     │  # 🌍 溫室氣體盤查概論                                      │
│                  │                                                             │
│  ━━━━━━━━━━━━━  │  ## 📚 學習目標                                             │
│                  │  - 🎯 理解溫室氣體盤查的定義與重要性                        │
│  📖 模組一       │  - 🎯 掌握 GHG Protocol 的基本架構                          │
│  碳盤查基礎      │  - 🎯 認識半導體產業的盤查特性                              │
│                  │                                                             │
│  ✓ U1. 溫室氣體  │  ───────────────────────────────────────────────────────   │
│     盤查概論     │                                                             │
│     [30 min]     │  ## 💡 什麼是溫室氣體盤查？                                 │
│                  │                                                             │
│  ○ U2. 範疇一、  │  溫室氣體盤查（GHG Inventory）是企業**系統性地計算、        │
│     二、三劃分   │  記錄與報告**溫室氣體排放量的過程。                         │
│     [30 min]     │                                                             │
│                  │  ┌─────────────────────────────────────────────────────┐  │
│  ○ U3. 半導體產  │  │ 💡 為什麼要做碳盤查？                                │  │
│     業排放特性   │  │                                                     │  │
│     [30 min]     │  │ 1. **法規要求**：台灣《氣候變遷因應法》要求         │  │
│                  │  │    排放大戶進行盤查                                 │  │
│  ○ U4. Scope 3  │  │ 2. **客戶要求**：Apple、台積電等大廠要求供應商      │  │
│     數據收集實務 │  │    揭露碳排放                                       │  │
│     [45 min]     │  │ 3. **投資人關注**：ESG 投資人將碳排放納入評估      │  │
│                  │  │ 4. **減碳基礎**：沒有盤查就無法設定減量目標         │  │
│  ━━━━━━━━━━━━━  │  └─────────────────────────────────────────────────────┘  │
│                  │                                                             │
│  📖 模組二       │  ───────────────────────────────────────────────────────   │
│  SBTi 減量       │                                                             │
│                  │  ## 📊 GHG Protocol 架構                                    │
│  ○ U5. SBTi 目標 │                                                             │
│     設定方法     │  **GHG Protocol** 是全球最廣泛使用的碳盤查標準，由 WRI     │
│     [30 min]     │  （世界資源研究所）與 WBCSD（世界企業永續發展委員會）      │
│                  │  共同制定。                                                 │
│  ○ U6. 1.5°C 路  │                                                             │
│     徑與計算     │  ┌─────────────────────────────────────────────────────┐  │
│     [30 min]     │  │         GHG Protocol                                │  │
│                  │  │              │                                      │  │
│  ○ U7. 半導體業  │  │      ┌───────┼───────┐                             │  │
│     減量策略     │  │      │       │       │                             │  │
│     [30 min]     │  │   企業盤查  範疇三  產品盤查                        │  │
│                  │  │   標準    標準    標準                              │  │
│  ━━━━━━━━━━━━━  │  │      │                                              │  │
│                  │  │   ┌──┼──┐                                          │  │
│  📖 模組三       │  │   │  │  │                                          │  │
│  TCFD 氣候揭露   │  │ 範疇一 範疇二 範疇三                                │  │
│                  │  │ 直接  能源   其他                                   │  │
│  ○ U8. TCFD 四大 │  │ 排放  間接   間接                                   │  │
│     支柱         │  └─────────────────────────────────────────────────────┘  │
│     [30 min]     │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│  ○ U9. 氣候風險  │                                                             │
│     識別評估     │  ## 🏭 三大範疇的劃分                                       │
│     [30 min]     │                                                             │
│                  │  ### 🔥 範疇一：直接排放（Scope 1）                         │
│  ○ U10. 半導體業 │                                                             │
│      氣候風險    │  公司**直接擁有或控制**的排放源。                           │
│      [30 min]    │                                                             │
│                  │  **半導體產業常見範疇一排放：**                             │
│  ━━━━━━━━━━━━━  │  - 🔧 **製程排放**：蝕刻、CVD 製程使用的 PFCs            │
│                  │  - 🚗 **公司車輛**：公務車、堆高機的燃油                    │
│  📖 模組四       │  - 🏭 **鍋爐**：廠房鍋爐燃燒天然氣                          │
│  實務整合        │  - ❄️ **冷媒逸散**：空調系統的 HFCs 逸散                   │
│                  │                                                             │
│  ○ U11. 供應鏈   │  ┌─────────────────────────────────────────────────────┐  │
│      減碳管理    │  │ ⚠️ 半導體產業特性：                                 │  │
│      [30 min]    │  │                                                     │  │
│                  │  │ 製程氣體（如 SF₆, NF₃, CF₄）的 GWP                 │  │
│  ○ U12. 氣候揭露 │  │ （全球暖化潛勢）極高！                              │  │
│      報告編製    │  │ - SF₆ 的 GWP = 23,500（是 CO₂ 的 23,500 倍）       │  │
│      [30 min]    │  │ - 即使排放量小，碳排放當量也很高                    │  │
│                  │  └─────────────────────────────────────────────────────┘  │
│  ━━━━━━━━━━━━━  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│  進度：1/12      │                                                             │
│  ████░░░░░░░░    │  ### ⚡ 範疇二：能源間接排放（Scope 2）                     │
│  8%              │                                                             │
│                  │  公司**購買的電力、蒸汽、冷熱**產生的排放。                 │
│  [查看統計]      │                                                             │
│                  │  **半導體產業常見範疇二排放：**                             │
│                  │  - 💡 **廠房用電**：無塵室、製程設備、空調系統              │
│                  │  - 🏢 **辦公室用電**：照明、電腦、空調                      │
│                  │                                                             │
│                  │  ┌─────────────────────────────────────────────────────┐  │
│                  │  │ 💡 半導體產業特性：                                 │  │
│                  │  │                                                     │  │
│                  │  │ 範疇二通常佔總排放的 **60-70%**！                   │  │
│                  │  │ - 無塵室需 24 小時運轉                              │  │
│                  │  │ - 製程設備耗電量極大                                │  │
│                  │  │ - 空調系統維持恆溫恆濕                              │  │
│                  │  └─────────────────────────────────────────────────────┘  │
│                  │                                                             │
│                  │  **計算方法：**                                             │
│                  │  ```                                                        │
│                  │  範疇二排放量 = 用電量（度）× 電力排放係數                  │
│                  │  ```                                                        │
│                  │                                                             │
│                  │  **台灣電力排放係數（2023）**：0.495 kg CO₂e/度            │
│                  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│                  │                                                             │
│                  │  ### 🌐 範疇三：其他間接排放（Scope 3）                     │
│                  │                                                             │
│                  │  發生在公司**價值鏈**上的排放（上游 + 下游）。              │
│                  │                                                             │
│                  │  **GHG Protocol 定義的 15 個類別：**                        │
│                  │                                                             │
│                  │  **上游（8 個類別）：**                                     │
│                  │  1. 採購商品與服務                                          │
│                  │  2. 資本財                                                  │
│                  │  3. 燃料與能源相關活動                                      │
│                  │  4. 上游運輸與配送                                          │
│                  │  5. 營運產生的廢棄物                                        │
│                  │  6. 商務旅行                                                │
│                  │  7. 員工通勤                                                │
│                  │  8. 上游租賃資產                                            │
│                  │                                                             │
│                  │  **下游（7 個類別）：**                                     │
│                  │  9. 下游運輸與配送                                          │
│                  │  10. 售出產品的加工                                         │
│                  │  11. 售出產品的使用                                         │
│                  │  12. 售出產品的報廢處理                                     │
│                  │  13. 下游租賃資產                                           │
│                  │  14. 加盟                                                   │
│                  │  15. 投資                                                   │
│                  │                                                             │
│                  │  ┌─────────────────────────────────────────────────────┐  │
│                  │  │ ⚠️ 半導體產業特性：                                 │  │
│                  │  │                                                     │  │
│                  │  │ 範疇三通常佔總排放的 **70-90%**！                   │  │
│                  │  │ - 類別 1（採購）：矽晶圓、化學品、氣體              │  │
│                  │  │ - 類別 11（使用）：晶片在客戶產品中的用電           │  │
│                  │  └─────────────────────────────────────────────────────┘  │
│                  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│                  │                                                             │
│                  │  ## 📈 半導體產業的排放結構                                 │
│                  │                                                             │
│                  │  ┌─────────────────────────────────────────────────────┐  │
│                  │  │        半導體產業典型排放結構                       │  │
│                  │  │                                                     │  │
│                  │  │         ╭─────────────╮                            │  │
│                  │  │        ╱               ╲                           │  │
│                  │  │       │   範疇二 65%    │                          │  │
│                  │  │       │   （用電）      │                          │  │
│                  │  │        ╲               ╱                           │  │
│                  │  │         ╰─────────────╯                            │  │
│                  │  │    範疇一 15%          範疇三 20%                   │  │
│                  │  │   （製程氣體）         （供應鏈）                   │  │
│                  │  └─────────────────────────────────────────────────────┘  │
│                  │                                                             │
│                  │  **關鍵洞察：**                                             │
│                  │  - ⚡ **範疇二是主戰場**：提升能源效率、採購綠電            │
│                  │  - 🔬 **範疇一需技術突破**：替代製程氣體、提升回收率        │
│                  │  - 🔗 **範疇三需供應鏈協作**：要求供應商減碳、              │
│                  │    選擇低碳材料                                             │
│                  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│                  │                                                             │
│                  │  ## 🎯 盤查的五大步驟                                       │
│                  │                                                             │
│                  │  ┌─────────────────────────────────────────────────────┐  │
│                  │  │  1️⃣ 設定邊界 → 2️⃣ 識別排放源 → 3️⃣ 收集數據 →         │  │
│                  │  │  4️⃣ 計算排放量 → 5️⃣ 報告與查證                        │  │
│                  │  └─────────────────────────────────────────────────────┘  │
│                  │                                                             │
│                  │  **步驟說明：**                                             │
│                  │  1. **設定邊界**：定義盤查範圍（哪些廠區、哪些設施）        │
│                  │  2. **識別排放源**：列出所有可能的排放源                    │
│                  │  3. **收集數據**：收集活動數據（用電量、燃料用量等）        │
│                  │  4. **計算排放量**：活動數據 × 排放係數                     │
│                  │  5. **報告與查證**：編製盤查報告，必要時進行第三方查證      │
│                  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│                  │                                                             │
│                  │  ## 🏆 盤查品質的關鍵原則                                   │
│                  │                                                             │
│                  │  根據 GHG Protocol，高品質的盤查應符合以下原則：            │
│                  │                                                             │
│                  │  - ✅ **相關性（Relevance）**：反映企業的真實排放           │
│                  │  - ✅ **完整性（Completeness）**：涵蓋所有排放源            │
│                  │  - ✅ **一致性（Consistency）**：方法一致，可比較           │
│                  │  - ✅ **準確性（Accuracy）**：減少誤差與不確定性            │
│                  │  - ✅ **透明性（Transparency）**：清楚揭露假設與方法        │
│                  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│                  │                                                             │
│                  │  ## 📝 小結                                                 │
│                  │                                                             │
│                  │  **今天學到的重點：**                                       │
│                  │                                                             │
│                  │  1. 🌍 碳盤查是企業計算溫室氣體排放的系統性過程             │
│                  │  2. 📊 GHG Protocol 是全球標準，分為三大範疇                │
│                  │  3. 🏭 半導體產業的排放特性：                               │
│                  │     - 範疇一：製程氣體 GWP 極高                             │
│                  │     - 範疇二：用電佔大宗（60-70%）                          │
│                  │     - 範疇三：供應鏈排放最多（70-90%）                      │
│                  │  4. 🎯 盤查五步驟：邊界 → 識別 → 收集 → 計算 → 報告        │
│                  │                                                             │
│                  │  **下一單元預告：**                                         │
│                  │  我們將深入學習如何**劃分範疇一、二、三**，並練習識別      │
│                  │  您公司的具體排放源！                                       │
│                  │                                                             │
│                  │  ───────────────────────────────────────────────────────   │
│                  │                                                             │
│                  │  [← 上一單元]              [完成本單元 →]                  │
│                  │                                                             │
└──────────────────┴─────────────────────────────────────────────────────────────┘
```

---

## 📊 字數統計

### Notion 風格內容字數

**統計範圍**：從「## 💡 什麼是溫室氣體盤查？」到「## 📝 小結」

- **總字數**：約 **1,800 字**（繁體中文字符）
- **段落數**：9 個主要段落
- **Mermaid 圖表**：3 個
- **引言框**：5 個
- **列表項目**：約 30 個

### 內容結構分析

```
📚 學習目標 (3 項)                     →  50 字
💡 什麼是溫室氣體盤查？                →  150 字
📊 GHG Protocol 架構                  →  100 字
🏭 三大範疇的劃分                      →  800 字
  ├─ 🔥 範疇一                        →  200 字
  ├─ ⚡ 範疇二                        →  200 字
  └─ 🌐 範疇三                        →  400 字
📈 半導體產業的排放結構                →  150 字
🎯 盤查的五大步驟                      →  200 字
🏆 盤查品質的關鍵原則                  →  100 字
📝 小結                               →  150 字
───────────────────────────────────
總計                                  ≈  1,800 字
```

---

## 🎨 側邊欄設計特色

### 1. 課綱側邊欄（左側，寬度 20%）

**功能：**
- ✅ 顯示完整 12 單元課綱
- ✅ 分模組展示（4 個模組）
- ✅ 當前單元高亮顯示
- ✅ 顯示完成狀態（✓ 已完成、○ 未開始）
- ✅ 顯示預估時間
- ✅ 底部顯示整體進度條

**視覺設計：**
- 使用分隔線區分模組
- 當前單元使用不同背景色
- 已完成單元顯示綠色勾選
- 進度條使用漸層色

### 2. 內容區域（右側，寬度 80%）

**功能：**
- ✅ 顯示 Notion 風格教學內容
- ✅ 支援 Markdown 渲染
- ✅ 支援 Mermaid 圖表
- ✅ 支援引言框（藍色邊框）
- ✅ 底部導航按鈕

**視覺設計：**
- 清晰的標題層級
- emoji 增加視覺吸引力
- 引言框使用淺藍背景
- 充足的行距與留白

---

## 💻 技術實現建議

### React 組件結構

```typescript
<div className="flex h-screen">
  {/* 側邊欄 */}
  <aside className="w-1/5 bg-gray-50 border-r overflow-y-auto">
    <CurriculumSidebar 
      curriculum={curriculum}
      currentUnitId="U1"
      completedUnits={["U1"]}
      onUnitClick={handleUnitClick}
    />
  </aside>

  {/* 內容區域 */}
  <main className="w-4/5 overflow-y-auto p-8">
    <LearningContent 
      unit={currentUnit}
      onComplete={handleComplete}
    />
  </main>
</div>
```

### 側邊欄組件

```typescript
const CurriculumSidebar: React.FC<{
  curriculum: LearningCurriculum;
  currentUnitId: string;
  completedUnits: string[];
  onUnitClick: (unitId: string) => void;
}> = ({ curriculum, currentUnitId, completedUnits, onUnitClick }) => {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">📚 課程大綱</h2>
      
      {curriculum.modules.map(module => (
        <div key={module.moduleId} className="mb-6">
          <h3 className="font-semibold text-sm mb-2">
            📖 {module.moduleName}
          </h3>
          
          {module.units.map(unit => (
            <div
              key={unit.unitId}
              onClick={() => onUnitClick(unit.unitId)}
              className={`
                p-2 mb-1 rounded cursor-pointer text-sm
                ${unit.unitId === currentUnitId 
                  ? 'bg-blue-100 border-l-4 border-blue-500' 
                  : 'hover:bg-gray-100'}
              `}
            >
              <div className="flex items-start gap-2">
                <span>
                  {completedUnits.includes(unit.unitId) ? '✓' : '○'}
                </span>
                <div className="flex-1">
                  <div>{unit.title}</div>
                  <div className="text-xs text-gray-500">
                    [{unit.estimatedMinutes} min]
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
      
      {/* 進度條 */}
      <div className="mt-6 pt-4 border-t">
        <div className="text-sm mb-2">
          進度：{completedUnits.length}/{curriculum.totalUnits}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full"
            style={{ 
              width: `${(completedUnits.length / curriculum.totalUnits) * 100}%` 
            }}
          />
        </div>
      </div>
    </div>
  );
};
```

---

## 📱 響應式設計

### 桌面版（≥ 1024px）
- 側邊欄固定顯示（20% 寬度）
- 內容區域（80% 寬度）

### 平板版（768px - 1023px）
- 側邊欄可摺疊
- 點擊按鈕展開/收起
- 內容區域自適應

### 手機版（< 768px）
- 側邊欄預設隱藏
- 底部顯示「課綱」按鈕
- 點擊彈出全屏課綱

---

**文檔版本**：v1.0  
**建立日期**：2025-11-26  
**內容字數**：約 1,800 字（Notion 風格內容）

```

---

<a id="file-docs-ai_teaching-ai教學_實作狀態-md"></a>
# File: docs/AI_Teaching/AI教學_實作狀態.md

```markdown
# AI 教學模組 - 實作狀態報告

> 當前實作進度與待開發功能清單

**版本**：v2.0 (改進版設計)  
**檢查日期**：2025-11-26  
**狀態**：🔄 部分實作

---

## 📊 實作進度總覽

### 整體進度

```
總功能：15 個主要功能
已實作：9 個 (60%)
未實作：6 個 (40%)
```

**進度條：**
```
██████████████████░░░░░░░░░░ 60%
```

---

## ✅ 已實作功能

### 1. 基礎 Multi-Agent 架構 ✅

**實作檔案：**
- `services/agents/BaseAgent.ts` ✅
- `services/agents/AgentOrchestrator.ts` ✅
- `services/agents/CurriculumArchitect.ts` ✅
- `services/agents/ContentProductionTeam.ts` ✅
- `services/agents/AssessmentSpecialist.ts` ✅

**功能狀態：**
- ✅ 4 個 Agent 類別已建立
- ✅ Agent 協作流程已實現
- ✅ 基本的學習單元生成
- ✅ 答題分析與標籤更新

**限制：**
- ⚠️ 使用簡單的課程模板，非動態生成
- ⚠️ 沒有 RAG 整合
- ⚠️ 內容深度不足（約 500-1000 字）

---

### 2. 基礎學習介面 ✅

**實作檔案：**
- `components/AIConsultant/AILearningInterface.tsx` ✅
- `components/AIConsultant/MermaidDiagram.tsx` ✅

**功能狀態：**
- ✅ Markdown 內容渲染
- ✅ Mermaid 圖表支援
- ✅ 情境式問答 UI
- ✅ 答題提交與下一單元載入

**限制：**
- ❌ 沒有側邊欄課綱
- ❌ 沒有進度追蹤
- ❌ 沒有學習儀表板
- ❌ 沒有企業回饋收集欄位

---

### 3. 基礎類型定義 ✅

**實作檔案：**
- `components/AIConsultant/types.ts` ✅
- `services/agents/types.ts` ✅

**功能狀態：**
- ✅ `UserProfile` 類型
- ✅ `LearningUnit` 類型
- ✅ `QuestionOption` 類型
- ✅ `LearningContext` 類型

**限制：**
- ❌ 缺少 `LearningSetup` 類型（學習設定）
- ❌ 缺少 `LearningCurriculum` 類型（完整課綱）
- ❌ 缺少 `CompanyFeedback` 類型（企業回饋）
- ❌ 缺少 `LearningProgress` 類型（進度追蹤）

---

### 4. Gemini API 整合 ✅

**實作檔案：**
- `components/AIConsultant/services/geminiService.ts` ✅

**功能狀態：**
- ✅ Gemini API 呼叫
- ✅ JSON 解析
- ✅ 錯誤處理

---

### 5. 課程模板系統 ✅

**實作檔案：**
- `components/AIConsultant/services/courseTemplates.ts` ✅

**功能狀態：**
- ✅ 預定義課程模板
- ✅ 多個課程主題

**限制：**
- ⚠️ 靜態模板，非動態生成
- ⚠️ 內容深度不足
- ⚠️ 缺少實務工具與案例

---

## ❌ 未實作功能

### 階段 0：學習設定（已實作）

#### 1. 背景調查問卷 ✅

**實作檔案：**
- `components/AIConsultant/LearningSetupWizard.tsx` ✅
- `services/LearningSetupService.ts` ✅

**功能狀態：**
- ✅ 4 步驟問卷 UI
- ✅ 從 Project Nexus 自動帶入資料 (Mocked)
- ✅ 手動選擇背景選項
- ✅ 資料儲存至 Firebase

**資料結構：**
```typescript
interface LearningSetup {
    industry: string;
    companySize: 'small' | 'medium' | 'large';
    role: string;
    knowledgeLevel: {
        esg: 'beginner' | 'intermediate' | 'advanced';
        carbon: 'beginner' | 'intermediate' | 'advanced';
        reporting: 'beginner' | 'intermediate' | 'advanced';
    };
    learningPreferences: {
        focusAreas: string[];
        learningGoals: string[];
        timeCommitment: '15min' | '30min' | '60min';
    };
    companyContext: {
        hasESGReport: boolean;
        hasCarbonInventory: boolean;
        hasNetZeroTarget: boolean;
        mainChallenges: string[];
    };
}
```

**預估工作量**：3-4 天

---

#### 2. 完整課綱生成 ✅

**實作檔案：**
- `services/agents/CurriculumArchitect.ts` ✅
- `components/AIConsultant/CurriculumView.tsx` ✅

**功能狀態：**
- ✅ 根據用戶背景生成 10-15 單元課綱
- ✅ 模組化課綱結構
- ✅ 難度分級

#### 3. 課綱展示與確認 UI ✅

**實作檔案：**
- `components/AIConsultant/CurriculumView.tsx` ✅

**功能狀態：**
- ✅ 完整課綱展示
- ✅ 模組折疊/展開
- ✅ 開始學習按鈕

---

### 階段 1：RAG 知識庫（完全未實作）

#### 4. RAG Service ❌

**需要實作：**
- [ ] `services/RAGService.ts`
- [ ] 向量資料庫整合（Firestore Vector Search 或 Pinecone）
- [ ] 文件檢索功能
- [ ] Metadata 過濾
- [ ] 相關性排序

**核心方法：**
```typescript
class RAGService {
    async retrieve(
        query: string,
        tags?: string[],
        industry?: string,
        topK: number = 5
    ): Promise<Document[]>;
    
    async embedQuery(query: string): Promise<number[]>;
}
```

**預估工作量**：5-7 天

---

#### 5. 知識庫文件處理 ❌

**需要實作：**
- [ ] PDF 文件提取（PyPDF2, pdfplumber）
- [ ] 文字分段（Chunking）
- [ ] 向量化（OpenAI Embeddings / Google Embeddings）
- [ ] 存入向量資料庫
- [ ] Metadata 設計與標註

**預估工作量**：7-10 天

---

#### 6. ContentProductionTeam RAG 整合 ❌

**需要實作：**
- [ ] 修改 `ContentProductionTeam.produceUnit()` 加入 RAG 檢索
- [ ] 根據主題檢索相關文件
- [ ] 將文件內容整合到 Prompt
- [ ] 生成深度內容（3,000-7,000 字）

**預估工作量**：2-3 天

---

### 階段 2：企業回饋收集（已實作）

#### 7. 企業回饋欄位 ✅

**實作檔案：**
- `components/AIConsultant/AILearningInterface.tsx` ✅

**功能狀態：**
- ✅ UI 顯示企業回饋輸入框
- ✅ 回饋資料收集

#### 8. 企業回饋儲存 ✅

**實作檔案：**
- `services/FeedbackService.ts` ✅

**功能狀態：**
- ✅ Firebase `company_feedbacks` 集合
- ✅ 回饋儲存邏輯

---

### 階段 3：進度追蹤（部分實作）

#### 9. 側邊欄課綱 ✅

**實作檔案：**
- `components/AIConsultant/CurriculumSidebar.tsx` ✅

**功能狀態：**
- ✅ 完整課綱顯示
- ✅ 當前單元高亮
- ✅ 完成狀態標記
- ✅ 進度條
- ✅ 單元點擊跳轉

---

#### 10. 學習儀表板 ❌

**需要實作：**
- [ ] `LearningDashboard.tsx` 組件
- [ ] 整體進度顯示
- [ ] 學習統計（時間、正確率）
- [ ] 已掌握主題標籤
- [ ] 下一步建議

**預估工作量**：2 天

---

#### 11. 進度資料庫 ❌

**需要實作：**
- [ ] Firestore `learning_progress` 集合
- [ ] 進度自動儲存
- [ ] 跨裝置同步

**預估工作量**：1 天

---

### 階段 4：資料庫設計（完全未實作）

#### 12. Firestore Schema ❌

**需要實作：**
- [ ] `learning_setups` 集合
- [ ] `learning_curriculums` 集合
- [ ] `learning_progress` 集合
- [ ] `company_feedbacks` 集合
- [ ] Security Rules 設定

**NoSQL Schema (Firestore):**
```javascript
// learning_setups/{userId}
{
    industry: "半導體",
    companySize: "large",
    role: "manager",
    knowledgeLevel: { ... },
    learningPreferences: { ... },
    companyContext: { ... },
    createdAt: Timestamp
}

// learning_curriculums/{curriculumId}
{
    userId: "user_123",
    setupId: "setup_123",
    modules: [ ... ],
    createdAt: Timestamp
}

// learning_progress/{userId}
{
    curriculumId: "curr_123",
    completedUnits: ["unit_1", "unit_2"],
    currentUnitId: "unit_3",
    tags: ["tag1", "tag2"],
    stats: {
        totalTimeMinutes: 120,
        correctRate: 0.85
    },
    updatedAt: Timestamp
}

// company_feedbacks/{feedbackId}
{
    userId: "user_123",
    type: "pain_points",
    content: "...",
    context: {
        unitId: "unit_5",
        questionId: "q_2"
    },
    collectedAt: Timestamp
}
```

**預估工作量**：1-2 天

---

### 階段 5：內容深度提升（部分實作）

#### 13. 深度課程內容 ⚠️

**目前狀態：**
- ✅ 有基礎課程模板
- ❌ 內容深度不足（約 500-1000 字）
- ❌ 缺少實務工具
- ❌ 缺少案例研究
- ❌ 缺少實作練習

**需要改進：**
- [ ] 將每個單元擴展到 3,000-7,000 字
- [ ] 加入實務操作步驟
- [ ] 提供 Excel 工具模板
- [ ] 加入真實案例
- [ ] 設計實作練習題

**預估工作量**：每個課程 10-15 天

---

#### 14. 課程主題擴充 ❌

**目前狀態：**
- ✅ 有基礎課程模板（約 5-6 個主題）
- ❌ 缺少完整的 150+ 主題課程

**需要開發：**
根據 `AI教學_課程主題清單.md`，需要開發：
- [ ] 碳盤查完整課程（24 單元，18 小時）
- [ ] SBTi 課程（16 單元，12 小時）
- [ ] TCFD 課程（20 單元，15 小時）
- [ ] ISO 14064 課程（14 單元，10 小時）
- [ ] ISO 50001 課程（16 單元，12 小時）
- [ ] ESG 報告課程（18 單元，14 小時）
- [ ] 其他 ISO 與 ESG 主題課程

**預估工作量**：每個課程 10-15 天，總計 3-6 個月

---

### 階段 6：進階功能（完全未實作）

#### 15. 學習報告生成 ❌

**需要實作：**
- [ ] 學習完成報告
- [ ] 已掌握技能清單
- [ ] 學習統計圖表
- [ ] 證書生成（選配）

**預估工作量**：3-4 天

---

## 📅 實施優先級與時程規劃

### Phase 1：核心功能（4-6 週）

**優先級：高**

1. **學習設定問卷**（1 週）
   - 背景調查問卷 UI
   - 資料結構設計
   - 從 Project Nexus 整合

2. **完整課綱生成**（1 週）
   - CurriculumArchitect 改進
   - 課綱展示 UI
   - 資料庫 Schema

3. **側邊欄課綱**（1 週）
   - CurriculumSidebar 組件
   - 進度追蹤
   - 響應式設計

4. **企業回饋收集**（1 週）
   - 回饋欄位 UI
   - 資料庫設計
   - 儲存邏輯

### Phase 2：RAG 知識庫（6-8 週）⏸️ **已暫停**

**決策**: RAG 向量資料庫是通用基礎設施，可服務多個模組（AI 教學、合法合規、問答機器人）。暫停實作，待學習完成 PDF → Firestore 向量資料庫流程後再進行。

**學習計畫**: 參考 [`RAG_學習與實作規劃.md`](file:///Users/jon/Desktop/Antigravity開發/IFRSrepotAgent/RAG_學習與實作規劃.md)

**優先級**: 高（但需要先學習）

**預計時程**: 2-3 週（學習 + 實作）

**技術選型**: Firestore + Vertex AI Embeddings (推薦)

---

### Phase 2 替代方案：內容深度提升（持續進行）

在 RAG 完成前，可以先進行：

1. **手動建立深度課程內容**
   - 參考 `AI教學_課程設計指南.md` 的單元模板
   - 撰寫 1-2 個深度單元（5,000+ 字）
   - 加入實務工具與案例

2. **優化現有 AI 生成內容**
   - 改進 ContentProductionTeam 的 Prompt
   - 加入更詳細的產業知識
   - 提供更多範例與模板

3. **建立案例庫**
   - 收集真實企業案例
   - 整理最佳實踐
   - 建立常見問題庫


### Phase 3：深度課程開發（3-6 個月）

**優先級：中**

1. **碳盤查課程**（3 週）
   - 24 單元，18 小時
   - 深度內容（5,000+ 字/單元）

2. **SBTi 課程**（2 週）
   - 16 單元，12 小時

3. **TCFD 課程**（2.5 週）
   - 20 單元，15 小時

4. **其他課程**（持續開發）
   - ISO 14064, 50001
   - ESG 報告
   - 產業特定課程

### Phase 4：進階功能（2-3 週）

**優先級：低**

1. **學習儀表板**（1 週）
2. **學習報告生成**（1 週）
3. **UI/UX 優化**（1 週）

---

## 🎯 立即可開始的工作

### 最小可行產品（MVP）範圍

**目標**：2 個月內完成基礎功能

**包含：**
1. ✅ 學習設定問卷（4 步驟）
2. ✅ 完整課綱生成（10-15 單元）
3. ✅ 側邊欄課綱與進度追蹤
4. ✅ 企業回饋收集
5. ✅ 1 個深度課程（碳盤查，24 單元）
6. ✅ 基礎 RAG 整合（50 個主題）

**不包含：**
- ❌ 完整 150+ 主題課程
- ❌ 學習報告生成
- ❌ 證書系統
- ❌ 協作學習功能

---

## 📊 資源需求評估

### 開發人力

**最小團隊配置：**
- **前端工程師**：1 人（UI 組件、整合）
- **後端工程師**：1 人（RAG、資料庫）
- **內容創作者**：1-2 人（課程內容、案例）
- **專案經理**：0.5 人（協調、品質控制）

### 技術資源

**必要服務：**
- ✅ Google Gemini API（已有）
- ✅ Firebase (Firestore, Auth)（已有）
- ❌ 向量資料庫（Firestore Vector Search 或 Pinecone）
- ❌ OpenAI Embeddings API（或 Google Embeddings）

**預估成本：**
- 向量資料庫：$50-200/月
- Embeddings API：$100-300/月
- 總計：$150-500/月

---

## 🚀 建議行動

### 短期（1-2 週）

1. **確認優先級**
   - 決定是否先做 MVP
   - 確認資源配置

2. **開始 Phase 1**
   - 學習設定問卷
   - 完整課綱生成

3. **RAG 技術選型**
   - 選擇向量資料庫
   - 測試 Embeddings API

### 中期（2-3 個月）

1. **完成 Phase 1 & 2**
   - 核心功能上線
   - RAG 知識庫建立

2. **開發第一個深度課程**
   - 碳盤查完整課程
   - 測試與優化

### 長期（3-6 個月）

1. **擴充課程內容**
   - 開發 6 個主要課程
   - 持續優化內容品質

2. **進階功能開發**
   - 學習報告
   - 證書系統
   - 協作學習

---

**文檔版本**：v1.0  
**最後更新**：2025-11-26  
**下次檢查**：開發啟動後每週更新

```

---

<a id="file-docs-ai_teaching-ai教學_深度範例-md"></a>
# File: docs/AI_Teaching/AI教學_深度範例.md

```markdown
# AI 教學模組 - 深度學習範例

> 展示真正有深度的教學內容設計

**模擬用戶**：張經理  
**產業**：半導體製造  
**職位**：永續經理  
**日期**：2025-11-26

---

## 📚 重新規劃的課綱結構

### 原課綱問題分析

**原本的課綱（過於簡化）：**
```
📖 模組一：碳盤查基礎（4 單元，2.25 小時）
├─ U1. 溫室氣體盤查概論 [30 min]
├─ U2. 範疇一、二、三的劃分 [30 min]
├─ U3. 半導體產業的排放特性 [30 min]
└─ U4. Scope 3 數據收集實務 [45 min]
```

**問題：**
- ❌ 每個主題都太大，無法在 30 分鐘內深入講解
- ❌ 「範疇一、二、三的劃分」應該是 3 個獨立單元
- ❌ 「盤查五大步驟」被省略，但這是核心實務
- ❌ 缺乏實作練習與工具

---

### 改進後的課綱（深度版）

```
📚 課程：半導體產業碳盤查實務完整指南
總單元：24 個  |  預估時間：18 小時

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 模組一：碳盤查基礎概念（3 單元，1.5 小時）

├─ U1. 溫室氣體與氣候變遷科學基礎 [30 min]
│  ├─ 溫室效應原理
│  ├─ 六大溫室氣體介紹
│  ├─ GWP（全球暖化潛勢）概念
│  ├─ 氣候變遷的商業影響
│  └─ 為何企業需要進行碳盤查

├─ U2. GHG Protocol 標準架構 [30 min]
│  ├─ GHG Protocol 發展歷史
│  ├─ 企業盤查標準 vs 產品盤查標準
│  ├─ 五大盤查原則詳解
│  ├─ 與 ISO 14064 的關係
│  └─ 台灣法規要求

└─ U3. 碳盤查在企業永續策略中的角色 [30 min]
   ├─ 碳盤查與 ESG 的關係
   ├─ 碳盤查與 TCFD 的關係
   ├─ 碳盤查與 SBTi 的關係
   ├─ 供應鏈碳管理趨勢
   └─ 案例：台積電的碳盤查歷程

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 模組二：範疇一排放源識別與計算（5 單元，3.5 小時）

├─ U4. 範疇一定義與邊界 [30 min]
│  ├─ 什麼是「直接擁有或控制」
│  ├─ 組織邊界設定（股權法 vs 控制法）
│  ├─ 營運邊界設定
│  ├─ 半導體產業的邊界挑戰
│  └─ 練習：設定您公司的組織邊界

├─ U5. 固定燃燒源排放 [45 min]
│  ├─ 鍋爐、加熱爐、焚化爐識別
│  ├─ 燃料類型與排放係數
│  ├─ 活動數據收集方法
│  ├─ 計算公式與範例
│  ├─ 數據品質管理
│  └─ 練習：計算鍋爐的碳排放

├─ U6. 移動燃燒源排放 [30 min]
│  ├─ 公務車、堆高機、發電機
│  ├─ 油耗數據收集
│  ├─ 計算方法
│  └─ 練習：計算車輛排放

├─ U7. 製程排放（半導體產業重點）[60 min]
│  ├─ 什麼是製程排放
│  ├─ 半導體製程氣體清單（PFCs, SF₆, NF₃, CF₄）
│  ├─ 高 GWP 氣體的挑戰
│  ├─ 排放係數來源（IPCC, US EPA）
│  ├─ 使用量 vs 排放量
│  ├─ 破壞去除效率（DRE）
│  ├─ 計算方法與案例
│  ├─ 減量技術介紹
│  └─ 練習：計算製程氣體排放

└─ U8. 逸散排放 [45 min]
   ├─ 冷媒逸散（空調、冷凍系統）
   ├─ 滅火器逸散
   ├─ 其他逸散源
   ├─ 逸散率估算方法
   ├─ 計算方法
   └─ 練習：計算冷媒逸散排放

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 模組三：範疇二排放源識別與計算（3 單元，2 小時）

├─ U9. 範疇二定義與計算方法 [30 min]
│  ├─ 能源間接排放的定義
│  ├─ 位置基準法 vs 市場基準法
│  ├─ 台灣電力排放係數
│  ├─ 再生能源憑證（T-REC）
│  └─ 綠電採購的碳排放計算

├─ U10. 外購電力排放計算 [45 min]
│  ├─ 電費單解讀
│  ├─ 用電數據收集
│  ├─ 不同電壓等級的排放係數
│  ├─ 計算範例
│  ├─ 半導體產業的用電特性
│  ├─ 能源管理系統整合
│  └─ 練習：計算您公司的用電排放

└─ U11. 外購蒸汽與冷熱排放 [45 min]
   ├─ 蒸汽排放計算
   ├─ 區域供冷供熱
   ├─ 排放係數選擇
   └─ 練習：計算蒸汽排放

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 模組四：範疇三排放源識別與計算（6 單元，4.5 小時）

├─ U12. 範疇三概論與 15 個類別 [45 min]
│  ├─ 價值鏈的概念
│  ├─ 15 個類別完整介紹
│  ├─ 半導體產業的重點類別
│  ├─ 數據收集挑戰
│  └─ 優先順序評估方法

├─ U13. 類別 1：採購商品與服務（半導體重點）[60 min]
│  ├─ 什麼是採購商品與服務
│  ├─ 半導體產業的主要採購項目
│  ├─ 供應商特定法
│  ├─ 平均數據法
│  ├─ 支出基準法
│  ├─ 排放係數資料庫
│  ├─ 供應商議合策略
│  ├─ 計算範例
│  └─ 練習：估算矽晶圓的碳排放

├─ U14. 類別 2-8：其他上游排放 [45 min]
│  ├─ 類別 2：資本財
│  ├─ 類別 3：燃料與能源相關活動
│  ├─ 類別 4：上游運輸與配送
│  ├─ 類別 5：營運產生的廢棄物
│  ├─ 類別 6：商務旅行
│  ├─ 類別 7：員工通勤
│  ├─ 類別 8：上游租賃資產
│  └─ 各類別計算方法簡介

├─ U15. 類別 11：售出產品的使用（半導體重點）[45 min]
│  ├─ 晶片在客戶產品中的用電
│  ├─ 使用階段排放估算方法
│  ├─ 產品生命週期評估
│  ├─ 計算範例
│  └─ 練習：估算晶片使用階段排放

├─ U16. 類別 9-15：其他下游排放 [30 min]
│  ├─ 類別 9：下游運輸與配送
│  ├─ 類別 10：售出產品的加工
│  ├─ 類別 12：售出產品的報廢處理
│  ├─ 類別 13-15：其他下游排放
│  └─ 各類別計算方法簡介

└─ U17. 範疇三數據收集實務 [45 min]
   ├─ 供應商問卷設計
   ├─ 數據品質評估
   ├─ 數據缺口處理
   ├─ 數據管理系統
   ├─ 供應商議合技巧
   └─ 案例：某半導體公司的 Scope 3 專案

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 模組五：碳盤查實務操作（5 單元，3.5 小時）

├─ U18. 盤查專案規劃與啟動 [45 min]
│  ├─ 盤查專案目標設定
│  ├─ 團隊組織與職責
│  ├─ 時程規劃
│  ├─ 預算編列
│  ├─ 利害關係人溝通
│  └─ 專案啟動會議

├─ U19. 數據收集系統建置 [45 min]
│  ├─ 數據收集表單設計
│  ├─ 數據來源識別
│  ├─ 數據收集流程
│  ├─ 數據品質控制
│  ├─ Excel 工具使用
│  └─ 練習：設計您公司的數據收集表單

├─ U20. 排放量計算與彙整 [45 min]
│  ├─ 計算工具使用
│  ├─ 排放量彙整
│  ├─ 數據檢核
│  ├─ 不確定性評估
│  └─ 練習：使用 Excel 計算工具

├─ U21. 盤查報告編製 [45 min]
│  ├─ 報告架構
│  ├─ 必要揭露內容
│  ├─ 數據視覺化
│  ├─ 報告撰寫技巧
│  └─ 報告範本使用

└─ U22. 第三方查證準備 [30 min]
   ├─ 什麼是第三方查證
   ├─ ISO 14064-3 標準
   ├─ 查證流程
   ├─ 查證常見問題
   ├─ 查證文件準備
   └─ 案例：查證經驗分享

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 模組六：減量策略與持續改善（2 單元，1.5 小時）

├─ U23. 減量機會識別與評估 [45 min]
│  ├─ 碳排放熱點分析
│  ├─ 減量技術選項
│  ├─ 成本效益評估
│  ├─ 減量路徑規劃
│  └─ 案例：半導體業減量策略

└─ U24. 碳盤查持續改善 [45 min]
   ├─ 年度盤查循環
   ├─ 數據品質提升
   ├─ 系統化管理
   ├─ 內部稽核
   └─ 持續改善案例

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

總計：24 單元，18 小時
```

---

## 📖 深度單元範例

### U7. 製程排放（半導體產業重點）

**預估學習時間**：60 分鐘  
**內容字數**：約 5,000 字  
**難度**：中級

---

# 🔬 U7. 製程排放（半導體產業重點）

## 📚 學習目標

完成本單元後，您將能夠：
- 🎯 理解什麼是製程排放，以及為何對半導體產業特別重要
- 🎯 識別半導體製程中使用的高 GWP 氣體
- 🎯 掌握製程排放的計算方法
- 🎯 了解破壞去除效率（DRE）的概念與應用
- 🎯 評估製程排放的減量技術選項

---

## 💡 什麼是製程排放？

### 定義

**製程排放（Process Emissions）** 是指在工業製程中，因**化學反應或物理變化**而產生的溫室氣體排放，這些排放**不是來自燃料燃燒**。

> 📌 **關鍵區別**
> 
> - **燃燒排放**：燃燒天然氣產生 CO₂ → 範疇一（固定燃燒源）
> - **製程排放**：蝕刻製程使用 CF₄ 產生排放 → 範疇一（製程排放）

### 為何對半導體產業特別重要？

半導體製程排放的三大特性：

1. **高 GWP 氣體**
   - 半導體製程使用的氣體（如 SF₆, NF₃, CF₄）的 GWP 值極高
   - SF₆ 的 GWP = 23,500（是 CO₂ 的 23,500 倍）
   - 即使使用量很小，碳排放當量也非常高

2. **佔比顯著**
   - 製程排放通常佔半導體公司範疇一排放的 **70-90%**
   - 是範疇一減量的主要戰場

3. **技術複雜**
   - 製程氣體是製程必需，無法完全避免
   - 需要專業的破壞去除設備
   - 減量需要製程技術創新

---

## 🏭 半導體製程氣體清單

### 主要製程氣體分類

半導體製程使用的溫室氣體可分為四大類：

#### 1. 全氟化碳（PFCs - Perfluorocarbons）

**常見氣體：**
- **CF₄**（四氟化碳）
  - GWP：6,630
  - 用途：蝕刻、CVD 腔體清潔
  - 使用量：大

- **C₂F₆**（六氟乙烷）
  - GWP：11,100
  - 用途：蝕刻
  - 使用量：中

- **C₃F₈**（八氟丙烷）
  - GWP：8,900
  - 用途：蝕刻
  - 使用量：小

- **CHF₃**（三氟甲烷）
  - GWP：12,400
  - 用途：蝕刻
  - 使用量：中

#### 2. 氫氟碳化物（HFCs - Hydrofluorocarbons）

**常見氣體：**
- **CHF₃**（同上）
- **CH₂F₂**（二氟甲烷）
  - GWP：677
  - 用途：蝕刻
  - 使用量：小

#### 3. 六氟化硫（SF₆）

- **GWP：23,500**（最高！）
- 用途：CVD 腔體清潔、蝕刻
- 使用量：中
- 特性：化學性質極穩定，大氣壽命 3,200 年

#### 4. 三氟化氮（NF₃）

- **GWP：16,100**
- 用途：CVD 腔體清潔
- 使用量：大（逐漸取代 SF₆）
- 特性：破壞去除效率較高

### 製程氣體使用階段

```mermaid
graph LR
    A[氣體供應] --> B[製程使用]
    B --> C{排放路徑}
    C --> D[直接排放]
    C --> E[破壞去除設備]
    E --> F[處理後排放]
    
    style A fill:#E3F2FD
    style B fill:#FFF9C4
    style C fill:#FFE0B2
    style D fill:#FFCDD2
    style E fill:#C8E6C9
    style F fill:#B2DFDB
```

---

## 📊 製程排放的計算方法

### 基本計算公式

```
製程排放量 = 氣體使用量 × (1 - DRE) × GWP
```

**參數說明：**
- **氣體使用量**：製程實際使用的氣體量（kg）
- **DRE**：破壞去除效率（Destruction and Removal Efficiency）
- **GWP**：全球暖化潛勢（來自 IPCC AR5 或 AR6）

### 破壞去除效率（DRE）

**定義：**
DRE 是指破壞去除設備（如 Scrubber）能夠破壞或去除的氣體比例。

**計算公式：**
```
DRE (%) = (進入設備的氣體量 - 排出設備的氣體量) / 進入設備的氣體量 × 100%
```

**典型 DRE 值：**
- **燃燒式 Scrubber**：90-99%
- **電漿式 Scrubber**：95-99.5%
- **觸媒式 Scrubber**：85-95%

> ⚠️ **重要提醒**
> 
> DRE 值會隨著：
> - 設備類型而異
> - 氣體種類而異
> - 設備維護狀況而異
> - 操作條件而異
> 
> 建議：
> - 使用設備供應商提供的測試數據
> - 定期進行 DRE 測試
> - 保守估計（使用較低的 DRE 值）

### 計算範例

**情境：**
某半導體廠的蝕刻製程使用 CF₄

**數據：**
- CF₄ 年使用量：100 kg
- 破壞去除設備：燃燒式 Scrubber
- DRE：95%
- CF₄ 的 GWP：6,630（IPCC AR5）

**計算：**
```
製程排放量 = 100 kg × (1 - 0.95) × 6,630
           = 100 × 0.05 × 6,630
           = 33,150 kg CO₂e
           = 33.15 公噸 CO₂e
```

**解讀：**
- 雖然只使用 100 kg 的 CF₄
- 但因為 GWP 極高（6,630 倍）
- 即使有 95% 的破壞效率
- 仍產生 33.15 公噸的 CO₂ 當量排放

---

## 🔍 數據收集實務

### 1. 氣體使用量數據來源

**優先順序：**

**第一優先：流量計數據**
- 最準確的方法
- 即時監控氣體使用量
- 可整合至 EMS（能源管理系統）

**第二優先：採購發票**
- 根據氣體採購量
- 需扣除期末庫存
- 公式：使用量 = 期初庫存 + 採購量 - 期末庫存

**第三優先：製程配方估算**
- 根據製程配方的氣體用量
- 乘以生產批次數
- 準確度較低，僅作為參考

### 2. DRE 數據來源

**優先順序：**

**第一優先：實測數據**
- 委託第三方進行 DRE 測試
- 最準確但成本較高
- 建議每 1-2 年測試一次

**第二優先：設備供應商數據**
- 使用設備規格書提供的 DRE 值
- 需確認是針對特定氣體的數據

**第三優先：文獻值**
- 使用產業平均值
- 最不準確，僅作為初步估算

### 3. 數據品質檢核

**檢核清單：**

✅ **合理性檢查**
- 使用量是否符合生產規模？
- DRE 值是否在合理範圍內（80-99.5%）？
- 排放量是否與去年相近（若製程無重大變化）？

✅ **完整性檢查**
- 是否涵蓋所有使用製程氣體的設備？
- 是否涵蓋全年 12 個月？
- 是否有遺漏的氣體種類？

✅ **一致性檢查**
- 計算方法是否與去年一致？
- GWP 值是否使用同一版本（AR5 或 AR6）？
- 單位是否統一？

---

## 🛠️ 實務工具：製程排放計算表

### Excel 計算表範例

| 製程 | 氣體種類 | 使用量 (kg) | DRE (%) | GWP | 排放量 (t CO₂e) | 備註 |
|------|----------|-------------|---------|-----|-----------------|------|
| 蝕刻 A | CF₄ | 100 | 95% | 6,630 | 33.15 | 流量計數據 |
| 蝕刻 B | C₂F₆ | 50 | 95% | 11,100 | 27.75 | 流量計數據 |
| CVD 清潔 | NF₃ | 200 | 98% | 16,100 | 64.40 | 流量計數據 |
| CVD 清潔 | SF₆ | 30 | 90% | 23,500 | 70.50 | 採購量估算 |
| **總計** | - | **380** | - | - | **195.80** | - |

**計算公式（Excel）：**
```excel
排放量 = 使用量 × (1 - DRE%) × GWP / 1000
```

### 下載模板

> 📥 **Excel 計算工具**
> 
> 點擊下載：[製程排放計算表.xlsx](#)
> 
> 功能：
> - 自動計算排放量
> - 內建 GWP 值資料庫
> - 數據品質檢核
> - 圖表自動生成

---

## 📉 減量技術選項

### 1. 提升破壞去除效率（DRE）

**技術選項：**

**升級 Scrubber 設備**
- 從燃燒式升級至電漿式
- DRE 從 90% 提升至 99%
- 減量潛力：約 50-80%

**優化 Scrubber 操作條件**
- 調整溫度、壓力、停留時間
- DRE 提升 2-5%
- 減量潛力：約 10-30%

**定期維護與校正**
- 確保設備正常運作
- 避免 DRE 下降
- 減量潛力：維持現有水平

**成本效益分析：**
```
範例：升級 Scrubber
- 投資成本：500 萬元
- 年減量：100 公噸 CO₂e
- 碳價（假設）：500 元/公噸
- 年效益：5 萬元
- 回收年限：100 年（不划算！）

→ 結論：升級 Scrubber 的主要驅動力是法規要求，而非經濟效益
```

### 2. 替代製程氣體

**技術選項：**

**使用低 GWP 氣體**
- 以 NF₃（GWP 16,100）取代 SF₆（GWP 23,500）
- 減量潛力：約 30%

**使用非溫室氣體**
- 以 F₂（氟氣）取代 NF₃
- F₂ 不是溫室氣體（GWP = 0）
- 減量潛力：100%
- 挑戰：F₂ 毒性高、成本高

**挑戰：**
- 需要製程重新驗證
- 可能影響產品良率
- 需要設備改造

### 3. 優化製程配方

**技術選項：**

**降低氣體使用量**
- 優化製程參數
- 減少過量使用
- 減量潛力：10-30%

**提升氣體利用率**
- 改善氣體輸送系統
- 減少管路殘留
- 減量潛力：5-15%

### 4. 氣體回收再利用

**技術選項：**

**氣體回收系統**
- 回收未反應的氣體
- 純化後再利用
- 減量潛力：20-40%
- 挑戰：投資成本高

---

## 📋 案例研究：某半導體公司的製程排放減量專案

### 背景

**公司概況：**
- 12 吋晶圓廠
- 月產能：30,000 片
- 製程排放：5,000 公噸 CO₂e/年
- 主要氣體：NF₃, CF₄, SF₆

### 減量策略

**階段一：數據品質提升（Year 1）**
- 安裝流量計，取代採購量估算
- 進行 DRE 實測
- 發現：實際 DRE 比預期低 5%
- 結果：排放量上升 10%（但數據更準確）

**階段二：設備優化（Year 2）**
- 優化 Scrubber 操作條件
- DRE 從 92% 提升至 95%
- 減量：150 公噸 CO₂e/年（3%）

**階段三：製程改善（Year 3-4）**
- 優化蝕刻製程配方
- 降低 CF₄ 使用量 20%
- 減量：300 公噸 CO₂e/年（6%）

**階段四：氣體替代（Year 5）**
- 部分製程以 NF₃ 取代 SF₆
- 減量：500 公噸 CO₂e/年（10%）

### 成果

**總減量：**
- 950 公噸 CO₂e/年（19%）
- 投資成本：1,200 萬元
- 年營運成本增加：50 萬元

**經驗分享：**
1. 數據品質是減量的基礎
2. 設備優化是最快見效的方法
3. 製程改善需要跨部門合作
4. 氣體替代需要長期規劃

---

## ✅ 自我檢核清單

完成本單元後，請確認您能夠：

- [ ] 解釋什麼是製程排放，並舉出 3 個半導體製程氣體
- [ ] 說明為何 SF₆ 的 GWP 值特別高
- [ ] 使用公式計算製程排放量
- [ ] 解釋 DRE 的概念，並說明典型範圍
- [ ] 識別製程排放的數據來源
- [ ] 列出至少 3 種減量技術選項
- [ ] 評估減量技術的成本效益

---

## 🎯 實作練習

### 練習 1：計算您公司的製程排放

**情境：**
您的公司有以下製程氣體使用情況：

| 氣體 | 年使用量 (kg) | DRE (%) |
|------|---------------|---------|
| CF₄ | 150 | 93% |
| NF₃ | 300 | 97% |
| SF₆ | 50 | 90% |

**任務：**
1. 查詢各氣體的 GWP 值（使用 IPCC AR5）
2. 計算各氣體的排放量
3. 計算總排放量
4. 識別減量潛力最大的氣體

**提示：**
- CF₄ GWP = 6,630
- NF₃ GWP = 16,100
- SF₆ GWP = 23,500

<details>
<summary>點擊查看答案</summary>

**計算過程：**

CF₄ 排放量 = 150 × (1 - 0.93) × 6,630 / 1,000 = 69.62 t CO₂e
NF₃ 排放量 = 300 × (1 - 0.97) × 16,100 / 1,000 = 144.90 t CO₂e
SF₆ 排放量 = 50 × (1 - 0.90) × 23,500 / 1,000 = 117.50 t CO₂e

**總排放量 = 332.02 t CO₂e**

**減量潛力分析：**
1. NF₃：排放量最大（144.90 t），但 DRE 已經很高（97%）
2. SF₆：排放量第二（117.50 t），DRE 較低（90%），有提升空間
3. CF₄：排放量第三（69.62 t），DRE 中等（93%）

**建議：**
- 優先提升 SF₆ 的 DRE（從 90% 至 95%）
- 評估以 NF₃ 替代 SF₆ 的可行性
- 優化製程以降低 NF₃ 使用量

</details>

### 練習 2：評估減量方案

**情境：**
針對上述的 SF₆ 排放，有兩個減量方案：

**方案 A：升級 Scrubber**
- 投資成本：300 萬元
- DRE 提升至 95%
- 年減量：58.75 t CO₂e

**方案 B：氣體替代**
- 投資成本：500 萬元
- 以 NF₃ 完全取代 SF₆
- 年減量：約 70 t CO₂e（考慮 NF₃ 的排放）

**任務：**
1. 計算各方案的減量比例
2. 假設碳價 500 元/公噸，計算年效益
3. 計算回收年限
4. 推薦方案並說明理由

---

## 📚 延伸閱讀

### 推薦資源

1. **IPCC AR6 報告**
   - 最新的 GWP 值
   - [連結](#)

2. **US EPA - GHG Inventory Guidance**
   - 製程排放計算方法
   - [連結](#)

3. **SEMI S23 標準**
   - 半導體製程氣體排放指引
   - [連結](#)

4. **台灣半導體產業協會 - 碳盤查指引**
   - 產業特定指引
   - [連結](#)

### 相關單元

- **U5. 固定燃燒源排放**：了解其他範疇一排放源
- **U13. 類別 1：採購商品與服務**：了解氣體採購的範疇三排放
- **U23. 減量機會識別與評估**：深入學習減量策略

---

## 💬 常見問題

### Q1: 為什麼半導體製程要使用這些高 GWP 氣體？

**A:** 這些氣體具有特殊的化學性質，是製程必需的：
- **蝕刻**：需要高反應性的氣體來去除材料
- **CVD 腔體清潔**：需要能有效去除沉積物的氣體
- **化學穩定性**：製程需要穩定、可控的反應

目前正在研發替代氣體，但需要時間驗證對產品品質的影響。

### Q2: DRE 可以達到 100% 嗎？

**A:** 理論上不可能達到 100%，因為：
- 總會有極少量氣體未被破壞
- 設備本身有物理限制
- 實務上，95-99.5% 已經是很好的水平

宣稱 100% DRE 的設備需要特別謹慎評估。

### Q3: 如果沒有 Scrubber 設備怎麼辦？

**A:** 
- **短期**：使用 DRE = 0% 進行計算（保守估計）
- **中期**：規劃安裝 Scrubber 設備
- **長期**：這是法規趨勢，建議盡早規劃

沒有 Scrubber 的排放量會非常高，對碳盤查結果影響很大。

### Q4: 製程排放可以購買碳權抵銷嗎？

**A:** 
- **技術上**：可以，但成本極高
- **策略上**：不建議，應優先實質減量
- **趨勢**：未來法規可能限制抵銷比例

建議：
1. 優先提升 DRE
2. 其次優化製程
3. 最後才考慮抵銷

---

## 📝 單元小結

**關鍵重點：**

1. 🔬 **製程排放是半導體產業範疇一的主要來源**
   - 佔範疇一的 70-90%
   - 使用高 GWP 氣體（SF₆ GWP = 23,500）

2. 📊 **計算公式：使用量 × (1 - DRE) × GWP**
   - 需要準確的使用量數據
   - DRE 值建議實測
   - 使用最新的 GWP 值

3. 🛠️ **減量技術有多種選項**
   - 提升 DRE（最快見效）
   - 替代氣體（長期策略）
   - 優化製程（持續改善）

4. 💰 **減量成本高，主要驅動力是法規**
   - 經濟效益有限
   - 需要長期規劃
   - 跨部門合作是關鍵

**下一單元預告：**
在 **U8. 逸散排放** 中，我們將學習如何識別與計算冷媒、滅火器等逸散排放源，這是範疇一的另一個重要類別！

---

**單元完成時間**：2025-11-26  
**預估學習時間**：60 分鐘  
**實際內容字數**：約 5,200 字


```

---

<a id="file-docs-ai_teaching-ai教學_課程主題清單-md"></a>
# File: docs/AI_Teaching/AI教學_課程主題清單.md

```markdown
# AI 教學模組 - 課程主題清單

> 本文檔列出所有可能的學習主題，作為 RAG 知識庫建立的參考

**版本**：v1.0  
**建立日期**：2025-11-26  
**用途**：RAG 文件準備參考

---

## 📚 課程主題分類

### 🌍 類別一：ESG 基礎與框架

#### 1.1 ESG 概論
- **ESG-101** ESG 的定義與重要性
- **ESG-102** ESG 的發展歷史與趨勢
- **ESG-103** ESG 與企業永續發展
- **ESG-104** ESG 投資與評級機構
- **ESG-105** 利害關係人與重大性分析

#### 1.2 永續報告框架
- **ESG-201** GRI（Global Reporting Initiative）準則
- **ESG-202** SASB（Sustainability Accounting Standards Board）
- **ESG-203** TCFD（Task Force on Climate-related Financial Disclosures）
- **ESG-204** IFRS S1 & S2 永續揭露準則
- **ESG-205** CDP（Carbon Disclosure Project）
- **ESG-206** 整合性報告（Integrated Reporting）

#### 1.3 ESG 評級與認證
- **ESG-301** MSCI ESG 評級
- **ESG-302** Sustainalytics ESG 風險評級
- **ESG-303** DJSI（道瓊永續指數）
- **ESG-304** FTSE4Good 指數
- **ESG-305** B Corp 認證

---

### 🏭 類別二：環境管理（E - Environmental）

#### 2.1 氣候變遷與碳管理
- **ENV-101** 氣候變遷科學基礎
- **ENV-102** 溫室氣體盤查（GHG Protocol）
- **ENV-103** 碳足跡計算與管理
- **ENV-104** 範疇一、二、三排放源識別
- **ENV-105** 碳盤查實務操作
- **ENV-106** 碳中和與淨零排放
- **ENV-107** 內部碳定價機制
- **ENV-108** 碳權與碳交易

#### 2.2 科學基礎減量目標
- **ENV-201** SBTi（Science Based Targets initiative）概論
- **ENV-202** 1.5°C 路徑與減量目標設定
- **ENV-203** SBTi 目標驗證流程
- **ENV-204** 短期與長期減量目標
- **ENV-205** 供應鏈減碳（Scope 3）

#### 2.3 能源管理
- **ENV-301** 能源管理系統概論
- **ENV-302** 能源效率提升策略
- **ENV-303** 再生能源使用與採購
- **ENV-304** RE100 倡議
- **ENV-305** 能源轉型路徑規劃

#### 2.4 循環經濟與資源管理
- **ENV-401** 循環經濟原則與商業模式
- **ENV-402** 廢棄物管理與減量
- **ENV-403** 水資源管理
- **ENV-404** 原物料使用效率
- **ENV-405** 產品生命週期評估（LCA）

#### 2.5 生物多樣性與自然資本
- **ENV-501** 生物多樣性保護
- **ENV-502** TNFD（自然相關財務揭露）
- **ENV-503** 自然資本評估

---

### 👥 類別三：社會責任（S - Social）

#### 3.1 勞工權益與人權
- **SOC-101** 人權盡職調查
- **SOC-102** 勞動條件與工作環境
- **SOC-103** 多元、平等與包容（DEI）
- **SOC-104** 薪資公平與性別平等
- **SOC-105** 職業健康與安全

#### 3.2 供應鏈管理
- **SOC-201** 責任供應鏈管理
- **SOC-202** 供應商 ESG 評估
- **SOC-203** 衝突礦產管理
- **SOC-204** 現代奴役與強迫勞動防制

#### 3.3 社區關係與社會影響
- **SOC-301** 社區參與與發展
- **SOC-302** 社會影響評估
- **SOC-303** 企業慈善與志工服務

---

### 🏛️ 類別四：公司治理（G - Governance）

#### 4.1 公司治理架構
- **GOV-101** 董事會結構與獨立性
- **GOV-102** 董事會多元化
- **GOV-103** ESG 委員會設置
- **GOV-104** 高階管理層薪酬與 ESG 連結

#### 4.2 商業倫理與合規
- **GOV-201** 商業行為準則
- **GOV-202** 反貪腐與反賄賂
- **GOV-203** 利益衝突管理
- **GOV-204** 檢舉者保護機制

#### 4.3 風險管理
- **GOV-301** ESG 風險識別與評估
- **GOV-302** 氣候風險管理
- **GOV-303** 供應鏈風險管理

---

### 📋 類別五：ISO 管理系統標準

#### 5.1 品質管理
- **ISO-101** ISO 9001 品質管理系統
- **ISO-102** ISO 9001 實施與認證流程
- **ISO-103** 品質管理工具與方法

#### 5.2 環境管理
- **ISO-201** ISO 14001 環境管理系統
- **ISO-202** ISO 14064 溫室氣體盤查與查證
- **ISO-203** ISO 14067 產品碳足跡
- **ISO-204** ISO 14046 水足跡
- **ISO-205** ISO 14040/14044 生命週期評估

#### 5.3 職業健康安全
- **ISO-301** ISO 45001 職業健康安全管理系統
- **ISO-302** 職業安全風險評估
- **ISO-303** 職業健康管理實務

#### 5.4 能源管理
- **ISO-401** ISO 50001 能源管理系統
- **ISO-402** 能源績效指標（EnPI）
- **ISO-403** 能源基線與目標設定

#### 5.5 資訊安全
- **ISO-501** ISO 27001 資訊安全管理系統
- **ISO-502** 資訊安全風險評估
- **ISO-503** 個人資料保護（GDPR、PDPA）

#### 5.6 其他重要 ISO 標準
- **ISO-601** ISO 26000 社會責任指引
- **ISO-602** ISO 37001 反賄賂管理系統
- **ISO-603** ISO 20400 永續採購指引
- **ISO-604** ISO 37301 合規管理系統

---

### 📊 類別六：永續報告編製

#### 6.1 報告規劃與準備
- **RPT-101** 永續報告編製流程
- **RPT-102** 利害關係人議合
- **RPT-103** 重大性議題鑑別
- **RPT-104** 資料收集與管理

#### 6.2 報告內容撰寫
- **RPT-201** GRI 報告撰寫實務
- **RPT-202** TCFD 報告撰寫實務
- **RPT-203** SASB 報告撰寫實務
- **RPT-204** IFRS S2 財務量化揭露

#### 6.3 報告查證與發布
- **RPT-301** 第三方查證（AA1000、ISAE 3000）
- **RPT-302** 報告設計與視覺化
- **RPT-303** 報告溝通與利害關係人回應

---

### 🏢 類別七：產業特定主題

#### 7.1 半導體產業
- **IND-101** 半導體產業的碳排放特性
- **IND-102** 半導體製程的能源管理
- **IND-103** 半導體供應鏈減碳
- **IND-104** 半導體產業的水資源管理
- **IND-105** 半導體產業的化學品管理

#### 7.2 電子製造業
- **IND-201** 電子產品的循環經濟
- **IND-202** 電子廢棄物管理（WEEE）
- **IND-203** RoHS 與 REACH 合規
- **IND-204** 責任商業聯盟（RBA）

#### 7.3 金融業
- **IND-301** 永續金融與綠色金融
- **IND-302** ESG 整合投資
- **IND-303** 氣候相關金融風險

#### 7.4 製造業
- **IND-401** 製造業的能源效率
- **IND-402** 工業 4.0 與永續製造
- **IND-403** 製造業的廢棄物管理

---

### 🌐 類別八：國際法規與倡議

#### 8.1 歐盟法規
- **REG-101** CSRD（企業永續報告指令）
- **REG-102** EU 分類法（Taxonomy）
- **REG-103** CBAM（碳邊境調整機制）
- **REG-104** CSDDD（企業永續盡職調查指令）

#### 8.2 台灣法規
- **REG-201** 上市櫃公司永續報告書編製準則
- **REG-202** 氣候變遷因應法
- **REG-203** 溫室氣體減量及管理法
- **REG-204** 環境教育法

#### 8.3 國際倡議
- **REG-301** UN SDGs（聯合國永續發展目標）
- **REG-302** Paris Agreement（巴黎協定）
- **REG-303** UN Global Compact（聯合國全球盟約）

---

### 💼 類別九：實務應用與案例

#### 9.1 永續策略規劃
- **PRA-101** 永續願景與目標設定
- **PRA-102** 永續轉型路徑規劃
- **PRA-103** 永續績效管理

#### 9.2 利害關係人溝通
- **PRA-201** 投資人溝通
- **PRA-202** 客戶溝通
- **PRA-203** 員工溝通
- **PRA-204** 供應商溝通

#### 9.3 產業案例研究
- **PRA-301** 半導體業淨零案例
- **PRA-302** 電子業循環經濟案例
- **PRA-303** 金融業 ESG 整合案例

---

## 📁 RAG 文件準備建議

### 文件類型優先級

**高優先級（必備）：**
1. ✅ ISO 標準官方文件（ISO 14001, 14064, 50001 等）
2. ✅ GRI、SASB、TCFD 官方指引
3. ✅ 碳盤查與 SBTi 官方手冊
4. ✅ 台灣永續報告書編製準則
5. ✅ 產業特定指引（半導體、電子業）

**中優先級（重要）：**
1. ✅ IFRS S1/S2 準則文件
2. ✅ CDP 問卷指引
3. ✅ RBA 行為準則
4. ✅ EU CSRD、Taxonomy 文件
5. ✅ 案例研究報告

**低優先級（補充）：**
1. ✅ 學術研究論文
2. ✅ 產業白皮書
3. ✅ 顧問公司報告

### 文件結構建議

```
knowledge_base/
├── 01_ESG_Fundamentals/
│   ├── ESG-101_ESG定義與重要性.pdf
│   ├── ESG-102_ESG發展歷史.pdf
│   └── ...
├── 02_Environmental/
│   ├── ENV-101_氣候變遷基礎.pdf
│   ├── ENV-102_GHG盤查.pdf
│   ├── ENV-201_SBTi指南.pdf
│   └── ...
├── 03_Social/
│   ├── SOC-101_人權盡職調查.pdf
│   └── ...
├── 04_Governance/
│   ├── GOV-101_董事會結構.pdf
│   └── ...
├── 05_ISO_Standards/
│   ├── ISO-201_ISO14001標準.pdf
│   ├── ISO-202_ISO14064標準.pdf
│   ├── ISO-401_ISO50001標準.pdf
│   └── ...
├── 06_Reporting/
│   ├── RPT-101_報告編製流程.pdf
│   ├── RPT-201_GRI撰寫實務.pdf
│   └── ...
├── 07_Industry_Specific/
│   ├── IND-101_半導體碳排放.pdf
│   └── ...
├── 08_Regulations/
│   ├── REG-101_CSRD指令.pdf
│   ├── REG-201_台灣永續報告準則.pdf
│   └── ...
└── 09_Case_Studies/
    ├── PRA-301_半導體淨零案例.pdf
    └── ...
```

---

## 🎯 課程模組建議

### 入門課程（Beginner）
**適合對象**：ESG 初學者、剛接觸永續的從業人員

**模組 1：ESG 基礎認知**
- ESG-101, ESG-102, ESG-103
- 預估時間：2 小時

**模組 2：碳管理入門**
- ENV-101, ENV-102, ENV-104
- 預估時間：3 小時

**模組 3：ISO 14001 基礎**
- ISO-201, ISO-202
- 預估時間：2 小時

---

### 中級課程（Intermediate）
**適合對象**：有基礎概念、負責執行的從業人員

**模組 4：碳盤查實務**
- ENV-103, ENV-105, ISO-202
- 預估時間：4 小時

**模組 5：SBTi 目標設定**
- ENV-201, ENV-202, ENV-203
- 預估時間：3 小時

**模組 6：永續報告編製**
- RPT-101, RPT-102, RPT-201
- 預估時間：4 小時

---

### 進階課程（Advanced）
**適合對象**：永續經理、顧問、決策者

**模組 7：TCFD 氣候揭露**
- ESG-203, ENV-106, RPT-202
- 預估時間：5 小時

**模組 8：IFRS S2 財務量化**
- ESG-204, RPT-204
- 預估時間：4 小時

**模組 9：產業特定應用**
- IND-101, IND-102, IND-103, PRA-301
- 預估時間：4 小時

---

### 產業專精課程
**適合對象**：特定產業從業人員

**半導體產業專班**
- IND-101 ~ IND-105
- ENV-102, ENV-105, ENV-201
- 預估時間：6 小時

**電子製造業專班**
- IND-201 ~ IND-204
- ENV-401, ENV-402
- 預估時間：5 小時

---

## 📝 RAG 實施建議

### 1. 文件處理流程
```
PDF 文件
    ↓
文字提取（OCR if needed）
    ↓
分段處理（Chunking）
    ↓
向量化（Embeddings）
    ↓
存入向量資料庫（Vector DB）
```

### 2. 推薦工具
- **文字提取**：PyPDF2, pdfplumber
- **向量化**：OpenAI Embeddings, Google Embeddings
- **向量資料庫**：Pinecone, Weaviate, Supabase Vector
- **RAG 框架**：LangChain, LlamaIndex

### 3. Metadata 設計
```typescript
interface DocumentMetadata {
    topic_id: string;  // 例如 "ENV-102"
    topic_name: string;  // 例如 "溫室氣體盤查"
    category: string;  // 例如 "Environmental"
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    industry?: string;  // 產業特定主題才有
    source: string;  // 文件來源
    version: string;  // 版本
    language: 'zh-TW' | 'en';
}
```

---

## 🔄 下一步行動

1. **收集 PDF 文件**：根據上述主題清單收集相關文件
2. **建立文件庫**：按照建議的資料夾結構整理
3. **處理文件**：提取文字、分段、向量化
4. **測試 RAG**：驗證檢索品質與回答準確度
5. **整合到 AI 教學**：將 RAG 整合到 ContentProductionTeam

---

**文檔版本**：v1.0  
**最後更新**：2025-11-26  
**總主題數**：150+ 個主題

```

---

<a id="file-docs-ai_teaching-ai教學_課程設計指南-md"></a>
# File: docs/AI_Teaching/AI教學_課程設計指南.md

```markdown
# AI 教學模組 - 課程設計指南

> 基於深度學習範例的完整課程設計方法論

**版本**：v1.0  
**建立日期**：2025-11-26  
**適用範圍**：所有 ESG、ISO、永續相關課程

---

## 📋 目錄

- [設計原則](#-設計原則)
- [課程結構方法論](#-課程結構方法論)
- [單元內容模板](#-單元內容模板)
- [課程範例](#-課程範例)
- [品質標準](#-品質標準)

---

## 🎯 設計原則

### 核心理念

**從「知道」到「會做」**

傳統課程的問題：
- ❌ 只講概念，不講實務
- ❌ 內容淺薄，無法應用
- ❌ 缺乏工具，學完不會做

我們的解決方案：
- ✅ 理論 + 實務並重
- ✅ 深度內容，可直接應用
- ✅ 提供工具，學完就會做

### 深度標準

**每個單元必須包含：**

1. **理論基礎**（20%）
   - 定義與概念
   - 為什麼重要
   - 與其他概念的關係

2. **實務操作**（50%）
   - 如何做（步驟）
   - 工具與模板
   - 數據來源
   - 常見錯誤

3. **案例研究**（15%）
   - 真實案例
   - 具體數據
   - 經驗分享

4. **實作練習**（10%）
   - 練習題
   - 答案與解析
   - 引導應用

5. **延伸資源**（5%）
   - 推薦閱讀
   - 相關單元
   - 常見問題

### 內容深度指標

**單元內容量標準：**

| 學習時間 | 內容字數 | 適用情境 |
|---------|---------|---------|
| 30 分鐘 | 3,000-4,000 字 | 基礎概念、簡單操作 |
| 45 分鐘 | 4,000-5,500 字 | 中級內容、實務操作 |
| 60 分鐘 | 5,000-7,000 字 | 進階內容、複雜操作 |

**內容結構比例：**
- 理論：20%
- 實務：50%
- 案例：15%
- 練習：10%
- 延伸：5%

---

## 📚 課程結構方法論

### 步驟 1：主題拆解

**原則：大主題拆成小單元**

**錯誤範例：**
```
❌ U1. 碳盤查（30 分鐘）
```
問題：碳盤查是一個大主題，無法在 30 分鐘內深入講解

**正確範例：**
```
✅ 模組：碳盤查實務（18 小時，24 單元）
├─ 模組一：基礎概念（3 單元）
├─ 模組二：範疇一（5 單元）
├─ 模組三：範疇二（3 單元）
├─ 模組四：範疇三（6 單元）
├─ 模組五：實務操作（5 單元）
└─ 模組六：減量策略（2 單元）
```

### 步驟 2：模組規劃

**模組設計原則：**

1. **按主題分類**
   - 基礎 → 進階
   - 理論 → 實務
   - 通用 → 產業特定

2. **模組時長**
   - 建議：1.5-4.5 小時
   - 包含：2-6 個單元
   - 可在 1-2 天內完成

3. **模組命名**
   - 清楚描述內容
   - 包含關鍵字
   - 例如：「範疇一排放源識別與計算」

### 步驟 3：單元規劃

**單元設計檢查表：**

✅ **單一主題**
- 一個單元只講一個主題
- 主題明確、聚焦
- 例如：「製程排放」而非「範疇一排放」

✅ **適當時長**
- 30-60 分鐘
- 符合用戶的學習偏好
- 可在一次學習中完成

✅ **循序漸進**
- 有前置單元（Prerequisites）
- 難度逐步提升
- 知識點有連貫性

✅ **實務導向**
- 包含操作步驟
- 提供工具模板
- 設計練習題

### 步驟 4：內容深度設計

**以「製程排放」為例：**

**淺層內容（❌ 不夠深）：**
```
## 製程排放

製程排放是指製程中產生的溫室氣體。
半導體產業常見的製程氣體有 CF₄、SF₆、NF₃。
計算公式：排放量 = 使用量 × GWP
```
字數：50 字，學習時間：2 分鐘

**深度內容（✅ 有深度）：**
```
## 製程排放

### 1. 理論基礎（1,000 字）
- 什麼是製程排放
- 為何對半導體產業重要
- 製程氣體清單（詳細）

### 2. 計算方法（1,500 字）
- 基本公式
- DRE 詳解
- 完整範例
- Excel 工具

### 3. 數據收集（800 字）
- 數據來源（3 個優先級）
- 品質檢核

### 4. 減量技術（1,000 字）
- 4 種技術選項
- 成本效益分析

### 5. 案例研究（600 字）
- 某公司的 5 年專案
- 具體數據與成果

### 6. 實作練習（300 字）
- 2 個練習題
- 附答案解析
```
字數：5,200 字，學習時間：60 分鐘

---

## 📝 單元內容模板

### 模板結構

```markdown
# 🎯 U[編號]. [單元標題]

## 📚 學習目標

完成本單元後，您將能夠：
- 🎯 [目標 1]
- 🎯 [目標 2]
- 🎯 [目標 3]

---

## 💡 [主題 1：理論基礎]

### 定義

[清楚的定義]

> 💡 **為什麼重要？**
> 
> 1. [原因 1]
> 2. [原因 2]
> 3. [原因 3]

### 核心概念

[詳細說明核心概念]

```mermaid
[相關圖表]
```

---

## 🛠️ [主題 2：實務操作]

### 步驟說明

**步驟 1：[步驟名稱]**
- [詳細說明]
- [注意事項]

**步驟 2：[步驟名稱]**
- [詳細說明]
- [注意事項]

### 工具與模板

> 📥 **[工具名稱]**
> 
> 點擊下載：[檔案名稱.xlsx](#)
> 
> 功能：
> - [功能 1]
> - [功能 2]

### 數據來源

**優先順序：**

**第一優先：[來源 1]**
- [說明]
- [優缺點]

**第二優先：[來源 2]**
- [說明]
- [優缺點]

### 常見錯誤

❌ **錯誤 1：[錯誤描述]**
- 原因：[原因]
- 解決：[解決方案]

---

## 📊 [主題 3：案例研究]

### 背景

**公司概況：**
- [基本資訊]

### 實施過程

**階段一：[階段名稱]**
- [具體做法]
- [成果]

### 成果

**總成果：**
- [具體數據]
- [投資成本]

**經驗分享：**
1. [經驗 1]
2. [經驗 2]

---

## 🎯 實作練習

### 練習 1：[練習名稱]

**情境：**
[具體情境描述]

**任務：**
1. [任務 1]
2. [任務 2]

<details>
<summary>點擊查看答案</summary>

**解答：**
[詳細解答過程]

</details>

---

## 📚 延伸閱讀

### 推薦資源

1. **[資源名稱]**
   - [簡介]
   - [連結](#)

### 相關單元

- **[單元名稱]**：[關聯說明]

---

## 💬 常見問題

### Q1: [問題]

**A:** [詳細回答]

---

## 📝 單元小結

**關鍵重點：**

1. [重點 1]
2. [重點 2]
3. [重點 3]

**下一單元預告：**
[下一單元的簡介]

---

**單元完成時間**：[日期]  
**預估學習時間**：[時間]  
**實際內容字數**：約 [字數] 字
```

---

## 🎓 課程範例

### 範例 1：碳盤查完整課程

**課程名稱**：半導體產業碳盤查實務完整指南  
**總時長**：18 小時  
**總單元**：24 個

```
📚 課程大綱

📖 模組一：碳盤查基礎概念（3 單元，1.5 小時）
├─ U1. 溫室氣體與氣候變遷科學基礎 [30 min]
├─ U2. GHG Protocol 標準架構 [30 min]
└─ U3. 碳盤查在企業永續策略中的角色 [30 min]

📖 模組二：範疇一排放源識別與計算（5 單元，3.5 小時）
├─ U4. 範疇一定義與邊界 [30 min]
├─ U5. 固定燃燒源排放 [45 min]
├─ U6. 移動燃燒源排放 [30 min]
├─ U7. 製程排放（半導體產業重點）[60 min]
└─ U8. 逸散排放 [45 min]

📖 模組三：範疇二排放源識別與計算（3 單元，2 小時）
├─ U9. 範疇二定義與計算方法 [30 min]
├─ U10. 外購電力排放計算 [45 min]
└─ U11. 外購蒸汽與冷熱排放 [45 min]

📖 模組四：範疇三排放源識別與計算（6 單元，4.5 小時）
├─ U12. 範疇三概論與 15 個類別 [45 min]
├─ U13. 類別 1：採購商品與服務 [60 min]
├─ U14. 類別 2-8：其他上游排放 [45 min]
├─ U15. 類別 11：售出產品的使用 [45 min]
├─ U16. 類別 9-15：其他下游排放 [30 min]
└─ U17. 範疇三數據收集實務 [45 min]

📖 模組五：碳盤查實務操作（5 單元，3.5 小時）
├─ U18. 盤查專案規劃與啟動 [45 min]
├─ U19. 數據收集系統建置 [45 min]
├─ U20. 排放量計算與彙整 [45 min]
├─ U21. 盤查報告編製 [45 min]
└─ U22. 第三方查證準備 [30 min]

📖 模組六：減量策略與持續改善（2 單元，1.5 小時）
├─ U23. 減量機會識別與評估 [45 min]
└─ U24. 碳盤查持續改善 [45 min]
```

---

### 範例 2：SBTi 科學基礎減量目標

**課程名稱**：SBTi 科學基礎減量目標設定與實踐  
**總時長**：12 小時  
**總單元**：16 個

```
📚 課程大綱

📖 模組一：SBTi 基礎概念（3 單元，1.5 小時）
├─ U1. 氣候科學與 1.5°C 目標 [30 min]
├─ U2. SBTi 倡議介紹與發展歷程 [30 min]
└─ U3. SBTi 與企業淨零策略 [30 min]

📖 模組二：SBTi 目標設定方法（5 單元，3.5 小時）
├─ U4. 近期目標 vs 長期目標 [30 min]
├─ U5. 絕對減量法（Absolute Contraction）[45 min]
├─ U6. 部門脫碳法（Sectoral Decarbonization）[60 min]
├─ U7. 半導體產業的目標設定 [45 min]
└─ U8. 目標邊界與基準年設定 [30 min]

📖 模組三：範疇三目標設定（4 單元，3 小時）
├─ U9. 範疇三目標的重要性 [30 min]
├─ U10. 範疇三目標設定方法 [60 min]
├─ U11. 供應商議合策略 [60 min]
└─ U12. 範疇三數據收集挑戰 [30 min]

📖 模組四：減量路徑規劃（2 單元，1.5 小時）
├─ U13. 減量情境分析 [45 min]
└─ U14. 減量行動計畫制定 [45 min]

📖 模組五：SBTi 承諾與驗證（2 單元，1.5 小時）
├─ U15. SBTi 承諾流程與文件準備 [45 min]
└─ U16. 目標驗證與公開揭露 [45 min]
```

---

### 範例 3：TCFD 氣候相關財務揭露

**課程名稱**：TCFD 氣候相關財務揭露實務指南  
**總時長**：15 小時  
**總單元**：20 個

```
📚 課程大綱

📖 模組一：TCFD 基礎概念（3 單元，1.5 小時）
├─ U1. 氣候變遷與財務風險 [30 min]
├─ U2. TCFD 框架介紹 [30 min]
└─ U3. TCFD 與其他揭露框架的關係 [30 min]

📖 模組二：治理（Governance）（2 單元，1.5 小時）
├─ U4. 董事會的氣候治理角色 [45 min]
└─ U5. 管理階層的氣候管理職責 [45 min]

📖 模組三：策略（Strategy）（6 單元，4.5 小時）
├─ U6. 氣候風險與機會識別 [45 min]
├─ U7. 實體風險評估方法 [60 min]
├─ U8. 轉型風險評估方法 [60 min]
├─ U9. 氣候機會識別 [30 min]
├─ U10. 情境分析方法論 [60 min]
└─ U11. 半導體產業的情境分析案例 [60 min]

📖 模組四：風險管理（Risk Management）（3 單元，2 小時）
├─ U12. 氣候風險識別流程 [30 min]
├─ U13. 氣候風險評估與優先排序 [45 min]
└─ U14. 氣候風險整合至企業風險管理 [45 min]

📖 模組五：指標與目標（Metrics and Targets）（4 單元，3 小時）
├─ U15. 氣候相關指標選擇 [45 min]
├─ U16. 碳排放指標計算 [45 min]
├─ U17. 氣候目標設定 [45 min]
└─ U18. 指標追蹤與報告 [45 min]

📖 模組六：TCFD 報告編製（2 單元，1.5 小時）
├─ U19. TCFD 報告架構與內容 [45 min]
└─ U20. TCFD 報告案例分析 [45 min]
```

---

### 範例 4：ISO 14064 溫室氣體盤查與查證

**課程名稱**：ISO 14064-1 組織層級溫室氣體盤查標準  
**總時長**：10 小時  
**總單元**：14 個

```
📚 課程大綱

📖 模組一：ISO 14064 標準概論（2 單元，1 小時）
├─ U1. ISO 14064 系列標準介紹 [30 min]
└─ U2. ISO 14064-1:2018 版本更新 [30 min]

📖 模組二：組織邊界與營運邊界（3 單元，2 小時）
├─ U3. 組織邊界設定方法 [45 min]
├─ U4. 營運邊界設定 [45 min]
└─ U5. 邊界設定案例分析 [30 min]

📖 模組三：溫室氣體排放量化（5 單元，4 小時）
├─ U6. 直接溫室氣體排放（類別 1）[60 min]
├─ U7. 能源間接排放（類別 2）[45 min]
├─ U8. 運輸間接排放（類別 3）[30 min]
├─ U9. 產品使用間接排放（類別 4）[30 min]
└─ U10. 其他間接排放（類別 5-6）[45 min]

📖 模組四：盤查報告與查證（3 單元，2 小時）
├─ U11. 盤查報告編製要求 [45 min]
├─ U12. 數據品質管理 [45 min]
└─ U13. ISO 14064-3 查證標準 [30 min]

📖 模組五：持續改善（1 單元，1 小時）
└─ U14. 盤查系統持續改善 [60 min]
```

---

### 範例 5：ISO 50001 能源管理系統

**課程名稱**：ISO 50001 能源管理系統建置與實施  
**總時長**：12 小時  
**總單元**：16 個

```
📚 課程大綱

📖 模組一：能源管理基礎（2 單元，1 小時）
├─ U1. 能源管理的重要性 [30 min]
└─ U2. ISO 50001 標準介紹 [30 min]

📖 模組二：能源審查（4 單元，3 小時）
├─ U3. 能源使用與消耗分析 [45 min]
├─ U4. 重大能源用途（SEU）識別 [45 min]
├─ U5. 能源績效指標（EnPI）設定 [60 min]
└─ U6. 能源基線建立 [30 min]

📖 模組三：能源目標與行動計畫（3 單元，2.5 小時）
├─ U7. 能源目標設定 [45 min]
├─ U8. 能源行動計畫制定 [60 min]
└─ U9. 能源採購策略 [45 min]

📖 模組四：能源管理系統運作（4 單元，3 小時）
├─ U10. 能源監測與量測 [45 min]
├─ U11. 能源數據分析 [45 min]
├─ U12. 內部稽核 [45 min]
└─ U13. 管理審查 [45 min]

📖 模組五：半導體產業應用（3 單元，2.5 小時）
├─ U14. 半導體廠的能源特性 [45 min]
├─ U15. 無塵室能源管理 [60 min]
└─ U16. 製程設備能源優化 [45 min]
```

---

### 範例 6：ESG 報告編製

**課程名稱**：GRI 永續報告編製實務指南  
**總時長**：14 小時  
**總單元**：18 個

```
📚 課程大綱

📖 模組一：永續報告基礎（3 單元，1.5 小時）
├─ U1. 永續報告的重要性與趨勢 [30 min]
├─ U2. GRI 標準介紹 [30 min]
└─ U3. 其他報告框架（SASB、TCFD、IFRS S1/S2）[30 min]

📖 模組二：報告規劃（4 單元，3 小時）
├─ U4. 報告專案啟動與團隊組織 [45 min]
├─ U5. 利害關係人議合 [60 min]
├─ U6. 重大性議題鑑別 [60 min]
└─ U7. 報告邊界設定 [45 min]

📖 模組三：資料收集與管理（3 單元，2.5 小時）
├─ U8. 資料收集計畫 [45 min]
├─ U9. 資料品質管理 [60 min]
└─ U10. 資料管理系統建置 [45 min]

📖 模組四：報告內容撰寫（5 單元，4 小時）
├─ U11. GRI 通用準則（GRI 2）[45 min]
├─ U12. 環境主題準則（GRI 300）[60 min]
├─ U13. 社會主題準則（GRI 400）[60 min]
├─ U14. 治理主題準則 [30 min]
└─ U15. 半導體產業特定揭露 [45 min]

📖 模組五：報告查證與發布（3 單元，2 小時）
├─ U16. 第三方查證（AA1000、ISAE 3000）[45 min]
├─ U17. 報告設計與視覺化 [45 min]
└─ U18. 報告發布與溝通 [30 min]
```

---

## ✅ 品質標準

### 內容品質檢核清單

**理論深度：**
- [ ] 定義清楚、準確
- [ ] 概念解釋完整
- [ ] 與其他概念的關聯說明
- [ ] 引用權威來源（GHG Protocol、IPCC、ISO 等）

**實務深度：**
- [ ] 提供詳細的操作步驟
- [ ] 包含實務工具或模板
- [ ] 說明數據來源與收集方法
- [ ] 列出常見錯誤與注意事項

**案例品質：**
- [ ] 案例真實可信
- [ ] 包含具體數據
- [ ] 提供經驗分享
- [ ] 與目標產業相關

**練習設計：**
- [ ] 練習題貼近實務
- [ ] 難度適中
- [ ] 提供完整答案與解析
- [ ] 引導用戶應用所學

**整體品質：**
- [ ] 內容字數符合標準（30 分鐘 3,000-4,000 字）
- [ ] 結構清晰，易於閱讀
- [ ] 使用 Notion 風格（emoji、粗體、引言框）
- [ ] 包含 Mermaid 圖表（如適用）
- [ ] 延伸資源豐富

### RAG 知識庫要求

**文件品質：**
- [ ] 使用官方文件（ISO、GHG Protocol、GRI 等）
- [ ] 文件版本最新
- [ ] 文件完整，非摘要
- [ ] 文件語言為繁體中文或英文

**Metadata 設計：**
- [ ] 主題 ID 明確
- [ ] 難度分級正確
- [ ] 產業標籤準確
- [ ] 來源標註清楚

### 用戶體驗標準

**學習體驗：**
- [ ] 學習目標明確
- [ ] 內容循序漸進
- [ ] 互動元素豐富（練習、問答）
- [ ] 提供即時反饋

**視覺設計：**
- [ ] 使用 emoji 增加吸引力
- [ ] 標題層級清晰
- [ ] 引言框突出重點
- [ ] 圖表輔助理解

**導航體驗：**
- [ ] 側邊欄課綱清楚
- [ ] 當前進度明確
- [ ] 下一步建議清楚
- [ ] 相關單元連結完整

---

## 📊 課程設計流程

### 完整流程圖

```mermaid
graph TD
    A[確定課程主題] --> B[分析目標用戶]
    B --> C[拆解主題為模組]
    C --> D[規劃單元內容]
    D --> E[設計學習目標]
    E --> F[撰寫單元內容]
    F --> G[準備實務工具]
    G --> H[設計練習題]
    H --> I[收集案例]
    I --> J[品質檢核]
    J --> K{是否通過?}
    K -->|否| F
    K -->|是| L[準備 RAG 文件]
    L --> M[測試學習體驗]
    M --> N[發布課程]
    
    style A fill:#E3F2FD
    style N fill:#C8E6C9
```

### 時間估算

**單元內容撰寫：**
- 30 分鐘單元：4-6 小時撰寫時間
- 45 分鐘單元：6-8 小時撰寫時間
- 60 分鐘單元：8-12 小時撰寫時間

**完整課程開發：**
- 12 小時課程（16 單元）：約 100-120 小時
- 18 小時課程（24 單元）：約 150-180 小時

---

## 🎯 下一步行動

### 立即開始

1. **選擇課程主題**
   - 從課程主題清單中選擇
   - 確認目標用戶

2. **使用本指南**
   - 參考課程範例
   - 套用單元模板

3. **準備 RAG 文件**
   - 收集官方文件
   - 建立知識庫

4. **撰寫第一個單元**
   - 使用模板
   - 確保深度

5. **品質檢核**
   - 使用檢核清單
   - 持續改善

---

**文檔版本**：v1.0  
**最後更新**：2025-11-26  
**適用範圍**：所有 ESG、ISO、永續相關課程

```

---

<a id="file-docs-ai_teaching-ai教學模組_完整文檔-md"></a>
# File: docs/AI_Teaching/AI教學模組_完整文檔.md

```markdown
# AI 教學模組 完整文檔

> **AI Learning Module** - 基於 Google Gemini 與 RAG 的個人化 ESG 永續知識學習系統

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.0--flash--exp-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**版本**：v2.0.0 (改進版)  
**狀態**：🔄 開發中 (Development)  
**最後更新**：2025-11-26

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [改進重點](#-改進重點)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [完整學習流程](#-完整學習流程)
- [功能詳細說明](#-功能詳細說明)
- [課程主題清單](#-課程主題清單)
- [技術實現細節](#-技術實現細節)
- [RAG 知識庫設計](#-rag-知識庫設計)
- [快速開始](#-快速開始)
- [測試指南](#-測試指南)
- [部署檢查清單](#-部署檢查清單)
- [常見問題](#-常見問題)

---

## 🌟 專案簡介

AI 教學模組是一個創新的個人化學習系統，為 ESG 與永續領域的從業人員提供客製化的知識學習路徑。本系統採用 **多 Agent 協作架構 (Multi-Agent Architecture)** 結合 **RAG (Retrieval-Augmented Generation)** 技術，由 4 位專職 AI 教學團隊協同運作，提供動態、情境式、自適應的學習體驗。

### 核心特色

- 🎯 **課綱先行**：先生成完整學習地圖，讓用戶了解整體進度
- 📋 **背景調查**：透過選項式問卷了解用戶背景、需求與知識程度
- 📚 **RAG 知識庫**：基於 150+ 個 ISO 與 ESG 主題的專業文件
- 🎓 **客製化教學**：根據用戶期望、背景、需求動態調整課程
- 💬 **企業回饋收集**：透過學習過程收集真實企業資訊，用於平台改進
- 📝 **Notion 風格內容**：使用 emoji、粗體、清晰標題的結構化 Markdown
- 📊 **Mermaid 視覺化**：自動生成流程圖、概念圖
- 🤔 **情境式問答**：貼近實務的情境題，而非死記硬背
- 🤖 **4 大專職 AI Agent**：課程架構師、內容製作團隊、評量專家、教學指揮官
- 🔄 **自適應路徑**：根據答題表現動態調整下一單元
- 🏷️ **能力標籤系統**：追蹤已掌握的主題與弱點

### 設計理念

**傳統線上課程的問題：**
- 靜態課程內容，無法適應不同產業
- 單向知識灌輸，缺乏互動
- 死記硬背的測驗題，脫離實務
- 無法根據學習進度調整難度
- 不了解用戶的真實需求與挑戰

**AI 教學模組的解決方案：**
```
背景調查問卷（了解用戶）
    ↓
完整課綱生成（課綱先行）
    ↓
RAG 檢索專業文件
    ↓
動態內容生成（ContentProductionTeam）
    ↓
情境式問答 + 企業回饋收集
    ↓
答題分析與標籤更新（AssessmentSpecialist）
    ↓
自適應調整下一單元（CurriculumArchitect）
    ↓
持續優化學習路徑
```

---

## 🆕 改進重點

### v2.0 改進目標

1. **階段 0：學習設定（新增）**
   - 透過選項式問卷了解用戶背景與需求
   - 可從 Project Nexus 自動帶入，也可手動選擇
   - 評估知識程度、設定學習偏好
   - 收集企業現況作為回饋

2. **課綱先行（改進）**
   - 先生成完整學習地圖（10-15 個單元）
   - 讓用戶了解整體學習進度
   - 顯示當前進度位置
   - 支援課綱修改

3. **RAG 知識庫（新增）**
   - 基於 150+ 個專業主題的 PDF 文件
   - 涵蓋 ISO 標準、ESG 框架、產業指引
   - 提供更準確、更專業的教學內容

4. **企業回饋收集（新增）**
   - 透過情境題收集用戶企業的真實情況
   - 分類收集：痛點、現行做法、公司狀態
   - 用於改進平台其他模組

5. **進度追蹤（新增）**
   - 學習儀表板顯示整體進度
   - 學習統計（時間、正確率）
   - 已掌握主題標籤
   - 下一步建議

---

## 🧠 AI Agent 系統架構

本系統由以下 4 位專職 AI Agent 組成，模擬真實的教學團隊：

### 1. 教學指揮官 (AgentOrchestrator)
- **角色**：教學流程總協調者
- **功能**：
  - **協調所有 Agent**：管理 CurriculumArchitect、ContentProductionTeam、AssessmentSpecialist 的協作
  - **管理學習上下文**：維護完整的學習歷史、已完成單元、能力標籤
  - **啟動學習旅程**：`startJourney()` 初始化第一個學習單元
  - **處理答題提交**：`submitAnswer()` 分析答案並規劃下一單元
  - **即時問答路由**：`askQuestion()` 將用戶問題轉發給 ContentProductionTeam
- **應用階段**：全程陪伴，跨所有學習單元

**核心方法：**
```typescript
class AgentOrchestrator {
    private curriculumArchitect: CurriculumArchitect;
    private contentProductionTeam: ContentProductionTeam;
    private assessmentSpecialist: AssessmentSpecialist;
    private learningContext: LearningContext;

    // 啟動學習旅程
    async startJourney(): Promise<LearningUnit> {
        // 1. CurriculumArchitect 規劃第一單元
        const plan = await this.curriculumArchitect.planNextUnit(this.learningContext);
        // 2. ContentProductionTeam 生成教學內容（含 RAG 檢索）
        const unit = await this.contentProductionTeam.produceUnit(plan, this.learningContext);
        // 3. 更新學習上下文
        this.learningContext.completedUnits.push(unit.id);
        return unit;
    }

    // 提交答案並獲取下一單元
    async submitAnswer(
        unitId: string,
        unitTitle: string,
        answer: UserAnswer
    ): Promise<LearningUnit> {
        // 1. AssessmentSpecialist 分析答案
        const analysis = await this.assessmentSpecialist.analyzeAnswer(
            answer,
            this.learningContext
        );
        // 2. 更新能力標籤
        this.learningContext.tags = analysis.updatedTags;
        // 3. 儲存企業回饋
        if (answer.companyFeedback) {
            await this.saveCompanyFeedback(answer.companyFeedback);
        }
        // 4. CurriculumArchitect 規劃下一單元
        const plan = await this.curriculumArchitect.planNextUnit(this.learningContext);
        // 5. ContentProductionTeam 生成新內容
        const nextUnit = await this.contentProductionTeam.produceUnit(plan, this.learningContext);
        return nextUnit;
    }

    // 即時問答
    async askQuestion(userMessage: string): Promise<string> {
        return await this.contentProductionTeam.answerQuestion(
            userMessage,
            this.learningContext
        );
    }
}
```

---

### 2. 課程架構師 (CurriculumArchitect)
- **角色**：學習路徑規劃專家
- **功能**：
  - **生成完整課綱**：根據用戶背景生成 10-15 個單元的學習地圖（新增）
  - **分析用戶背景**：產業、職位、知識程度
  - **規劃學習單元**：動態規劃下一單元的主題
  - **識別弱點**：從答題表現識別需要補強的領域
  - **調整難度**：根據掌握程度調整難度
- **應用階段**：學習設定完成後、每次規劃新單元時

**新增核心方法：**
```typescript
class CurriculumArchitect extends BaseAgent {
    // 新增：生成完整課綱
    async generateFullCurriculum(
        setup: LearningSetup
    ): Promise<LearningCurriculum> {
        const prompt = `
你是一位 ESG 永續領域的資深課程架構師。

**用戶背景：**
- 產業：${setup.industry}
- 公司規模：${setup.companySize}
- 職位：${setup.role}
- 知識程度：ESG ${setup.knowledgeLevel.esg}, 碳管理 ${setup.knowledgeLevel.carbon}

**學習偏好：**
- 重點領域：${setup.learningPreferences.focusAreas.join(', ')}
- 學習目標：${setup.learningPreferences.learningGoals.join(', ')}
- 每次時間：${setup.learningPreferences.timeCommitment}

**企業現況：**
- 已發布 ESG 報告：${setup.companyContext.hasESGReport ? '是' : '否'}
- 已完成碳盤查：${setup.companyContext.hasCarbonInventory ? '是' : '否'}
- 主要挑戰：${setup.companyContext.mainChallenges.join(', ')}

**任務：**
生成一個完整的學習課綱（10-15 個單元），包含：
1. 單元標題與學習目標
2. 預估學習時間
3. 難度級別
4. 單元間的依賴關係

**課綱設計原則：**
- 從基礎到進階，循序漸進
- 針對用戶的重點領域加強
- 考慮用戶的知識程度，避免過於簡單或困難
- 結合用戶企業的實際挑戰設計案例

**輸出格式（JSON）：**
{
    "title": "課程名稱",
    "description": "課程簡介",
    "totalUnits": 12,
    "estimatedHours": 6,
    "modules": [
        {
            "moduleId": "M1",
            "moduleName": "模組名稱",
            "units": [
                {
                    "unitId": "U1",
                    "title": "單元標題",
                    "learningObjectives": ["目標1", "目標2"],
                    "difficulty": "beginner|intermediate|advanced",
                    "estimatedMinutes": 30,
                    "prerequisites": [],
                    "tags": ["標籤1", "標籤2"]
                }
            ]
        }
    ]
}
        `;

        const result = await this.getModel().generateContent(prompt);
        const text = result.response.text();
        return JSON.parse(this.extractJSON(text));
    }

    // 原有：規劃下一單元
    async planNextUnit(context: LearningContext): Promise<NextStepPlan> {
        // ... 原有邏輯
    }
}
```

---

### 3. 內容製作團隊 (ContentProductionTeam)
- **角色**：教學內容創作專家
- **功能**：
  - **RAG 檢索**：從知識庫檢索相關專業文件（新增）
  - **生成 Notion 風格內容**：結構化 Markdown，使用 emoji、粗體
  - **生成 Mermaid 圖表**：自動創建流程圖、概念圖
  - **設計情境式問題**：貼近實務的情境題
  - **企業回饋收集**：在問題中嵌入回饋收集欄位（新增）
  - **即時助教服務**：回答用戶的學習問題
- **應用階段**：每次生成新單元內容時、用戶提問時

**改進核心方法：**
```typescript
class ContentProductionTeam extends BaseAgent {
    private ragService: RAGService;  // 新增

    async produceUnit(
        plan: NextStepPlan,
        context: LearningContext
    ): Promise<LearningUnit> {
        // 1. RAG 檢索相關文件（新增）
        const relevantDocs = await this.ragService.retrieve(
            plan.topic,
            plan.tags,
            context.userProfile.industry
        );

        const prompt = `
你是一位 ESG 永續領域的資深內容創作者。

**課程規劃：**
- 主題：${plan.topic}
- 學習目標：${plan.learningObjectives.join(', ')}
- 難度：${plan.difficulty}

**用戶背景：**
- 產業：${context.userProfile.industry}
- 已掌握：${context.tags.join(', ')}

**參考文件（RAG 檢索結果）：**
${relevantDocs.map(doc => `- ${doc.content}`).join('\n')}

**任務：**
1. 基於參考文件生成 Notion 風格的 Markdown 教學內容
2. 包含 Mermaid 圖表
3. 設計一個情境式問題（含企業回饋收集）

**情境題要求：**
- 貼近 ${context.userProfile.industry} 產業的實務情境
- 在問題中嵌入企業回饋收集欄位
- 收集用戶企業的真實情況（痛點、現行做法等）

**輸出格式（JSON）：**
{
    "id": "unit_唯一ID",
    "title": "單元標題",
    "content": {
        "markdown": "完整的 Markdown 內容"
    },
    "question": {
        "questionText": "情境題題目",
        "type": "single|multiple",
        "options": [...],
        "feedbackCollection": {
            "enabled": true,
            "purpose": "pain_points|current_practice|company_status",
            "prompt": "請分享貴公司的具體情況（選填）：",
            "fieldName": "欄位名稱"
        }
    }
}
        `;

        const result = await this.getModel().generateContent(prompt);
        const text = result.response.text();
        return JSON.parse(this.extractJSON(text));
    }

    async answerQuestion(
        userMessage: string,
        context: LearningContext
    ): Promise<string> {
        // RAG 檢索相關文件
        const relevantDocs = await this.ragService.retrieve(userMessage);
        
        const prompt = `
基於以下參考文件回答用戶問題：

**參考文件：**
${relevantDocs.map(doc => doc.content).join('\n\n')}

**用戶問題：**
${userMessage}

**回答（Notion 風格 Markdown）：**
        `;

        const result = await this.getModel().generateContent(prompt);
        return result.response.text();
    }
}
```

---

### 4. 評量專家 (AssessmentSpecialist)
- **角色**：學習成效評估專家
- **功能**：
  - **分析答題表現**：評估用戶對概念的理解程度
  - **更新能力標籤**：根據答案更新已掌握的主題 (Tags)
  - **識別弱點**：找出需要補強的領域
  - **提供反饋**：生成個人化的學習建議
- **應用階段**：每次用戶提交答案時

**核心方法：**
```typescript
class AssessmentSpecialist extends BaseAgent {
    async analyzeAnswer(
        answer: UserAnswer,
        context: LearningContext
    ): Promise<AnswerAnalysis> {
        const prompt = `
你是一位 ESG 永續領域的資深評量專家。

**用戶答案：**
- 題目：${answer.questionText}
- 選擇：${answer.selectedOptions.join(', ')}
- 補充說明：${answer.userNote || '無'}
- 企業回饋：${answer.companyFeedback || '無'}

**當前能力標籤：**
${context.tags.join(', ') || '尚無'}

**任務：**
1. 評估用戶對此概念的理解程度
2. 更新能力標籤（Tags）
3. 識別需要補強的領域

**輸出格式（JSON）：**
{
    "understanding": "excellent|good|fair|poor",
    "updatedTags": ["新增或保留的標籤"],
    "weaknesses": ["需要補強的領域"],
    "feedback": "給用戶的個人化反饋"
}
        `;

        const result = await this.getModel().generateContent(prompt);
        const text = result.response.text();
        return JSON.parse(this.extractJSON(text));
    }
}
```

---

## 📋 完整學習流程

### 流程總覽

```mermaid
graph TD
    A[用戶登入] --> B{選擇資料來源}
    B -->|從專案| C[自動帶入背景]
    B -->|手動| D[選擇背景]
    C --> E[確認背景資訊]
    D --> E
    E --> F[設定知識程度]
    F --> G[選擇學習偏好]
    G --> H[企業現況調查]
    H --> I[CurriculumArchitect 生成完整課綱]
    I --> J[展示學習地圖]
    J --> K{用戶確認}
    K -->|修改| I
    K -->|確認| L[開始第一單元]
    L --> M[RAG 檢索相關文件]
    M --> N[ContentProductionTeam 生成內容]
    N --> O[用戶學習]
    O --> P[回答情境題 + 填寫企業回饋]
    P --> Q[AssessmentSpecialist 分析]
    Q --> R[更新進度與標籤]
    R --> S[儲存企業回饋]
    S --> T{是否完成所有單元?}
    T -->|否| L
    T -->|是| U[生成學習報告]
```

### 階段說明

**階段 0: 學習設定（新增）**
1. 用戶選擇資料來源（從專案 / 手動選擇）
2. 確認/選擇背景資訊（產業、公司規模、職位）
3. 評估知識程度（ESG、碳管理、報告編製）
4. 設定學習偏好（重點領域、學習目標、時間）
5. 企業現況調查（永續作為、主要挑戰）

**階段 1: 課綱生成（改進）**
1. `CurriculumArchitect.generateFullCurriculum()` 生成完整課綱
2. 展示學習地圖（10-15 個單元，分模組顯示）
3. 用戶確認或修改課綱
4. 開始第一單元

**階段 2: 動態內容生成（改進）**
1. RAG 檢索相關專業文件
2. 生成 Notion 風格 Markdown 教材
3. 自動生成 Mermaid 圖表
4. 設計情境式問題（含企業回饋收集）

**階段 3: 互動式學習**
1. 用戶閱讀 Notion 風格內容
2. 用戶觀看 Mermaid 視覺化圖表
3. 用戶回答情境題
4. 用戶填寫企業回饋（選填）

**階段 4: 答題分析與回饋儲存（改進）**
1. `AssessmentSpecialist` 分析答案
2. 評估理解程度
3. 更新能力標籤（Tags）
4. 儲存企業回饋到資料庫

**階段 5: 自適應路徑調整**
1. `CurriculumArchitect` 根據答題表現規劃下一單元
2. 若答對：進入下一主題
3. 若答錯：規劃相關主題補強
4. 調整難度與重點領域

**階段 6: 進度追蹤（新增）**
1. 更新學習儀表板
2. 顯示整體進度百分比
3. 更新學習統計
4. 提供下一步建議

---

## 📖 功能詳細說明

### 階段 0：學習設定（新增）

#### 0.1 背景調查問卷

**資料來源選擇 UI：**
```
┌─────────────────────────────────────────┐
│  🎓 開始您的 ESG 學習旅程               │
├─────────────────────────────────────────┤
│                                         │
│  請選擇背景資料來源：                   │
│                                         │
│  ○ 從專案背景帶入                       │
│     （使用 Project Nexus 的公司資料）   │
│                                         │
│  ○ 手動選擇背景                         │
│     （個人學習或探索）                  │
│                                         │
│         [下一步 →]                      │
└─────────────────────────────────────────┘
```

**背景資訊確認 UI：**
```
┌─────────────────────────────────────────┐
│  📊 您的背景資訊                        │
├─────────────────────────────────────────┤
│                                         │
│  產業：[半導體製造 ▼]                  │
│  公司規模：○ 小型  ● 中型  ○ 大型     │
│  職位：[永續經理 ▼]                    │
│                                         │
│  ─────────────────────────────          │
│                                         │
│  您的 ESG 知識程度：                    │
│  ESG 基礎：    ●●●○○ 中級              │
│  碳管理：      ●●○○○ 初級              │
│  報告編製：    ●○○○○ 入門              │
│                                         │
│         [上一步]  [下一步 →]            │
└─────────────────────────────────────────┘
```

**學習偏好設定 UI：**
```
┌─────────────────────────────────────────┐
│  🎯 學習偏好設定                        │
├─────────────────────────────────────────┤
│                                         │
│  您最想學習的領域：（可多選）           │
│  ☑ 碳盤查與碳足跡                       │
│  ☑ SBTi 科學基礎減量目標                │
│  ☐ TCFD 氣候揭露                        │
│  ☐ IFRS S2 財務量化                     │
│  ☐ ESG 報告編製                         │
│                                         │
│  學習目標：（可多選）                   │
│  ☑ 了解基礎概念                         │
│  ☑ 掌握實務操作                         │
│  ☐ 準備認證考試                         │
│                                         │
│  每次學習時間：                         │
│  ○ 15 分鐘  ● 30 分鐘  ○ 60 分鐘      │
│                                         │
│         [上一步]  [下一步 →]            │
└─────────────────────────────────────────┘
```

**企業現況調查 UI：**
```
┌─────────────────────────────────────────┐
│  🏢 企業現況調查                        │
├─────────────────────────────────────────┤
│                                         │
│  這些資訊將幫助我們提供更貼近您企業     │
│  實際情況的教學內容。                   │
│                                         │
│  貴公司目前的永續作為：（可多選）       │
│  ☑ 已發布 ESG 報告                      │
│  ☐ 已完成碳盤查                         │
│  ☐ 已設定淨零目標                       │
│  ☐ 尚未開始                             │
│                                         │
│  目前面臨的主要挑戰：（可多選）         │
│  ☑ 不知從何開始                         │
│  ☑ 缺乏專業人才                         │
│  ☐ 數據收集困難                         │
│  ☐ 成本考量                             │
│                                         │
│  💡 這些資訊僅用於課程規劃，不會外洩   │
│                                         │
│         [上一步]  [生成課綱 →]          │
└─────────────────────────────────────────┘
```

#### 0.2 資料結構

```typescript
interface LearningSetup {
    // 基本背景
    industry: string;
    companySize: 'small' | 'medium' | 'large';
    role: string;
    
    // 知識程度
    knowledgeLevel: {
        esg: 'beginner' | 'intermediate' | 'advanced';
        carbon: 'beginner' | 'intermediate' | 'advanced';
        reporting: 'beginner' | 'intermediate' | 'advanced';
    };
    
    // 學習偏好
    learningPreferences: {
        focusAreas: string[];
        learningGoals: string[];
        timeCommitment: '15min' | '30min' | '60min';
    };
    
    // 企業現況
    companyContext: {
        hasESGReport: boolean;
        hasCarbonInventory: boolean;
        hasNetZeroTarget: boolean;
        mainChallenges: string[];
    };
}
```

---

### 階段 1：課綱生成（改進）

#### 1.1 完整學習地圖

**課綱展示 UI：**
```
┌─────────────────────────────────────────────────────────┐
│  📚 您的專屬學習課綱                                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  課程：半導體產業的碳管理實務                           │
│  總單元：12 個  |  預估時間：6 小時                     │
│                                                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                         │
│  📖 模組一：碳盤查基礎（4 單元）                        │
│  ├─ ✓ U1. 溫室氣體盤查概論              [30 min] 入門  │
│  ├─ → U2. 範疇一、二、三的劃分          [30 min] 入門  │
│  ├─ ○ U3. 半導體產業的排放特性          [45 min] 中級  │
│  └─ ○ U4. 碳盤查實務演練                [60 min] 中級  │
│                                                         │
│  📖 模組二：SBTi 科學基礎減量（3 單元）                 │
│  ├─ ○ U5. SBTi 目標設定方法             [30 min] 中級  │
│  ├─ ○ U6. 1.5°C 路徑與減量計算          [45 min] 進階  │
│  └─ ○ U7. 半導體業的減量策略            [45 min] 進階  │
│                                                         │
│  📖 模組三：TCFD 氣候揭露（3 單元）                     │
│  ├─ ○ U8. TCFD 四大支柱                 [30 min] 入門  │
│  ├─ ○ U9. 情境分析實務                  [60 min] 進階  │
│  └─ ○ U10. 半導體業的氣候風險           [45 min] 進階  │
│                                                         │
│  📖 模組四：實務應用（2 單元）                          │
│  ├─ ○ U11. 供應鏈減碳管理               [45 min] 進階  │
│  └─ ○ U12. 永續報告編製                 [60 min] 進階  │
│                                                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                         │
│  圖例：✓ 已完成  → 進行中  ○ 未開始                   │
│                                                         │
│  當前進度：1/12 (8%)  ████░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│         [修改課綱]  [開始學習 →]                        │
└─────────────────────────────────────────────────────────┘
```

---

### 階段 2：企業回饋收集（新增）

#### 2.1 嵌入式回饋機制

**問題結構（改進）：**
```typescript
interface EnhancedQuestion {
    id: string;
    questionText: string;
    type: 'single' | 'multiple';
    options: QuestionOption[];
    
    // 新增：企業回饋收集
    feedbackCollection?: {
        enabled: true;
        purpose: 'pain_points' | 'current_practice' | 'company_status';
        prompt: string;
        fieldName: string;
    };
}
```

**範例：**
```typescript
{
    questionText: "貴公司目前在進行碳盤查時，最大的挑戰是什麼？",
    type: "multiple",
    options: [
        {
            value: "A",
            label: "缺乏專業人才",
            explanation: "這是許多企業面臨的共同挑戰...",
            isCorrect: true
        },
        {
            value: "B",
            label: "數據收集困難",
            explanation: "特別是 Scope 3 的數據...",
            isCorrect: true
        }
    ],
    feedbackCollection: {
        enabled: true,
        purpose: 'pain_points',
        prompt: "請分享貴公司的具體情況（選填）：",
        fieldName: "carbon_inventory_challenges"
    }
}
```

#### 2.2 企業回饋儲存

```typescript
interface CompanyFeedback {
    userId: string;
    companyId?: string;
    industry: string;
    collectedAt: Date;
    
    painPoints: {
        carbon_inventory_challenges?: string;
        sbti_target_difficulties?: string;
        // ...
    };
    
    currentPractices: {
        carbon_reduction_strategies?: string;
        // ...
    };
    
    companyStatus: {
        esg_maturity_level?: string;
        // ...
    };
}
```

---

### 階段 3：進度追蹤（新增）

**學習儀表板 UI：**
```
┌─────────────────────────────────────────────────────────┐
│  📊 學習進度儀表板                                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  整體進度：3/12 單元完成 (25%)                          │
│  ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                         │
│  📈 學習統計                                            │
│  • 已學習時間：1.5 小時                                 │
│  • 平均單元時間：30 分鐘                                │
│  • 答題正確率：85%                                      │
│                                                         │
│  🏷️ 已掌握主題                                         │
│  #碳盤查 #範疇一二三 #溫室氣體                          │
│                                                         │
│  🎯 下一步建議                                          │
│  繼續學習「U4. 碳盤查實務演練」                         │
│                                                         │
│         [查看課綱]  [繼續學習 →]                        │
└─────────────────────────────────────────────────────────┘
```

---

## 📚 課程主題清單

### 主題分類總覽

本系統涵蓋 **9 大類別，150+ 個專業主題**，作為 RAG 知識庫的基礎：

#### 🌍 類別一：ESG 基礎與框架（15 個主題）
- **ESG 概論**：ESG-101 ~ ESG-105
- **永續報告框架**：ESG-201 ~ ESG-206（GRI、SASB、TCFD、IFRS S1/S2、CDP）
- **ESG 評級與認證**：ESG-301 ~ ESG-305

#### 🏭 類別二：環境管理（30 個主題）
- **氣候變遷與碳管理**：ENV-101 ~ ENV-108
- **科學基礎減量目標**：ENV-201 ~ ENV-205（SBTi）
- **能源管理**：ENV-301 ~ ENV-305（RE100）
- **循環經濟與資源管理**：ENV-401 ~ ENV-405
- **生物多樣性與自然資本**：ENV-501 ~ ENV-503（TNFD）

#### 👥 類別三：社會責任（12 個主題）
- **勞工權益與人權**：SOC-101 ~ SOC-105
- **供應鏈管理**：SOC-201 ~ SOC-204
- **社區關係與社會影響**：SOC-301 ~ SOC-303

#### 🏛️ 類別四：公司治理（9 個主題）
- **公司治理架構**：GOV-101 ~ GOV-104
- **商業倫理與合規**：GOV-201 ~ GOV-204
- **風險管理**：GOV-301 ~ GOV-303

#### 📋 類別五：ISO 管理系統標準（20 個主題）
- **品質管理**：ISO-101 ~ ISO-103（ISO 9001）
- **環境管理**：ISO-201 ~ ISO-205（ISO 14001, 14064, 14067, 14046）
- **職業健康安全**：ISO-301 ~ ISO-303（ISO 45001）
- **能源管理**：ISO-401 ~ ISO-403（ISO 50001）
- **資訊安全**：ISO-501 ~ ISO-503（ISO 27001）
- **其他重要標準**：ISO-601 ~ ISO-604（ISO 26000, 37001, 20400）

#### 📊 類別六：永續報告編製（9 個主題）
- **報告規劃與準備**：RPT-101 ~ RPT-104
- **報告內容撰寫**：RPT-201 ~ RPT-204
- **報告查證與發布**：RPT-301 ~ RPT-303

#### 🏢 類別七：產業特定主題（18 個主題）
- **半導體產業**：IND-101 ~ IND-105
- **電子製造業**：IND-201 ~ IND-204（RBA）
- **金融業**：IND-301 ~ IND-303
- **製造業**：IND-401 ~ IND-403

#### 🌐 類別八：國際法規與倡議（9 個主題）
- **歐盟法規**：REG-101 ~ REG-104（CSRD、Taxonomy、CBAM）
- **台灣法規**：REG-201 ~ REG-204
- **國際倡議**：REG-301 ~ REG-303（UN SDGs、Paris Agreement）

#### 💼 類別九：實務應用與案例（9 個主題）
- **永續策略規劃**：PRA-101 ~ PRA-103
- **利害關係人溝通**：PRA-201 ~ PRA-204
- **產業案例研究**：PRA-301 ~ PRA-303

### 課程模組建議

#### 入門課程（Beginner）
**模組 1：ESG 基礎認知**（2 小時）
- ESG-101, ESG-102, ESG-103

**模組 2：碳管理入門**（3 小時）
- ENV-101, ENV-102, ENV-104

**模組 3：ISO 14001 基礎**（2 小時）
- ISO-201, ISO-202

#### 中級課程（Intermediate）
**模組 4：碳盤查實務**（4 小時）
- ENV-103, ENV-105, ISO-202

**模組 5：SBTi 目標設定**（3 小時）
- ENV-201, ENV-202, ENV-203

**模組 6：永續報告編製**（4 小時）
- RPT-101, RPT-102, RPT-201

#### 進階課程（Advanced）
**模組 7：TCFD 氣候揭露**（5 小時）
- ESG-203, ENV-106, RPT-202

**模組 8：IFRS S2 財務量化**（4 小時）
- ESG-204, RPT-204

**模組 9：產業特定應用**（4 小時）
- IND-101 ~ IND-105, PRA-301

---

## 🔧 技術實現細節

### 1. 主組件架構

```typescript
// AILearningInterface.tsx

export const AILearningInterface: React.FC<{
    userProfile: UserProfile;
    apiKey: string;
}> = ({ userProfile, apiKey }) => {
    // 學習設定狀態（新增）
    const [setupComplete, setSetupComplete] = useState(false);
    const [learningSetup, setLearningSetup] = useState<LearningSetup | null>(null);
    const [curriculum, setCurriculum] = useState<LearningCurriculum | null>(null);

    // 初始化 AgentOrchestrator
    const [orchestrator] = useState(() => 
        new AgentOrchestrator(apiKey, userProfile)
    );

    // 當前學習單元
    const [currentUnit, setCurrentUnit] = useState<LearningUnit | null>(null);

    // 用戶選擇的答案
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

    // 企業回饋（新增）
    const [companyFeedback, setCompanyFeedback] = useState('');

    // 階段 0：完成學習設定
    const handleSetupComplete = async (setup: LearningSetup) => {
        setLearningSetup(setup);
        
        // 生成完整課綱
        const fullCurriculum = await orchestrator.curriculumArchitect
            .generateFullCurriculum(setup);
        setCurriculum(fullCurriculum);
        setSetupComplete(true);
    };

    // 階段 1：開始學習
    const startLearning = async () => {
        const unit = await orchestrator.startJourney();
        setCurrentUnit(unit);
    };

    // 提交答案（改進）
    const handleSubmit = async () => {
        const answer = {
            questionId: currentUnit.question.id,
            questionText: currentUnit.question.questionText,
            selectedOptions,
            userNote: '',
            companyFeedback: companyFeedback || undefined  // 新增
        };

        const nextUnit = await orchestrator.submitAnswer(
            currentUnit.id,
            currentUnit.title,
            answer
        );

        setCurrentUnit(nextUnit);
        setSelectedOptions([]);
        setCompanyFeedback('');  // 重置
    };

    // 渲染學習設定 UI
    if (!setupComplete) {
        return <LearningSetupWizard onComplete={handleSetupComplete} />;
    }

    // 渲染課綱確認 UI
    if (curriculum && !currentUnit) {
        return <CurriculumView 
            curriculum={curriculum} 
            onStart={startLearning} 
        />;
    }

    // 渲染學習單元 UI
    return <UnitView 
        unit={currentUnit} 
        onSubmit={handleSubmit}
        // ...
    />;
};
```

### 3.3 資料儲存層 (Data Layer)
*   **技術選型**: Firebase Firestore
*   **功能**:
    *   儲存用戶學習進度 (Learning Progress)
    *   儲存企業回饋數據 (Feedback Data)
    *   儲存生成的客製化課綱 (Curriculum)
    *   向量資料庫 (Vector Store): 支援 RAG 檢索 (規劃中: Firestore Vector Search 或 Pinecone)

---

## 4. 資料庫設計 (Schema Design)

本系統採用 **NoSQL (Firestore)** 設計，以適應靈活的 JSON 結構與快速迭代需求。

### 4.1 學習設定 (learning_setups)
儲存用戶的初始設定與背景資訊。

```javascript
// Collection: learning_setups
// Document ID: {userId}
{
  "industry": "半導體製造",
  "companySize": "medium",
  "role": "永續經理",
  "knowledgeLevel": {
    "esg": "intermediate",
    "carbon": "beginner",
    "reporting": "advanced"
  },
  "learningPreferences": {
    "focusAreas": ["carbon_inventory", "tcfd"],
    "timeCommitment": "30min"
  },
  "companyContext": {
    "hasESGReport": true,
    "mainChallenges": ["scope3_data"]
  },
  "updatedAt": Timestamp
}
```

### 4.2 學習課綱 (learning_curriculums)
儲存 AI 為用戶生成的專屬課綱。

```javascript
// Collection: learning_curriculums
// Document ID: {curriculumId} (auto-generated)
{
  "userId": "user_123",
  "setupId": "user_123", // Reference to setup
  "title": "半導體業永續經理進階課程",
  "modules": [
    {
      "moduleId": "m1",
      "title": "碳盤查實務",
      "units": [
        { "unitId": "u1", "title": "範疇一排放源識別", ... }
      ]
    }
  ],
  "createdAt": Timestamp
}
```

### 4.3 學習進度 (learning_progress)
追蹤用戶的學習狀態與成效。

```javascript
// Collection: learning_progress
// Document ID: {userId}
{
  "curriculumId": "curr_abc123",
  "completedUnits": ["u1", "u2"],
  "currentUnitId": "u3",
  "tags": ["has_iso14064", "needs_scope3_help"], // AI 分析出的標籤
  "stats": {
    "totalTimeMinutes": 45,
    "unitsCompleted": 2
  },
  "lastActiveAt": Timestamp
}
```

### 4.4 企業回饋 (company_feedbacks)
收集用戶在學習過程中提供的企業資訊。

```javascript
// Collection: company_feedbacks
// Document ID: {feedbackId} (auto-generated)
{
  "userId": "user_123",
  "type": "pain_points", // or 'current_practice'
  "content": "我們在收集海外廠區的電費單時遇到困難...",
  "context": {
    "unitId": "u3",
    "questionId": "q_scope3_data"
  },
  "collectedAt": Timestamp
}
```

---

## 🗄️ RAG 知識庫設計

### 1. 文件結構

```
knowledge_base/
├── 01_ESG_Fundamentals/
│   ├── ESG-101_ESG定義與重要性.pdf
│   ├── ESG-102_ESG發展歷史.pdf
│   └── ...
├── 02_Environmental/
│   ├── ENV-101_氣候變遷基礎.pdf
│   ├── ENV-102_GHG盤查.pdf
│   ├── ENV-201_SBTi指南.pdf
│   └── ...
├── 03_Social/
├── 04_Governance/
├── 05_ISO_Standards/
│   ├── ISO-201_ISO14001標準.pdf
│   ├── ISO-202_ISO14064標準.pdf
│   ├── ISO-401_ISO50001標準.pdf
│   └── ...
├── 06_Reporting/
├── 07_Industry_Specific/
│   ├── IND-101_半導體碳排放.pdf
│   └── ...
├── 08_Regulations/
└── 09_Case_Studies/
```

### 2. 文件處理流程

```
PDF 文件
    ↓
文字提取（PyPDF2, pdfplumber）
    ↓
分段處理（Chunking, 500-1000 tokens）
    ↓
向量化（OpenAI Embeddings / Google Embeddings）
    ↓
存入向量資料庫（Supabase Vector / Pinecone）
```

### 3. Metadata 設計

```typescript
interface DocumentMetadata {
    topic_id: string;      // "ENV-102"
    topic_name: string;    // "溫室氣體盤查"
    category: string;      // "Environmental"
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    industry?: string;     // 產業特定主題
    source: string;        // 文件來源
    version: string;       // 版本
    language: 'zh-TW' | 'en';
}
```

### 4. RAG Service 實現

```typescript
class RAGService {
    private vectorDB: VectorDatabase;

    async retrieve(
        query: string,
        tags?: string[],
        industry?: string,
        topK: number = 5
    ): Promise<Document[]> {
        // 1. 向量化查詢
        const queryEmbedding = await this.embedQuery(query);

        // 2. 向量檢索
        const results = await this.vectorDB.search({
            embedding: queryEmbedding,
            topK,
            filter: {
                tags,
                industry
            }
        });

        // 3. 返回文件
        return results.map(r => ({
            content: r.text,
            metadata: r.metadata,
            score: r.score
        }));
    }

    private async embedQuery(query: string): Promise<number[]> {
        // 使用 OpenAI 或 Google Embeddings
        const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: query
        });
        return response.data[0].embedding;
    }
}
```

### 5. 文件優先級

**高優先級（必備）：**
1. ✅ ISO 標準官方文件（ISO 14001, 14064, 50001 等）
2. ✅ GRI、SASB、TCFD 官方指引
3. ✅ 碳盤查與 SBTi 官方手冊
4. ✅ 台灣永續報告書編製準則
5. ✅ 產業特定指引（半導體、電子業）

**中優先級（重要）：**
1. ✅ IFRS S1/S2 準則文件
2. ✅ CDP 問卷指引
3. ✅ RBA 行為準則
4. ✅ EU CSRD、Taxonomy 文件

**低優先級（補充）：**
1. ✅ 學術研究論文
2. ✅ 產業白皮書
3. ✅ 顧問公司報告

---

## 🚀 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- Google Gemini API Key
- Supabase 帳號（用於資料儲存）
- 向量資料庫（Supabase Vector 或 Pinecone）

### 環境配置

```bash
# .env.local
VITE_GOOGLE_API_KEY=your_api_key_here
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_VECTOR_DB_URL=your_vector_db_url  # 新增
```

### 使用流程

```bash
# 1. 準備 RAG 知識庫
# 2. 處理 PDF 文件並向量化
# 3. 用戶登入並選擇「AI 教學」
# 4. 完成學習設定問卷
# 5. 確認課綱
# 6. 開始學習
```

---

## 🛠️ 技術棧

- **前端框架**：React 18 + TypeScript 5
- **建置工具**：Vite
- **AI 模型**：Google Gemini 2.0 Flash Exp
- **Markdown 渲染**：react-markdown
- **圖表渲染**：mermaid
- **向量資料庫**：Supabase Vector / Pinecone
- **文件處理**：PyPDF2, pdfplumber, LangChain
- **樣式**：Tailwind CSS

---

## 🧪 測試指南

### 功能測試清單

#### 學習設定測試（新增）
- [ ] 測試資料來源選擇
- [ ] 測試從專案背景帶入
- [ ] 測試手動選擇背景
- [ ] 測試知識程度評估
- [ ] 測試學習偏好設定
- [ ] 測試企業現況調查

#### 課綱生成測試（新增）
- [ ] 驗證課綱生成
- [ ] 檢查模組與單元結構
- [ ] 驗證難度分級
- [ ] 測試課綱修改功能

#### RAG 檢索測試（新增）
- [ ] 測試文件檢索準確度
- [ ] 驗證 Metadata 過濾
- [ ] 測試產業特定檢索

#### 企業回饋測試（新增）
- [ ] 測試回饋欄位顯示
- [ ] 驗證回饋儲存
- [ ] 檢查回饋分類

#### 進度追蹤測試（新增）
- [ ] 驗證進度計算
- [ ] 測試學習統計
- [ ] 檢查標籤更新

---

## 🚀 部署檢查清單

### Phase 1: 核心功能（1-2 週）
- [ ] 學習設定問卷 UI
- [ ] 完整課綱生成邏輯
- [ ] 課綱展示 UI
- [ ] 資料庫 Schema 設計

### Phase 2: 進階功能（2-3 週）
- [ ] RAG 知識庫建立
- [ ] 企業回饋收集機制
- [ ] 進度追蹤儀表板
- [ ] 課綱修改功能

### Phase 3: 優化（1 週）
- [ ] UI/UX 優化
- [ ] 效能優化
- [ ] 測試與除錯

---

## 📞 常見問題

### Q: 如何開始學習？
**A**: 
1. 點擊「AI 教學」按鈕
2. 選擇資料來源（從專案 / 手動）
3. 完成背景調查問卷
4. 確認生成的課綱
5. 開始學習第一個單元

### Q: 課綱可以修改嗎？
**A**: 
- 是的！在課綱展示頁面點擊「修改課綱」
- 可以調整單元順序、難度、時間
- 修改後重新生成

### Q: 企業回饋會如何使用？
**A**: 
- 用於改進平台其他模組（TCFD、IFRS S2 等）
- 提供更貼近實務的功能
- 所有回饋都會保密處理

### Q: RAG 知識庫包含哪些內容？
**A**: 
- 150+ 個專業主題
- ISO 標準官方文件
- GRI、SASB、TCFD 指引
- 產業特定指引
- 案例研究

### Q: 學習進度會保存嗎？
**A**: 
- 是的！所有進度都會自動保存到 Supabase
- 可隨時中斷並繼續學習
- 支援跨裝置同步

---

## 📚 相關文檔

### 項目文檔
- **本文檔**：AI 教學模組完整文檔（整合版）
- **TCFD_完整文檔.md**：TCFD 模組完整文檔
- **IFRSS2_完整文檔.md**：IFRS S2 模組完整文檔
- **PLATFORM_ARCHITECTURE.md**：平台整體架構文檔

### 代碼位置
- **主組件**：`/extracted_content/components/AIConsultant/AILearningInterface.tsx`
- **Agent 服務**：
  - `/extracted_content/services/agents/AgentOrchestrator.ts`
  - `/extracted_content/services/agents/CurriculumArchitect.ts`
  - `/extracted_content/services/agents/ContentProductionTeam.ts`
  - `/extracted_content/services/agents/AssessmentSpecialist.ts`
- **RAG 服務**：`/extracted_content/services/RAGService.ts`（待建立）

---

## 🎯 未來改進建議

### 短期（1-2 週）
1. 實現學習設定問卷
2. 實現完整課綱生成
3. 建立 RAG 知識庫

### 中期（2-3 個月）
1. 實現企業回饋收集
2. 實現進度追蹤儀表板
3. 添加學習報告生成
4. 支援課綱匯出

### 長期（3-6 個月）
1. 多語言支持（英文、簡體中文）
2. 協作學習功能
3. 企業培訓管理系統
4. AI 學習偏好優化
5. 完課證書與徽章系統

---

## 📞 支持與維護

### 聯繫方式
如有問題，請查看代碼註釋或聯繫開發團隊。

---

**文檔版本**：v2.0.0 (整合版)  
**最後更新**：2025-11-26  
**維護者**：AI Learning 開發團隊

Made with ❤️ by the AI Learning Team

```

---

<a id="file-docs-ai_teaching-學習中心課程清單-md"></a>
# File: docs/AI_Teaching/學習中心課程清單.md

```markdown
# NetZeroPath 學習中心 - 完整課程清單

> **更新日期**: 2025-11-30  
> **課程架構**: 基於平台模組 1-4，排除專案管理與 AI 教學模組

---

## 📚 課程總覽

學習中心提供 **4 大核心模組**，涵蓋 ESG 與永續揭露的完整知識體系：

| 模組編號 | 模組名稱 | 標準依據 | 課程數量 |
|---------|---------|---------|---------|
| 模組 1 | 碳管理 (Carbon Management) | ISO 14064 / GHG Protocol / SBTi | 3 個主題 |
| 模組 2 | ESG 報告書 (ESG Report) | GRI Standards 2021 | 4 個主題 |
| 模組 3 | SASB + IFRS S1 | SASB / IFRS S1 | 4 個主題 |
| 模組 4 | TCFD + IFRS S2 | TCFD / IFRS S2 | 2 個主題 |

---

## 模組 1: 碳管理 (Carbon Management)

### 1.1 組織型溫室氣體盤查 (ISO 14064-1)

**適用標準**: ISO 14064-1:2018 或 GHG Protocol Corporate Standard

**學習目標**:
- 理解組織邊界設定方法（營運控制法、財務控制法、股權比例法）
- 掌握範疇一、二、三的排放源鑑別與量化
- 學習排放係數選擇與排放量計算
- 了解排放強度指標的計算方法

**課程內容**:
1. **邊界設定**
   - 營運控制法 vs 財務控制法 vs 股權比例法
   - 報告期間與基準年設定
   - 組織邊界聲明書撰寫

2. **排放源鑑別**
   - 固定燃燒源（鍋爐、加熱爐、發電機）
   - 移動燃燒源（公務車、堆高機、船舶）
   - 製程排放（化學反應）
   - 逸散排放（冷媒洩漏）

3. **活動數據收集**
   - 燃料使用量統計
   - 電力使用量統計
   - 數據品質管理

4. **排放量計算**
   - 排放係數選擇（IPCC / 環保署 / 電力排放係數）
   - 範疇一排放量計算
   - 範疇二排放量計算（市場基礎法 vs 地點基礎法）
   - 範疇三排放量計算（ISO 路徑 vs GHG Protocol 路徑）

5. **報告書產出**
   - ISO 14064-1 盤查報告書架構
   - 排放強度指標計算（tCO2e/營收、tCO2e/員工數）
   - 第三方查證準備

---

### 1.2 產品碳足跡 (ISO 14067)

**適用標準**: ISO 14067:2018

**學習目標**:
- 理解產品生命週期評估（LCA）方法論
- 掌握產品類別規則（PCR）的選擇
- 學習生命週期盤查（LCI）與衝擊評估（LCIA）
- 了解碳足跡標籤申請流程

**課程內容**:
1. **PCR 選擇**
   - 產品類別規則（PCR）概念
   - 適用 PCR 查詢與選擇
   - 功能單位定義

2. **生命週期盤查 (LCI)**
   - 原料取得階段
   - 製造生產階段
   - 配送銷售階段
   - 使用與廢棄階段（若適用）

3. **衝擊評估 (LCIA)**
   - 碳足跡計算方法
   - 熱點分析（Hotspot Analysis）
   - 不確定性分析

4. **減量方案規劃**
   - 減量潛力評估
   - 成本效益分析
   - 碳足跡標籤申請

**產出成果**:
- ISO 14067 產品碳足跡報告書
- 碳足跡標籤申請文件

---

### 1.3 SBTi 科學基礎減量目標

**適用標準**: SBTi Corporate Net-Zero Standard

**學習目標**:
- 理解科學基礎減量目標（SBTi）的概念與重要性
- 掌握目標設定方法（絕對減量法、部門脫碳法、強度法）
- 學習 1.5°C 路徑與淨零目標設定
- 了解 SBTi 驗證流程

**課程內容**:
1. **基準年設定**
   - 基準年選擇原則（建議近 3 年內）
   - 基準年排放數據完整性確認
   - 基準年重新計算觸發條件

2. **目標設定方法選擇**
   - 絕對減量法（Absolute Contraction）
   - 部門脫碳法（SDA）
   - 經濟強度法 / 實體強度法
   - 方法適用性評估

3. **野心等級選擇**
   - 1.5°C 路徑（Scope 1+2: 4.2%/年）
   - 遠低於 2°C 路徑
   - Net-Zero 目標（2050）
   - 近期目標 vs 長期目標

4. **目標計算與驗證**
   - Scope 1+2 目標計算
   - Scope 3 目標計算（若 >40% 總排放）
   - SBTi 提交文件準備
   - 目標驗證流程

**產出成果**:
- SBTi 目標承諾書
- 目標驗證提交文件
- 年度進度追蹤儀表板

---

## 模組 2: ESG 報告書 (ESG Report)

### 2.1 重大議題鑑別

**適用標準**: GRI 3: Material Topics 2021

**學習目標**:
- 理解雙重重大性（Double Materiality）概念
- 掌握利害關係人識別與議合方法
- 學習重大性評估矩陣繪製
- 了解 GRI 與 SASB 議題庫

**課程內容**:
1. **利害關係人識別**
   - 內部利害關係人（員工、股東、管理層）
   - 外部利害關係人（客戶、供應商、社區、政府）
   - 利害關係人影響力與依賴度分析

2. **議題庫建立**
   - GRI 通用準則議題
   - SASB 產業特定議題
   - 新興議題（氣候變遷、人權、循環經濟）
   - 議題清單客製化

3. **雙重重大性評估**
   - 財務重大性（對企業的影響）
   - 衝擊重大性（企業對社會/環境的影響）
   - 評估方法與工具

4. **重大議題矩陣**
   - 利害關係人問卷調查設計
   - 內部評估會議執行
   - 重大性矩陣繪製
   - 重大議題排序與選擇

**產出成果**:
- 利害關係人清單
- 永續議題庫
- 重大性評估問卷
- 重大議題矩陣圖

---

### 2.2 E (環境) 章節

**適用標準**: GRI 300 Series

**學習目標**:
- 掌握能源、水資源、廢棄物、生物多樣性管理
- 學習環境數據收集與統計方法
- 了解環境績效指標計算
- 理解環境管理最佳實踐

**課程內容**:

#### 2.2.1 能源管理 (GRI 302)
- 能源使用統計（組織內外能源消耗量）
- 再生能源比例計算
- 能源強度指標
- 節能措施與成效

#### 2.2.2 水資源管理 (GRI 303)
- 用水量統計（取水來源與用水量）
- 水資源風險評估（水壓力地區）
- 廢水排放管理
- 節水措施與循環利用

#### 2.2.3 廢棄物管理 (GRI 306)
- 廢棄物產生量與分類統計
- 處理方式（回收、焚化、掩埋）
- 回收再利用率
- 減廢專案與循環經濟

#### 2.2.4 生物多樣性 (GRI 304)
- 營運據點生態影響評估
- 保護區與高生態價值區域識別
- 保育措施與棲地復育
- 生態監測機制

**產出成果**:
- 環境數據清冊
- 能源管理報告
- 水資源風險評估
- 廢棄物減量計畫

---

### 2.3 S (社會) 章節

**適用標準**: GRI 400 Series

**學習目標**:
- 掌握員工權益、福利、安全衛生管理
- 學習人權盡職調查流程
- 了解社區參與與社會投資
- 理解產品責任與客戶隱私保護

**課程內容**:

#### 2.3.1 幸福職場與人才發展 (GRI 401-405)
- 員工結構統計（性別、年齡、地區）
- 職業安全衛生（工傷率、職業病）
- 教育訓練與職涯發展
- 多元化與平等機會（性別平等、薪酬公平）

#### 2.3.2 人權保障 (GRI 412)
- 人權政策制定
- 人權盡職調查（HRDD）
- 申訴機制建立
- 人權教育訓練

#### 2.3.3 社會參與 (GRI 413)
- 社區影響評估
- 社區溝通與參與機制
- 社會投資與公益活動
- 社會影響力評估

#### 2.3.4 產品責任 (GRI 416-418)
- 產品安全與健康評估
- 產品標示與行銷溝通
- 客戶隱私與資安措施
- 客戶滿意度調查

**產出成果**:
- 人力資本報告
- 人權評估報告
- 社區參與成果
- 產品責任聲明

---

### 2.4 G (治理) 章節

**適用標準**: GRI 200 Series / GRI 2

**學習目標**:
- 理解公司治理架構與永續治理
- 掌握反貪腐與誠信經營實務
- 學習供應鏈永續管理
- 了解經濟績效與稅務治理

**課程內容**:

#### 2.4.1 公司治理與誠信經營 (GRI 2/205/206)
- 董事會組成與獨立性
- 永續委員會與職責
- 反貪腐政策與訓練
- 反競爭行為與法規遵循

#### 2.4.2 供應鏈管理 (GRI 308/414)
- 永續採購政策與標準
- 供應商環境衝擊評估
- 供應商社會衝擊評估
- 供應商能力建構與稽核

#### 2.4.3 經濟績效 (GRI 201/207)
- 直接經濟價值產生與分配
- 利害關係人價值分配
- 稅務治理與透明度
- 氣候變遷財務影響

**產出成果**:
- 公司治理報告
- 供應商評估報告
- 稅務治理報告
- 誠信經營守則

---

## 模組 3: SASB + IFRS S1

### 3.1 SASB 產業分類與議題對應

**適用標準**: SASB Standards

**學習目標**:
- 理解 SASB 產業分類系統（SICS）
- 掌握產業特定揭露主題
- 學習會計指標與活動指標
- 了解 SASB 與 GRI 的差異

**課程內容**:
1. **SASB 產業分類**
   - 11 大部門 77 個產業分類
   - 主要產業與次要產業判定
   - SICS 產業分類查詢

2. **SASB 議題清單**
   - 該產業的重大永續議題
   - 揭露主題（Disclosure Topics）
   - 會計指標（Accounting Metrics）
   - 活動指標（Activity Metrics）

3. **現有資料盤點**
   - ESG 報告書資料對應
   - 缺口分析
   - 數據收集計畫

**產出成果**:
- SICS 產業分類報告
- SASB 揭露主題清單
- SASB 指標數據表

---

### 3.2 IFRS S1 四大支柱內容準備

**適用標準**: IFRS S1 General Requirements

**學習目標**:
- 理解 IFRS S1 四大支柱架構
- 掌握永續相關風險與機會識別
- 學習財務影響評估方法
- 了解 IFRS S1 與 GRI/SASB 的關係

**課程內容**:
1. **治理 (Governance)**
   - 董事會監督機制
   - 管理階層角色與職責
   - 永續治理架構

2. **策略 (Strategy)**
   - 永續相關風險與機會
   - 商業模式影響分析
   - 財務影響評估

3. **風險管理 (Risk Management)**
   - 永續風險識別流程
   - 風險評估與優先排序
   - 整合至企業風險管理（ERM）

4. **指標與目標 (Metrics & Targets)**
   - SASB 產業指標
   - 自訂關鍵指標
   - 目標設定與進度追蹤

**產出成果**:
- IFRS S1 四大支柱內容
- 永續風險與機會清單
- 財務影響分析

---

### 3.3 財務連結分析

**學習目標**:
- 掌握永續議題對財務報表的影響
- 學習資產負債表、損益表、現金流量表分析
- 了解財務規劃整合方法

**課程內容**:
1. **財務報表影響**
   - 資產負債表影響（資產減損、負債增加）
   - 損益表影響（營收、成本、費用）
   - 現金流量表影響（營運、投資、融資）

2. **財務規劃整合**
   - 資本支出計畫（CapEx）
   - 營運成本影響（OpEx）
   - 收入機會評估

**產出成果**:
- 財務報表影響分析
- 財務規劃整合報告

---

### 3.4 報告編製與審閱

**學習目標**:
- 掌握 IFRS S1 報告編製流程
- 學習內部審閱機制
- 了解外部確信要求

**課程內容**:
1. **IFRS S1 報告草稿**
   - 四大支柱內容整合
   - SASB 指標表格
   - 報告格式與架構

2. **內部審閱**
   - 財務部門審閱
   - 法務合規審查
   - 管理層核准

3. **外部確信（可選）**
   - 有限確信 vs 合理確信
   - 確信範圍與標準
   - 確信報告取得

**產出成果**:
- IFRS S1 永續相關財務資訊揭露報告
- SASB 產業指標對照表
- 財務影響分析報告

---

## 模組 4: TCFD + IFRS S2

### 4.1 TCFD 氣候揭露

**適用標準**: TCFD Recommendations

**學習目標**:
- 理解 TCFD 四大支柱架構
- 掌握氣候風險與機會識別方法
- 學習情境分析與韌性評估
- 了解氣候相關財務揭露要求

**課程內容**:

#### Step 1: 公司概況與治理
- 基本資料收集（產業、營收、地區）
- 價值鏈階段定義
- 時間範疇設定（短/中/長期）
- 治理架構設定（董事會、管理層）

#### Step 2: 風險與機會識別
- AI 風險來源分析
- 轉型風險（政策、市場、技術、聲譽）
- 實體風險（急性、慢性）
- 氣候機會（5 大類別）

#### Step 3: 風險評估與資產映射
- 風險矩陣評估（可能性 × 衝擊程度）
- 資產映射（產品線、工廠、供應商）
- 定性說明風險-資產關聯
- 高優先級篩選

#### Step 4: 情境分析
- 情境設定（1.5°C、>2.7°C、自訂）
- AI 情境模擬
- 營運衝擊評估
- 財務影響評估（定性）
- 策略應對建議

#### Step 5: 策略與指標
- 應對策略制定（減緩/調適/轉型）
- 時間範疇分配
- KPI 設定（公司層級、資產層級）
- 基準值與目標值設定

#### Step 6: 風險管理流程
- 與 ERM 整合方式
- 重大性門檻設定
- 審查頻率
- 價值鏈分析

#### Step 7: 報告生成與優化
- 報告草稿生成
- AI 總編輯優化
- 邏輯連貫性檢查
- 合規性確認

**產出成果**:
- TCFD 氣候相關財務揭露報告
- 風險矩陣與優先級清單
- 情境分析報告
- KPI 追蹤表

---

### 4.2 IFRS S2 財務量化

**適用標準**: IFRS S2 Climate-related Disclosures

**學習目標**:
- 掌握氣候風險財務量化方法
- 學習資產財務數據收集
- 了解財務影響計算邏輯
- 理解 IFRS S2 報告要求

**課程內容**:

#### Step 1: 導入 TCFD 數據
- 從 TCFD 模組導入高優先級風險
- 載入資產映射關係
- 風險選擇（部分或全選）

#### Step 2: 資產財務數據收集
- AI 需求分析（必要 vs 可選欄位）
- 動態表單生成
- 數據輸入（營收、資產價值、保險覆蓋）

#### Step 3: 財務影響量化
- AI 影響計算
- 分期影響（當期/短期/中期/長期）
- 三種情境（樂觀/基準/悲觀）
- 計算邏輯透明化

#### Step 4: 策略成本估算
- 減緩策略成本
- 調適策略成本
- 轉型策略成本
- 成本效益分析

#### Step 5: 淨影響計算
- 風險影響 vs 策略成本
- 淨財務影響
- 敏感度分析

#### Step 6: 價值鏈影響分析
- 上游影響（供應商、原料）
- 下游影響（客戶、市場）
- 集中度風險

#### Step 7: IFRS S2 報告生成
- 報告架構生成
- 財務數據整合
- 合規性檢查
- 報告輸出（HTML/PDF）

**產出成果**:
- IFRS S2 揭露報告
- 資產財務影響表
- 氣候韌性評估
- 價值鏈分析報告

---

## 學習路徑建議

### 初學者路徑
1. **模組 2.1**: 重大議題鑑別（理解 ESG 基礎）
2. **模組 1.1**: 組織型溫室氣體盤查（建立碳管理基礎）
3. **模組 2.2-2.4**: ESG 報告書各章節（全面了解 ESG）
4. **模組 4.1**: TCFD 氣候揭露（進階氣候風險）

### 進階路徑
1. **模組 3.1-3.2**: SASB + IFRS S1（財務連結）
2. **模組 1.3**: SBTi 科學基礎減量目標（減量策略）
3. **模組 4.2**: IFRS S2 財務量化（財務影響）
4. **模組 1.2**: 產品碳足跡（產品層級管理）

### 產業應用路徑
根據您的產業別（SASB 分類），系統會推薦最相關的課程組合。

---

## 課程特色

### 🎯 適應性學習
- 根據您的產業、職位、知識程度客製化內容
- 動態調整課程深度與範例

### 💡 實務導向
- 結合真實案例與產業最佳實踐
- 提供可直接應用的工具與模板

### 🤖 AI 輔助
- AI 課程架構師規劃專屬學習路徑
- AI 內容生成師提供產業特化內容
- AI 評估師追蹤學習成效

### 📊 知識檢核
- 每單元結束後的情境思考題
- 企業現況確認與應用
- 學習成效評估

---

## 課程更新

本課程清單會隨著平台模組的更新而持續優化，確保內容與最新的國際標準與法規要求同步。

**最後更新**: 2025-11-30

```

---

<a id="file-docs-carbon_inventory-溫室氣體盤查_範疇一與二_完整文檔-md"></a>
# File: docs/Carbon_Inventory/溫室氣體盤查_範疇一與二_完整文檔.md

```markdown
# Carbon Inventory Scope 1 & 2 Agent 完整文檔

> **ADK Carbon Inventory Agent** - 基於 Google Gemini ADK 框架的溫室氣體盤查（範疇一與範疇二）智慧助理

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)

**版本**：v1.0.0 (Alpha)
**狀態**：🚧 開發中
**最後更新**：2025-11-29

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [盤查流程 (Step 1: 識別與數據收集)](#-盤查流程-step-1-識別與數據收集)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)

---

## 🌟 專案簡介

ADK Carbon Inventory Agent 是一個整合式的溫室氣體盤查工具，協助企業同時管理 **範疇一 (Scope 1) 直接排放** 與 **範疇二 (Scope 2) 能源間接排放**。本系統依循 **GHG Protocol**、**ISO 14064-1** 及 **Scope 2 Guidance** 標準，提供一站式的排放源識別、數據收集與係數匹配服務。

目前版本專注於 **Step 1: 識別與數據收集**，旨在解決盤查初期最常見的「邊界不清」、「漏盤」與「係數誤用」問題，並支援範疇二的雙重報告 (Dual Reporting)。

### 核心特色

- 🤖 **全方位盤查顧問**：單一介面同時管理燃燒排放、逸散排放與外購能源。
- 🏭 **智慧排放源識別**：透過資產清單，AI 自動識別鍋爐、公務車、冷氣（逸散）及用電據點。
- ⚡ **雙重報告支援**：自動計算範疇二的「地點別」與「市場別」排放，並管理綠電憑證。
- 📊 **係數自動匹配**：內建 IPCC、EPA 與各國電網係數資料庫，AI 自動建議最佳係數。
- ✅ **數據品質檢核**：自動偵測異常數值（如：油耗暴增、電費單度數異常）並提示確認。

---

## 🧠 AI Agent 系統架構

本模組由以下專職 AI Agent 組成，協同運作：

### 1. 盤查引導 Agent (InventoryGuideAgent)
- **角色**：盤查專案經理
- **功能**：
  - 解釋範疇一與範疇二的定義與邊界
  - 協助設定組織邊界（控制權法 vs. 股權比例法）
  - 規劃盤查時程與分工

### 2. 排放源識別 Agent (SourceIdentificationAgent)
- **角色**：現場稽核員
- **功能**：
  - **Scope 1**：識別固定燃燒、移動燃燒、製程排放、逸散排放。
  - **Scope 2**：識別外購電力、蒸氣、熱能、冷能據點。
  - 提示常見遺漏項目（如：滅火器、化糞池、租賃辦公室）。

### 3. 係數與能源專家 Agent (FactorEnergyAgent)
- **角色**：數據分析師 & 能源顧問
- **功能**：
  - **係數匹配**：根據燃料類型推薦 IPCC/EPA 係數。
  - **電網數據**：自動帶入最新的區域電網排放係數。
  - **綠電評估**：驗證綠電憑證 (REC) 有效性並計算市場別排放。

### 4. 單據辨識 Agent (BillParserAgent)
- **角色**：行政助理
- **功能**：
  - OCR 辨識油單、氣單、電費單。
  - 自動擷取日期、品項、數量與金額。

---

## 📋 盤查流程 (Step 1: 識別與數據收集)

### 流程總覽

| 步驟 | 名稱 | 主要功能 | AI 功能 | 數據填充 |
|------|------|----------|---------|----------|
| **1.1** | **邊界設定** | 確認盤查邊界 | 建議邊界設定 | 組織邊界類型 |
| **1.2** | **排放源識別** | 建立完整清冊 (S1+S2) | 掃描資產、提示遺漏 | 排放源名稱、類別 |
| **1.3** | **活動數據收集** | 輸入用量 (燃料/電力) | OCR 辨識單據、異常偵測 | 用量、單位、單據 |
| **1.4** | **係數與憑證** | 選擇係數、管理綠電 | 推薦係數、憑證檢核 | 排放係數、GWP |

---

## 📖 各步驟詳細說明

### Step 1.0 - 資料來源選擇 (Data Source Selection)

**目標**：確認盤查的專案背景與數據來源。

**功能詳情**：
- **從專案背景帶入**：連結至系統現有的專案設定 (Project Profile)，自動帶入公司名稱、產業類別與營運據點資訊。
- **手動選擇背景**：適用於未建立專案或需快速測試的情境，手動輸入基本資訊。

**AI 應用**：
- 若選擇「從專案背景帶入」，AI 將能讀取專案中已設定的產業特徵 (如：半導體業、紡織業)，提供更精準的排放源識別建議。

### Step 1.1 - 邊界設定 (Boundary Setting)

**目標**：確定哪些設施與資產需納入盤查範圍。

**功能詳情**：
- **組織邊界**：控制權法 (營運/財務) vs. 股權比例法。
- **營運邊界**：確認需盤查的範疇 (Scope 1 & 2 為必盤)。

**AI 應用**：
- 用戶輸入公司架構，AI 建議：「貴公司為控股公司，建議採財務控制權法，將所有具財務控制權的子公司納入盤查。」

### Step 1.2 - 排放源識別 (Source Identification)

**目標**：建立包含 Scope 1 與 Scope 2 的完整排放源清冊。

**涵蓋類別**：
- **Scope 1**：
  - 固定燃燒 (鍋爐、發電機)
  - 移動燃燒 (公務車、堆高機)
  - 製程排放 (水泥、石化)
  - 逸散排放 (冷媒、化糞池、滅火器)
- **Scope 2**：
  - 外購電力 (各據點電表)
  - 外購蒸氣/熱能/冷能

**AI 應用**：
- **關聯識別**：輸入「台北總部大樓」，AI 自動建議：「需盤查 1. 外購電力 (Scope 2), 2. 緊急發電機 (Scope 1 固定), 3. 中央空調冷媒 (Scope 1 逸散), 4. 公務車 (Scope 1 移動)。」

### Step 1.3 - 活動數據收集 (Data Collection)

**目標**：收集各排放源的活動數據。

**輸入介面**：
- 統一介面支援多種數據類型 (油量、電度、冷媒填充量)。
- 支援批次匯入與單據上傳。

**AI 應用**：
- **OCR 辨識**：上傳台電電費單與中油發票，AI 自動分類並擷取數據。
- **單位換算**：自動將「加侖」、「度」、「立方米」換算為標準計算單位。

### Step 1.4 - 係數與憑證管理 (Factor & Certificate)

**目標**：設定計算參數，包含排放係數與綠電憑證。

**功能詳情**：
- **Scope 1**：選用 IPCC/EPA 係數，關注 GWP 版本。
- **Scope 2**：
  - **地點別**：選用當地電網係數。
  - **市場別**：輸入綠電憑證 (REC) 或 PPA 資訊，抵扣排放量。

**AI 應用**：
- **智慧推薦**：依據排放源所在地與類型，自動推薦最合適的係數組合。
- **雙重計算**：輸入一筆用電數據，AI 自動計算出 Location-based 與 Market-based 兩個結果。

---

## 🔧 技術實現細節

### 數據結構 (TypeScript)

```typescript
type ScopeType = 'Scope1' | 'Scope2';

interface EmissionSource {
  id: string;
  name: string; // e.g., 一號鍋爐, 台北總部
  scope: ScopeType;
  category: string; // stationary, mobile, electricity, etc.
  location: string;
  description?: string;
}

interface ActivityData {
  id: string;
  sourceId: string;
  date: string; // YYYY-MM
  type: string; // Diesel, Electricity
  value: number;
  unit: string;
  evidence?: string;
}

interface CalculationResult {
  sourceId: string;
  scope1Total?: number;
  scope2Location?: number;
  scope2Market?: number;
  unit: 'tCO2e';
}
```

### AI Prompt 範例 (綜合識別)

```text
角色：資深溫室氣體盤查顧問
任務：根據用戶提供的資產描述，識別 Scope 1 與 Scope 2 排放源。

資產描述：
我們在台中工業區有一座染整廠，廠內有一台燃煤鍋爐，屋頂裝有太陽能板（自發自用），辦公室使用台電供電，並有 5 輛柴油貨車負責配送。

請輸出：
1. Scope 1 排放源列表 (含類別)
2. Scope 2 排放源列表 (含能源類型)
3. 特殊註記 (如：生質能、自發自用電力的處理方式)
```

```

---

<a id="file-docs-carbon_inventory-溫室氣體盤查_範疇三_ghg_protocol_完整文檔-md"></a>
# File: docs/Carbon_Inventory/溫室氣體盤查_範疇三_GHG_Protocol_完整文檔.md

```markdown
# 溫室氣體盤查_範疇三_GHG_Protocol_完整文檔

> **ADK Scope 3 (GHG Protocol) Agent** - 基於 Google Gemini ADK 框架的價值鏈盤查（GHG Protocol 標準）智慧助理

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)

**版本**：v1.0.0 (Alpha)
**狀態**：🚧 開發中
**最後更新**：2025-11-29

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [盤查流程 (15 類別)](#-盤查流程-15-類別)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)

---

## 🌟 專案簡介

ADK Scope 3 (GHG Protocol) Agent 專注於依循 **GHG Protocol Corporate Value Chain (Scope 3) Standard** 進行價值鏈盤查。此標準將範疇三排放細分為 **15 個類別 (Categories)**，是目前國際供應鏈要求（如 Apple, Dell, Walmart）最常採用的框架。

本模組協助企業逐一檢視這 15 個類別，識別重大排放源，並選擇合適的計算方法（支出法、平均數據法、混合法）。

### 核心特色

- 🤖 **15 類別導航 Agent**：引導用戶遍歷上游（Cat 1-8）與下游（Cat 9-15）的所有類別，確保無遺漏。
- 📊 **SBTi 整合**：盤查結果可直接對接 **SBTi (科學基礎減量目標)** 的 Scope 3 目標設定要求。
- 💰 **支出法快篩**：利用採購支出數據 (Spend-based) 快速估算各類別排放，識別熱點。
- 🔄 **供應鏈數據交換**：支援匯入供應商提供的初級數據 (Primary Data)，提升計算精確度。

---

## 🧠 AI Agent 系統架構

本模組由以下專職 AI Agent 組成：

### 1. 類別鑑別 Agent (CategoryScreeningAgent)
- **角色**：盤查顧問
- **功能**：
  - 評估 15 個類別的相關性 (Relevance) 與重大性 (Significance)
  - 排除不適用類別（如：非製造業排除 Cat 10 加工）
  - 建立盤查邊界清單

### 2. 上游計算 Agent (UpstreamCalcAgent)
- **角色**：採購與物流分析師
- **功能**：
  - 計算 Cat 1 (商品服務)、Cat 2 (資本財)、Cat 4 (上游運輸) 等
  - 整合 ERP 採購報表與物流單據

### 3. 下游計算 Agent (DownstreamCalcAgent)
- **角色**：產品與市場分析師
- **功能**：
  - 計算 Cat 11 (產品使用)、Cat 12 (廢棄處理) 等
  - 結合產品銷售量與能耗規格進行估算

---

## 📋 盤查流程 (15 類別)

### 上游排放 (Upstream Emissions)

| 類別 | 名稱 | 描述 | 計算重點 |
|------|------|------|----------|
| **C1** | **購買之商品與服務** | 原物料、包材、委外服務 | 採購量 x 係數 (Cradle-to-Gate) |
| **C2** | **資本財** | 設備、廠房、車輛 | 資本支出 x EEIO 係數 |
| **C3** | **燃料與能源活動** | WTT (開採配送)、T&D (傳輸損失) | 燃料/電力用量 x WTT/T&D 係數 |
| **C4** | **上游運輸與配送** | 原物料進廠運輸 | 重量 x 距離 x 運輸模式係數 |
| **C5** | **營運廢棄物** | 垃圾、廢水、廢棄物 | 廢棄物重量 x 處理方式係數 |
| **C6** | **商務旅行** | 員工出差 (飛機、高鐵) | 旅程距離 x 交通工具係數 |
| **C7** | **員工通勤** | 上下班通勤 | 人數 x 距離 x 交通模式分佈 |
| **C8** | **上游租賃資產** | 承租之資產 (若未計入 S1/S2) | 租賃資產能耗 |

### 下游排放 (Downstream Emissions)

| 類別 | 名稱 | 描述 | 計算重點 |
|------|------|------|----------|
| **C9** | **下游運輸與配送** | 成品出貨運輸 | 重量 x 距離 x 運輸模式係數 |
| **C10** | **售出產品之加工** | 中間產品的後續加工 | 下游加工能耗推估 |
| **C11** | **售出產品之使用** | 產品壽命期間能耗 | 功率 x 壽命 x 銷售量 x 電網係數 |
| **C12** | **售出產品之廢棄** | 產品壽命結束處理 | 材質重量 x 回收/焚化/掩埋係數 |
| **C13** | **下游租賃資產** | 出租給他人之資產 | 承租方能耗 |
| **C14** | **加盟** | 加盟店營運 | 加盟店能耗 |
| **C15** | **投資** | 投融資對象排放 | PCAF 方法學 (金融業適用) |

---

## 📖 各步驟詳細說明

### Step 1 - 相關性篩選 (Relevance Screening)

**目標**：並非所有 15 類別都需盤查。需依據「規模」、「影響力」、「風險」等準則進行篩選。

**AI 應用**：
- **產業快篩**：輸入「軟體服務業」，AI 建議：「C1 (雲端服務採購)、C6 (差旅) 為重大類別；C4, C9, C10, C11 可排除。」

### Step 2 - 數據收集與缺口分析

**目標**：針對篩選出的重大類別收集活動數據。

**優先順序**：
1.  **供應商特定數據** (Supplier-specific)：最準確，直接向供應商索取。
2.  **混合法** (Hybrid)：結合供應商數據與平均數據。
3.  **平均數據法** (Average-data)：使用物料重量 x 行業平均係數。
4.  **支出法** (Spend-based)：使用採購金額 x EEIO 係數 (最不準確，僅供初估)。

**AI 應用**：
- **混合策略建議**：AI 建議：「針對佔採購金額 80% 的 Top 10 供應商發送問卷索取數據；其餘 20% 採用支出法估算。」

### Step 3 - 排放量計算

**目標**：執行計算並產出清冊。

**AI 應用**：
- **係數匹配**：自動對接 IPCC, DEFRA, USEEIO 等係數資料庫。
- **單位換算**：自動處理各國貨幣匯率 (支出法) 與單位 (英制/公制)。

---

## 🔧 技術實現細節

### 數據結構 (TypeScript)

```typescript
interface GHGProtocolCategory {
  id: string; // 'C1' to 'C15'
  name: string;
  isRelevant: boolean;
  justification: string; // Why included or excluded
  calculationMethod: 'spend' | 'average' | 'supplier' | 'hybrid';
  emissions: number;
}

interface Scope3Inventory {
  year: number;
  categories: GHGProtocolCategory[];
  totalEmissions: number;
}
```

### AI Prompt 範例 (類別篩選)

```text
角色：GHG Protocol 盤查專家
任務：為一家「品牌服飾公司」篩選 Scope 3 重大類別。

公司特徵：
- 設計與行銷為主，生產全數委外 (OEM)。
- 產品銷售全球，透過海運與空運配送。
- 門市為租賃。

請輸出：
1. 必盤的重大類別 (High Relevance)
2. 可能排除的類別 (Low Relevance)
3. 簡述理由 (例如：C1 包含委外代工排放，極為重要)
```

```

---

<a id="file-docs-carbon_inventory-溫室氣體盤查_範疇三_iso_14064_完整文檔-md"></a>
# File: docs/Carbon_Inventory/溫室氣體盤查_範疇三_ISO_14064_完整文檔.md

```markdown
# 溫室氣體盤查_範疇三_ISO_14064_完整文檔

> **ADK Indirect Emissions (ISO 14064-1) Agent** - 基於 Google Gemini ADK 框架的間接排放（ISO 標準）智慧助理

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)

**版本**：v1.0.0 (Alpha)
**狀態**：🚧 開發中
**最後更新**：2025-11-29

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [盤查流程 (類別 3-6)](#-盤查流程-類別-3-6)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)

---

## 🌟 專案簡介

ADK Indirect Emissions (ISO 14064-1) Agent 專注於依循 **ISO 14064-1:2018** 標準進行間接排放盤查。與 GHG Protocol 不同，ISO 14064-1 將排放源分為 **6 大類別 (Categories)**，其中類別 3 至類別 6 涵蓋了所有間接排放（相當於 Scope 3）。

本模組協助企業建立「重大間接排放 (Significant Indirect Emissions)」的篩選準則，並進行合規的量化與報告。

### 核心特色

- 🤖 **ISO 類別對應 Agent**：協助將 GHG Protocol 的 15 類別映射至 ISO 14064-1 的 6 大類別架構。
- ⚖️ **重大性評估 Agent**：依據 ISO 要求，建立包含「量級」、「影響力」、「風險」等多維度的重大性評估準則 (Significance Criteria)。
- 📑 **合規報告生成**：生成符合 ISO 14064-1 要求的排放清冊，明確區分直接與間接排放。
- 🔍 **查證觀點**：模擬第三方查證員視角，檢視間接排放的邊界設定與數據品質。

---

## 🧠 AI Agent 系統架構

本模組由以下專職 AI Agent 組成：

### 1. 類別映射 Agent (CategoryMappingAgent)
- **角色**：標準合規顧問
- **功能**：
  - 解釋 ISO 14064-1 新版分類
  - 將傳統 Scope 3 項目歸類至 Cat 3 (運輸)、Cat 4 (組織使用產品)、Cat 5 (產品使用關聯) 等

### 2. 重大性評估 Agent (SignificanceAgent)
- **角色**：風險評估師
- **功能**：
  - 設定重大性準則 (Criteria)
  - 對各排放源進行評分
  - 產出「重大間接排放清單」

### 3. 數據量化 Agent (QuantificationAgent)
- **角色**：數據分析師
- **功能**：
  - 執行間接排放的計算
  - 處理數據不確定性

---

## 📋 盤查流程 (類別 3-6)

### ISO 14064-1:2018 排放類別

| 類別 | 名稱 | 涵蓋內容 (對應 GHG Protocol) |
|------|------|------------------------------|
| **Cat 1** | **直接溫室氣體排放** | Scope 1 (已由 C1_2 模組處理) |
| **Cat 2** | **輸入能源之權接排放** | Scope 2 (已由 C1_2 模組處理) |
| **Cat 3** | **運輸相關間接排放** | 上游運輸 (C4)、下游運輸 (C9)、差旅 (C6)、通勤 (C7) |
| **Cat 4** | **組織使用產品之間接排放** | 採購商品 (C1)、資本財 (C2)、廢棄物 (C5)、租賃 (C8) |
| **Cat 5** | **使用組織產品之間接排放** | 產品加工 (C10)、產品使用 (C11)、廢棄處理 (C12)、下游租賃 (C13)、加盟 (C14)、投資 (C15) |
| **Cat 6** | **其他來源之間接排放** | 無法歸類於上述之排放 |

---

## 📖 各步驟詳細說明

### Step 1 - 排放源鑑別與歸類

**目標**：識別所有潛在的間接排放源，並正確歸類至 Cat 3-6。

**AI 應用**：
- **自動歸類**：輸入「員工搭高鐵出差」，AI 自動歸類為 **Category 3 (運輸相關)**。輸入「採購鋼材」，歸類為 **Category 4 (組織使用產品)**。

### Step 2 - 重大性評估 (Significance Assessment)

**目標**：ISO 14064-1 要求企業必須建立準則，以決定哪些間接排放是「重大」的，並予以報告。

**評估準則範例**：
1.  **量級 (Magnitude)**：排放量佔比 (如 >5%)。
2.  **影響力 (Influence)**：企業是否有能力監測與減量。
3.  **風險 (Risk)**：法規風險、供應鏈中斷風險。
4.  **利害關係人關注 (Stakeholder Interest)**：客戶或投資人要求。

**AI 應用**：
- **評分矩陣**：AI 協助建立評分表，讓用戶對各排放源進行 1-5 分評分，自動篩選出重大排放源。

### Step 3 - 量化與報告

**目標**：針對篩選出的「重大間接排放」進行計算。

**AI 應用**：
- **方法學一致性**：確保計算方法與 GHG Protocol 模組保持一致（共用底層數據），但輸出格式符合 ISO 要求。

---

## 🔧 技術實現細節

### 數據結構 (TypeScript)

```typescript
interface ISOCategory {
  id: string; // 'Cat3', 'Cat4', 'Cat5', 'Cat6'
  name: string;
  subItems: {
    name: string; // e.g., Employee Commuting
    ghgCategory: string; // e.g., C7
    emissions: number;
    significanceScore: number;
    isSignificant: boolean;
  }[];
  totalEmissions: number;
}

interface SignificanceCriteria {
  magnitudeThreshold: number; // e.g., 1000 tCO2e
  influenceWeight: number;
  riskWeight: number;
}
```

### AI Prompt 範例 (重大性評估)

```text
角色：ISO 14064-1 查證員
任務：評估「員工通勤」是否為重大間接排放。

情境：
- 公司為軟體業，無工廠。
- 員工 500 人，多數自行開車通勤。
- 初估排放量佔總排放 15%。
- 公司提供交通車（有影響力）。

請輸出：
1. 依據量級、影響力、風險進行評分 (1-5)
2. 判定結果 (重大/非重大)
3. 理由說明
```

```

---

<a id="file-docs-carbon_inventory-溫室氣體盤查_總結與報告_完整文檔-md"></a>
# File: docs/Carbon_Inventory/溫室氣體盤查_總結與報告_完整文檔.md

```markdown
# 溫室氣體盤查_總結與報告_完整文檔

> **ADK Inventory Report Agent** - 基於 Google Gemini ADK 框架的盤查報告與確信智慧助理

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)

**版本**：v1.0.0 (Alpha)
**狀態**：🚧 開發中
**最後更新**：2025-11-29

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [報告流程 (彙整與確信)](#-報告流程-彙整與確信)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)

---

## 🌟 專案簡介

ADK Inventory Report Agent 是溫室氣體盤查流程的最後一哩路。它負責彙整 **Scope 1, 2, 3** 的所有盤查數據，生成符合 **ISO 14064-1:2018** 與 **GHG Protocol** 規範的溫室氣體盤查報告書 (GHG Inventory Report)，並協助企業準備第三方查證 (Verification)。

本模組扮演「總編輯」與「內稽員」的角色，確保數據的完整性、一致性與透明度。

### 核心特色

- 📝 **一鍵生成報告書**：自動彙整各範疇數據，生成包含邊界設定、排放清冊、計算方法與不確定性分析的完整報告。
- 🔍 **AI 內稽預審**：模擬第三方查證員 (Verifier) 的視角，依循 ISO 14064-3 標準進行內部稽核，預先揪出缺失。
- 📊 **視覺化儀表板**：生成排放熱點分析圖、歷年趨勢圖與減量績效追蹤。
- 🛡️ **確信準備包**：自動整理查證所需的佐證文件清單 (Evidence List)，加速查證流程。

---

## 🧠 AI Agent 系統架構

本模組由以下專職 AI Agent 組成：

### 1. 報告編撰 Agent (ReportCompilerAgent)
- **角色**：報告書主筆
- **功能**：
  - 撰寫報告章節 (公司簡介、邊界設定、排放量彙總)
  - 生成標準表格 (排放源清冊、係數表)
  - 確保用語符合 ISO 標準 (如：直接排放、輸入能源間接排放)

### 2. 數據稽核 Agent (AuditAgent)
- **角色**：內部稽核員
- **功能**：
  - 執行實質性測試 (Substantive Testing)
  - 檢查數據的重大錯報風險
  - 驗證係數引用的正確性與時效性

### 3. 不確定性分析 Agent (UncertaintyAgent)
- **角色**：統計分析師
- **功能**：
  - 計算盤查數據的不確定性 (Uncertainty Assessment)
  - 針對活動數據與排放係數進行誤差傳播分析

---

## 📋 報告流程 (彙整與確信)

### 流程總覽

| 步驟 | 名稱 | 主要功能 | AI 功能 | 產出物 |
|------|------|----------|---------|--------|
| **4.1** | **數據彙整** | 整合 S1/S2/S3 數據 | 數據完整性檢查 | 排放總表 |
| **4.2** | **報告撰寫** | 生成報告書草稿 | 自動撰寫章節 | 盤查報告書 (Draft) |
| **4.3** | **內部稽核** | 模擬第三方查證 | 缺失偵測與建議 | 內稽缺失改善表 |
| **4.4** | **定稿與發布** | 最終報告產出 | 格式優化、簽核 | 盤查報告書 (Final) |

---

## 📖 各步驟詳細說明

### Step 1 - 數據彙整與熱點分析 (Data Aggregation)

**目標**：將分散在各模組的盤查數據集中，計算總排放量與各範疇佔比。

**AI 應用**：
- **熱點分析**：自動識別排放量前三大的來源（如：電力、原物料採購、產品使用），建議作為減量優先目標。
- **趨勢比較**：若有歷史數據，AI 自動生成 YoY (Year-over-Year) 比較分析，並解釋變動原因（如：產能增加、係數調整）。

### Step 2 - 報告書撰寫 (Report Generation)

**目標**：生成符合 ISO 14064-1:2018 規範的報告書。

**報告章節架構**：
1.  **公司概況**：公司簡介、盤查目的、盤查負責人。
2.  **盤查邊界**：組織邊界（控制權法）、營運邊界（涵蓋範疇）、基準年設定。
3.  **排放量彙總**：各範疇排放量、各氣體 (CO2, CH4, N2O...) 排放量、生質能源排放。
4.  **盤查方法學**：量化方法、排放係數來源、GWP 版本 (AR5/AR6)。
5.  **數據品質管理**：不確定性評估、資訊管理程序。

**AI 應用**：
- **動態撰寫**：根據盤查結果，AI 自動生成「排放量分析」章節的文字敘述，例如：「本年度範疇二排放下降 10%，主要係因採購 500 萬度綠電所致。」

### Step 3 - 內部稽核與確信準備 (Internal Audit)

**目標**：在外部查證前，先進行自我檢查，降低缺失風險。

**AI 應用**：
- **邏輯檢核**：檢查是否有「有活動數據但無係數」或「數據單位錯誤」的情況。
- **佐證檢查**：掃描所有上傳的單據，標記「模糊不清」或「日期不符」的憑證。
- **模擬問答**：AI 模擬查證員提問：「請問貴公司柴油係數選用 EPA 2024 的依據為何？」並協助擬定回答。

### Step 4 - 不確定性評估 (Uncertainty Assessment)

**目標**：量化盤查結果的精確度（ISO 14064-1 要求）。

**AI 應用**：
- **誤差傳播**：依據活動數據的來源（電表 vs. 估算）與係數的來源（IPCC vs. 供應商），自動計算整體的擴充不確定性 (Expanded Uncertainty)。

---

## 🔧 技術實現細節

### 數據結構 (TypeScript)

```typescript
interface InventoryReport {
  id: string;
  year: number;
  boundary: {
    organizational: 'control' | 'equity';
    operational: string[]; // ['C1', 'C2', 'C3_Up', ...]
  };
  emissions: {
    scope1: number;
    scope2: { location: number; market: number };
    scope3: number;
    biogenic: number;
  };
  uncertainty: {
    level: 'high' | 'medium' | 'low';
    percentage: number; // e.g., 5.2%
  };
  status: 'draft' | 'audited' | 'verified';
}
```

### AI Prompt 範例 (報告總結)

```text
角色：ESG 報告總編輯
任務：撰寫溫室氣體盤查報告的「排放量分析與結論」章節。

盤查結果：
- 總排放量：50,000 tCO2e (YoY -5%)
- Scope 1: 5,000 tCO2e (持平)
- Scope 2: 20,000 tCO2e (YoY -10%, 因節能專案)
- Scope 3: 25,000 tCO2e (主要來自 C1 採購)

請輸出：
一段專業的分析文字，解釋排放量變動原因，並強調減量成效，語氣需符合 ISO 報告規範。
```

```

---

<a id="file-docs-environment-ifrss2_完整文檔-md"></a>
# File: docs/Environment/IFRSS2_完整文檔.md

```markdown
# IFRS S2 財務量化模組 完整文檔

> **IFRS S2 Financial Quantification Module** - 基於 Google Gemini 的氣候相關財務影響量化系統

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.0--flash--exp-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**版本**：v2.1.0 (Enterprise Edition)  
**狀態**：✅ 生產就緒 (Production Ready)  
**最後更新**：2025-11-26

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [7 階段量化流程](#-7-階段量化流程)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)
- [快速開始](#-快速開始)
- [測試指南](#-測試指南)
- [部署檢查清單](#-部署檢查清單)
- [常見問題](#-常見問題)

---

## 🌟 專案簡介

IFRS S2 財務量化模組是一個專業的氣候相關財務影響量化系統，在 TCFD 定性分析的基礎上，提供精確的財務數據量化功能。本系統採用 **多 Agent 協作架構 (Multi-Agent Architecture)**，由 4 位專職 AI 財務分析師協同運作，將氣候風險轉化為可審計的財務數據。

### 核心特色

- 💰 **精確財務量化**：將氣候風險轉化為具體的財務影響數字（當期/短期/中期/長期）
- 🎯 **動態表單生成**：AI 根據風險類型與資產特性，自動生成客製化的財務數據收集表單
- 🔍 **計算邏輯透明化**：完整顯示 AI 的計算公式、假設與推理過程
- ✏️ **互動式編輯與驗證**：用戶可調整假設與數值，AI 即時驗證合理性並提供反饋
- 📊 **三種情境分析**：樂觀/基準/悲觀情境的財務影響評估
- 💡 **策略成本效益分析**：估算應對策略的投入成本與減緩效益，計算 ROI
- 🔗 **無縫 TCFD 整合**：直接導入 TCFD 模組的風險識別與資產映射數據
- 🤖 **4 大專職 AI Agent**：財務量化、策略成本、價值鏈分析、報告生成

### 與 TCFD 的關係

**TCFD（定性分析）→ IFRS S2（財務量化）**

| 模組 | 焦點 | 輸出 |
|------|------|------|
| **TCFD** | 風險識別、情境分析、策略制定 | 定性描述、風險矩陣、策略建議 |
| **IFRS S2** | 財務影響量化、成本效益分析 | 財務數據、量化模型、審計報告 |

**數據流向：**
```
TCFD Step 3 (風險評估 + 資產映射)
    ↓
IFRS S2 Step 1 (導入數據)
    ↓
IFRS S2 Step 2-7 (財務量化流程)
    ↓
IFRS S2 報告 (可審計的財務揭露)
```

---

## 🧠 AI Agent 系統架構

本系統由以下 4 位專職 AI Agent 組成，專注於財務量化與成本效益分析：

### 1. 財務影響量化專家 (FinancialImpactAgent)
- **角色**：IFRS S2 財務影響量化專家
- **功能**：
  - **動態需求分析**：根據風險類型與資產特性，自動分析需要收集的財務數據欄位
  - **財務影響計算**：計算每個風險的財務衝擊（當期/短期/中期/長期）
  - **三種情境評估**：提供樂觀/基準/悲觀情境的財務影響
  - **計算邏輯透明化**：顯示計算公式、變數與假設
  - **互動式驗證**：驗證用戶調整的合理性並提供即時反饋
- **應用階段**：Step 2（資產財務數據收集）、Step 3（財務影響量化）

**核心方法：**
```typescript
// 分析財務數據需求
async analyzeFinancialDataRequirements(
    assetName: string,
    assetType: string,
    industry: string,
    affectedRisks: string[]
): Promise<{
    requiredFields: Array<{
        key: string;           // 欄位 ID
        label: string;         // 欄位名稱
        unit: string;          // 單位
        description: string;   // 用途說明
        suggestion: number;    // AI 建議值
        priority: 'High' | 'Medium' | 'Low';  // 優先級
    }>;
    rationale: string;  // 為何需要這些欄位
}>

// 計算財務影響
async calculateImpact(
    riskText: string,
    assetData: AssetFinancialData,
    industry: string
): Promise<{
    impact: {
        current: number;   // 當期影響
        short: number;     // 短期影響
        medium: number;    // 中期影響
        long: number;      // 長期影響
    };
    assumptions: string[];  // 關鍵假設
    scenarios: {
        optimistic: number;  // 樂觀情境
        baseline: number;    // 基準情境
        pessimistic: number; // 悲觀情境
    };
    rationale: string;  // 計算邏輯說明
}>

// 驗證用戶調整
async validateFinancialAdjustments(
    originalData: any,
    newData: any,
    riskText: string
): Promise<{
    isValid: boolean;
    feedback: string;
}>
```

---

### 2. 策略成本精算師 (StrategyCostAgent)
- **角色**：氣候策略成本分析專家
- **功能**：
  - **策略建議**：針對每個風險建議 2-3 種應對策略
  - **成本估算**：估算一次性成本與年度成本
  - **效益評估**：評估實施期間與預期效益
  - **成本效益驗證**：驗證策略成本與減緩效益的合理性
- **應用階段**：Step 4（策略成本估算）

**核心方法：**
```typescript
// 建議策略成本
async suggestStrategyCosts(
    riskOrOpportunity: string,
    industry: string
): Promise<StrategyCost[]>

// 驗證策略合理性
async validateStrategy(
    strategy: any,
    riskText: string,
    industry: string
): Promise<{
    isValid: boolean;
    feedback: string;
}>
```

**策略類型：**
- **Relocation**：遷移至低風險區域
- **SupplierChange**：更換供應商
- **NewProduct**：開發新產品
- **Insurance**：購買保險
- **Equipment**：設備升級
- **Training**：員工培訓
- **BackupPower**：備用電力系統
- **Other**：其他策略

---

### 3. 價值鏈分析專家 (ValueChainAgent)
- **角色**：價值鏈風險分析專家
- **功能**：
  - **上游影響分析**：供應鏈中斷風險、原料成本波動、集中度風險
  - **下游影響分析**：市場需求變化、產品競爭力、配送成本
  - **影響驗證**：驗證用戶調整的價值鏈影響描述
- **應用階段**：Step 6（價值鏈影響分析）

**核心方法：**
```typescript
// 分析價值鏈影響
async analyzeValueChain(
    industry: string,
    risks: string[],
    opportunities: string[]
): Promise<{
    upstreamImpacts: Array<{
        stage: string;
        impact: string;
        severity: 'High' | 'Medium' | 'Low';
    }>;
    downstreamImpacts: Array<{
        stage: string;
        impact: string;
        severity: 'High' | 'Medium' | 'Low';
    }>;
    recommendations: string[];
}>

// 驗證價值鏈調整
async validateValueChainAdjustments(
    impactData: any,
    type: 'upstream' | 'downstream',
    industry: string
): Promise<{
    isValid: boolean;
    feedback: string;
}>
```

---

### 4. 報告生成器 (ReportGeneratorAgent)
- **角色**：IFRS S2 報告撰寫專家
- **功能**：
  - **整合所有量化數據**
  - **生成符合 IFRS S2 準則的結構化報告**
  - **包含假設說明與不確定性分析**
  - **財務報表整合**（資產負債表、損益表、現金流量表）
- **應用階段**：Step 7（報告生成）

**核心方法：**
```typescript
async generateReport(data: any): Promise<string>
```

---

## 📋 7 階段量化流程

### 流程總覽

| 步驟 | 名稱 | 主要功能 | AI 功能 | 關鍵特色 |
|------|------|----------|---------|----------|
| **Step 1** | 導入 TCFD 數據 | 從 TCFD 模組導入風險與資產映射 | - | 無縫整合、風險選擇 |
| **Step 2** | 資產財務數據收集 | AI 分析需求並生成動態表單 | 需求分析 | 動態表單、一鍵套用 |
| **Step 3** | 財務影響量化 | AI 計算財務衝擊 | 影響計算 | 三種情境、互動編輯 |
| **Step 4** | 策略成本估算 | AI 建議策略並估算成本 | 策略建議 | 成本效益、AI 驗證 |
| **Step 5** | 淨影響計算 | 計算策略前後的淨影響 | - | ROI 分析 |
| **Step 6** | 價值鏈影響分析 | 分析上下游價值鏈影響 | 價值鏈分析 | 上下游分離、AI 驗證 |
| **Step 7** | IFRS S2 報告生成 | 生成完整財務揭露報告 | 報告生成 | 財務報表整合 |

### 簡要說明

1. **導入數據** - 從 TCFD 模組導入已識別的高優先級風險與資產映射關係
2. **資產財務數據收集** - AI 自動分析每個資產需要收集的財務數據，生成動態表單
3. **財務影響量化** - AI 計算每個風險的財務衝擊（當期/短期/中期/長期），提供三種情境
4. **策略成本估算** - AI 建議應對策略並估算一次性成本與年度成本
5. **淨影響計算** - 計算策略實施前後的淨財務影響，進行 ROI 分析
6. **價值鏈影響分析** - 分析上游與下游價值鏈的氣候風險影響
7. **報告生成** - 整合所有量化數據，生成符合 IFRS S2 的財務揭露報告

---

## 📖 各步驟詳細說明

### Step 1 - 導入 TCFD 數據

**狀態**：✅ 已完成  
**主要功能**：從 TCFD 模組導入已識別的風險與資產映射數據

#### 功能詳情

**1. 數據導入方式**

**方式一：從 TCFD 模組導入**
- 點擊「從 TCFD 模組導入」按鈕
- 自動讀取 `localStorage` 中的 `tcfd_export_data`
- 導入內容：
  - 公司基本資料 (Profile)
  - 高優先級風險/機會清單 (Significant Items)
  - 資產映射關係 (Risk Asset Mappings)

**方式二：載入測試數據**
- 點擊「載入測試數據 (Demo)」按鈕
- 載入完整的 TCFD 測試數據
- 包含 9 項風險/機會與詳細財務關聯

**2. 風險選擇**
- 顯示所有從 TCFD 導入的高優先級項目
- 支援部分選擇或全選
- 每個項目顯示：
  - 類型標籤（風險/機會）
  - 風險/機會描述
  - 受影響資產清單
  - 項目 ID

**3. 數據驗證**
- 顯示導入時間
- 顯示公司名稱
- 顯示高優先級項目數量
- 支援重新導入（清除現有數據）

**UI 特色：**
- 清晰的導入狀態提示
- 綠色成功提示框
- 支援複選框批量選擇
- 即時顯示選擇數量

---

### Step 2 - 資產財務數據收集

**狀態**：✅ 已完成  
**主要功能**：AI 自動分析每個資產需要收集的財務數據，生成動態表單

#### 功能詳情

**1. 資產識別**
- 自動從 Step 1 選擇的風險中提取受影響資產
- 資產類型分類：
  - **Facility**（工廠/營運據點）- 藍色圖標
  - **Product**（產品線）- 綠色圖標
  - **Supplier**（供應商）- 橙色圖標

**2. AI 需求分析**

**點擊「AI 分析需求」後：**
- ✅ **智能分析**：
  - AI 根據資產類型分析需要收集的財務數據
  - 考慮受影響的風險類型
  - 參考產業特性
- ✅ **動態欄位生成**：
  - 每個資產生成 3-5 個客製化欄位
  - 區分必要 (High) 與可選 (Medium/Low) 欄位
  - 必要欄位佔比 ≥ 50%
- ✅ **提供建議值**：
  - 每個欄位附帶 AI 建議的數值
  - 包含單位與用途說明

**欄位範例：**
```typescript
{
    key: "daily_revenue",
    label: "每日平均營收",
    unit: "萬元",
    description: "用於計算停工期間的營業中斷損失",
    suggestion: 50,
    priority: "High"
}
```

**3. 動態表單生成**

**表單特色：**
- ✅ **優先級標示**：
  - 必要欄位顯示紅色「必要」標籤
  - 可選欄位顯示灰色「可選」標籤
- ✅ **建議值快速套用**：
  - 每個欄位右側顯示建議值按鈕
  - 點擊即可套用 AI 建議值
- ✅ **一鍵套用所有建議**：
  - 點擊「一鍵套用」按鈕
  - 自動填入所有 AI 建議值
- ✅ **即時驗證**：
  - 必要欄位未填寫時顯示紅色邊框
  - 支援手動調整數值

**4. AI 建議說明**
- 顯示 AI 的分析理由 (Rationale)
- 解釋為何需要這些特定欄位
- 提供紫色提示框

**技術實現：**
```typescript
// AI 分析需求
const result = await agentService.financialImpactAgent
    .analyzeFinancialDataRequirements(
        assetName,
        assetType,
        industry,
        affectedRisks
    );

// 生成動態表單
setAssetFinancialData(prev => ({
    ...prev,
    [assetName]: {
        assetName,
        assetType,
        requirements: result.requiredFields,
        rationale: result.rationale,
        dynamicData: {}  // 用戶填入的數據
    }
}));
```

---

### Step 3 - 財務影響量化

**狀態**：✅ 已完成  
**主要功能**：AI 計算每個風險的財務衝擊，提供三種情境分析

#### 功能詳情

**1. AI 影響計算**

**點擊「AI 計算影響」後：**
- ✅ **彙總資產數據**：
  - 自動彙總該風險影響的所有資產財務數據
  - 計算總和或平均值
- ✅ **計算財務衝擊**：
  - **當期 (2024)**：立即發生的影響
  - **短期 (2025)**：1 年內的影響
  - **中期 (2030)**：5-10 年的年度影響
  - **長期 (2050)**：長期的年度影響
- ✅ **三種情境**：
  - **樂觀情境**：最佳情況下的財務影響
  - **基準情境**：最可能發生的財務影響
  - **悲觀情境**：最壞情況下的財務影響

**2. 計算邏輯透明化**

**顯示內容：**
- ✅ **估算邏輯說明**：
  - AI 詳細說明計算背後的原理
  - 解釋考量的風險因子
  - 說明為何採用此公式
- ✅ **關鍵假設清單**：
  - 列出 3-5 個關鍵假設
  - 每個假設都有明確說明
- ✅ **計算公式與變數**：
  - 顯示結構化的計算公式
  - 列出每個變數的值與來源
  - 提供補充說明

**範例：**
```typescript
{
    rationale: "根據台中廠房的每日營收 50 萬元，假設洪水導致停工 10 天...",
    assumptions: [
        "每日損失 = 營收 / 365 = 50 萬",
        "停工天數：短期 5 天，中期 10 天，長期 20 天",
        "未考慮保險理賠與政府補助"
    ],
    calculationLogic: {
        formula: "每日損失 × 停工天數",
        variables: [
            { name: "每日損失", value: 50, source: "營收/365" },
            { name: "停工天數", value: 10, source: "氣候情境預估" }
        ]
    }
}
```

**3. 互動式編輯與驗證**

**點擊「編輯與驗證」後：**
- ✅ **開啟編輯器**：
  - 顯示 `FinancialImpactEditor` 模態框
  - 允許調整所有假設與數值
- ✅ **即時 AI 驗證**：
  - 用戶修改後點擊「AI 驗證調整」
  - AI 分析修改的合理性
  - 提供即時反饋（綠色/紅色提示）
- ✅ **驗證內容**：
  - 數值變化幅度是否合理
  - 修改後的假設是否邏輯一致
  - 是否存在明顯的計算錯誤或矛盾

**驗證範例：**
```typescript
{
    isValid: true,
    feedback: "修改合理，反映了保險理賠的緩解效果。建議補充保險覆蓋率的具體數據。"
}
```

**4. 視覺化顯示**

**三種情境卡片：**
- 樂觀情境：綠色背景
- 基準情境：藍色背景 + 粗邊框（主要參考）
- 悲觀情境：紅色背景

**分期影響表格：**
- 當期 (2024)
- 短期 (2025)
- 中期 (2030)
- 長期 (2050)

---

### Step 4 - 策略成本估算

**狀態**：✅ 已完成  
**主要功能**：AI 建議應對策略並估算成本

#### 功能詳情

**1. AI 策略建議**

**點擊「AI 建議策略」後：**
- ✅ **生成 2-3 種策略**：
  - 針對該風險的具體應對方案
  - 包含策略類型、名稱、成本、效益
- ✅ **成本估算**：
  - **一次性成本** (One-time Cost)：初始投資
  - **年度成本** (Annual Cost)：持續運營成本
  - **實施期間** (Implementation Period)：預計完成時間（月）
- ✅ **效益評估**：
  - 預期效益描述
  - 減緩比例建議

**策略範例：**
```typescript
{
    strategyType: "Relocation",
    strategyName: "遷移至低風險區域",
    oneTimeCost: 5000,  // 萬元
    annualCost: 500,    // 萬元
    implementationPeriod: 24,  // 月
    expectedBenefit: "降低 80% 洪水風險暴露"
}
```

**2. 策略編輯與驗證**

**點擊「編輯」後：**
- ✅ **開啟編輯器**：
  - 顯示 `StrategyEditor` 模態框
  - 允許調整策略內容與成本
- ✅ **設定減緩效益**：
  - 輸入減緩比例（0-100%）
  - 輸入效益說明
- ✅ **AI 驗證**：
  - 點擊「AI 驗證策略」
  - AI 分析成本效益的合理性
  - 檢查投入成本是否足以達到宣稱的減緩效果

**驗證重點：**
1. 投入成本是否足以達到宣稱的減緩效果？
2. 策略類型是否適合該風險？
3. 減緩比例是否過於樂觀？

**驗證範例：**
```typescript
{
    isValid: false,
    feedback: "警告：成本過低，難以達到 80% 的減緩效果。建議提高一次性成本至 8000 萬元以上。"
}
```

**3. 策略管理**
- 顯示所有建議策略的列表
- 支援刪除不適用的策略
- 支援添加自訂策略

---

### Step 5 - 淨影響計算

**狀態**：✅ 已完成  
**主要功能**：計算策略實施前後的淨財務影響

#### 功能詳情

**1. 策略前後比較**

**計算公式：**
```
淨影響 = 原始影響 × (1 - 減緩比例)
```

**顯示內容：**
- ✅ **原始風險影響** (Step 3 數據)
- ✅ **策略減緩效果** (Step 4 設定的減緩比例)
- ✅ **淨影響** (策略實施後的剩餘影響)

**2. 成本效益分析**

**計算項目：**
- ✅ **策略投入成本**：
  - 一次性成本
  - 年度成本（折現至現值）
- ✅ **避免損失金額**：
  - 原始影響 - 淨影響
- ✅ **ROI 計算**：
  - ROI = (避免損失 - 總成本) / 總成本 × 100%

**3. 視覺化表格**
- 顯示所有風險的淨影響計算結果
- 按風險類型分組
- 支援排序與篩選

---

### Step 6 - 價值鏈影響分析

**狀態**：✅ 已完成  
**主要功能**：分析上游與下游價值鏈的氣候風險影響

#### 功能詳情

**1. AI 價值鏈分析**

**點擊「AI 分析價值鏈」後：**
- ✅ **上游影響分析**：
  - 識別供應鏈中斷風險
  - 評估原料成本波動
  - 分析集中度風險
- ✅ **下游影響分析**：
  - 評估市場需求變化
  - 分析產品競爭力
  - 估算配送成本影響
- ✅ **嚴重程度評估**：
  - High（高）：紅色標籤
  - Medium（中）：黃色標籤
  - Low（低）：綠色標籤

**2. 互動式編輯與驗證**

**點擊「編輯」後：**
- ✅ **開啟編輯器**：
  - 顯示 `ValueChainEditor` 模態框
  - 允許調整影響描述與嚴重程度
- ✅ **AI 驗證**：
  - 點擊「AI 驗證調整」
  - AI 分析調整的合理性
  - 檢查風險是否確實與該價值鏈階段相關

**驗證重點：**
1. 此風險是否確實與該價值鏈階段相關？
2. 嚴重程度的評估是否符合該產業的一般情況？
3. 描述是否清晰且符合 IFRS S2 的揭露要求？

**3. 建議清單**
- AI 提供價值鏈風險管理建議
- 針對高風險階段提供具體行動方案

---

### Step 7 - IFRS S2 報告生成

**狀態**：✅ 已完成  
**主要功能**：生成符合 IFRS S2 準則的財務揭露報告

#### 功能詳情

**1. 報告內容整合**

**點擊「生成 IFRS S2 報告」後：**
- ✅ **整合所有量化數據**：
  - Step 3 的財務影響數據
  - Step 4 的策略成本數據
  - Step 5 的淨影響計算
  - Step 6 的價值鏈分析
- ✅ **生成四大章節**：
  1. **治理 (Governance)**
  2. **策略 (Strategy)**
  3. **風險管理 (Risk Management)**
  4. **指標與目標 (Metrics & Targets)**

**2. 財務報表整合**

**包含內容：**
- ✅ **資產負債表影響**：
  - 資產減損準備
  - 負債調整
- ✅ **損益表影響**：
  - 碳成本
  - 收入影響
- ✅ **現金流量表影響**：
  - 資本支出
  - 營運現金流影響

**3. 假設說明與不確定性分析**
- 列出所有關鍵假設
- 說明不確定性來源
- 提供敏感度分析

**4. 報告輸出**
- HTML 預覽
- PDF 下載（未來功能）
- 支援編輯與調整

---

## 🔧 技術實現細節

### 1. 主組件狀態管理

```typescript
// IFRSS2Simulator.tsx

// 7 個步驟的狀態
const [currentStep, setCurrentStep] = useState(1);
const [tcfdData, setTcfdData] = useState<any>(null);
const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
const [assetFinancialData, setAssetFinancialData] = useState<Record<string, AssetFinancialData>>({});
const [financialImpacts, setFinancialImpacts] = useState<Record<string, any>>({});
const [strategyCosts, setStrategyCosts] = useState<Record<string, StrategyCost[]>>({});
const [netImpacts, setNetImpacts] = useState<FinancialImpactCalculation[]>([]);
const [valueChainAnalysis, setValueChainAnalysis] = useState<any>(null);
const [reportData, setReportData] = useState<any>(null);
```

### 2. 動態表單生成邏輯

```typescript
// Step 2: AI 分析需求
const handleAnalyzeRequirements = async (assetName: string, assetType: string) => {
    setIsLoading(true);
    try {
        // 找出影響此資產的風險
        const affectedRisks = tcfdData.riskAssetMappings
            ?.filter((m: any) => {
                const mapping = m.mapping;
                return (
                    mapping.productLines.includes(assetName) ||
                    mapping.facilities.includes(assetName) ||
                    mapping.suppliers.includes(assetName)
                ) && selectedRisks.includes(m.riskId);
            })
            .map((m: any) => {
                const risk = tcfdData.significantItems.find((i: any) => i.id === m.riskId);
                return risk ? risk.text : m.riskId;
            }) || [];

        // AI 分析需求
        const result = await agentService.financialImpactAgent
            .analyzeFinancialDataRequirements(
                assetName,
                assetType,
                tcfdData.profile?.industry || 'Unknown',
                affectedRisks
            );

        // 設定動態表單
        setAssetFinancialData(prev => ({
            ...prev,
            [assetName]: {
                ...prev[assetName],
                assetName,
                assetType: assetType as any,
                requirements: result.requiredFields,
                rationale: result.rationale,
                dynamicData: {}
            }
        }));
    } catch (e) {
        console.error('Failed to analyze requirements', e);
        alert('AI 分析失敗');
    } finally {
        setIsLoading(false);
    }
};
```

### 3. 財務影響計算邏輯

```typescript
// Step 3: AI 計算影響
const handleCalculateImpact = async (riskId: string) => {
    const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
    const mapping = tcfdData.riskAssetMappings?.find((m: any) => m.riskId === riskId);

    if (!risk || !mapping) return;

    // 彙總資產數據
    const aggregatedDynamicData: Record<string, number> = {};
    let assetCount = 0;

    const aggregateFromAssets = (assetNames: string[]) => {
        assetNames.forEach(name => {
            const data = assetFinancialData[name];
            if (data && data.dynamicData) {
                assetCount++;
                Object.entries(data.dynamicData).forEach(([key, value]) => {
                    if (typeof value === 'number') {
                        aggregatedDynamicData[key] = (aggregatedDynamicData[key] || 0) + value;
                    }
                });
            }
        });
    };

    if (mapping.mapping) {
        aggregateFromAssets(mapping.mapping.facilities || []);
        aggregateFromAssets(mapping.mapping.productLines || []);
        aggregateFromAssets(mapping.mapping.suppliers || []);
    }

    setIsLoading(true);
    try {
        const result = await agentService.financialImpactAgent.calculateImpact(
            risk.text,
            {
                assetName: `Aggregated (${assetCount} assets)`,
                assetType: 'Mixed' as any,
                dynamicData: aggregatedDynamicData
            },
            tcfdData.profile?.industry || 'Unknown'
        );

        setFinancialImpacts(prev => ({
            ...prev,
            [riskId]: result
        }));
    } catch (e) {
        console.error('Failed to calculate impact', e);
        alert('AI 計算失敗');
    } finally {
        setIsLoading(false);
    }
};
```

### 4. 互動式編輯器組件

```typescript
// FinancialImpactEditor.tsx
export const FinancialImpactEditor: React.FC<{
    riskId: string;
    data: any;
    onClose: () => void;
    onSave: (riskId: string, newData: any) => void;
}> = ({ riskId, data, onClose, onSave }) => {
    const [editedData, setEditedData] = useState(data);
    const [validationResult, setValidationResult] = useState<any>(null);

    const handleValidate = async () => {
        // AI 驗證調整
        const result = await agentService.financialImpactAgent
            .validateFinancialAdjustments(
                data,
                editedData,
                riskText
            );
        setValidationResult(result);
    };

    // ... 編輯器 UI
};
```

### 5. Agent Service 架構

```typescript
// IFRSS2AgentService.ts

export class IFRSS2AgentService {
    public financialImpactAgent: FinancialImpactAgent;
    public strategyCostAgent: StrategyCostAgent;
    public valueChainAgent: ValueChainAgent;
    public reportGeneratorAgent: ReportGeneratorAgent;

    constructor(apiKey: string) {
        this.financialImpactAgent = new FinancialImpactAgent(apiKey);
        this.strategyCostAgent = new StrategyCostAgent(apiKey);
        this.valueChainAgent = new ValueChainAgent(apiKey);
        this.reportGeneratorAgent = new ReportGeneratorAgent(apiKey);
    }
}
```

### 6. 數據持久化

```typescript
// 自動保存（Debounce 1 秒）
useEffect(() => {
    if (currentProjectId) {
        const timer = setTimeout(() => {
            saveProjectData();
        }, 1000);
        return () => clearTimeout(timer);
    }
}, [currentStep, selectedRisks, assetFinancialData, financialImpacts, 
    strategyCosts, valueChainAnalysis, reportData, currentProjectId]);

// 保存到 Supabase
const saveProjectData = async () => {
    if (!currentProjectId) return;
    try {
        await SupabaseService.saveIFRSData(currentProjectId, {
            current_step: currentStep,
            selected_risks: selectedRisks,
            asset_financial_data: assetFinancialData,
            financial_impacts: financialImpacts,
            strategy_costs: strategyCosts,
            net_impacts: netImpacts,
            value_chain_analysis: valueChainAnalysis,
            report_data: reportData
        });
    } catch (error) {
        console.error('Failed to save project data:', error);
    }
};
```

---

## 🚀 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- Google Gemini API Key
- 已完成 TCFD 模組的風險評估（Step 3）

### 使用流程

```bash
# 1. 確保 TCFD 模組已完成 Step 3
# 2. 在 TCFD Step 7 點擊「導出至 IFRS S2 模組」
# 3. 切換到 IFRS S2 模組
# 4. 點擊「從 TCFD 模組導入」
# 5. 開始財務量化流程
```

### 環境配置

```bash
# .env.local
VITE_GOOGLE_API_KEY=your_api_key_here
```

---

## 🛠️ 技術棧

- **前端框架**：React 18 + TypeScript 5
- **建置工具**：Vite
- **AI 模型**：Google Gemini 2.0 Flash Exp (透過 Google Generative AI SDK)
- **數據持久化**：Supabase (可選)
- **樣式**：Tailwind CSS

### 依賴項版本

```json
{
  "@google/generative-ai": "^0.1.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

---

## 🧪 測試指南

### 功能測試清單

#### Step 1 測試
- [ ] 點擊「從 TCFD 模組導入」
- [ ] 驗證數據成功導入
- [ ] 測試風險選擇功能
- [ ] 測試「載入測試數據」功能
- [ ] 測試重新導入功能

#### Step 2 測試
- [ ] 驗證資產自動識別
- [ ] 點擊「AI 分析需求」
- [ ] 驗證動態表單生成
- [ ] 測試必要/可選欄位標示
- [ ] 測試建議值快速套用
- [ ] 測試「一鍵套用」功能
- [ ] 測試手動輸入數值
- [ ] 驗證必要欄位驗證

#### Step 3 測試
- [ ] 點擊「AI 計算影響」
- [ ] 驗證三種情境數據生成
- [ ] 驗證分期影響計算
- [ ] 檢查計算邏輯說明
- [ ] 檢查關鍵假設清單
- [ ] 點擊「編輯與驗證」
- [ ] 測試互動式編輯功能
- [ ] 測試 AI 驗證功能
- [ ] 驗證反饋提示

#### Step 4 測試
- [ ] 點擊「AI 建議策略」
- [ ] 驗證策略列表生成
- [ ] 檢查成本估算數據
- [ ] 點擊「編輯」
- [ ] 測試策略編輯功能
- [ ] 設定減緩比例
- [ ] 點擊「AI 驗證策略」
- [ ] 驗證合理性反饋
- [ ] 測試策略刪除功能

#### Step 5 測試
- [ ] 驗證淨影響自動計算
- [ ] 檢查策略前後比較
- [ ] 驗證成本效益分析
- [ ] 檢查 ROI 計算
- [ ] 測試表格排序功能

#### Step 6 測試
- [ ] 點擊「AI 分析價值鏈」
- [ ] 驗證上游影響分析
- [ ] 驗證下游影響分析
- [ ] 檢查嚴重程度標示
- [ ] 點擊「編輯」
- [ ] 測試價值鏈編輯功能
- [ ] 點擊「AI 驗證調整」
- [ ] 驗證合理性反饋
- [ ] 檢查建議清單

#### Step 7 測試
- [ ] 點擊「生成 IFRS S2 報告」
- [ ] 驗證報告四個章節生成
- [ ] 檢查財務報表整合
- [ ] 檢查假設說明
- [ ] 檢查不確定性分析
- [ ] 測試報告編輯功能
- [ ] 測試 PDF 匯出（未來功能）

### UI/UX 測試
- [ ] 測試步驟指示器
- [ ] 測試響應式設計
- [ ] 驗證加載動畫
- [ ] 測試錯誤提示
- [ ] 測試數據自動保存

---

## 🚀 部署檢查清單

### 編譯狀態
- ✅ 無 TypeScript 錯誤
- ✅ 無 ESLint 錯誤
- ✅ 無編譯警告
- ✅ 所有依賴項已安裝

### 部署步驟
1. 確保環境變量設置正確
2. 運行 `npm run build`
3. 測試生產構建：`npm run preview`
4. 部署到目標環境

### 編譯檢查
```bash
npm run build  # 確保無錯誤
npm run preview  # 測試生產構建
```

---

## 📊 代碼變更統計

### 新增功能
- ✅ 7 步驟量化流程
- ✅ 動態表單生成系統
- ✅ 互動式編輯器（3 個）
- ✅ AI 驗證機制
- ✅ 數據自動保存
- ✅ 4 個專職 AI Agent

### 核心組件
1. **IFRSS2Simulator** - 主組件，管理 7 步驟流程
2. **FinancialImpactEditor** - 財務影響編輯器
3. **StrategyEditor** - 策略編輯器
4. **ValueChainEditor** - 價值鏈編輯器
5. **IFRSS2AgentService** - Agent 服務容器

### 代碼行數
- **主組件**：約 1,500 行
- **Agent 服務**：約 450 行
- **編輯器組件**：約 800 行
- **總計**：約 2,750 行

---

## 🎨 用戶體驗設計

### 設計原則

**1. 漸進式揭露**
```
Step 1 (導入) → Step 2 (收集) → Step 3 (計算) → Step 4-7 (分析)
```

**2. AI 輔助但用戶掌控**
```
AI 建議 → 用戶審閱 → 用戶調整 → AI 驗證 → 最終確認
```

**3. 透明化計算**
```
顯示公式 → 列出假設 → 說明邏輯 → 允許編輯 → 即時驗證
```

### 視覺設計

**顏色系統：**
- **紫色 (Purple)**：主色調，代表財務量化
- **藍色 (Blue)**：資訊提示
- **綠色 (Green)**：成功狀態、樂觀情境
- **紅色 (Red)**：警告、必要欄位、悲觀情境
- **橙色 (Orange)**：中性提示

**圖標系統：**
- **Facility**：`fa-industry`（工廠）
- **Product**：`fa-box`（產品）
- **Supplier**：`fa-truck`（供應商）
- **Calculate**：`fa-calculator`（計算）
- **Edit**：`fa-pen`（編輯）
- **Validate**：`fa-check-circle`（驗證）

---

## 📞 常見問題

### Q: 如何從 TCFD 導入數據？
**A**: 
1. 在 TCFD 模組完成 Step 3（風險評估與資產映射）
2. 在 TCFD Step 7 點擊「導出至 IFRS S2 模組」
3. 切換到 IFRS S2 模組
4. 在 Step 1 點擊「從 TCFD 模組導入」

### Q: AI 分析需求失敗怎麼辦？
**A**: 檢查以下項目：
1. 確認已選擇風險（Step 1）
2. 確認該資產確實受風險影響
3. 檢查 API 密鑰是否正確
4. 查看瀏覽器控制台錯誤信息

### Q: 如何調整 AI 計算的財務影響？
**A**: 
1. 在 Step 3 點擊「編輯與驗證」按鈕
2. 在編輯器中調整假設與數值
3. 點擊「AI 驗證調整」獲取反饋
4. 確認無誤後點擊「保存」

### Q: 動態表單的必要欄位是什麼意思？
**A**: 
- **必要欄位 (High)**：AI 判定為核心計算因子，必須填寫
- **可選欄位 (Medium/Low)**：補充資訊，可選擇性填寫
- 必要欄位佔比 ≥ 50%，確保財務計算的準確性

### Q: 如何理解三種情境？
**A**: 
- **樂觀情境**：假設最佳情況（如保險理賠、政府補助）
- **基準情境**：最可能發生的情況（主要參考）
- **悲觀情境**：假設最壞情況（如無保險、連鎖反應）

### Q: 策略成本驗證失敗怎麼辦？
**A**: 
- AI 認為成本與效益不匹配時會提示
- 參考 AI 的反饋調整成本或減緩比例
- 低成本難以達到高減緩效果
- 高成本應有相應的效益說明

### Q: 數據會自動保存嗎？
**A**: 
- 是的，系統會在數據變更後 1 秒自動保存
- 保存到 Supabase（如已配置）
- 切換步驟時也會觸發保存

---

## ✅ IFRS S2 合規性

本系統完全符合 IFRS S2 氣候相關財務揭露準則的要求：

### 財務影響量化
- ✅ 資產層級的財務影響評估
- ✅ 分期影響分析（當期/短期/中期/長期）
- ✅ 情境分析（樂觀/基準/悲觀）
- ✅ 假設說明與不確定性分析

### 策略成本分析
- ✅ 應對策略的成本估算
- ✅ 減緩效益評估
- ✅ 成本效益分析

### 價值鏈影響
- ✅ 上游供應鏈風險分析
- ✅ 下游市場風險分析
- ✅ Scope 3 相關影響

### 財務報表整合
- ✅ 資產負債表影響
- ✅ 損益表影響
- ✅ 現金流量表影響

---

## 📚 相關文檔

### 項目文檔
- **本文檔**：IFRS S2 完整技術文檔
- **TCFD_完整文檔.md**：TCFD 模組完整文檔
- **PLATFORM_ARCHITECTURE.md**：平台整體架構文檔

### 代碼位置
- **主組件**：`/extracted_content/components/IFRSS2Simulator.tsx`
- **Agent 服務**：`/extracted_content/services/IFRSS2AgentService.ts`
- **編輯器組件**：
  - `/extracted_content/components/FinancialImpactEditor.tsx`
  - `/extracted_content/components/StrategyEditor.tsx`
  - `/extracted_content/components/ValueChainEditor.tsx`

---

## 🎯 未來改進建議

### 短期（1-2 週）
1. 添加 PDF 匯出功能
2. 優化編輯器 UI
3. 添加更多錯誤處理

### 中期（1-2 個月）
1. 支援多幣別
2. 添加歷史版本比較
3. 實現協作功能

### 長期（3-6 個月）
1. 整合外部財務數據源
2. 機器學習優化 AI 建議
3. 支援自訂計算公式

---

## 📞 支持與維護

### 聯繫方式
如有問題，請查看代碼註釋或聯繫開發團隊。

---

**文檔版本**：v2.1.0  
**最後更新**：2025-11-26  
**維護者**：IFRS S2 開發團隊

Made with ❤️ by the IFRS S2 Team

```

---

<a id="file-docs-environment-sbti_完整文檔-md"></a>
# File: docs/Environment/SBTi_完整文檔.md

```markdown
# 模組 1.3: SBTi 科學基礎減量目標 完整設計文檔

> **版本**: 1.0
> **狀態**: 🚧 規劃中
> **核心哲學**: 科學導向 (Science-Based) - 確保減量目標符合巴黎協定 1.5°C 路徑。

---

## 1. 模組概述 (Overview)

本模組協助企業設定符合 **SBTi (Science Based Targets initiative)** 標準的減量目標。這不僅是國際供應鏈的要求，也是企業展現氣候野心的黃金標準。

### 核心目標
1.  **設定基準年**: 選定並驗證基準年數據 (Base Year)。
2.  **計算減量路徑**: 依據 SDA (部門脫碳法) 或 絕對減量法，計算每年需減量的噸數。
3.  **提交驗證**: 產出 SBTi 官方要求的提交表格與佐證文件。

---

## 2. 系統架構 (System Architecture)

### 2.1 Agent 團隊

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **SBTiArchitect** | SBTi 顧問 | 解讀 SBTi 最新準則 (Criteria)，規劃目標設定流程。 |
| **TargetSetter** | 目標精算師 | 執行複雜的減量目標計算 (Scope 1, 2, 3)。 |
| **ScenarioSimulator** | 情境模擬師 | 模擬不同減量力度下的達標可能性與成本。 |
| **ValidationSupport** | 驗證助手 | 檢查提交文件是否符合 SBTi 驗證要求 (Validation Protocol)。 |

### 2.2 資料結構 (Data Model)

```typescript
interface SBTiTarget {
  baseYear: number;
  targetYear: number; // e.g., 2030 (Near-term), 2050 (Net-zero)
  ambitionLevel: '1.5C' | 'Well-below 2C';
  
  targets: {
    scope12: {
      method: 'Absolute' | 'SDA';
      reductionPercentage: number; // e.g., 42%
      annualReduction: number; // e.g., 4.2%
    };
    scope3: {
      method: 'Absolute' | 'Intensity' | 'Engagement';
      coverage: number; // 需覆蓋 > 67% 的 Scope 3 排放
      reductionPercentage: number;
    };
  };
}
```

---

## 3. 詳細流程設計 (Step-by-Step Process)

### 3.1 基準年檢核
*   **數據來源**: 自動載入 Module 1.1 (碳盤查) 的數據。
*   **完整性檢查**: AI 檢查基準年數據是否完整、具代表性 (無重大異常)。

### 3.2 近期目標設定 (Near-term Targets)
*   **時間**: 5-10 年 (e.g., 2030)。
*   **Scope 1 & 2**:
    *   **絕對減量法 (Absolute Contraction)**: 適用於大多數企業，每年減量 4.2% (1.5°C 路徑)。
    *   **部門脫碳法 (SDA)**: 適用於高耗能產業 (水泥、鋼鐵、發電)，依據產業活動量計算強度目標。
*   **Scope 3**:
    *   若 Scope 3 > 40% 總排放，則**必須**設定目標。
    *   **選項**: 絕對減量、物理強度、經濟強度、或 **供應商議合 (Supplier Engagement)** 目標。

### 3.3 淨零目標設定 (Net-Zero Targets) - 選填
*   **時間**: 2050 年前。
*   **要求**: 減量 90% 以上，剩餘 <10% 透過碳移除 (Neutralization) 抵銷。

### 3.4 模擬與最佳化
*   **情境模擬**: 用戶調整目標年份或野心，系統即時顯示「每年需減量多少噸」以及「預估減量成本」。
*   **Gap Analysis**: 比較「BAU (照常經營) 排放路徑」與「SBTi 目標路徑」，視覺化顯示減量缺口。

---

## 4. UI/UX 設計重點

### 4.1 減量路徑模擬器 (Reduction Pathway Simulator)
*   **互動圖表**: 折線圖顯示 BAU vs Target 路徑。
*   **拖拉調整**: 用戶可拖動目標年份滑桿，即時看到所需的年減率變化。

### 4.2 提交文件生成器
*   一鍵生成 SBTi 官方 Excel 表格 (Target Submission Form)。
*   AI 自動填寫技術欄位，用戶只需確認策略性描述。

---

## 5. 整合介面 (Integration)

*   **Input**: 依賴 Module 1.1 的盤查數據。
*   **Output**: 設定好的目標將成為 Module 1.4 (減量) 的 KPI，以及 Module 2 (ESG Report) 的策略承諾。

```

---

<a id="file-docs-environment-tcfd_完整文檔-md"></a>
# File: docs/Environment/TCFD_完整文檔.md

```markdown
# TCFD Agent 完整文檔

> **ADK TCFD Agent** - 基於 Google Gemini ADK 框架的 TCFD/IFRS S2 氣候相關財務揭露報告生成系統

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**版本**：v2.1.0 (Enterprise Edition)  
**狀態**：✅ 生產就緒 (Production Ready)  
**最後更新**：2025-11-26

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [7 階段報告流程](#-7-階段報告流程)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)
- [快速開始](#-快速開始)
- [測試指南](#-測試指南)
- [部署檢查清單](#-部署檢查清單)
- [常見問題](#-常見問題)

---

## 🌟 專案簡介

ADK TCFD Agent 是一個創新的 AI 驅動平台，協助企業快速、準確地準備符合 TCFD（氣候相關財務揭露工作小組）和 IFRS S2 標準的氣候揭露報告。本系統採用 **多 Agent 協作架構 (Multi-Agent Architecture)**，由 7 位專職 AI 顧問共同完成報告編製。

### 核心特色

- 🤖 **7 大專職 AI Agent**：模擬真實顧問團隊，各司其職（風險分析、策略制定、報告審閱等）
- 🏭 **資產級顆粒度**：支援針對特定工廠、產線或供應商進行風險評估與 KPI 設定
- 📊 **企業級優化**：自動建議具體技術（如 SiC, CCS）與國際認證（如 ISO 50001, UL 2799）
- ✅ **自動驗證與優化**：內建「總編輯 Agent」負責審閱報告，確保合規性與專業語氣
- 📈 **階段式進度**：清晰的 7 階段流程，數據在階段間無縫傳遞
- 💬 **統一 AI 交互**：所有 AI 功能整合到顧問助理系統，提供一致的用戶體驗

### 核心改進 (v2.0+)

**統一的 AI 交互模式：**
1. **AI 按鈕** → 直接生成並填入數據（不顯示建議文字）
2. **教育內容** → 統一發送到顧問助理對話中
3. **一致體驗** → 所有步驟使用相同的交互模式

**之前的問題：**
- AI 建議分散在各個步驟的內聯框中
- 教育內容和數據填充混在一起
- 不一致的用戶體驗
- 界面混亂，佔用過多空間

**現在的解決方案：**
- 界面簡潔，數據直接填入表單
- 所有教育內容統一在顧問助理中查看
- 用戶可在表單和助理之間自由切換，互不干擾

---

## 🧠 AI Agent 系統架構

本系統由以下 7 位專職 AI Agent 組成，協同運作以產出高品質報告：

### 1. 首席顧問 Agent (ConsultantAgent)
- **角色**：專案經理與引導者
- **功能**：
  - 引導用戶完成各個步驟
  - 解釋 TCFD 要求
  - 收集企業定性資訊
  - 回答用戶疑問
  - 提供主動洞察 (Proactive Insights)
- **服務範圍**：全程陪伴，跨所有步驟

### 2. 治理架構 Agent (GovernanceAgent)
- **角色**：公司治理專家
- **功能**：根據企業規模與產業，建議合規的董事會監督架構與管理層職責
- **應用階段**：Step 1 - 公司概況與治理

### 3. 風險管理 Agent (RiskManagementAgent)
- **角色**：風險控管專家
- **功能**：建議風險管理流程，包含重大性門檻設定、ERM 整合方式及審查頻率
- **應用階段**：Step 3 - 風險評估與優先級

### 4. 資產映射 Agent (RiskAssetMappingAgent)
- **角色**：營運衝擊分析師
- **功能**：
  - 分析氣候風險對具體商業資產（工廠、產線、供應鏈）的衝擊
  - 建立「風險-資產」關聯
  - 提供定性說明
- **應用階段**：Step 3 - 風險評估與資產映射

### 5. 情境分析 Agent (ScenarioAgent)
- **角色**：氣候情境模擬師
- **功能**：
  - 模擬不同升溫情境（如 1.5°C vs >2.7°C）下的具體財務衝擊與營運影響
  - 提供策略應對建議
  - 評估氣候韌性
- **應用階段**：Step 4 - 情境分析

### 6. 指標與目標 Agent (MetricsAgent)
- **角色**：數據與績效分析師
- **功能**：
  - 建議產業特定的 GHG 排放基準 (Scope 1/2/3)
  - 針對特定資產建議非財務 KPI（如能源強度、廢棄物轉化率）
  - 推薦國際認證（如 ISO 50001, UL 2799, LEED）
- **應用階段**：Step 6 - 指標與目標

### 7. 報告總編輯 Agent (ReportRefinerAgent)
- **角色**：ESG 報告總編輯 & 合規顧問
- **功能**：
  - **深度審閱**：檢查報告的邏輯連貫性與合規性
  - **內容擴寫**：補充產業背景知識，增加報告深度與實質內容
  - **語氣優化**：將文字提升至企業級報告的專業權威語氣
  - **一致性檢查**：確保風險-策略-指標的邏輯連貫
- **應用階段**：Step 7 - 報告生成與優化

---

## 📋 7 階段報告流程

### 流程總覽

| 步驟 | 名稱 | 主要功能 | AI 功能 | 數據填充 | 教育內容位置 |
|------|------|----------|---------|----------|--------------|
| **Step 1** | 公司概況與治理 | 收集基本資料、設定治理架構 | 生成風險清單 | 風險/機會列表 | - |
| **Step 2** | 風險與機會識別 | 識別實體與轉型風險 | 針對性生成 | 特定類別項目 | - |
| **Step 3** | 風險評估與優先級 | 評估風險衝擊、資產綁定 | 風險管理流程、資產映射 | ERM整合、門檻、頻率 | ✅ 顧問助理 |
| **Step 4** | 情境分析 | AI 模擬不同情境下的財務影響 | 情境分析 | 營運/財務影響、策略 | ✅ 顧問助理 |
| **Step 5** | 策略制定 | 生成具體技術與管理策略 | 應對策略 | 策略文字、時間、類別 | ✅ 顧問助理 |
| **Step 6** | 指標與目標 | 設定公司級與資產級 KPI | GHG 基準、資產 KPI | Scope 1/2/3, 密集度 | ✅ 顧問助理 |
| **Step 7** | 報告生成 | 生成完整報告並進行 AI 深度優化 | 完整報告、深度優化 | 四大章節內容 | ✅ 顧問助理 |

### 簡要說明

1. **公司概況 (Profile)** - 收集產業、營收、地區、價值鏈資訊
2. **風險識別 (Identification)** - 識別相關的實體與轉型風險
3. **風險評估 (Prioritization)** - 評估風險衝擊，並進行**資產綁定**與**財務量化**（含互動式編輯與 AI 驗證）
4. **情境分析 (Scenario Analysis)** - AI 模擬不同情境下的財務影響
5. **策略制定 (Strategy)** - 生成具體技術與管理策略，並估算**策略成本**與**減緩效益**
6. **指標與目標 (Metrics)** - 設定公司級與資產級 KPI，並進行**價值鏈 (Scope 3) 風險分析**
7. **報告生成 (Reporting)** - 生成完整報告並進行**AI 深度優化**

---

## 📖 各步驟詳細說明

### Step 1 - 公司基本資料與治理

**狀態**：✅ 已完成  
**主要功能**：收集公司基本資訊與治理架構

#### 功能詳情

**1. 基本資料收集**
- 產業分類（SASB 標準）
- 營收級距
- 營運地區（支援多選）
- 價值鏈階段（上游/營運/下游）
- 時間範疇定義（短期/中期/長期）

**2. 治理架構設定**
- 董事會監督機制
- 管理層氣候職責
- 報告頻率

**3. 進階資訊（可選）**
- 業務描述（產品線、客戶）
- 官網連結
- 文件上傳（PDF 自動解析）
  - 支援 PDF 文字提取
  - AI 自動分析文件內容
  - 整合至風險來源分析

**AI 功能**：
- 生成風險與機會建議清單
- AI 網站分析器（自動提取公司資訊）

**無需修改**：此步驟已經運作良好

---

### Step 2 - 風險與機會識別

**狀態**：✅ 已優化（前期完成）  
**主要功能**：識別相關的實體與轉型風險

#### 功能詳情

**1. AI 風險來源分析**
- 根據產業與地區自動分析潛在風險來源
- 整合上傳文件內容進行客製化分析
- 生成結構化的風險分析報告

**2. 動態風險庫生成**
- **轉型風險**（4 大類）：
  - 政策與法規風險
  - 市場風險
  - 技術風險
  - 聲譽風險
- **實體風險**（2 大類）：
  - 急性風險（極端天氣事件）
  - 慢性風險（長期氣候變化）
- **氣候機會**（5 大類）：
  - 資源效率
  - 能源來源
  - 產品與服務
  - 市場
  - 韌性

**3. 用戶選擇與自訂**
- 從 AI 生成清單中選擇相關項目
- 支援自訂風險/機會
- 每個子類別獨立的「生成更多」按鈕

**技術實現**：
```typescript
// 修改 handleGenerateMoreRisks 函數
// 為每個子類別添加獨立按鈕
const handleGenerateMoreRisks = async (category: string, subcategory: string) => {
    // 針對性生成特定類別的風險/機會
};
```

---

### Step 3 - 風險評估與優先級

**狀態**：✅ 已完成  
**主要功能**：評估風險衝擊、資產映射、風險管理流程設計

#### 功能詳情

**1. 雙矩陣系統**
- **風險矩陣**：顯示轉型風險 + 實體風險（橙色主題）
- **機會矩陣**：顯示氣候機會（綠色主題）
- 兩個矩陣並排顯示，各自獨立

**2. 獨立閾值控制**
- **風險閾值**：likelihood: 3.5, impact: 3.5（橙色滑桿）
- **機會閾值**：likelihood: 3.0, impact: 3.0（綠色滑桿）
- 可分別調整，影響各自的高優先級項目篩選

**3. 資產映射 (Asset Mapping)**
- AI 建議受影響的具體資產
- 三層級資產分類：
  - 產品線 (Product Lines)
  - 工廠/營運據點 (Facilities)
  - 供應商 (Suppliers)
- 定性說明風險-資產關聯
- 支援自訂資產

**4. AI 生成風險管理流程**

**點擊按鈕後：**
- ✅ **直接填入數據**：
  - ERM 整合（是/否）
  - 重大性門檻（下拉選單：低/中/高/自訂）
  - 審查頻率（下拉選單：每季/每半年/每年/每兩年/自訂）
- ✅ **教育內容發送到顧問助理**：
  - AI 建議說明
  - 後續深入探討建議

**UI 改進：**
- 下拉選單取代文字輸入
- 支持自訂選項（選擇後顯示文字框）
- 添加「重新生成」按鈕
- 移除內聯 AI 建議框

**技術實現：**
```typescript
// 添加的 props
addAssistantMessage: (content: string) => void;
agentService: TCFDAgentService;
companyProfile: CompanyProfile;
riskManagementProcess: RiskManagementProcess | undefined;
setRiskManagementProcess: React.Dispatch<...>;

// AI 生成處理
const result = await agentService.riskManagementAgent.suggestProcess(companyProfile);
setRiskManagementProcess(result.data); // 填入數據
addAssistantMessage(educationalContent); // 發送教育內容
```

---

### Step 4 - 情境分析

**狀態**：✅ 已完成  
**主要功能**：AI 模擬不同氣候情境下的財務影響

#### 功能詳情

**1. 情境設定**
- **1.5°C 路徑**（積極減碳）
  - 嚴格的碳定價政策
  - 快速的技術轉型
  - 高度的政策支持
- **>2.7°C 路徑**（高排放）
  - 有限的政策行動
  - 嚴重的實體風險
  - 極端天氣頻繁
- **自訂情境**（用戶定義）

**2. AI 情境模擬**

針對每個高優先級風險/機會，AI 會分析：
- 營運衝擊 (Business Impact)
- 財務影響 (Financial Implication)
- 策略應對 (Strategic Response)
- 財務影響評分 (Financial Impact Score: -5 to +5)

**3. 情境比較**
- 跨情境差異分析
- 韌性評估
- 最佳/最差情境識別

**AI 生成情境分析**

**點擊「AI 生成此項分析」後：**
- ✅ **直接填入數據**：
  - business_impact（營運影響）
  - financial_implication（財務影響）
  - strategic_response（策略應對）
  - financial_impact_score（財務影響評分）
- ✅ **教育內容發送到顧問助理**：
  - AI 顧問觀點
  - 建議深入探討的問題

**UI 改進：**
- 移除內聯的「AI 顧問觀點」顯示框
- 保持簡潔的情境分析表格
- 支援資產映射數據整合

**技術實現：**
```typescript
// 添加的 prop
addAssistantMessage: (content: string) => void;

// 移除的狀態
// const [agentResponse, setAgentResponse] = useState<...>(null); ❌

// AI 生成處理
const result = await agentService.scenarioAgent.analyzeScenario(...);
// 直接填入數據
onAnalysisUpdate({ ...analysis, [activeItem.text]: newScenarioAnalyses });
// 發送教育內容
addAssistantMessage(educationalContent);
```

---

### Step 5 - 策略庫

**狀態**：✅ 已完成 (v2.1 優化)  
**主要功能**：生成具體技術與管理策略

#### 功能詳情

**AI 生成應對策略（企業級優化）**

**點擊「AI 生成策略」後：**
- ✅ **具體技術建議**：
  - AI 會針對產業提出具體的技術名稱（如 SiC, CCS, AI 能源管理）而非空泛描述
  - 例如：「導入碳化矽 (SiC) 功率元件提升能源轉換效率」
- ✅ **國際標準引用**：
  - 策略中會包含相關的國際標準（如 ISO 50001, RE100, SBTi）
  - 例如：「通過 ISO 50001 能源管理系統認證」
- ✅ **直接填入數據**：
  - strategy_text（策略描述）
  - time_horizon（時間範疇：短期/中期/長期）
  - category（類別：減緩/調適/轉移/機會捕捉）
  - financial_implication（財務影響）
- ✅ **教育內容發送到顧問助理**

**策略類別**：
- **減緩策略** (Mitigation)：減少溫室氣體排放
- **調適策略** (Adaptation)：適應氣候變化影響
- **風險轉移** (Transfer)：透過保險等方式轉移風險
- **機會捕捉** (Opportunity)：把握氣候相關商機

---

### Step 6 - 指標與目標

**狀態**：✅ 已完成 (v2.1 新增資產級 KPI)  
**主要功能**：設定公司級與資產級 KPI

#### 功能詳情

**1. AI 生成 GHG 排放基準**

**點擊「AI 建議行業基準」後：**
- ✅ **直接填入數據**：
  - Scope 1（直接排放）
  - Scope 2（能源間接排放）
  - Scope 3（其他間接排放）
  - Intensity（排放強度）
- ✅ **教育內容發送到顧問助理**：
  - 產業排放特性說明
  - 基準值來源與計算邏輯

**2. 資產級 KPI 管理（New!）**

**功能特色**：
- **資產映射**：自動從 Step 3 提取受風險影響的資產（工廠、產品線）
- **AI 建議指標**：針對特定資產建議非財務 KPI
- **認證標準整合**：AI 會主動建議國際認證作為 KPI，例如：
  - UL 2799（廢棄物零填埋認證）
  - LEED（綠建築認證）
  - ISO 50001（能源管理系統）
  - ISO 14046（水足跡認證）
  - RBA（責任商業聯盟稽核）
- **管理介面**：專屬的資產級 KPI 新增/編輯/刪除表格

**KPI 類別**：
- **能源 (Energy)**：能源使用強度、再生能源比例、ISO 50001 覆蓋率
- **排放 (Emissions)**：碳排放強度、Scope 3 減量比例
- **水資源 (Water)**：用水強度、水足跡認證
- **廢棄物 (Waste)**：廢棄物轉化率、UL 2799 認證
- **其他 (Other)**：供應商 RBA 稽核通過率、綠建築等級

**3. 價值鏈 (Scope 3) 風險分析**
- 上游風險識別
- 下游風險識別
- 集中度風險評估

---

### Step 7 - 報告生成

**狀態**：✅ 已完成 (v2.1 新增 Report Refiner)  
**主要功能**：生成完整 TCFD 報告並進行 AI 深度優化

#### 功能詳情

**1. AI 生成完整 TCFD 報告**

**點擊「AI 撰寫完整報告」後：**
- ✅ **生成四大章節**：
  1. **治理 (Governance)**：董事會監督、管理層職責
  2. **策略 (Strategy)**：風險與機會、情境分析、氣候韌性
  3. **風險管理 (Risk Management)**：識別流程、評估方法、整合至 ERM
  4. **指標與目標 (Metrics & Targets)**：GHG 排放數據、氣候相關指標、減量目標
- ✅ **Scope 3 細項分析**：包含類別 1-15 的詳細數據表格框架
- ✅ **教育內容發送到顧問助理**

**2. AI 深度優化（Report Refiner Agent）（New!）**

**專屬 Agent**：由「ESG 報告總編輯」Agent 負責

**功能**：
- **自動擴寫**：
  - 補充產業背景知識
  - 增加報告深度與實質內容
  - 確保每一段落都有實質內容，避免空泛的形容詞
- **邏輯檢查**：
  - 確保風險-策略-指標的一致性
  - 例如：若風險提到「缺水」，策略章節就必須有「水資源管理」，指標章節就必須有「用水強度」
  - 若發現斷裂，自動補足相關敘述
- **語氣升級**：
  - 提升至企業級報告的專業權威語氣
  - 符合台灣金管會「上市公司編製與申報永續報告書作業辦法」
  - 使用精確的 ESG 術語（如「實體風險」、「轉型風險」、「氣候韌性」、「財務重大性」）
- **格式優化**：
  - 保持 HTML 格式
  - 確保表格樣式統一
  - 重點數據或結論使用粗體強調

**操作**：點擊「AI 深度優化 (Enterprise Polish)」按鈕觸發

**3. 報告輸出**
- HTML 預覽
- PDF 下載（支援 jsPDF + html2canvas）
- 導出至 IFRS S2 模組（localStorage）

---

### 顧問助理（FloatingAssistant）

**狀態**：✅ 已完成  
**主要功能**：統一的 AI 交互介面

#### 功能詳情

**1. 共享消息狀態**
- 消息狀態提升到主組件（TCFDSimulator）
- 所有組件可以通過 `addAssistantMessage` 添加消息
- 確保對話歷史的連貫性

**2. Markdown 渲染支持**

**支持的格式：**
- ✅ **條列式**（`-` 或 `•` 開頭）
- ✅ **編號列表**（`1.`, `2.` 等）
- ✅ **粗體文字**（`**text**`）
- ✅ **換行處理**

**渲染邏輯：**
```typescript
{msg.role === 'assistant' ? (
    <div className="prose prose-sm max-w-none">
        {msg.content.split('\n').map((line, i) => {
            // 處理 bullet points
            if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
                return <div key={i} className="flex items-start gap-2 mb-1">
                    <span className="text-blue-600 mt-0.5">•</span>
                    <span className="flex-1">{line.trim().replace(/^[-•]\s*/, '')}</span>
                </div>;
            }
            // 處理編號列表、粗體等...
        })}
    </div>
) : (
    msg.content // 用戶消息保持純文本
)}
```

**3. 組件通信架構**
```
TCFDSimulator (主組件)
├─ assistantMessages (state)
├─ addAssistantMessage (callback)
├─ FloatingAssistant
│   └─ 接收 messages, setMessages props
└─ Step Components
    └─ 接收 addAssistantMessage prop
        └─ AI 生成後調用發送教育內容
```

**4. 主動洞察 (Proactive Insights)**
- 根據當前步驟與資料自動生成建議
- 識別缺失資訊
- 提供最佳實踐建議

---

## 🔧 技術實現細節

### 1. 主組件狀態管理

```typescript
// TCFDSimulator.tsx

// 添加共享消息狀態
const [assistantMessages, setAssistantMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: '您好！我是您的 TCFD 專屬顧問...' }
]);

// 添加消息回調函數
const addAssistantMessage = useCallback((content: string) => {
    setAssistantMessages(prev => [...prev, { role: 'assistant', content }]);
}, []);
```

### 2. FloatingAssistant 組件更新

```typescript
// 修改 props
const FloatingAssistant: React.FC<{
    // ... 其他 props
    messages: { role: 'user' | 'assistant', content: string }[];
    setMessages: React.Dispatch<React.SetStateAction<...>>;
}> = ({ ..., messages, setMessages }) => {
    // 移除本地消息狀態
    // const [messages, setMessages] = useState(...); ❌
    
    // 使用傳入的 messages 和 setMessages
    // ...
};
```

### 3. Step 組件更新模式

```typescript
// 每個 Step 組件添加 prop
const StepX_Component: React.FC<{
    // ... 原有 props
    addAssistantMessage: (content: string) => void;
}> = ({ ..., addAssistantMessage }) => {
    
    const handleAIGeneration = async () => {
        try {
            const result = await agentService.someAgent.someMethod(...);
            
            // 1. 直接填入數據
            setData(result.data);
            
            // 2. 發送教育內容到助理
            const educationalContent = `**標題**\n\n${result.message}\n\n${
                result.suggestions ? 
                '**建議：**\n' + result.suggestions.map(s => `- ${s}`).join('\n') 
                : ''
            }`;
            addAssistantMessage(educationalContent);
            
        } catch (e) {
            addAssistantMessage("抱歉，發生錯誤...");
        }
    };
};
```

### 4. 主組件調用更新

```typescript
// TCFDSimulator.tsx - renderStepContent()

case 3:
    return <Step3_RiskPrioritization
        // ... 原有 props
        addAssistantMessage={addAssistantMessage}
    />;

case 4:
    return <Step4_ScenarioAnalysis
        // ... 原有 props
        addAssistantMessage={addAssistantMessage}
    />;

// ... 其他步驟類似
```

### 5. Agent Service 架構

```typescript
// TCFDAgentService.ts

export class TCFDAgentService {
    private apiKey: string;
    public scenarioAgent: ScenarioAgent;
    public governanceAgent: GovernanceAgent;
    public riskManagementAgent: RiskManagementAgent;
    public metricsAgent: MetricsAgent;
    public consultantAgent: ConsultantAgent;
    public riskAssetMappingAgent: RiskAssetMappingAgent;
    public reportRefinerAgent: ReportRefinerAgent;
    public financialImpactAgent: FinancialImpactAgent;
    public valueChainAgent: ValueChainAgent;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
        this.scenarioAgent = new ScenarioAgent(apiKey);
        this.governanceAgent = new GovernanceAgent(apiKey);
        // ... 初始化其他 agents
    }
}
```

### 6. 消息流程

```
用戶點擊 AI 按鈕
    ↓
調用 Agent Service
    ↓
├─ 數據 → 直接填入表單
└─ 教育內容 → 顧問助理
```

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

### 環境配置

```bash
# .env.local
VITE_GOOGLE_API_KEY=your_api_key_here
```

---

## 🛠️ 技術棧

- **前端框架**：React 18 + TypeScript 5
- **建置工具**：Vite
- **AI 模型**：Google Gemini 2.5 Flash (透過 Google Generative AI SDK)
- **PDF 處理**：pdfjs-dist, jspdf, html2canvas
- **樣式**：Tailwind CSS

### 依賴項版本

```json
{
  "@google/generative-ai": "^0.1.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "jspdf": "^2.5.1",
  "html2canvas": "^1.4.1",
  "pdfjs-dist": "^3.11.174"
}
```

---

## 🧪 測試指南

### 功能測試清單

#### Step 1 測試
- [ ] 填寫公司基本資料
- [ ] 選擇產業分類
- [ ] 設定治理架構
- [ ] 上傳 PDF 文件並驗證文字提取
- [ ] 測試 AI 網站分析器

#### Step 2 測試
- [ ] 驗證 AI 風險來源分析生成
- [ ] 測試各類別風險/機會選擇
- [ ] 測試「生成更多」功能（每個子類別）
- [ ] 測試自訂風險/機會

#### Step 3 測試
- [ ] 點擊「AI 生成風險管理流程」
- [ ] 驗證數據填入：ERM 整合、重大性門檻、審查頻率
- [ ] 驗證顧問助理收到建議消息
- [ ] 測試下拉選單選項
- [ ] 測試「自訂」選項的文字框顯示
- [ ] 測試「重新生成」功能
- [ ] 測試風險矩陣與機會矩陣
- [ ] 測試閾值調整
- [ ] 測試資產映射功能

#### Step 4 測試
- [ ] 選擇一個高優先級項目
- [ ] 點擊「AI 生成此項分析」
- [ ] 驗證情境分析數據填入
- [ ] 驗證顧問助理收到分析建議
- [ ] 確認沒有內聯建議框顯示
- [ ] 測試多個情境比較

#### Step 5 測試
- [ ] 選擇一個項目
- [ ] 點擊「AI 生成策略」
- [ ] 驗證策略列表生成（包含具體技術名稱）
- [ ] 驗證國際標準引用
- [ ] 驗證顧問助理收到策略建議
- [ ] 測試添加策略到優先列表

#### Step 6 測試
- [ ] 點擊「AI 建議行業基準」
- [ ] 驗證 GHG 數據填入（Scope 1/2/3, Intensity）
- [ ] 驗證顧問助理收到排放說明
- [ ] 確認沒有內聯建議框顯示
- [ ] 測試資產級 KPI 功能
- [ ] 驗證國際認證建議（UL 2799, ISO 50001 等）

#### Step 7 測試
- [ ] 點擊「AI 撰寫完整報告」
- [ ] 驗證報告四個章節生成
- [ ] 驗證顧問助理收到報告說明
- [ ] 點擊「AI 深度優化 (Enterprise Polish)」
- [ ] 驗證報告內容擴寫與語氣提升
- [ ] 測試 PDF 匯出功能
- [ ] 測試報告內容編輯功能
- [ ] 測試導出至 IFRS S2 功能

#### 顧問助理測試
- [ ] 驗證 Markdown 渲染：
  - [ ] 條列式（bullet points）
  - [ ] 編號列表
  - [ ] 粗體文字
  - [ ] 換行處理
- [ ] 測試顧問助理開關
- [ ] 測試消息滾動
- [ ] 測試用戶輸入和 AI 回覆
- [ ] 測試主動洞察功能

### UI/UX 測試
- [ ] 確認所有步驟界面簡潔
- [ ] 確認沒有內聯建議框
- [ ] 測試響應式設計（不同屏幕尺寸）
- [ ] 測試顧問助理在小屏幕上的表現
- [ ] 驗證加載動畫顯示正確

---

## 🚀 部署檢查清單

### 編譯狀態
- ✅ 無 TypeScript 錯誤
- ✅ 無 ESLint 錯誤
- ✅ 無編譯警告
- ✅ 所有依賴項已安裝

### 部署步驟
1. 確保環境變量設置正確
2. 運行 `npm run build`
3. 測試生產構建：`npm run preview`
4. 部署到目標環境

### 編譯檢查
```bash
npm run build  # 確保無錯誤
npm run preview  # 測試生產構建
```

---

## 📊 代碼變更統計

### 新增功能
- ✅ `assistantMessages` 共享狀態
- ✅ `addAssistantMessage` 回調函數
- ✅ Markdown 渲染邏輯
- ✅ Step 3 風險管理流程 UI
- ✅ 資產映射功能
- ✅ 資產級 KPI 管理
- ✅ Report Refiner Agent
- ✅ 主動洞察系統

### 修改的組件
1. **FloatingAssistant** - 接收外部消息狀態
2. **Step3_RiskPrioritization** - 添加風險管理流程生成、資產映射
3. **Step4_ScenarioAnalysis** - 移除內聯建議，發送到助理
4. **Step5_StrategyLibrary** - 添加教育內容發送、企業級優化
5. **Step6_MetricsAndTargets** - 移除內聯建議，發送到助理、資產級 KPI
6. **Step7 (handleGenerateReport)** - 添加教育內容發送、Report Refiner
7. **TCFDSimulator** - 添加消息狀態管理

### 移除的功能
- ❌ Step 4 的 `agentResponse` 狀態和內聯顯示
- ❌ Step 6 的 `ghgSuggestion` 狀態和內聯顯示
- ❌ 所有內聯的 AI 建議顯示框

### 代碼行數
- **新增**：約 +350 行
- **移除**：約 -180 行
- **淨增加**：約 +170 行

---

## 🎨 用戶體驗對比

### 之前的體驗
```
用戶點擊 AI 按鈕
    ↓
AI 生成結果
    ↓
├─ 數據填入表單
└─ 建議顯示在表單下方的框中 ❌
    ↓
用戶需要在表單和建議框之間來回查看
```

### 現在的體驗
```
用戶點擊 AI 按鈕
    ↓
AI 生成結果
    ↓
├─ 數據直接填入表單 ✅
└─ 教育內容發送到顧問助理 ✅
    ↓
用戶可以：
- 在表單中查看和編輯數據
- 在顧問助理中查看建議和指導
- 兩者互不干擾，界面清晰
```

---

## 📞 常見問題

### Q: 顧問助理沒有收到消息？
**A**: 檢查 `addAssistantMessage` 是否正確傳遞到組件，並確認在 AI 生成成功後調用。

### Q: Markdown 格式沒有正確顯示？
**A**: 確認消息內容使用正確的 Markdown 語法（`**粗體**`、`- 列表項`等）。

### Q: AI 生成失敗？
**A**: 檢查以下項目：
1. API 密鑰是否正確設置在 `.env.local`
2. 查看瀏覽器控制台的錯誤信息
3. 確認網路連線正常
4. 驗證 Gemini API 配額是否足夠

### Q: PDF 匯出失敗？
**A**: 確認 `jspdf` 和 `html2canvas` 依賴已正確安裝。

### Q: 資產映射功能無法使用？
**A**: 確保在 Step 3 已完成風險評估，並且有高優先級項目。

---

## 📚 相關文檔

### 項目文檔
- **本文檔**：完整技術文檔和實施指南
- **PLATFORM_ARCHITECTURE.md**：平台整體架構文檔
- **FUTURE_ROADMAP.md**：未來發展路線圖

### 代碼位置
- **主組件**：`/extracted_content/components/TCFDSimulator.tsx`
- **Agent 服務**：`/extracted_content/services/TCFDAgentService.ts`
- **顧問助理**：`/extracted_content/components/GlobalAssistant.tsx`

---

## 🎯 未來改進建議

### 短期（1-2 週）
1. 創建用戶使用指南
2. 添加更多錯誤處理
3. 優化加載動畫

### 中期（1-2 個月）
1. 添加「快速問題」按鈕到顧問助理
2. 實現對話歷史導出功能
3. 添加更多 AI 建議類型

### 長期（3-6 個月）
1. 多語言支持
2. 報告模板系統
3. 協作功能
4. AI 學習用戶偏好

---

## ✅ TCFD 合規性

本系統完全符合 TCFD 建議的四大支柱披露要求：

1. **治理 (Governance)** - 董事會監督與管理層職責
2. **策略 (Strategy)** - 風險與機會、情境分析、氣候韌性
3. **風險管理 (Risk Management)** - 識別流程、評估方法、整合至 ERM
4. **指標與目標 (Metrics & Targets)** - GHG 排放數據、氣候相關指標、減量目標

並已為 IFRS S2 做好數據結構準備，支援無縫導出至 IFRS S2 財務量化模組。

---

## 📞 支持與維護

### 聯繫方式
如有問題，請查看代碼註釋或聯繫開發團隊。

---

**文檔版本**：v2.1.0  
**最後更新**：2025-11-26  
**維護者**：TCFD Agent 開發團隊

Made with ❤️ by the ADK TCFD Team

```

---

<a id="file-docs-environment-廢棄物管理_完整文檔-md"></a>
# File: docs/Environment/廢棄物管理_完整文檔.md

```markdown
# M2.3 循環經濟與廢棄物管理模組 (Circular Economy & Waste) - 完整文檔

> **設計原則**: 本模組整合 **GRI 306: Waste 2020** 與 **GRI 301: Materials 2016**，旨在推動從「線性經濟」轉型為「循環經濟」。不僅報告廢棄物處理量，更強調廢棄物產生的源頭管理與資源循環利用。

## 1. 模組概述

*   **目標報告**: 循環經濟與廢棄物管理報告 (Circular Economy & Waste Management Report)
*   **適用標準**: 
    *   GRI 306: Waste 2020
    *   GRI 301: Materials 2016
*   **關聯標準**: UL 2799 (零廢棄認證), BS 8001 (循環經濟指南)
*   **主要產出**: 
    1.  廢棄物物質流向圖 (Waste Flow Sankey Diagram)
    2.  廢棄物轉化/處置數據表 (Waste Diversion & Disposal Data)
    3.  循環經濟績效指標 (Circularity KPIs)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 廢棄物產生與衝擊管理 (GRI 306-1 / 306-2)
> **要求**: 描述廢棄物產生的價值鏈環節，以及邁向循環經濟的行動。

*   **廢棄物產生流程 (306-1)**:
    *   輸入 (Inputs): 原料、包裝材。
    *   活動 (Activities): 製造、包裝、辦公。
    *   輸出 (Outputs): 產品、副產品、廢棄物。
*   **循環經濟行動 (306-2)**:
    *   **源頭減量**: (如 輕量化包裝)。
    *   **壽命延長**: (如 產品維修服務)。
    *   **回收再利用**: (如 廢料回用製程)。
    *   **循環度指標**: (如 廢棄物轉化率、再生料使用率)。

### 2.2 物料使用 (GRI 301)
> **要求**: 揭露原物料的使用量與再生料比例。

*   **物料總重量 (301-1)**:
    *   不可再生來源: [數值] 公噸
    *   再生來源: [數值] 公噸
*   **再生進料 (301-2)**:
    *   使用回收再生原物料的重量: [數值] 公噸
    *   **再生料使用率**: [數值] %
*   **回收產品與包裝 (301-3)**:
    *   已回收的產品及其包裝材比例: [數值] %
    *   計算方式: (已回收重量 / 售出產品總重)

### 2.3 廢棄物產生量 (GRI 306-3)
> **要求**: 報告有害與非有害廢棄物的總產生量。

*   **總產生量**: [數值] 公噸
*   **按成分區分**:
    *   **有害廢棄物 (Hazardous)**: [數值] (如 化學廢液、廢油)
    *   **非有害廢棄物 (Non-hazardous)**: [數值] (如 生活垃圾、廢紙、廢金屬)

### 2.4 廢棄物轉化 (Waste Diverted from Disposal) (GRI 306-4)
> **要求**: 報告未進入掩埋或焚化，而是進行回收利用的廢棄物量。

*   **轉化總量**: [數值] 公噸
*   **有害廢棄物**:
    *   準備重複使用 (Preparation for reuse): [數值]
    *   回收利用 (Recycling): [數值]
    *   其他恢復運作 (Other recovery operations): [數值]
*   **非有害廢棄物**:
    *   準備重複使用: [數值]
    *   回收利用: [數值]
    *   其他恢復運作: [數值]
*   **場內 vs 場外**: 區分是在組織內 (Onsite) 或組織外 (Offsite) 進行轉化。

### 2.5 廢棄物處置 (Waste Directed to Disposal) (GRI 306-5)
> **要求**: 報告最終進行處置 (如焚化、掩埋) 的廢棄物量。

*   **處置總量**: [數值] 公噸
*   **有害廢棄物**:
    *   焚化 (具能量回收): [數值]
    *   焚化 (無能量回收): [數值]
    *   掩埋 (Landfilling): [數值]
    *   其他處置: [數值]
*   **非有害廢棄物**:
    *   (同上細項)
*   **場內 vs 場外**: 區分是在組織內或組織外進行處置。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 廢棄物記錄單
interface WasteRecord {
  id: string;
  siteId: string;
  date: string;
  category: 'Hazardous' | 'NonHazardous';
  wasteType: string; // e.g., "Waste Oil", "Paper", "Scrap Metal"
  weight: number; // Metric Tons
  destination: 'Reuse' | 'Recycle' | 'Recovery' | 'IncinerationWithEnergy' | 'IncinerationNoEnergy' | 'Landfill';
  location: 'Onsite' | 'Offsite';
  contractorId?: string; // 清運廠商 ID
}

// 物料記錄單
interface MaterialRecord {
  id: string;
  date: string;
  materialName: string;
  weight: number;
  isRenewable: boolean;
  isRecycledInput: boolean; // 是否為再生料
}

// 循環經濟專案
interface CircularProject {
  id: string;
  name: string;
  type: 'Reduction' | 'Reuse' | 'Recycle';
  description: string;
  wasteReductionTarget: number; // 預計減量 (噸)
  status: 'Planning' | 'Ongoing' | 'Completed';
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 廢棄物數據管理員 (WasteDataManager)
*   **職責**: 
    *   彙整各廠區廢棄物清運聯單 (Manifest)。
    *   自動分類統計 (有害/非有害、轉化/處置)。
    *   計算廢棄物轉化率 (Diverted / Total Generated)。
*   **輸入**: 清運聯單、地磅數據。
*   **輸出**: 廢棄物物質流向表 (GRI 306-3/4/5)。

### 4.2 循環經濟顧問 (CircularEconomyAdvisor)
*   **職責**: 
    *   分析廢棄物成分，建議可行的回收或再利用途徑。
    *   計算再生料使用率 (GRI 301-2)。
    *   協助規劃「零廢棄」目標路徑。
*   **輸入**: 物料清單 (BOM)、廢棄物分析報告。
*   **輸出**: 循環經濟策略建議。

### 4.3 合規稽核員 (ComplianceAuditor)
*   **職責**: 
    *   確認有害廢棄物處理廠商的合法資質。
    *   追蹤廢棄物清運軌跡，確保無非法棄置風險。
*   **輸入**: 廠商許可證、GPS 軌跡 (若有)。
*   **輸出**: 合規性查核報告。

---

## 5. 用戶操作流程 (User Flow)

1.  **物料盤點**: 輸入年度主要原物料使用量，標註再生料比例。
2.  **廢棄物登錄**: 
    *   定期輸入廢棄物清運數據 (重量、種類、去向)。
    *   上傳清運聯單作為佐證。
3.  **流向分析**: 系統自動生成 Sankey Diagram，視覺化廢棄物從產生到處置的流向。
4.  **減量計畫**: 針對最大宗廢棄物，設定減量或轉化目標 (如 廢紙回收率 100%)。
5.  **報告生成**: 產出包含 GRI 306 數據表與循環經濟績效的完整報告。

```

---

<a id="file-docs-environment-水資源管理_完整文檔-md"></a>
# File: docs/Environment/水資源管理_完整文檔.md

```markdown
# M2.2 水資源管理模組 (Water Stewardship) - 完整文檔

> **設計原則**: 本模組依據 **GRI 303: Water and Effluents 2018** 標準設計，強調「水資源共享 (Shared Resource)」的概念，不僅關注組織內部的用水量，更重視對當地水資源壓力的衝擊管理。

## 1. 模組概述

*   **目標報告**: 水資源管理績效報告 (Water Stewardship Report)
*   **適用標準**: GRI 303: Water and Effluents 2018
*   **關聯標準**: CDP Water Security, AWS (Alliance for Water Stewardship)
*   **主要產出**: 
    1.  水資源平衡表 (Water Balance Sheet)
    2.  水資源壓力分析圖 (Water Stress Map)
    3.  排放水質監測報告 (Effluent Quality Report)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 水資源衝擊管理 (GRI 303-1 / 303-2)
> **要求**: 描述組織如何與水資源互動，以及如何管理相關衝擊。

*   **水資源互動 (303-1)**:
    *   描述取水、用水與排水如何影響當地水資源 (特別是缺水地區)。
    *   如何識別與評估水資源相關衝擊 (如 使用 WRI Aqueduct 工具)。
    *   與利害關係人 (如 當地社區、政府) 議合的情形。
*   **排水衝擊管理 (303-2)**:
    *   設定的最低排放水質標準 (如 COD, SS, 重金屬)。
    *   如何應用優先順序原則 (減少產生 -> 處理 -> 再利用 -> 排放)。

### 2.2 取水量 (Water Withdrawal) (GRI 303-3)
> **要求**: 報告從各水源提取的總水量，並特別標註來自「水資源壓力地區」的量。

*   **總取水量**: [數值] Megaliters
*   **按水源區分**:
    *   地表水 (Surface water): [數值] (其中來自淡水: [數值], 其他水: [數值])
    *   地下水 (Groundwater): [數值] (其中來自淡水: [數值], 其他水: [數值])
    *   海水 (Seawater): [數值]
    *   產水 (Produced water): [數值]
    *   第三方供水 (Third-party water): [數值] (如 自來水)
*   **水資源壓力地區取水量**:
    *   來自壓力地區的總取水量: [數值]
    *   佔總取水量比例: [數值] %

### 2.3 排水量 (Water Discharge) (GRI 303-4)
> **要求**: 報告排放至各目的地的總水量，並說明處理等級。

*   **總排水量**: [數值] Megaliters
*   **按目的地區分**:
    *   地表水: [數值]
    *   地下水: [數值]
    *   海水: [數值]
    *   第三方 (如 污水處理廠): [數值]
*   **按處理等級區分**:
    *   未經處理: [數值]
    *   一級處理 (Primary): [數值]
    *   二級處理 (Secondary): [數值]
    *   三級處理 (Tertiary): [數值]
*   **水資源壓力地區排水量**: [數值]
*   **優先關注物質**: 排放水中含有的重大關注物質 (如 磷、氮) 及其排放量。

### 2.4 耗水量 (Water Consumption) (GRI 303-5)
> **要求**: 計算實際消耗掉 (未回歸水體) 的水量。

*   **總耗水量**: [數值] Megaliters
    *   計算公式: 總取水量 - 總排水量 (或直接量測)
*   **水資源壓力地區耗水量**: [數值]
*   **儲水變化量**: 若有重大影響，報告儲水設施的水量變化。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 水資源數據點
interface WaterDataPoint {
  id: string;
  siteId: string; // 營運據點
  date: string;
  type: 'Withdrawal' | 'Discharge' | 'Consumption';
  sourceOrDestination: string; // e.g., 'SurfaceWater', 'ThirdParty'
  quality: 'Freshwater' | 'OtherWater'; // 淡水 (TDS <= 1000 mg/L) 或其他
  quantity: number; // Megaliters
  isStressArea: boolean; // 是否位於水資源壓力地區
}

// 排水水質記錄
interface EffluentQuality {
  id: string;
  siteId: string;
  date: string;
  parameters: {
    cod: number; // 化學需氧量
    bod: number; // 生物需氧量
    ss: number; // 懸浮固體
    heavyMetals?: Record<string, number>; // 重金屬
  };
  compliant: boolean; // 是否符合法規標準
}

// 水資源風險評估
interface WaterRiskAssessment {
  siteId: string;
  wriRiskScore: number; // WRI Aqueduct 風險分數 (0-5)
  stressLevel: 'Low' | 'Medium' | 'High' | 'ExtremelyHigh';
  impactDescription: string;
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 水資源數據分析師 (WaterDataAnalyst)
*   **職責**: 
    *   彙整各廠區水表與流量計數據。
    *   自動計算水資源平衡 (取水 = 排水 + 耗水 + 儲水變化)。
    *   區分「淡水」與「其他水」類別。
*   **輸入**: 水費單、流量監測數據。
*   **輸出**: 水資源平衡表 (GRI 303-3/4/5)。

### 4.2 環境工程師 (EHSManager)
*   **職責**: 
    *   監控排放水質數據，確保合規。
    *   維護水處理設施的操作記錄。
    *   設定優先關注物質的管控標準。
*   **輸入**: 水質檢測報告。
*   **輸出**: 排水水質報告 (GRI 303-2/4)。

### 4.3 水風險顧問 (WaterRiskAdvisor)
*   **職責**: 
    *   利用 WRI Aqueduct 等工具，識別各營運據點的水資源壓力等級。
    *   撰寫水資源衝擊管理方針 (GRI 303-1)。
    *   建議節水與回收循環策略。
*   **輸入**: 營運據點經緯度。
*   **輸出**: 水資源壓力地圖與風險評估。

---

## 5. 用戶操作流程 (User Flow)

1.  **據點設定**: 輸入各營運據點位置，系統自動介接 WRI 資料庫判斷壓力等級。
2.  **數據輸入**: 
    *   每月輸入各水源取水量 (自來水單、地下水表)。
    *   每月輸入各排放口排水量與水質數據。
3.  **平衡檢核**: 系統自動檢核「取水 vs 排水+耗水」的平衡，提示異常數據。
4.  **目標管理**: 設定節水目標 (如 回收率提升至 80%)，追蹤達成率。
5.  **報告生成**: 產出包含水平衡圖 (Sankey Diagram) 與 GRI 303 合規數據表的報告。

```

---

<a id="file-docs-environment-生物多樣性_完整文檔-md"></a>
# File: docs/Environment/生物多樣性_完整文檔.md

```markdown
# M2.4 生物多樣性模組 (Biodiversity) - 完整文檔

> **設計原則**: 本模組依據最新的 **GRI 101: Biodiversity 2024** 標準設計，強調「地點特定 (Location-specific)」的衝擊管理，要求企業識別價值鏈中對生物多樣性有重大衝擊的地點，並報告其狀態改變與驅動因素。

## 1. 模組概述

*   **目標報告**: 生物多樣性衝擊與管理報告 (Biodiversity Impact & Management Report)
*   **適用標準**: **GRI 101: Biodiversity 2024**
*   **關聯標準**: TNFD (自然相關財務揭露), SBTN (科學基礎目標網絡)
*   **主要產出**: 
    1.  營運據點生物多樣性地圖 (Biodiversity Location Map)
    2.  重大衝擊驅動因素分析 (Direct Drivers Analysis)
    3.  生態系統服務依賴度報告 (Ecosystem Services Dependency)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 政策與管理 (GRI 101-1 / 101-2 / 101-3)
> **要求**: 揭露組織對生物多樣性的承諾、管理策略及利益分享機制。

*   **政策承諾 (101-1)**:
    *   是否承諾遵循「零淨損失 (No Net Loss)」或「淨正向影響 (Net Positive Impact)」?
    *   是否承諾尊重原住民與當地社區的權利?
*   **衝擊管理 (101-2)**:
    *   如何應用「減緩層級 (Mitigation Hierarchy)」: 避免 -> 減少 -> 復育 -> 抵換。
    *   針對重大衝擊採取的具體行動與目標。
*   **獲取與利益分享 (101-3)**:
    *   若有使用遺傳資源，說明利益分享的機制與合規情形 (如 名古屋議定書)。

### 2.2 衝擊識別與地點 (GRI 101-4 / 101-5)
> **要求**: 識別價值鏈中的重大衝擊，並定位至具體地理位置。

*   **衝擊識別流程 (101-4)**:
    *   評估範圍: (如 自身營運、上游供應鏈、下游使用)。
    *   使用的工具與數據庫: (如 IBAT, ENCORE)。
*   **重大衝擊地點 (101-5)**:
    *   **地點清單**: 列出具有重大生物多樣性衝擊的營運據點或供應商位置。
    *   **生態重要性**: 說明該地點是否位於或鄰近關鍵生物多樣性區域 (KBA) 或保護區。
    *   **座標資訊**: 提供經緯度或地圖多邊形數據。

### 2.3 直接驅動因素 (GRI 101-6)
> **要求**: 報告導致生物多樣性喪失的五大直接驅動因素。

*   **土地與海洋利用改變 (Land and sea use change)**:
    *   轉變的棲地類型與面積 (公頃)。
*   **資源過度開發 (Exploitation of resources)**:
    *   取水量 (連結 M2.2)、木材採伐量、漁獲量。
*   **氣候變遷 (Climate change)**:
    *   溫室氣體排放 (連結 M2.16)。
*   **污染 (Pollution)**:
    *   空氣、水、土壤污染排放 (連結 M2.3/M2.2)。
*   **外來入侵種 (Invasive alien species)**:
    *   是否引進或傳播外來入侵種? 管控措施為何?

### 2.4 生物多樣性狀態改變 (GRI 101-7)
> **要求**: 報告受影響區域的生態系統與物種狀態變化。

*   **生態系統範圍 (Extent)**: 棲地面積的增減 (如 森林覆蓋率變化)。
*   **生態系統狀況 (Condition)**: 棲地品質的指標 (如 植被完整性指數)。
*   **物種狀態**:
    *   受影響的受威脅物種 (IUCN 紅色名錄) 數量。
    *   物種豐富度或族群數量的變化趨勢。

### 2.5 生態系統服務 (GRI 101-8)
> **要求**: 報告組織依賴或影響的生態系統服務。

*   **受影響的服務**: (如 水質淨化、氣候調節、土壤肥力)。
*   **依賴程度**: 組織營運對該服務的依賴度 (高/中/低)。
*   **受益者/受害者**: 衝擊對當地社區或原住民的影響。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 生物多樣性地點
interface BiodiversityLocation {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  areaSize: number; // 公頃
  proximityToProtectedArea: boolean; // 是否鄰近保護區
  protectedAreaName?: string; // e.g., "Yushan National Park"
  biodiversityImportance: 'High' | 'Medium' | 'Low';
}

// 衝擊驅動因素
interface ImpactDriver {
  locationId: string;
  driverType: 'LandUseChange' | 'ResourceExploitation' | 'ClimateChange' | 'Pollution' | 'InvasiveSpecies';
  metric: string; // e.g., "Deforestation Area"
  value: number;
  unit: string; // e.g., "Hectares"
}

// 物種清單
interface SpeciesRecord {
  locationId: string;
  scientificName: string;
  commonName: string;
  iucnStatus: 'CR' | 'EN' | 'VU' | 'NT' | 'LC'; // Critically Endangered, etc.
  populationTrend: 'Increasing' | 'Decreasing' | 'Stable';
}

// 生態系統服務
interface EcosystemService {
  locationId: string;
  serviceType: 'Provisioning' | 'Regulating' | 'Cultural' | 'Supporting';
  description: string; // e.g., "Freshwater provision"
  dependencyLevel: 'High' | 'Medium' | 'Low';
  impact: 'Positive' | 'Negative';
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 生態數據分析師 (EcologicalDataAnalyst)
*   **職責**: 
    *   介接 IBAT (Integrated Biodiversity Assessment Tool) 或類似 API。
    *   根據經緯度自動判斷地點是否位於敏感區域。
    *   計算土地利用變更面積。
*   **輸入**: 營運據點座標、衛星影像數據 (選用)。
*   **輸出**: 敏感區域重疊分析報告 (GRI 101-5)。

### 4.2 衝擊評估專家 (ImpactAssessor)
*   **職責**: 
    *   分析五大驅動因素的數據 (整合自能源、水、廢棄物模組)。
    *   評估對生態系統服務的依賴度與衝擊。
    *   建議減緩層級 (Mitigation Hierarchy) 策略。
*   **輸入**: 環境績效數據、生態調查報告。
*   **輸出**: 衝擊驅動因素分析 (GRI 101-6)。

### 4.3 生物多樣性顧問 (BiodiversityAdvisor)
*   **職責**: 
    *   協助制定「零淨損失」政策。
    *   識別受威脅物種並建議保育措施。
    *   生成 TNFD LEAP (Locate, Evaluate, Assess, Prepare) 流程建議。
*   **輸入**: IUCN 紅色名錄、當地生態調查資料。
*   **輸出**: 生物多樣性策略與政策建議。

---

## 5. 用戶操作流程 (User Flow)

1.  **地點定位**: 用戶在地圖上標示營運據點與主要供應商位置。
2.  **敏感度篩選**: 系統自動比對保護區資料庫，標記高風險地點。
3.  **驅動因素盤點**: 
    *   系統自動匯入水、能源、廢棄物數據。
    *   用戶輸入土地利用變更情形 (如 擴廠砍伐面積)。
4.  **生態調查**: 針對高風險地點，輸入物種調查結果 (或上傳環評報告)。
5.  **策略制定**: 選擇減緩措施 (如 棲地復育計畫)。
6.  **報告生成**: 產出符合 GRI 101: 2024 的生物多樣性報告。

```

---

<a id="file-docs-environment-產品碳足跡_完整文檔-md"></a>
# File: docs/Environment/產品碳足跡_完整文檔.md

```markdown
# 模組 1.2: 產品碳足跡 (Product Carbon Footprint) 完整設計文檔

> **版本**: 1.0
> **狀態**: 🚧 規劃中
> **核心哲學**: 全生命週期思維 (Life Cycle Thinking) - 從搖籃到墳墓的完整評估。

---

## 1. 模組概述 (Overview)

本模組依據 **ISO 14067:2018** 標準，協助企業計算特定產品或服務在整個生命週期中的碳排放量。這對於出口導向企業 (面對 CBAM) 或供應鏈要求 (如 Apple, Dell 供應商) 至關重要。

### 核心目標
1.  **單一產品碳足跡**: 計算每單位產品的碳排放 (kgCO2e/unit)。
2.  **熱點分析**: 識別產品生命週期中排放最高的階段 (如原料、製造或運輸)。
3.  **碳標籤申請**: 產出申請環保署碳標籤所需的驗證文件。

---

## 2. 系統架構 (System Architecture)

### 2.1 Agent 團隊

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **ProductLCAAgent** | LCA 架構師 | 定義功能單位 (Functional Unit)、系統邊界、選擇 PCR (產品類別規則)。 |
| **SupplyChainAgent** | 供應鏈探員 | 協助收集上游原料的碳排放數據 (Cradle-to-Gate)。 |
| **LCIAgent** | 衝擊評估師 | 執行生命週期盤查 (LCI) 與衝擊評估 (LCIA)。 |
| **AllocationAgent** | 分配精算師 | 處理共用製程 (如水電、廢棄物) 的排放分配問題。 |
| **LabelApplication** | 標籤申請顧問 | 準備碳標籤申請文件與查證資料。 |

### 2.2 資料結構 (Data Model)

```typescript
interface ProductCarbonFootprint {
  productId: string;
  productName: string;
  functionalUnit: string; // e.g., "1台筆記型電腦", "1kg 鋼材"
  pcrId?: string; // 依據的 PCR 編號
  
  // 生命週期階段 (Life Cycle Stages)
  stages: {
    rawMaterial: StageData; // 原料取得
    manufacturing: StageData; // 製造
    distribution: StageData; // 配送
    use: StageData; // 使用 (B2C 產品)
    disposal: StageData; // 廢棄處理
  };

  // 計算結果
  totalCarbonFootprint: number; // kgCO2e
  carbonFootprintPerUnit: number;
}
```

---

## 3. 詳細流程設計 (Step-by-Step Process)

### 3.1 PCR 選擇與邊界定義
*   **PCR (Product Category Rules)**: 系統內建環保署與國際常見 PCR 資料庫。
*   **適應性引導**:
    *   用戶輸入產品名稱 (e.g., "洗髮精")，AI 自動推薦適用的 PCR (e.g., "清潔劑類")。
    *   若無特定 PCR，AI 協助定義系統邊界 (B2B 採 Cradle-to-Gate, B2C 採 Cradle-to-Grave)。

### 3.2 生命週期盤查 (LCI) - 五大階段

#### A. 原料取得階段 (Raw Material)
*   **挑戰**: 供應商不提供係數。
*   **解決方案**:
    *   **Tier 1**: 優先使用供應商提供的原物料碳足跡。
    *   **Tier 2**: 若無，系統自動串接係數資料庫 (如 Ecoinvent, Gabi - 需授權，或公開資料庫) 進行估算。

#### B. 製造階段 (Manufacturing)
*   **重點**: **分配 (Allocation)**。
*   **情境**: 工廠同時生產 A, B, C 三種產品，總電費如何分配？
*   **AI 輔助**: 提供「產量分配」、「產值分配」或「物理量分配」建議，並自動計算。

#### C. 配送銷售階段 (Distribution)
*   **計算**: 運輸工具 x 距離 x 載重率。
*   **整合**: 自動呼叫 Google Maps API 估算運輸距離。

#### D. 使用階段 (Use) - 選填
*   **適用**: 耗能產品 (如電器、車輛)。
*   **模擬**: 設定使用情境 (e.g., 每天使用 8 小時，壽命 5 年)，計算能耗排放。

#### E. 廢棄處理階段 (Disposal)
*   **計算**: 回收率、掩埋率、焚化率之排放計算。

### 3.3 衝擊評估與熱點分析
*   **視覺化**: 產出 Sankey Diagram (桑基圖)，顯示碳流向。
*   **熱點識別**: AI 自動標註：「原料鋁錠佔總排放 60%，為首要減量熱點」。

---

## 4. UI/UX 設計重點

### 4.1 產品 BOM 表導入
*   支援 Excel / ERP 匯入產品 BOM (Bill of Materials) 表。
*   系統自動解析 BOM 表，建立原料清單樹狀圖。

### 4.2 互動式桑基圖 (Sankey Diagram)
*   用戶可點擊桑基圖的節點，鑽取 (Drill-down) 查看詳細數據與係數來源。

### 4.3 供應商協作平台
*   生成「供應商碳數據調查表」連結。
*   供應商填寫後，數據自動回流至系統 (需權限控管)。

---

## 5. 整合介面 (Integration)

*   **Input**: 引用 Module 1.1 的組織層級數據 (如電力係數、公用設施排放)。
*   **Output**: 產品碳足跡數據可匯出至 Module 1.7 (CBAM) 進行申報。

```

---

<a id="file-docs-environment-碳中和_完整文檔-md"></a>
# File: docs/Environment/碳中和_完整文檔.md

```markdown
# 模組 1.5: 碳中和 (Carbon Neutrality) 完整設計文檔

> **版本**: 1.0
> **狀態**: 🚧 規劃中
> **核心哲學**: 誠信宣告 (Integrity) - 避免漂綠 (Greenwashing)，確保留下的只有不能減的。

---

## 1. 模組概述 (Overview)

本模組依據最新的 **ISO 14068-1:2023** (取代 PAS 2060) 標準，協助企業達成並宣告碳中和。這通常是碳管理的最後一哩路。

### 核心目標
1.  **中和路徑規劃**: 定義碳中和的範圍 (主體) 與目標年。
2.  **殘餘排放抵換**: 購買高品質碳權 (Carbon Credits) 抵銷無法減量的排放。
3.  **合規宣告**: 發布符合 ISO 標準的碳中和聲明。

---

## 2. 系統架構 (System Architecture)

### 2.1 Agent 團隊

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **NeutralityPlanner** | 策略顧問 | 規劃碳中和路徑，確保符合 "減量優先" 原則。 |
| **CreditTrader** | 碳權交易員 | 建議高品質碳權組合 (避免爭議性碳權)，管理碳權憑證。 |
| **DeclarationAgent** | 宣告律師 | 撰寫碳中和管理計畫與承諾聲明書。 |

### 2.2 資料結構 (Data Model)

```typescript
interface CarbonNeutralityDeclaration {
  subject: string; // 宣告主體 (e.g., "2024年 總部大樓營運")
  period: { start: Date; end: Date };
  standard: 'ISO 14068-1';
  
  // 排放平衡表
  balance: {
    totalEmissions: number; // tCO2e (from Module 1.1)
    reductions: number; // tCO2e (from Module 1.4)
    residualEmissions: number; // 殘餘排放
    offsets: number; // 抵換量
  };

  // 碳權憑證
  credits: {
    registry: string; // e.g., Verra, Gold Standard
    serialNumber: string;
    vintage: number; // 年份
    quantity: number;
    retirementDate: Date; // 註銷日期
  }[];
}
```

---

## 3. 詳細流程設計 (Step-by-Step Process)

### 3.1 承諾與範圍 (Commitment)
*   **層級**: 組織碳中和 vs 產品碳中和。
*   **原則檢查**: AI 檢查是否符合「減量優先」原則 (即不能只買碳權不減碳)。ISO 14068-1 強調必須有實際減量計畫。

### 3.2 殘餘排放確認
*   從 Module 1.1 拉取最終排放數據。
*   扣除 Module 1.4 的實際減量成果。
*   計算出「必須抵換的量 (Residual Emissions)」。

### 3.3 碳權抵換 (Offsetting)
*   **選購建議**:
    *   AI 推薦符合 Core Carbon Principles (CCP) 的高品質碳權。
    *   避雷針功能: 警告爭議性專案 (如某些過舊的森林專案)。
*   **憑證管理**: 上傳碳權註銷證明 (Retirement Certificate)，系統自動解析並勾稽。

### 3.4 宣告文件產出
*   生成 **碳中和管理報告 (Carbon Neutrality Management Report)**。
*   內容包含：承諾、範疇、減量路徑、殘餘排放、抵換詳情。

---

## 4. UI/UX 設計重點

### 4.1 中和天平 (Neutrality Balance Scale)
*   視覺化天平動畫：左邊是「殘餘排放」，右邊是「碳權抵換」。當兩邊平衡時，天平轉為綠色並顯示 "Neutralized"。

### 4.2 碳權錢包 (Credit Wallet)
*   管理企業擁有的碳權資產，顯示來源、年份、狀態 (持有/已註銷)。

---

## 5. 整合介面 (Integration)

*   **Input**: 彙整 Module 1.1 (盤查) 與 Module 1.4 (減量) 的最終數據。
*   **Output**: 碳中和宣告將成為 Module 2 (ESG Report) 的亮點，並可用於行銷 (需注意各國綠色宣稱法規)。

```

---

<a id="file-docs-environment-碳減量_完整文檔-md"></a>
# File: docs/Environment/碳減量_完整文檔.md

```markdown
# 模組 1.4: 碳減量 (Carbon Reduction) 完整設計文檔

> **版本**: 1.0
> **狀態**: 🚧 規劃中
> **核心哲學**: 專案管理 (Project Management) - 將減碳視為可管理的工程專案。

---

## 1. 模組概述 (Overview)

本模組依據 **ISO 14064-2:2019** 標準，協助企業規劃、執行並監測具體的減碳專案。這不僅是為了達成 SBTi 目標，更是為了申請碳權 (Carbon Credits) 或符合供應鏈減量要求。

### 核心目標
1.  **專案規劃**: 設計具體的減量措施 (如設備汰換、製程優化)。
2.  **額外性分析**: 證明減量專案具有「外加性 (Additionality)」，即沒有此專案減量不會發生。
3.  **績效監測**: 追蹤實際減量成效，與基線情境 (Baseline) 進行比較。

---

## 2. 系統架構 (System Architecture)

### 2.1 Agent 團隊

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **ProjectDesigner** | 專案經理 | 協助定義專案邊界、選擇技術方案。 |
| **MethodologyExpert** | 方法學專家 | 匹配適用的減量方法學 (CDM, VCS, Gold Standard)。 |
| **BaselineModeler** | 基線分析師 | 建立基線情境 (Baseline Scenario)，推估未執行專案時的排放。 |
| **AdditionalityCheck** | 外加性檢察官 | 執行法規、財務、技術外加性分析。 |
| **PDDWriter** | PDD 寫手 | 自動撰寫專案設計文件 (Project Design Document)。 |

### 2.2 資料結構 (Data Model)

```typescript
interface ReductionProject {
  id: string;
  name: string; // e.g., "廠區鍋爐改燃氣專案"
  type: 'EnergyEfficiency' | 'RenewableEnergy' | 'ProcessImprovement';
  startDate: Date;
  
  // 基線情境
  baseline: {
    methodology: string; // e.g., "AMS-II.D."
    emissions: number; // tCO2e/year
  };

  // 專案情境
  project: {
    emissions: number; // tCO2e/year
    reduction: number; // baseline - project
  };

  // 外加性
  additionality: {
    regulatory: boolean; // 法規是否強制?
    financial: boolean; // 財務是否具吸引力?
    barrier: string; // 技術障礙?
  };
}
```

---

## 3. 詳細流程設計 (Step-by-Step Process)

### 3.1 減量機會識別
*   **AI 建議**: 根據 Module 1.1 的熱點分析，AI 自動推薦減量專案 (e.g., "您的空壓機耗電佔比高，建議評估變頻空壓機")。
*   **案例庫**: 連結產業最佳實務 (Best Practices) 資料庫。

### 3.2 方法學選擇 (Methodology Selection)
*   **挑戰**: 方法學多如牛毛 (CDM 有數百種)。
*   **AI 輔助**: 用戶輸入專案類型 (e.g., "太陽能發電")，AI 篩選適用方法學 (e.g., "AMS-I.D. Grid connected renewable electricity generation")。

### 3.3 基線與減量計算
*   **基線設定**: "如果什麼都不做，排放量是多少？"
*   **減量計算**: `減量 = 基線排放 - 專案排放 - 洩漏(Leakage)`。

### 3.4 外加性分析 (Additionality)
*   這是申請碳權最關鍵也最難的一步。
*   **引導式問答**:
    *   Q: "法律有規定一定要做這個嗎？" (法規外加性)
    *   Q: "如果不賣碳權，這個專案賺錢嗎？" (財務外加性 - 需計算 IRR)
    *   Q: "是否有技術障礙阻礙一般人執行？" (障礙分析)

### 3.5 PDD 文件產出
*   系統將上述資訊彙整，自動生成符合 ISO 14064-2 或特定碳權標準的 **PDD (Project Design Document)** 草稿。

---

## 4. UI/UX 設計重點

### 4.1 減量專案卡片 (Project Cards)
*   看板模式 (Kanban) 管理所有減量專案：`規劃中` -> `執行中` -> `監測中` -> `已完成`。
*   每張卡片顯示：預估減量 (tCO2e)、投資金額、ROI。

### 4.2 財務分析工具
*   內建簡易 IRR (內部報酬率) 計算機，幫助用戶評估專案財務可行性。

---

## 5. 整合介面 (Integration)

*   **Input**: 針對 Module 1.1 識別出的熱點進行規劃。
*   **Output**: 實際減量成果回饋至 Module 1.1 (更新次年盤查數據) 與 Module 1.3 (追蹤 SBTi 達成率)。

```

---

<a id="file-docs-environment-碳盤查_完整文檔-md"></a>
# File: docs/Environment/碳盤查_完整文檔.md

```markdown
# 模組 1.1: 碳盤查 (Carbon Inventory) 完整設計文檔

> **版本**: 2.0 (Deep Dive)
> **狀態**: 🚧 開發中
> **核心哲學**: 
> 1. **適應性引導 (Adaptive Guidance)**: 依據產業特性動態調整盤查流程。
> 2. **雙軌制 (Dual Track)**: 清晰區分 ISO 14064-1 (合規) 與 GHG Protocol (管理) 路徑。

---

## 1. 模組架構總覽 (Architecture Overview)

本模組由四個獨立但互相關聯的子模組組成。用戶在進入模組時，需先選擇「盤查標準」，系統將據此決定範疇三的執行路徑。

```mermaid
graph TD
    Start[開始: 選擇標準] --> |ISO 14064-1| PathISO[ISO 路徑]
    Start --> |GHG Protocol| PathGHG[GHG 路徑]
    
    subgraph Common[共用模組]
        M1[1.1.1 範疇一 & 二盤查]
    end
    
    PathISO --> M1
    PathGHG --> M1
    
    M1 --> Branch{路徑分歧}
    
    Branch --> |ISO| M2[1.1.2 範疇三 (ISO)]
    Branch --> |GHG| M3[1.1.3 範疇三 (GHG)]
    
    M2 --> M4[1.1.4 第三方查證]
    M3 --> End[產出 GHG 報告]
    M4 --> EndISO[產出 ISO 報告與聲明書]
```

---

## 2. 子模組 1.1.1: 範疇一 & 二盤查 (Scope 1 & 2)

**目標**: 量化組織邊界內的直接排放與能源間接排放。這是所有盤查的基礎。

### 2.1 階段流程 (Step-by-Step)

#### Step 1: 組織邊界設定 (Organizational Boundary)
*   **功能**: 決定哪些據點要算進來。
*   **Agent**: `InventoryArchitect`
*   **流程**:
    1.  **控制權法選擇**:
        *   營運控制法 (Operational Control): 最常用，有營運權就算 100%。
        *   股權比例法 (Equity Share): 依持股比例認列 (適合合資公司)。
        *   財務控制法 (Financial Control): 依財務報表合併範圍。
    2.  **據點盤點**:
        *   從 Module 0 匯入據點 (總部、工廠 A、辦事處 B)。
        *   設定每個據點的「電號」與「水號」(為自動抓取數據做準備)。

#### Step 2: 範疇一排放源鑑別 (Scope 1 Identification)
*   **功能**: 找出直接排放源。
*   **Agent**: `Scope1Agent`
*   **適應性引導 (Adaptive Logic)**:
    *   **製造業**: 顯示「固定燃燒 (鍋爐/發電機)」、「製程排放 (化學反應)」。
    *   **服務業**: 僅顯示「移動燃燒 (公務車)」、「逸散排放 (冷氣/冰箱冷媒)」。
    *   **農業**: 顯示「農牧排放 (肥料/腸胃發酵)」。
*   **互動設計 (Implicit Interaction)**:
    *   **AI 預判**: 系統根據產業自動勾選「高機率排放源」。
    *   **用戶確認**: 用戶檢視清單，取消不適用的項目，或點擊「+ 新增其他排放源」。
    *   **學習**: 若用戶新增了特殊設備，系統記錄此偏好，優化後續的係數推薦。

#### Step 3: 範疇二排放源鑑別 (Scope 2 Identification)
*   **功能**: 計算外購能源排放。
*   **Agent**: `Scope2Agent`
*   **流程**:
    1.  **外購電力**:
        *   輸入: 全年用電度數 (kWh)。
        *   係數: 自動帶入該年度能源局電力排碳係數 (e.g., 0.495 kgCO2e/kWh)。
        *   **地點基礎 (Location-based)** vs **市場基礎 (Market-based)**: 若有買綠電，需分別計算。
    2.  **外購蒸汽/熱能**: 輸入購買量 (噸/GJ)。

#### Step 4: 排放量計算與彙整
*   **Agent**: `EmissionCalculator`
*   **功能**: `活動數據 × 排放係數 × GWP = tCO2e`
*   **GWP 版本選擇**: AR4 (2007), AR5 (2013), AR6 (2021)。預設依當地法規 (台灣目前多用 AR4/AR5)。

---

## 3. 子模組 1.1.2: 範疇三盤查 (ISO 14064-1 路徑)

**目標**: 依據 ISO 14064-1:2018 規範，鑑別並量化「重大」間接排放。

### 3.1 階段流程

#### Step 1: 重大性評估 (Materiality Assessment)
*   **核心**: ISO 不要求做完所有類別，但要求「評估」並「篩選」。
*   **Agent**: `MaterialityAssessor`
*   **流程**:
    1.  **準則設定**: 定義什麼是「重大」？(e.g., 影響程度、數據可得性、利害關係人關注度)。
    2.  **評分工作坊**:
        *   列出 ISO 類別 (C1~C6)。
        *   用戶對每個子類別評分 (1-5 分)。
        *   **AI 輔助**: 根據產業特性預填分數 (e.g., 物流業的「運輸」影響程度預設 5 分)。
    3.  **產出矩陣**: 生成重大性矩陣圖，右上角為「顯著間接排放」。

#### Step 2: 邊界篩選 (Boundary Selection)
*   **功能**: 決定納入哪些類別。
*   **規則**: 必須納入矩陣中「高顯著性」的項目。
*   **排除說明**: 對於未納入的項目，Agent 協助生成合規的「排除理由」 (e.g., "排放量微小且數據不可得，不具成本效益")。

#### Step 3: 數據收集與量化
*   **Agent**: `Scope3Agent_ISO`
*   **重點**: 針對選定的 3-6 個重大類別進行精算。
*   **數據來源**:
    *   **員工通勤**: 發送問卷給員工，統計通勤方式與距離。
    *   **商務旅行**: 匯入旅行社報表或差旅費單據。

---

## 4. 子模組 1.1.3: 範疇三盤查 (GHG Protocol 路徑)

**目標**: 依據 GHG Protocol Scope 3 Standard，完整盤查 15 個類別。

### 4.1 階段流程

#### Step 1: 15 類別全面盤查
*   **核心**: 不能排除，必須逐一檢視。若無數據則用估算。
*   **Agent**: `Scope3Agent_GHG`
*   **流程**: 系統提供 15 個類別的 Wizard (精靈)。

| 類別 | 名稱 | 計算方法 (AI 引導) |
| :--- | :--- | :--- |
| C1 | 採購商品與服務 | 支出法 (採購金額 × EEIO 係數) 或 重量法。 |
| C2 | 資本財 | 設備採購金額 × EEIO 係數。 |
| C3 | 燃料與能源活動 | 依據 Scope 1&2 數據 × 上游係數。 |
| C4 | 上游運輸 | 重量 × 距離 × 運輸模式係數。 |
| C5 | 廢棄物 | 廢棄物重量 × 處理方式係數 (掩埋/焚化)。 |
| C6 | 商務旅行 | 差旅費或里程數。 |
| C7 | 員工通勤 | 人數 × 平均距離 × 交通模式分佈。 |
| ... | ... | ... |
| C15 | 投資 | (金融業專用) 被投資公司排放 × 股權比例。 |

#### Step 2: 數據品質評估 (Data Quality)
*   **功能**: 評估數據的精確度 (Tier)。
*   **分級**:
    *   **Tier 1**: 供應商直接提供的一級數據 (Primary Data)。
    *   **Tier 2**: 產業平均數據 (Secondary Data)。
    *   **Tier 3**: 經濟投入產出模型估算 (Spend-based)。
*   **產出**: 數據品質矩陣 (Data Quality Matrix)。

#### Step 3: 熱點分析 (Hotspot Analysis)
*   **功能**: 找出 15 類別中排放佔比最高的項目 (通常是 C1 採購 或 C11 產品使用)。

---

## 5. 子模組 1.1.4: 第三方查證 (Verification)

**目標**: 準備查證所需文件，確保順利通過 ISO 14064-3 查證。

### 5.1 階段流程

#### Step 1: 查證前自我檢查 (Pre-verification Check)
*   **Agent**: `ComplianceChecker`
*   **檢查點**:
    *   是否所有重大排放源都已計算？
    *   係數引用來源是否有效 (年份、適用地區)？
    *   GWP 版本是否一致？
    *   排除理由是否充分？

#### Step 2: 證據包彙整 (Evidence Pack Generation)
*   **功能**: 一鍵打包查證員要看的資料。
*   **內容**:
    *   **原始憑證**: 電費單 PDF、油單掃描檔、地磅單。
    *   **計算底稿**: 系統匯出的 Excel 詳細計算過程。
    *   **係數來源截圖**: 引用係數的佐證。
    *   **管理程序書**: 溫室氣體盤查管理程序 (系統提供範本)。

#### Step 3: 查證意見回覆 (Opinion Response)
*   **情境**: 查證員開出 NCR (不符合事項) 或 OBS (觀察事項)。
*   **Agent**: `VerificationSupport`
*   **功能**: 協助用戶撰寫「矯正預防措施單」，修正數據並重新計算。

---

## 6. UI/UX 設計細節

### 6.1 盤查導航列 (Inventory Navigator)
*   左側顯示樹狀結構：
    *   範疇一
        *   固定燃燒
        *   移動燃燒
    *   範疇二
    *   範疇三 (依選擇路徑顯示)
*   狀態燈號：🔴 未開始 🟡 進行中 🟢 已完成

### 6.2 係數選擇器 (Emission Factor Selector)
*   **痛點**: 係數庫成千上萬，用戶找不到。
*   **設計**: 
    *   **智能搜尋**: 輸入 "柴油"，顯示 "固定源-柴油" 與 "移動源-柴油"。
    *   **優先推薦**: 根據用戶所在地 (台灣)，優先顯示「環境部碳係數資料庫」。

### 6.3 數據異常警示 (Anomaly Alert)
*   當用戶輸入的數據與歷史數據或同業平均偏差 > 30% 時，跳出黃色警示卡片：
    > "⚠️ 注意：此數值顯著高於同業平均，請確認單位是否正確 (例如：度 vs 千度)？"

---

## 7. 資料結構定義 (Data Schema)

```typescript
// 排放源記錄
interface ActivityData {
  id: string;
  category: 'Scope1' | 'Scope2' | 'Scope3';
  subCategory: string; // e.g., "Stationary Combustion"
  name: string; // e.g., "一廠緊急發電機"
  
  // 活動數據
  value: number;
  unit: string; // e.g., "L", "kWh", "km"
  evidenceFiles: string[]; // 證據檔案路徑
  
  // 係數
  emissionFactor: {
    source: string; // e.g., "EPA 2023"
    value: number;
    unit: string; // e.g., "kgCO2e/L"
    gwpVersion: 'AR4' | 'AR5' | 'AR6';
  };
  
  // 計算結果
  emissions: number; // tCO2e
  
  // 標籤
  tags: string[]; // e.g., "一廠", "製程A"
}

// 重大性評估 (ISO Only)
interface MaterialityAssessment {
  category: string;
  criteria: {
    scale: number; // 規模 (1-5)
    influence: number; // 影響力 (1-5)
    risk: number; // 風險 (1-5)
  };
  totalScore: number;
  isSignificant: boolean;
  exclusionReason?: string;
}
```

```

---

<a id="file-docs-environment-碳費與cbam_完整文檔-md"></a>
# File: docs/Environment/碳費與CBAM_完整文檔.md

```markdown
# 模組 1.6 & 1.7: 碳費與 CBAM 完整設計文檔

> **版本**: 1.0
> **狀態**: 🚧 規劃中
> **核心哲學**: 財務合規 (Financial Compliance) - 將碳轉化為財務成本進行管理。

---

## 1. 模組概述 (Overview)

本文件涵蓋兩個與「碳定價」直接相關的模組：
*   **模組 1.6 碳費申報**: 針對台灣《氣候變遷因應法》的碳費徵收。
*   **模組 1.7 CBAM**: 針對歐盟《碳邊境調整機制》的出口申報。

這兩個模組直接影響企業的財務成本，準確性與合規性是首要考量。

---

## 2. 模組 1.6: 台灣碳費申報

### 2.1 核心目標
1.  **試算應繳金額**: 依據排放量與適用費率 (一般/優惠) 估算成本。
2.  **爭取優惠費率**: 規劃自主減量計畫以取得優惠費率 (如 100元/噸)。
3.  **完成申報**: 產出法定申報文件。

### 2.2 Agent 團隊
*   **FeeCalculator**: 碳費會計師，負責複雜的費率計算 (含免徵額、K值)。
*   **ReductionPlanAgent**: 自主減量計畫顧問，協助申請優惠費率。

### 2.3 流程設計
1.  **資格判定**: 檢查 Scope 1 + Scope 2 (用電) 是否超過 2.5 萬噸 (或特定行業門檻)。
2.  **自主減量計畫申請**:
    *   選擇「行業別指定目標」或「技術指引指定目標 (SBTi)」。
    *   AI 協助評估達成難度與費率優惠的 Cost-Benefit Analysis。
3.  **碳費試算**:
    *   `(排放量 - 免徵額) x 費率`
    *   考慮碳權抵扣 (國內碳權可抵扣上限、國外碳權限制)。

---

## 3. 模組 1.7: EU CBAM 申報

### 3.1 核心目標
1.  **產品判定**: 確認出口產品是否落入 CBAM 管制號列 (CN Code)。
2.  **內含排放計算**: 計算特定產品的 Embedded Emissions (Direct + Indirect)。
3.  **季度申報**: 產出符合歐盟要求的 XML 申報檔或溝通模板。

### 3.2 Agent 團隊
*   **ProductClassifier**: 海關編碼專家，判定 CN Code。
*   **EmbeddedEmission**: 內含排放精算師，處理複雜製程的排放分配 (Simple/Complex Goods)。
*   **CBAMReporter**: 申報代理人，生成合規報告。

### 3.3 流程設計
1.  **CN Code 掃描**: 匯入出口報單，系統自動比對 CBAM 管制清單 (水泥、鋼鐵、鋁、化肥、電力、氫)。
2.  **數據收集 (安裝層級)**:
    *   不同於組織盤查，CBAM 需要「安裝 (Installation)」層級的數據。
    *   AI 引導將組織排放數據「分配 (Allocate)」到特定生產線。
3.  **前驅物 (Precursor) 追溯**:
    *   若產品包含其他 CBAM 管制產品 (如螺絲用到鋼線)，需追溯前驅物的排放。
    *   若無數據，系統提供歐盟預設值 (Default Values) 暫代 (需注意期限)。
4.  **報告產出**: 生成 CBAM Communication Template (Excel) 或 XML 檔。

---

## 4. UI/UX 設計重點

### 4.1 碳成本儀表板 (Carbon Cost Dashboard)
*   整合顯示「台灣碳費」與「歐盟 CBAM 憑證成本」。
*   **情境分析**: 拉動 Bar Chart 模擬「如果碳價漲到 3000 元」或「如果取得優惠費率」的財務衝擊。

### 4.2 產品護照 (Product Passport) 視圖
*   針對 CBAM，以「產品」為中心，顯示其 CN Code、製程路徑、內含排放量。

---

## 5. 整合介面 (Integration)

*   **Input**:
    *   Module 1.1 (組織排放) -> 用於碳費。
    *   Module 1.2 (產品碳足跡) -> 用於 CBAM (但計算邏輯略有不同，需轉換)。
*   **Output**: 財務成本數據輸出至 Module 2 (ESG Report) 的經濟績效章節 (GRI 201)。

```

---

<a id="file-docs-environment-能源管理_完整文檔-md"></a>
# File: docs/Environment/能源管理_完整文檔.md

```markdown
# M2.16 能源管理模組 (GRI 103) - 完整文檔

> **設計原則**: 本模組以產出符合 **GRI 103: Energy 2025** 標準的完整報告為最終目的。即使企業目前數據不全，系統仍需提供完整的架構，引導企業逐步完善。
> **版本更新**: 本文檔已從 GRI 302: Energy 2016 更新為 **GRI 103: Energy 2025**。

## 1. 模組概述

*   **目標報告**: 能源管理績效報告 (Energy Management Report)
*   **適用標準**: **GRI 103: Energy 2025**
*   **關聯標準**: GRI 102: Climate Change 2025 (溫室氣體), ISO 50001 (能源管理系統)
*   **主要產出**: 
    1.  能源盤查數據表 (Energy Inventory)
    2.  能源績效指標 (Energy KPIs)
    3.  GRI 103 合規報告文本

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。系統產出的報告必須包含以下所有章節與細項。

### 2.1 能源政策與承諾 (GRI 103-1)
> **要求**: 描述組織的能源政策、承諾以及如何將這些承諾融入組織策略。

*   **能源管理政策**: 描述組織對能源使用、效率提升與再生能源轉型的承諾。
*   **政策融入**: 說明能源政策如何整合至整體商業策略與營運流程。
*   **管理邊界**: 說明數據涵蓋的營運據點、子公司與設施。
*   **責任歸屬**: 說明負責能源管理的單位與職責 (如能源管理委員會)。
*   **目標與標的**: 設定的短期與長期能源目標 (例如：2030 年再生能源佔比 50%)。

### 2.2 組織內部的能源消耗與自產 (GRI 103-2)
> **要求**: 報告總能源消耗量，並詳細區分燃料、外購能源及自產再生能源。

#### 2.2.1 燃料消耗 (Fuel Consumption) (103-2-a)
*   **不可再生燃料 (Non-renewable fuel)**:
    *   煤炭 (Coal): [數值] GJ
    *   天然氣 (Natural Gas): [數值] GJ
    *   柴油/汽油 (Diesel/Gasoline): [數值] GJ
    *   其他 (Others): [數值] GJ
    *   **小計**: [數值] GJ
*   **再生燃料 (Renewable fuel)**:
    *   生質燃料 (Biofuel): [數值] GJ
    *   氫能 (Hydrogen, 若為綠氫): [數值] GJ
    *   **小計**: [數值] GJ
*   **細分數據**: 依據主要活動 (如製造、運輸、辦公) 列出前五大燃料消耗來源 (103-2-a-ii)。

#### 2.2.2 外購能源 (Purchased Energy) (103-2-b)
*   **外購電力 (Electricity purchased)**:
    *   再生來源: [數值] GJ
    *   非再生來源: [數值] GJ
*   **外購供熱 (Heating purchased)**: [數值] GJ
*   **外購冷卻 (Cooling purchased)**: [數值] GJ
*   **外購蒸汽 (Steam purchased)**: [數值] GJ

#### 2.2.3 自產再生能源 (Self-generated Renewable Energy) (103-2-c)
*   **自產再生電力**: [數值] GJ (如屋頂太陽能)
*   **自產再生供熱/冷卻/蒸汽**: [數值] GJ
*   **消耗用途**: 說明自產能源用於哪些活動。

#### 2.2.4 出售能源 (Energy Sold) (103-2-d)
*   **出售電力/供熱/冷卻/蒸汽**: [數值] GJ
*   **來源區分**: 說明出售的能源來自再生或非再生來源。

#### 2.2.5 總能源消耗量 (Total Energy Consumption)
*   **計算公式**: 燃料消耗 + 外購能源 + 自產再生能源消耗 - 出售能源
*   **總計**: [數值] GJ

#### 2.2.6 數據說明 (Data Standards) (103-2-f)
*   **轉換係數來源**: 說明使用的熱值轉換係數 (如 IPCC, 能源局)。
*   **計算方法**: 說明數據彙整方式 (如電費單、流量計)。
*   **標準與假設**: 說明使用的標準、方法學、假設及/或計算工具。
*   **合約工具**: 若有使用合約工具 (如綠電憑證) 揭露能耗，需說明其品質標準 (103-2-e)。

### 2.3 上下游能源消耗 (GRI 103-3)
> **要求**: 報告價值鏈上下游的能源消耗 (Scope 3 相關)。

*   **上游範疇 (Upstream)**:
    *   購買的商品與服務: [數值] GJ
    *   上游運輸與配送: [數值] GJ
    *   商務旅行: [數值] GJ
    *   員工通勤: [數值] GJ
*   **下游範疇 (Downstream)**:
    *   下游運輸與配送: [數值] GJ
    *   售出產品的使用: [數值] GJ (如電子產品耗電)
*   **數據說明**:
    *   **標準與方法學**: 說明使用的標準、方法學、假設及/或計算工具。
    *   **數據來源**: 說明引用之數據庫 (如 Ecoinvent)。

### 2.4 能源密集度 (GRI 103-4)
> **要求**: 計算每單位組織特定度量標準的能源消耗量。

*   **能源密集度數值**: [數值] (如 GJ/百萬元營收 或 GJ/產品產量)
*   **分母 (Denominator)**: 說明選用的分母 (如 營收、產量、樓地板面積、全職員工數)。
*   **分子 (Numerator)**: 說明包含的能源種類 (通常為組織內部總能源消耗)。
*   **涵蓋範疇**: 說明包含的能源類型 (燃料、電力、供熱、製冷、蒸汽或全部)。

### 2.5 減少能源消耗 (GRI 103-5)
> **要求**: 報告因節能減碳措施而減少的能源消耗量。

*   **節能專案清單**:
    *   **專案 A**: [名稱] (如 LED 燈具更換)
        *   減少量: [數值] GJ
        *   能源種類: [電力/燃料]
        *   計算基準: [基準年或基線情境]
    *   **專案 B**: [名稱] (如 製程優化)
        *   減少量: [數值] GJ
*   **總減少量**: [數值] GJ
*   **數據說明**:
    *   **標準與方法學**: 說明使用的標準、方法學、假設及/或計算工具。
    *   **排除事項**: 應排除因產能下降或外包所導致的減量。

---

## 3. 數據結構設計 (Data Structure)

為了自動生成上述報告，系統需要收集以下結構化數據。

```typescript
// 能源類型列舉
type EnergyType = 
  | 'coal' | 'natural_gas' | 'diesel' | 'gasoline' // 非再生燃料
  | 'biofuel' | 'biomass' | 'green_hydrogen'       // 再生燃料
  | 'electricity' | 'heating' | 'cooling' | 'steam'; // 外購能源

// 能源記錄
interface EnergyRecord {
  id: string;
  period: string; // e.g., "2024-Q1"
  type: EnergyType;
  amount: number; // 原始數值
  unit: string;   // e.g., "kWh", "L", "m3", "kg"
  conversionFactor: number; // 轉換為 GJ 的係數
  source: string; // e.g., "電費單", "流量計"
  isRenewable: boolean;
}

// 節能專案
interface EnergyReductionProject {
  id: string;
  name: string;
  description: string;
  type: 'efficiency' | 'process' | 'behavior';
  reductionAmount: number; // GJ
  energyType: EnergyType;
  baseYear: string;
  methodology: string;
}

// 產品節能
interface ProductEfficiency {
  id: string;
  productName: string;
  improvementDescription: string;
  customerEnergySaved: number; // GJ
  calculationBasis: string;
}

// 能源管理模組總表
interface EnergyManagementModule {
  companyId: string;
  reportingYear: number;
  
  // GRI 302-1
  internalConsumption: {
    records: EnergyRecord[];
    totalRenewableGJ: number;
    totalNonRenewableGJ: number;
    totalElectricityGJ: number;
    totalHeatingCoolingSteamGJ: number;
    totalSoldGJ: number;
    totalConsumptionGJ: number;
  };

  // GRI 302-2
  externalConsumption: {
    upstreamGJ: number;
    downstreamGJ: number;
    categories: Record<string, number>; // Category 1-15
    methodology: string;
  };

  // GRI 302-3
  intensity: {
    numeratorGJ: number;
    denominatorValue: number;
    denominatorUnit: string; // e.g., "M USD Revenue"
    ratio: number;
  };

  // GRI 302-4
  reductions: {
    projects: EnergyReductionProject[];
    totalReductionGJ: number;
  };

  // GRI 302-5
  productRequirements: {
    products: ProductEfficiency[];
  };
}
```

---

## 4. Agent 架構與職責 (Agent Architecture)

本模組由一組專門的 Agent 協作完成資料收集、計算與報告撰寫。

### 4.1 EnergyDataCollector (數據收集員)
*   **職責**: 負責填寫 `EnergyRecord`。
*   **功能**:
    *   解析電費單 (PDF/Image) 自動提取度數。
    *   引導用戶輸入燃料使用量。
    *   自動查找並建議熱值轉換係數 (GJ conversion factors)。
    *   **對應 GRI**: 302-1

### 4.2 ValueChainEnergyAnalyst (價值鏈分析師)
*   **職責**: 估算組織外部能源消耗。
*   **功能**:
    *   基於採購支出 (Spend-based) 估算上游能源消耗。
    *   基於銷售產品生命週期 (LCA) 數據估算下游能耗。
    *   **對應 GRI**: 302-2

### 4.3 EfficiencyConsultant (效能顧問)
*   **職責**: 計算密集度與追蹤節能成效。
*   **功能**:
    *   從 Project Nexus 獲取營收或產量數據，計算能源密集度 (302-3)。
    *   協助用戶定義節能專案的基線 (Baseline)，計算減量效益 (302-4)。
    *   分析產品規格差異，估算客戶端節能效益 (302-5)。

### 4.4 EnergyReportGenerator (報告生成器)
*   **職責**: 彙整所有數據，生成最終報告文本。
*   **功能**:
    *   將數據轉換為文字描述 (Natural Language Generation)。
    *   生成符合 GRI 要求的數據表格。
    *   檢查是否有遺漏的必要揭露項 (Compliance Check)。

---

## 5. 用戶操作流程 (User Flow)

1.  **數據導入期**:
    *   用戶上傳電費單/燃料單 -> `EnergyDataCollector` 解析並建立清冊。
    *   用戶確認轉換係數 (系統預設提供)。

2.  **績效計算期**:
    *   系統自動計算總能耗 (302-1) 與密集度 (302-3)。
    *   用戶輸入/確認節能專案與成效 (302-4)。

3.  **價值鏈評估期 (進階)**:
    *   `ValueChainEnergyAnalyst` 根據採購支出與銷售數據進行估算 (302-2, 302-5)。

4.  **報告生成期**:
    *   `EnergyReportGenerator` 產出初稿。
    *   用戶審閱並微調文字。
    *   導出 PDF 或整合至 ESG 總報告。

```

---

<a id="file-docs-governance-公司治理_完整文檔-md"></a>
# File: docs/Governance/公司治理_完整文檔.md

```markdown
# M2.9 公司治理模組 (Corporate Governance) - 完整文檔

> **設計原則**: 本模組整合 **GRI 2 (一般揭露 - 治理)**、**GRI 205 (反貪腐)** 與 **GRI 206 (反競爭行為)**，旨在展現企業的治理透明度、誠信經營承諾與風險監督機制。

## 1. 模組概述

*   **目標報告**: 公司治理與誠信經營報告 (Corporate Governance & Integrity Report)
*   **適用標準**: 
    *   GRI 2: General Disclosures (2-9 to 2-21)
    *   GRI 205: Anti-corruption 2016
    *   GRI 206: Anti-competitive Behavior 2016
*   **關聯標準**: OECD 公司治理原則, TWSE 公司治理評鑑
*   **主要產出**: 
    1.  治理架構圖與董事會組成表 (Governance Structure)
    2.  誠信經營與反貪腐報告 (Integrity & Anti-corruption Report)
    3.  薪酬政策揭露 (Remuneration Report)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 治理架構與組成 (GRI 2-9 ~ 2-18)
> **要求**: 詳細揭露最高治理單位 (董事會) 的組成、職責與運作。

*   **治理架構 (2-9)**:
    *   描述治理架構 (如 董事會、審計委員會、薪酬委員會)。
    *   最高治理單位成員名單:
        *   姓名、性別、任期。
        *   身分: [執行/非執行/獨立] 董事。
        *   背景: (如 財務、法律、產業專家)。
        *   利害關係人代表: (如 員工代表)。
*   **提名與遴選 (2-10)**: 描述提名與遴選最高治理單位成員的標準與流程 (考量多元化、獨立性)。
*   **主席 (2-11)**: 最高治理單位主席是否為高階管理人員 (如 CEO)? [是/否]
*   **監督角色 (2-12/2-13/2-14)**:
    *   董事會在監督衝擊管理 (Impact Management) 的角色。
    *   授權高階管理階層管理的具體職責。
    *   審閱永續報告的流程。
*   **利益衝突 (2-15)**: 揭露利益衝突的防範機制與揭露情形。
*   **績效評估 (2-18)**: 描述評估最高治理單位績效的流程與結果。

### 2.2 薪酬政策 (GRI 2-19 ~ 2-21)
> **要求**: 揭露薪酬與績效的連結，以及薪酬倍數。

*   **薪酬政策 (2-19)**:
    *   描述董事與高階主管的薪酬政策。
    *   薪酬如何與永續績效指標 (ESG KPIs) 連結。
*   **決定程序 (2-20)**: 決定薪酬的流程 (如 薪酬委員會運作、外部顧問諮詢)。
*   **年度總薪酬比率 (2-21)**:
    *   組織內薪酬最高者的年度總薪酬 / 全體員工年度總薪酬中位數。
    *   薪酬最高者年度總薪酬增加百分比 / 全體員工年度總薪酬中位數增加百分比。

### 2.3 反貪腐 (GRI 205)
> **要求**: 展現對貪腐零容忍的態度與具體行動。

*   **風險評估 (205-1)**:
    *   已進行貪腐風險評估的營運據點數: [數值]
    *   評估覆蓋率: [數值] %
    *   識別出的重大風險: (如 採購回扣、政治獻金)。
*   **溝通與訓練 (205-2)**:
    *   已接收反貪腐政策溝通的商業夥伴: [數值] 家
    *   已接受反貪腐訓練的員工: [數值] 人
    *   **訓練覆蓋率**: [數值] % (按職級細分: 董事、主管、員工)。
*   **貪腐事件 (205-3)**:
    *   經確認的貪腐事件總數: [數值]
    *   因此被解僱或懲處的員工數: [數值]
    *   因此終止合約的商業夥伴數: [數值]
    *   針對組織的貪腐相關法律訴訟: [數值]

### 2.4 反競爭行為 (GRI 206)
> **要求**: 揭露遵守公平競爭法規的情形。

*   **法律訴訟 (206-1)**:
    *   報告期間內，針對反競爭行為、反托拉斯和壟斷行為的法律訴訟總數: [數值]
    *   訴訟狀態: (如 調查中、已結案)。
    *   裁罰結果: (如 罰款金額、改正措施)。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 董事會成員
interface BoardMember {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  type: 'Executive' | 'Non-Executive' | 'Independent';
  tenureStart: string;
  expertise: string[]; // e.g., ['Finance', 'ESG', 'Legal']
  committeeMemberships: string[]; // e.g., ['Audit', 'Remuneration']
  attendanceRate: number;
}

// 薪酬數據 (用於 GRI 2-21)
interface RemunerationData {
  year: number;
  highestPaidIndividualTotal: number;
  medianEmployeeTotal: number;
  ratio: number; // 自動計算
  highestPaidIncreaseRate: number;
  medianEmployeeIncreaseRate: number;
  increaseRatio: number; // 自動計算
}

// 合規事件 (反貪腐/反競爭)
interface ComplianceIncident {
  id: string;
  date: string;
  category: 'Corruption' | 'AntiCompetitive';
  description: string;
  status: 'UnderInvestigation' | 'Closed';
  outcome: 'Fine' | 'Warning' | 'Dismissal' | 'ContractTermination';
  fineAmount?: number;
  correctiveAction: string;
}

// 訓練記錄 (擴充自 M2.5, 針對反貪腐)
interface EthicsTraining {
  id: string;
  courseName: string;
  targetAudience: 'GovernanceBody' | 'Employees' | 'BusinessPartners';
  completionCount: number;
  coverageRate: number;
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 董事會秘書 (GovernanceSecretary)
*   **職責**: 
    *   維護董事會成員資料庫。
    *   記錄董事會會議出席率與決議事項 (特別是 ESG 相關)。
    *   計算薪酬比率 (GRI 2-21)。
*   **輸入**: 公司年報、董事會會議紀錄、薪酬報告。
*   **輸出**: 治理架構表、薪酬揭露報告。

### 4.2 道德合規官 (EthicsOfficer)
*   **職責**: 
    *   追蹤反貪腐政策的簽署與溝通狀況。
    *   統計反貪腐訓練的覆蓋率 (GRI 205-2)。
    *   管理舉報渠道 (Whistleblowing Channel) 與貪腐事件調查。
*   **輸入**: 訓練平台數據、舉報系統。
*   **輸出**: 誠信經營績效報告。

### 4.3 法務顧問 (LegalAdvisor)
*   **職責**: 
    *   監控反托拉斯與公平競爭法規遵循狀況。
    *   記錄並更新相關法律訴訟的進度 (GRI 206-1)。
    *   審閱利益衝突揭露聲明。
*   **輸入**: 法務案件管理系統、法院判決書。
*   **輸出**: 法規遵循報告。

---

## 5. 用戶操作流程 (User Flow)

1.  **架構設定**: 用戶輸入董事會成員名單與委員會設置。
2.  **薪酬計算**: 輸入最高薪酬者與員工中位數數據，系統自動計算比率。
3.  **風險盤點**: 針對各營運據點進行貪腐風險評估勾選。
4.  **訓練追蹤**: 匯入反貪腐課程受訓名單 (含供應商溝通記錄)。
5.  **事件登錄**: 記錄貪腐或反競爭相關的法律案件與處理結果。
6.  **報告生成**: 系統彙整治理數據與合規績效，產出公司治理報告。

```

---

<a id="file-docs-governance-專案管理_完整文檔-md"></a>
# File: docs/Governance/專案管理_完整文檔.md

```markdown
# 模組 0: 專案管理 (Project Nexus) - 完整技術文檔

> **版本**: 2.0 (Enhanced Memory Edition)
> **狀態**: 已實作 (Implemented)
> **最後更新**: 2025-11-28

---

## 1. 模組概述

**Project Nexus (專案管理中心)** 是 NetZeroPath 平台的核心神經中樞。它不僅負責管理企業的基本文檔定義 **NetZeroPath** 平台中「專案管理 (Project Management)」模組的功能規格、流程邏輯與 Agent 協作模式。組的關鍵活動與里程碑，確保使用者在漫長的永續轉型旅程中，能隨時掌握全局。

### 核心目標
1.  **單一真實來源 (Single Source of Truth)**: 確保所有模組 (碳管理、TCFD、ESG) 使用同一套公司基本資料。
2.  **全域上下文管理 (Global Context)**: 管理「當前活躍專案 (Active Project)」，讓使用者切換模組時無需重複選擇。
3.  **企業永續履歷 (Sustainability Resume)**: 自動記錄並視覺化企業的每一個永續里程碑。

---

## 2. 核心功能

### NetZeroPath 專案管理模組 (Project Management)
- **多專案支援**: 可建立並管理多個客戶/子公司的專案。
- **AI 輔助建立**: 整合 `AIWebsiteAnalyzer`，自動從官網提取產業、產品與 ESG 資訊。
- **資料完整度評分**: 自動計算資料填寫完整度，並給予品質分級 (High/Medium/Low)。
- **產業分類**: 內建 SASB 77 產業分類標準。

### 2.2 專案記憶 (Project Memory) [NEW]
- **集中式活動日誌**: 記錄跨模組的關鍵操作 (e.g., "完成範疇一盤查", "發布 2024 ESG 報告")。
- **模組摘要卡片**: 在專案首頁即時顯示各模組的關鍵指標 (KPIs)。
- **動態時間軸**: 以時間序呈現企業的永續旅程，提供直觀的視覺反饋。

---

## 3. 系統架構

### 3.1 資料模型 (Data Models)

#### 企業輪廓 (`EnhancedCompanyProfile`)
位於 `extracted_content/types/CompanyProfile.ts`
```typescript
interface EnhancedCompanyProfile {
    id: string;
    companyName: string;
    sasbSector: string;      // SASB 產業部門
    sasbIndustry: string;    // SASB 行業
    revenueRange: string;    // 營收級距
    employeeRange: string;   // 員工級距
    orgType: 'single' | 'group' | 'holding'; // 組織類型
    
    // 營運特徵
    energyProfile: { ... };  // 能源使用特性
    esgStatus: { ... };      // ESG 現況 (報告書、碳盤查、淨零目標)
    
    // 系統欄位
    isActive: boolean;       // 是否為當前操作專案
    dataQuality: 'low' | 'medium' | 'high';
    profileCompleteness: number; // 0-100%
}
```

#### 專案記憶 (`ProjectMemory`)
位於 `extracted_content/types/ProjectMemory.ts`
```typescript
interface ProjectMemory {
    companyId: string;
    activities: ActivityLogItem[]; // 活動列表
    summaries: {                   // 模組摘要快照
        carbon?: { totalEmissions: string; ... };
        esg?: { reportProgress: number; ... };
        tcfd?: { topRisks: string[]; ... };
        learning?: { completedUnits: number; ... };
    };
    lastUpdated: Date;
}

interface ActivityLogItem {
    id: string;
    moduleId: 'CARBON_MGMT' | 'ESG_REPORT' | 'TCFD_S2' | ...;
    timestamp: Date;
    title: string;       // e.g., "完成範疇一盤查"
    description: string; // e.g., "排放量: 1,200 tCO2e"
    tags: string[];      // e.g., ["ghg", "milestone"]
    importance: 'low' | 'medium' | 'high';
}
```

### 3.2 服務層 (Services)

#### `EnhancedCompanyProfileService`
- 負責 Profile 的 CRUD 操作。
- 管理 `ActiveProfile` 狀態切換。
- 計算資料完整度與品質分數。
- 儲存機制: 目前使用 `localStorage` (Key: `carbonpath_company_profiles`)，未來可遷移至 Firebase Firestore。

#### `ProjectMemoryService` [NEW]
- **`logActivity(companyId, activity)`**: 記錄新的活動。會自動加入時間戳記並推入佇列最前端。
- **`updateSummary(companyId, module, data)`**: 更新特定模組的摘要資訊 (Snapshot)。
- **`getActivities(companyId, filter)`**: 獲取活動列表，支援依模組或重要性過濾。
- 儲存機制: `localStorage` (Key: `carbonpath_project_memory_{companyId}`)。

---

## 4. UI 元件設計

### 4.1 專案管理主控台 (`ProfileManager.tsx`)
- **視圖模式**: 列表 (List) / 建立 (Create) / 編輯 (Edit) / 檢視 (View)。
- **統計儀表板**: 顯示總專案數、平均完整度、高品質專案數。
- **整合**: 在「檢視」模式中整合了 Timeline 與 Summary Cards。

### 4.2 動態時間軸 (`ProjectTimeline.tsx`) [NEW]
- **視覺設計**: 使用垂直時間軸設計，依日期分組。
- **圖示系統**: 整合 `lucide-react`，根據模組類型顯示不同圖示與顏色。
    - 碳管理: 綠色 BarChart
    - ESG 報告: 藍色 FileText
    - TCFD: 琥珀色 AlertTriangle
    - AI 教學: 紫色 GraduationCap
- **互動**: 支援點擊活動跳轉至對應模組 (未來功能)。

### 4.3 模組摘要卡片 (`ModuleSummaryCards.tsx`) [NEW]
- **設計**: 4 張並排的資訊卡片 (Grid Layout)。
- **內容**:
    1.  **碳管理**: 總排放量、最後盤查日期。
    2.  **ESG 報告**: 報告完成度 (進度條)、重大議題數量。
    3.  **TCFD**: 高風險項目數、情境模擬次數。
    4.  **AI 學習**: 已完成單元、當前等級。

---

## 5. 整合指南 (Integration Guide)

其他模組開發者應如何與 Project Nexus 互動？

### 1. 獲取當前專案
```typescript
import { EnhancedCompanyProfileService } from '../services/EnhancedCompanyProfileService';

const activeProfile = EnhancedCompanyProfileService.getActiveProfile();
if (!activeProfile) {
    // 提示用戶先選擇專案
}
```

### 2. 記錄關鍵活動 (Log Activity)
當用戶完成重要步驟時 (例如：完成風險評估)，請呼叫：
```typescript
import { ProjectMemoryService } from '../services/ProjectMemoryService';

ProjectMemoryService.logActivity(activeProfile.id, {
    moduleId: 'TCFD_S2',
    title: '完成氣候風險評估',
    description: '已識別 5 項高優先級風險與 3 項機會',
    tags: ['risk', 'assessment', 'milestone'],
    importance: 'high'
});
```

### 3. 更新模組摘要 (Update Summary)
當模組的核心數據改變時 (例如：重新計算了碳排)，請呼叫：
```typescript
ProjectMemoryService.updateSummary(activeProfile.id, 'carbon', {
    totalEmissions: '1,250.5 tCO2e',
    lastInventoryDate: new Date()
});
```

---

## 6. 未來規劃

- [ ] **Firebase Sync**: 將 `localStorage` 資料同步至 Firestore，支援跨裝置協作。
- [ ] **活動跳轉**: 點擊 Timeline 上的活動可直接跳轉至該模組的特定步驟。
- [ ] **AI 洞察**: 讓 `GlobalConsultantAgent` 分析 Project Memory，提供跨模組的策略建議 (e.g., "您已完成碳盤查，建議接著進行 TCFD 轉型風險評估")。

```

---

<a id="file-docs-governance-經濟績效與稅務_完整文檔-md"></a>
# File: docs/Governance/經濟績效與稅務_完整文檔.md

```markdown
# M2.15 經濟績效與稅務模組 (Economic & Tax) - 完整文檔

> **設計原則**: 本模組整合 **GRI 201 (經濟績效)**、**GRI 202 (市場表現)**、**GRI 203 (間接經濟衝擊)** 與 **GRI 207 (稅務)**，旨在展現企業對利害關係人的經濟價值分配、對當地的經濟貢獻以及負責任的稅務治理。

## 1. 模組概述

*   **目標報告**: 經濟影響與稅務治理報告 (Economic Impact & Tax Governance Report)
*   **適用標準**: GRI 201, 202, 203, 207
*   **關聯標準**: OECD 稅基侵蝕與利潤移轉 (BEPS) 行動計畫
*   **主要產出**: 
    1.  直接經濟價值分配表 (Economic Value Distributed)
    2.  國別稅務報告 (Country-by-Country Reporting, CbCR)
    3.  氣候財務衝擊分析 (Climate Financial Impact)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 直接經濟價值 (GRI 201-1 / 201-4)
> **要求**: 揭露組織產生與分配的經濟價值，展現對各利害關係人的貢獻。

*   **直接經濟價值產生 (Generated)**:
    *   營收 (Revenues): [數值]
*   **直接經濟價值分配 (Distributed)**:
    *   營運成本 (Operating costs): [數值] (支付給供應商)
    *   員工薪資與福利 (Employee wages and benefits): [數值]
    *   支付給出資者的款項 (Payments to providers of capital): [數值] (如 股利、利息)
    *   支付給政府的款項 (Payments to government): [數值] (如 稅款)
    *   社區投資 (Community investments): [數值] (如 捐贈)
*   **保留的經濟價值 (Retained)**: [數值]
*   **政府補助 (201-4)**:
    *   收到的財務補助總額: [數值]
    *   政府持股比例: [數值] %

### 2.2 氣候財務衝擊與退休計畫 (GRI 201-2 / 201-3)
> **要求**: 連結 TCFD，揭露氣候變遷的財務風險與退休金義務。

*   **氣候財務衝擊 (201-2)**:
    *   風險類型: (如 碳稅增加、極端天氣損失)
    *   財務影響估算: [數值]
    *   管理成本: [數值]
*   **退休計畫義務 (201-3)**:
    *   確定給付制 (Defined Benefit) 的負債估算值: [數值]
    *   提撥率與覆蓋率: [數值] %

### 2.3 市場表現與在地貢獻 (GRI 202)
> **要求**: 揭露薪資水準與在地僱用情形，展現對當地經濟的支持。

*   **基層人員薪資比率 (202-1)**:
    *   重要營運據點: [地點名稱]
    *   標準基層薪資 / 當地最低薪資: [比率] (如 1.2 倍)
    *   按性別區分: 男 [比率], 女 [比率]
*   **在地高階主管比例 (202-2)**:
    *   「高階管理階層」定義: (如 副總級以上)
    *   「當地」定義: (如 國籍或長期居住)
    *   從當地僱用的比例: [數值] %

### 2.4 間接經濟衝擊 (GRI 203)
> **要求**: 描述基礎設施投資與其他間接影響。

*   **基礎設施投資 (203-1)**:
    *   投資項目: (如 道路、水處理廠、學校)
    *   投資金額: [數值]
    *   影響類型: (如 改善當地交通、提升教育水準)
*   **重大間接衝擊 (203-2)**:
    *   正向衝擊: (如 創造供應鏈就業機會)
    *   負向衝擊: (如 房價上漲、交通擁堵)

### 2.5 稅務治理 (GRI 207)
> **要求**: 揭露稅務策略、治理機制與國別報告。

*   **稅務策略 (207-1)**: 描述稅務規劃原則 (如 不使用避稅天堂)。
*   **稅務治理 (207-2)**: 負責稅務的治理單位與風險管理流程。
*   **國別報告 (207-4)**: (針對跨國企業)
    *   **國家/地區 A**:
        *   員工人數: [數值]
        *   有形資產: [數值]
        *   營收 (第三方/集團內): [數值]
        *   稅前損益: [數值]
        *   已繳所得稅: [數值]

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 經濟價值分配表
interface EconomicValue {
  year: number;
  generated: {
    revenue: number;
  };
  distributed: {
    operatingCosts: number;
    employeeWages: number;
    paymentsToCapital: number;
    paymentsToGovernment: number; // Tax
    communityInvestments: number;
  };
  retained: number; // Calculated
}

// 國別稅務報告 (CbCR)
interface CountryTaxReport {
  countryCode: string; // ISO 3166
  employeeCount: number;
  tangibleAssets: number;
  revenue: {
    thirdParty: number;
    interCompany: number;
  };
  profitBeforeTax: number;
  taxPaid: number;
  taxAccrued: number;
  mainActivities: string[]; // e.g., ['Manufacturing', 'Sales']
}

// 薪資比率 (GRI 202)
interface WageRatio {
  siteId: string;
  localMinimumWage: number;
  entryLevelWage: {
    male: number;
    female: number;
  };
  ratio: {
    male: number;
    female: number;
  };
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 財務數據分析師 (FinancialAnalyst)
*   **職責**: 
    *   連接 ERP 財務模組。
    *   生成「直接經濟價值分配表」。
    *   計算退休金義務覆蓋率。
*   **輸入**: 財務報表 (損益表、資產負債表)。
*   **輸出**: 經濟績效數據 (GRI 201)。

### 4.2 稅務合規專家 (TaxComplianceSpecialist)
*   **職責**: 
    *   彙整各國子公司稅務申報資料。
    *   生成符合 BEPS 要求的「國別報告 (CbCR)」。
    *   撰寫稅務治理與風險管理策略。
*   **輸入**: 稅務申報書、移轉訂價報告。
*   **輸出**: 稅務治理報告 (GRI 207)。

### 4.3 社會經濟影響評估員 (SocioEconomicAssessor)
*   **職責**: 
    *   分析薪資數據與當地最低薪資的差距 (GRI 202)。
    *   評估基礎設施投資的社會效益 (SROI)。
    *   識別間接經濟衝擊。
*   **輸入**: HR 薪資數據、CSR 專案報告。
*   **輸出**: 市場表現與間接衝擊報告 (GRI 202/203)。

---

## 5. 用戶操作流程 (User Flow)

1.  **財務整合**: 系統匯入年度財務報表，自動對應至 GRI 201 類別 (如 營收、成本、稅金)。
2.  **稅務填報**: 針對跨國營運據點，輸入各國營收、獲利與稅額 (或匯入 CbCR 檔案)。
3.  **薪資分析**: 輸入各據點基層人員起薪與當地法定最低薪資，系統計算比率。
4.  **衝擊描述**: 針對基礎設施投資 (如 捐建圖書館)，描述其社會效益。
5.  **報告生成**: 產出包含經濟價值分配圖與國別稅務表的完整報告。

```

---

<a id="file-docs-governance-風險管理_完整文檔-md"></a>
# File: docs/Governance/風險管理_完整文檔.md

```markdown
# 模組 M2.10: 風險管理 (Risk Management)

> **核心目標**: 建立全公司層級的風險管理架構 (ERM)，識別、評估並應對可能影響企業永續發展的各類風險（營運、財務、合規、聲譽等），並符合 GRI 2-12 與 2-25 的揭露要求。

---

## 1. 模組概覽 (Overview)

本模組不同於 TCFD (M4) 專注於「氣候變遷」風險，而是涵蓋更廣泛的**企業風險管理 (Enterprise Risk Management, ERM)**。它協助企業建立「三道防線」架構，確保風險管理流程的有效性，並將 ESG 風險整合至傳統風險管理體系中。

### 適用標準
*   **GRI 2-12**: 最高治理單位在監督影響方面的角色 (Role of highest governance body in overseeing the management of impacts)
*   **GRI 2-25**: 補救負面衝擊的程序 (Processes to remediate negative impacts)
*   **ISO 31000**: 風險管理指引
*   **COSO ERM**: 企業風險管理整合架構

### 與 TCFD 的區別
| 特性 | 風險管理模組 (M2.10) | TCFD 模組 (M4) |
| :--- | :--- | :--- |
| **範疇** | 全公司風險 (營運/財務/資安/合規/ESG) | 氣候變遷相關風險 (實體/轉型) |
| **重點** | 風險治理架構、三道防線、風險文化 | 財務衝擊量化、情境分析 |
| **輸出** | 風險管理章節、風險地圖 (Heatmap) | TCFD 報告書、氣候風險矩陣 |

---

## 2. 核心概念與架構

### 2.1 三道防線 (Three Lines of Defense)
本模組協助企業定義並落實三道防線職責：
1.  **第一道防線 (營運管理層)**: 風險擁有者 (Risk Owners)，負責日常風險識別與控制。
2.  **第二道防線 (風險管理單位)**: 制定風險政策、監控風險指標 (KRI)、協助評估。
3.  **第三道防線 (內部稽核)**: 獨立評估風險管理流程的有效性。

### 2.2 新興風險 (Emerging Risks)
除了傳統風險，本模組特別強調識別「新興風險」（如：AI 安全、地緣政治、供應鏈韌性），這是近年 ESG 評比 (如 DJSI) 的關注重點。

---

## 3. Agent 協作架構

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **RiskOfficer (首席風控官)** | 流程引導 | 引導風險鑑別流程，整合各部門資訊，生成風險報告。 |
| **AuditAgent (稽核專家)** | 內控查核 | 檢視風險控制措施的有效性，模擬內部稽核視角。 |
| **ComplianceAgent (法遵顧問)** | 法規監控 | 識別法規變動風險 (Regulatory Risks)，確保合規。 |
| **IssueScanner (議題掃描)** | 外部監測 | 監測外部環境變化，識別潛在新興風險。 |

---

## 4. 執行流程 (Step-by-Step)

### Step 1: 風險識別 (Risk Identification)
*   **由下而上 (Bottom-up)**: 各部門透過問卷填寫日常營運風險。
*   **由上而下 (Top-down)**: 高階管理層訪談，識別策略性風險。
*   **外部掃描**: `IssueScanner` 自動分析產業趨勢與法規變動。
*   **產出**: 潛在風險清單 (Risk Universe)。

### Step 2: 風險評估 (Risk Assessment)
*   **評估維度**:
    *   **衝擊程度 (Impact)**: 財務損失、聲譽影響、營運中斷時間 (1-5 分)。
    *   **發生可能性 (Likelihood)**: 發生頻率或機率 (1-5 分)。
    *   **脆弱度 (Vulnerability)**: 現有控制措施的有效性。
*   **Agent 輔助**: `RiskOfficer` 根據歷史數據與同業案例，提供評分建議。
*   **產出**: 原始風險評分 (Gross Risk) 與剩餘風險評分 (Residual Risk)。

### Step 3: 風險地圖繪製 (Risk Mapping)
*   將識別出的風險繪製於 5x5 風險矩陣 (Heatmap)。
*   **分區管理**:
    *   🔴 **高度風險**: 需立即採取行動，定期向董事會報告。
    *   🟡 **中度風險**: 需監控並制定改善計畫。
    *   🟢 **低度風險**: 透過日常程序管理。

### Step 4: 風險應對 (Risk Response)
*   針對重大風險制定應對策略：
    *   **規避 (Avoid)**: 停止產生風險的活動。
    *   **降低 (Reduce)**: 建立控制措施 (如：SOP、備援系統)。
    *   **移轉 (Transfer)**: 購買保險或外包。
    *   **承擔 (Accept)**: 在風險胃納範圍內接受風險。
*   **產出**: 風險改善行動計畫 (Mitigation Plan)。

### Step 5: 監控與報告 (Monitoring & Reporting)
*   **KRI 設定**: 設定關鍵風險指標 (Key Risk Indicators) 進行動態監控。
*   **報告生成**: 自動生成符合 GRI 要求的「風險管理章節」草稿。

---

## 5. 數據結構 (Data Model)

### 5.1 Risk Item (風險項目)
```typescript
interface RiskItem {
  id: string;
  category: 'Strategic' | 'Operational' | 'Financial' | 'Compliance' | 'ESG';
  name: string;
  description: string;
  owner: string; // 部門或負責人
  grossImpact: 1 | 2 | 3 | 4 | 5;
  grossLikelihood: 1 | 2 | 3 | 4 | 5;
  mitigationPlan: string;
  residualImpact: 1 | 2 | 3 | 4 | 5;
  residualLikelihood: 1 | 2 | 3 | 4 | 5;
  isEmerging: boolean; // 是否為新興風險
}
```

### 5.2 KRI (關鍵風險指標)
```typescript
interface KRI {
  riskId: string;
  name: string; // e.g., "資安事件次數"
  value: number;
  threshold: number; // 警戒值
  status: 'Safe' | 'Warning' | 'Critical';
  trend: 'Up' | 'Down' | 'Stable';
}
```

---

## 6. UI 設計建議

### 6.1 風險儀表板 (Risk Dashboard)
*   **熱力圖 (Heatmap)**: 視覺化呈現全公司風險分佈，點擊色塊可查看具體風險列表。
*   **KRI 監控燈號**: 紅綠燈顯示各項 KRI 狀態。
*   **Top 10 風險榜**: 列出當前威脅最大的前十大風險。

### 6.2 風險登錄表 (Risk Register)
*   類似 Excel 的介面，支援各部門協作填寫與更新風險資訊。
*   內建 AI 建議按鈕，一鍵生成風險描述與應對措施。

---

## 7. 報告書章節範例 (GRI 2-12)

### 風險管理架構
本公司建立以董事會為最高治理單位的風險管理架構，下設「風險管理委員會」負責定期檢視全公司之重大風險...

### 風險評估流程
我們採用 ISO 31000 標準，每年進行一次全面的風險鑑別...

### 新興風險識別
針對 AI 技術快速發展，本年度新增「AI 倫理與資安風險」為新興風險，並已制定相關使用規範...

```

---

<a id="file-docs-marketing-ai_value_proposition_analysis-md"></a>
# File: docs/Marketing/AI_Value_Proposition_Analysis.md

```markdown
# NetZeroPath AI Agent 價值主張與效益分析

> **文件目的**：深入解析 NetZeroPath 平台採用「全 AI Agent 架構」的經濟效益與戰略優勢，協助企業決策者評估導入價值。

---

## 1. 經濟效益分析：打破傳統顧問服務的成本結構

傳統 ESG 合規服務屬於「勞力密集」產業，成本隨需求線性增長。NetZeroPath 透過 AI Agent 實現了「邊際成本遞減」的軟體經濟規模。

### 1.1 成本結構對比 (Cost Structure Comparison)

| 比較項目 | 傳統顧問服務 (Traditional Consulting) | NetZeroPath AI Agent 平台 | 效益分析 |
| :--- | :--- | :--- | :--- |
| **計價模式** | **高昂時薪/專案制**<br>顧問費隨時數與專案複雜度疊加。 | **軟體訂閱制 (SaaS)**<br>固定年費，不限使用次數與諮詢頻率。 | **成本可預測且大幅降低**<br>平均節省 70% 以上預算。 |
| **服務可用性** | **有限 (9am-6pm)**<br>需預約，回應有時間差。 | **24/7 全時待命**<br>即時回應，無休假、不疲累。 | **效率提升**<br>決策無須等待，隨時獲取解答。 |
| **知識獲取成本** | **高 (依賴資深專家)**<br>資深顧問稀缺且昂貴。 | **低 (AI 內化知識庫)**<br>將頂級專家的知識模型化，以極低成本複製。 | **知識普及化**<br>中小企業也能享有頂級顧問品質。 |
| **擴展成本** | **高 (線性增長)**<br>每增加一個子公司/廠區，需增加人力。 | **極低 (趨近於零)**<br>AI Agent 可無限複製服務多個據點。 | **高擴展性**<br>適合跨國/多據點企業快速部署。 |

### 1.2 「特化」的價值 (The Value of Specialization)

為何不直接使用通用的 ChatGPT？
*   **通用 AI 的隱形成本**：需要大量 Prompt Engineering (提示工程) 試錯、容易產生幻覺 (Hallucination)、缺乏產業 Context。
*   **NetZeroPath 的特化優勢**：
    *   **預訓練領域知識**：內建 IFRS S1/S2、GRI、GHG Protocol 規則庫。
    *   **RAG (檢索增強生成)**：直接連結企業私有數據 (ERP/IoT)，回答精準有所本。
    *   **工具調用能力**：Agent 能主動執行計算、繪圖、產表，而非僅是「聊天」。

---

## 2. 戰略優勢：從「合規負擔」轉為「競爭資產」

除了省錢，AI Agent 架構更為企業帶來傳統模式無法企及的戰略價值。

### 2.1 組織記憶與知識傳承 (Institutional Memory)
*   **痛點**：負責 ESG 的員工離職或顧問合約結束，數據邏輯與執行經驗隨之流失（斷層）。
*   **AI 優勢**：**Project Memory (專案記憶庫)**。
    *   AI Agent 完整記錄每一次決策過程、數據來源與計算邏輯。
    *   新進人員可隨時詢問 AI：「去年的範疇三係數為什麼選這個？」AI 能調閱歷史紀錄精準回答。
    *   **價值**：將「個人經驗」轉化為永久的「企業資產」。

### 2.2 動態風險管理 (Dynamic Risk Management)
*   **痛點**：傳統報告是「年度」的，往往是落後指標，無法即時反映風險。
*   **AI 優勢**：**全時監控與主動預警**。
    *   AI Agent 24/7 監控數據流，一旦發現排放異常或供應鏈風險（如碳價波動），主動發出警示。
    *   **價值**：將 ESG 從「年度作業」升級為「日常管理」，提升企業韌性。

### 2.3 確信與合規的「數位軌跡」 (Audit Trail & Assurance)
*   **痛點**：面對第三方查證 (Assurance)，蒐集佐證資料耗時費力，且常因數據不一致被開缺失。
*   **AI 優勢**：**生成式確信 (Generative Assurance)**。
    *   AI 在處理數據的當下，即自動標註來源 (Source)、時間戳記 (Timestamp) 與引用標準 (Standard)。
    *   一鍵生成「確信證據包 (Evidence Pack)」，讓查證員能快速核對。
    *   **價值**：大幅縮短查證時間，降低合規風險。

### 2.4 賦能內部團隊 (Empowering Internal Teams)
*   **痛點**：企業內部缺乏 ESG 專家，往往只能聽命於外部顧問，缺乏自主判斷能力。
*   **AI 優勢**：**AI 作為隨身導師 (Co-pilot)**。
    *   AI 不只是做完工作，還能「教」員工。透過互動式問答，提升內部團隊的 ESG 識讀能力。
    *   **價值**：培養企業內部的永續人才，建立長期的自主營運能力。

---

## 3. 總結：AI Agent 是企業的「數位永續長」

NetZeroPath 不僅僅是一個軟體工具，它是一個由多個 AI Agent 組成的**「虛擬永續團隊」**。

*   **Data Agent** 負責數據苦力。
*   **Compliance Agent** 負責法規把關。
*   **Strategy Agent** 負責策略建議。

這種架構讓企業能以**最小的資源投入**，獲取**最高品質的專業服務**，並將 ESG 轉化為真實的商業競爭力。這正是 NetZeroPath 平台的核心價值所在。

```

---

<a id="file-docs-marketing-module_marketing_content_enhanced-md"></a>
# File: docs/Marketing/Module_Marketing_Content_Enhanced.md

```markdown
# NetZeroPath 模組行銷文案 (Enhanced) Edition)

本文檔彙整作為 **NetZeroPath** 平台的「出版中心」，負責將各分散模組的數據與分析結果，彙整為結構嚴謹、合規且具備視覺吸引力的最終報告。內容設計旨在突顯 AI 技術優勢、解決傳統痛點，並強調對企業的實質商業價值。

---

## 核心模組 (Core Modules)

### 1. 碳資產管理 (Carbon Management)
> **Slogan**: "從合規盤查到資產增值，精準掌握每一噸碳的流向。"

#### 核心價值主張 (Core Value Proposition)
這不僅是一套碳盤查工具，而是企業的「碳資產 ERP」。**NetZeroPath** 顛覆傳統「一年一盤」的被動合規模式，透過全自動化數據串接與即時運算，協助企業將「碳排放」視為關鍵資產進行精細化管理。從組織邊界設定、排放源鑑別到係數匹配，全程由 AI 輔助，確保數據的精準度與可追溯性，讓企業在面對碳稅與供應鏈要求時，能從容應對並發掘減量紅利。

#### 解決痛點 (Pain Points Solved)
1.  **數據蒐集耗時費力**：傳統盤查依賴人工蒐集水電單、發票與物流單據，跨部門溝通成本極高，且容易因人為疏失導致數據錯誤。
2.  **係數引用標準不一**：各國係數資料庫（IPCC, EPA, 能源局）更新頻繁，人工維護係數表容易過時或引用錯誤，導致合規風險。
3.  **範疇三數據黑箱**：供應鏈排放數據難以取得，往往只能使用粗略的估算值，無法真實反映減碳成效，也難以回應客戶要求。

#### 關鍵功能 (Key Features)
1.  **全自動化盤查引擎**：無縫串接企業 ERP、IoT 設備與能源管理系統 (EMS)，自動擷取活動數據並計算範疇一、二排放量，消除 90% 人工輸入錯誤。
2.  **智慧係數匹配系統**：內建全球主流係數資料庫 (IPCC, EPA, EFDB, 台灣環境部)，AI 依據活動數據特徵自動推薦最適係數，並自動更新版本。
3.  **供應鏈碳足跡平台**：提供供應商專屬填報入口，支援 API 串接與 Excel 批次匯入，自動計算上游運輸、採購與廢棄物處理之範疇三排放。
4.  **多維度數據儀表板**：支援按部門、據點、產品線或排放源類別進行數據鑽取 (Drill-down)，即時呈現碳排熱點與趨勢分析。
5.  **ISO 14064-1 合規報告**：一鍵生成符合 ISO 14064-1:2018 標準的溫室氣體盤查報告書，包含完整的清冊、係數來源與計算方法說明。

#### AI 技術優勢 (AI Advantage)
*   **異常偵測演算法**：AI 24/7 監控排放數據，自動識別與歷史趨勢偏離的異常值（如：假日用電異常），即時發送警示，避免年度查證時才發現錯誤。
*   **智慧邊界建議**：根據企業股權結構與營運控制權，AI 自動建議最適的組織邊界設定，確保盤查範圍符合法規要求。

#### 商業影響 (Business Impact)
*   **降低合規成本**：自動化流程節省 80% 的盤查人力與時間成本，讓團隊專注於減量策略。
*   **提升數據公信力**：完整的數位軌跡與 AI 驗證機制，大幅降低第三方查證的卡關風險，提升利害關係人信任。

---

### 2. ESG 報告書 (Sustainability Reporting)
> **Slogan**: "讓數據說話。一鍵生成符合國際標準的動人永續故事。"

#### 核心價值主張 (Core Value Proposition)
將繁瑣的數據填報轉化為自動化的內容生成，打造企業的「智能報告編撰中心」。**NetZeroPath** 解決了企業面對多重標準（GRI, SASB, TCFD）時的重複作業困擾，透過底層數據的標準化映射，實現「一次輸入，多處揭露」。AI 不僅協助撰寫草稿，更能根據產業標竿提供洞察，讓 ESG 報告書不再只是合規文件，而是展現企業永續競爭力的溝通利器。

#### 解決痛點 (Pain Points Solved)
1.  **多重標準疲於奔命**：GRI、SASB、TCFD 架構各異，企業需針對不同標準重複整理數據與撰寫內容，版本控管混亂且效率低落。
2.  **內容撰寫缺乏亮點**：報告內容往往流於流水帳式的數據堆疊，缺乏深度的策略論述與產業洞察，難以打動投資人與客戶。
3.  **確信過程痛苦漫長**：面對第三方確信時，需耗費大量時間回溯數據來源、計算邏輯與佐證文件，往往導致發布時程延宕。

#### 關鍵功能 (Key Features)
1.  **多準則一鍵切換**：獨家的數據映射技術，將底層指標自動對應至 GRI、SASB、TCFD 等不同標準，同一份數據可產出多種版本的報告書。
2.  **AI 智慧撰寫助手**：根據數據趨勢與企業活動紀錄，AI 自動生成各章節的文字草稿、圖表說明與績效分析，大幅縮短撰寫時間。
3.  **重大性分析數位化**：內建利害關係人問卷系統，自動統計並產出重大性矩陣 (Materiality Matrix)，直接連動報告揭露重點與策略目標。
4.  **協作編輯與版本控管**：支援多人同時在線編輯，針對不同章節設定權限，並完整記錄所有修訂歷程，確保內容的一致性與正確性。
5.  **確信預審功能**：在報告生成過程中，系統自動標註每一筆數據的來源、計算公式與引用依據，一鍵產出確信索引表。

#### AI 技術優勢 (AI Advantage)
*   **標竿內容分析**：AI 自動分析同產業領先企業的 ESG 報告，提供寫作風格建議與關鍵字優化，提升報告的專業度與可讀性。
*   **自動化圖表生成**：根據數據特性自動推薦最適合的視覺化圖表（如：Sankey Diagram, Waterfall Chart），讓複雜數據一目瞭然。

#### 商業影響 (Business Impact)
*   **縮短發布週期**：將報告編製週期從 6 個月縮短至 1 個月，確保資訊的即時性，搶佔市場話語權。
*   **降低確信費用**：完善的數位軌跡與確信準備度，可大幅減少查證員的作業時間，進而降低第三方確信費用。

---

### 3. 永續會計準則 (Sustainability Standards - SASB/IFRS S1)
> **Slogan**: "用財務語言說 ESG。接軌國際資本市場的通行證。"

#### 核心價值主張 (Core Value Proposition)
專為財務揭露設計的模組，協助企業跨越「非財務資訊」與「財務資訊」的鴻溝。**NetZeroPath** 深度整合 IFRS S1 與 SASB 架構，協助企業識別並量化 ESG 議題對財務狀況、經營績效與現金流量的實質影響。透過精準的產業特定指標揭露，讓企業能用投資人聽得懂的語言，展現永續經營的韌性與長期價值，成為資本市場眼中的優質標的。

#### 解決痛點 (Pain Points Solved)
1.  **缺乏財務連結**：傳統 ESG 報告偏重質性描述與公益活動，缺乏與財務績效的量化連結，難以說服投資人 ESG 投入的具體回報。
2.  **產業指標難以掌握**：SASB 針對 77 個行業訂定不同指標，企業難以精準判斷適用標準，容易遺漏關鍵揭露項目。
3.  **價值鏈資訊不透明**：IFRS S1 要求揭露價值鏈上下游的永續風險與機會，企業缺乏有效的工具來蒐集與評估這些外部資訊。

#### 關鍵功能 (Key Features)
1.  **IFRS S1 完整框架**：全面覆蓋治理、策略、風險管理與指標目標四大支柱，建立符合國際資本市場標準的揭露架構。
2.  **SASB 產業特定指標庫**：內建 77 行業特定指標，系統依據企業產業分類自動推薦適用指標，確保揭露內容聚焦於對財務有重大影響的議題。
3.  **財務連結分析模組**：視覺化呈現 ESG 績效（如：碳排放強度、員工流動率）與財務指標（如：ROE, EBITDA, 營運成本）的相關性分析。
4.  **價值鏈衝擊評估**：協助企業盤點上下游價值鏈的依賴度與衝擊，識別潛在的供應鏈中斷風險或原物料價格波動風險。
5.  **投資人視角儀表板**：專為投資人關係 (IR) 部門設計的儀表板，重點呈現 ESG 評級機構關注的關鍵數據與長期趨勢。

#### AI 技術優勢 (AI Advantage)
*   **財務衝擊預測模型**：AI 分析歷史數據與市場趨勢，預測特定 ESG 事件（如：碳稅開徵、極端氣候）對未來財務報表的潛在衝擊金額。
*   **同業財報對標**：自動抓取同業公開財報與 ESG 數據，進行多維度的績效對標分析，協助企業定位自身的市場競爭力。

#### 商業影響 (Business Impact)
*   **提升企業估值**：清晰的 ESG 財務連結能降低投資人的風險溢價預期，有助於提升股價與企業估值。
*   **優化資本取得**：符合國際標準的揭露品質，能增加被納入 ESG 投資組合與指數的機會，吸引更多長期資金挹注。

---

### 4. 氣候財務揭露 (Climate Disclosure - TCFD/IFRS S2)
> **Slogan**: "預見氣候風險，打造氣候韌性企業。"

#### 核心價值主張 (Core Value Proposition)
將氣候科學轉化為商業策略的企業級風險量化平台。**NetZeroPath** 依循 TCFD 與 IFRS S2 架構，協助企業科學化地評估氣候變遷帶來的實體風險與轉型風險。透過先進的情境模擬技術，我們將抽象的氣候模型轉化為具體的財務數字，協助企業在面對極端氣候與低碳轉型時，能提前佈局調適策略，化危機為轉機，展現卓越的氣候韌性。

#### 解決痛點 (Pain Points Solved)
1.  **氣候專業門檻高**：氣候風險評估涉及複雜的氣候科學模型 (GCMs) 與財務估算，一般企業缺乏相關專業人才與工具。
2.  **財務影響難以量化**：難以具體估算氣候災害（如：淹水、乾旱）或政策變動（如：碳費）對資產減損與營收的實際衝擊金額。
3.  **缺乏前瞻性策略**：多數企業僅停留在風險識別階段，缺乏基於數據的情境分析來支持長期的氣候調適與轉型策略制定。

#### 關鍵功能 (Key Features)
1.  **多重氣候情境模擬**：內建 NGFS (綠色金融體系網路) 與 IPCC 氣候情境，模擬 1.5°C、2°C、>3°C 等不同升溫路徑下的營運衝擊。
2.  **實體風險地圖 (GIS)**：結合地理資訊系統，精準定位企業全球據點，評估洪水、乾旱、熱浪、海平面上升等實體風險的發生機率與預期損失。
3.  **轉型風險財務量化**：自動計算碳定價機制、能源價格波動、技術轉型成本與市場需求改變對財務報表的潛在影響 (Value at Risk)。
4.  **氣候機會識別引擎**：協助識別低碳轉型過程中的新市場機會、資源效率提升潛力與綠色產品開發方向，平衡風險與機會。
5.  **IFRS S2 合規報告**：自動產出符合 IFRS S2 要求的氣候相關財務揭露報告，包含治理架構、策略韌性、風險管理與指標目標。

#### AI 技術優勢 (AI Advantage)
*   **氣候資產壓力測試**：AI 模擬極端氣候事件對特定資產（如：沿海工廠）的破壞力，進行資產價值的壓力測試與減損預測。
*   **最佳調適路徑推薦**：演算法分析不同調適措施（如：興建防洪設施、購買綠電）的成本效益 (ROI)，推薦最佳的資源配置方案。

#### 商業影響 (Business Impact)
*   **強化營運韌性**：提前識別高風險據點並採取調適措施，降低氣候災害造成的營運中斷損失與供應鏈斷鏈風險。
*   **滿足監管要求**：符合金管會與國際供應鏈對氣候相關財務揭露的嚴格要求，避免合規風險與訂單流失。

---

### 5. 績效與確信 (Performance & Assurance)
> **Slogan**: "數據品質的守門員。隨時準備好面對最嚴格的審查。"

#### 核心價值主張 (Core Value Proposition)
企業 ESG 數據的中央品管中心，致力於打造「無懈可擊」的數據品質。**NetZeroPath** 透過全時監控與數位化稽核軌跡，確保每一筆 ESG 數據都具備完整性、準確性與可追溯性。我們協助企業從源頭建立嚴謹的數據治理機制，讓確信過程從繁瑣的「抽樣檢查」升級為高效的「全量驗證」，大幅降低確信成本與風險，讓數據成為企業最堅實的資產。

#### 解決痛點 (Pain Points Solved)
1.  **確信準備效率低**：面對查證員時，常因數據缺漏、原始憑證遺失或計算邏輯不清，導致反覆補件，嚴重拖延查證進度。
2.  **數據品質不穩定**：缺乏系統化的檢核機制，容易因人為疏失或系統錯誤導致數據異常，影響報告的可信度與企業聲譽。
3.  **目標管理缺乏工具**：KPI 設定後缺乏即時追蹤工具，往往等到年底才發現未達標，錯失進行修正與改善的黃金時機。

#### 關鍵功能 (Key Features)
1.  **全時數據品質監控**：AI 24/7 監控全平台數據流，即時偵測異常值、缺漏、邏輯錯誤或重複輸入，並主動發送警示通知負責人。
2.  **一鍵確信證據包**：系統自動打包所有原始憑證、計算底稿、係數來源、審核紀錄與系統日誌，提供查證員完整的數位審計軌跡。
3.  **ESG KPI 戰情室**：即時燈號顯示各項永續績效指標 (KPIs) 的達成率、與去年同期比較 (YoY) 及與目標差距，讓管理層一目瞭然。
4.  **數據溯源瀏覽器**：支援從最終報告數據層層下鑽 (Drill-down) 至最原始的單據影像與輸入紀錄，實現 100% 的數據透明度。
5.  **內部稽核管理模組**：提供內部稽核計畫排程、缺失改善追蹤與稽核報告生成功能，協助企業建立完善的內部控制制度。

#### AI 技術優勢 (AI Advantage)
*   **智慧抽樣預測**：AI 模擬查證員的抽樣邏輯，提前針對高風險數據進行重點檢核，預測可能的查證缺失並建議修正。
*   **異常根因分析**：當數據出現異常時，AI 自動分析可能的根本原因（如：設備故障、人員操作錯誤），縮短問題排查時間。

#### 商業影響 (Business Impact)
*   **降低確信成本**：高品質的數據與完善的準備度，可減少查證員的作業時間與溝通成本，直接降低第三方確信費用。
*   **提升管理效能**：即時的績效監控讓管理層能快速反應，確保永續目標的達成，落實 PDCA 管理循環。

---

### 6. 風險管理 (Risk Management)
> **Slogan**: "將 ESG 風險納入企業 DNA。從被動防禦到主動免疫。"

#### 核心價值主張 (Core Value Proposition)
整合式的 ESG 風險智慧平台，協助企業構建全方位的風險防護網。**NetZeroPath** 打破 ESG 風險與企業整體風險管理 (ERM) 的藩籬，將環境、社會與治理風險納入企業核心決策體系。透過 AI 驅動的動態監控與預警機制，我們協助企業從被動應對轉為主動防禦，在風險發生前即採取行動，確保企業在動盪環境中的穩健營運與永續發展。

#### 解決痛點 (Pain Points Solved)
1.  **風險管理孤島化**：ESG 風險常被視為獨立議題，未與企業財務、營運與策略風險整合，導致資源配置失當與決策斷層。
2.  **新興風險反應慢**：面對法規變動、地緣政治與氣候變遷等快速演變的新興風險，缺乏有效的監控機制，往往措手不及。
3.  **供應鏈風險不透明**：難以掌握供應鏈深處的 ESG 風險（如：強迫勞動、環境污染），一旦爆發將對品牌聲譽造成重創。

#### 關鍵功能 (Key Features)
1.  **新興風險雷達**：AI 全天候掃描全球法規資料庫、新聞媒體與 NGO 報告，即時預警潛在的 ESG 風險（如：歐盟碳邊境稅、綠色貿易壁壘）。
2.  **動態風險熱點圖**：視覺化呈現各項風險的發生機率、衝擊程度與控制成效，協助管理層直觀判斷風險優先順序與資源投入方向。
3.  **供應鏈風險穿透**：整合第三方數據與供應商問卷，評估一階、二階供應商的 ESG 風險等級，識別供應鏈中的高風險脆弱點。
4.  **回應策略追蹤管理**：針對各項風險建立緩解措施 (Mitigation Plan)，系統自動追蹤執行進度、負責人與成效，確保風險控制在可接受範圍。
5.  **聲譽風險監測**：監控社群媒體與新聞論壇中關於企業的 ESG 負面輿情，進行情緒分析與影響力評估，協助公關危機處理。

#### AI 技術優勢 (AI Advantage)
*   **風險傳導模擬**：AI 模擬單一風險事件（如：主要供應商因環保違規停工）對企業營運、財務與聲譽的連鎖反應與擴散路徑。
*   **法規衝擊預測**：自然語言處理 (NLP) 技術分析法規草案文本，自動標註對企業營運可能產生影響的條文與合規缺口。

#### 商業影響 (Business Impact)
*   **保障營運連續性**：主動識別並緩解供應鏈與營運風險，減少突發事件造成的停工損失與違約賠償。
*   **維護品牌聲譽**：即時掌握輿情與潛在爭議，快速回應利害關係人關注，維護企業負責任的品牌形象。

---

## AI 智能流程模組 (AI Process Modules)

### 7. 全域數據感知 (Global Data Perception)
> **Slogan**: "打破數據孤島。讓企業的每一個角落都成為 ESG 數據節點。"

#### 核心價值主張 (Core Value Proposition)
解決 ESG 數據蒐集「最後一哩路」的終極方案。**NetZeroPath** 透過先進的數據整合技術，打破企業內部系統與外部供應鏈的數據孤島。無論是結構化的 ERP 數據、非結構化的單據影像，或是即時的 IoT 訊號，都能被精準感知、擷取並轉化為標準化的 ESG 數據資產。這不僅大幅降低了數據蒐集的成本，更確保了數據的即時性與完整性，為上層的分析與決策提供最堅實的基礎。

#### 解決痛點 (Pain Points Solved)
1.  **數據來源破碎雜亂**：ESG 數據散落在 ERP、HR 系統、Excel 表格、紙本單據與外部網站，整合難度極高且耗時。
2.  **手工輸入錯誤率高**：大量依賴人工抄寫與輸入數據，容易產生鍵入錯誤、單位換算錯誤，嚴重影響數據品質。
3.  **數據更新缺乏即時性**：傳統方式往往一個月甚至一年才更新一次數據，管理層無法掌握即時狀況，導致決策延遲。

#### 關鍵功能 (Key Features)
1.  **異質數據融合引擎**：內建 50+ 種連接器，無縫串接 SAP, Oracle, Salesforce, MES, BMS 等主流系統，自動排程抓取數據。
2.  **智能 OCR 單據辨識**：運用深度學習技術，精準辨識水電單、發票、物流單據等紙本或 PDF 文件，自動擷取關鍵欄位並驗證準確性。
3.  **IoT 設備直連**：支援 MQTT, Modbus 等通訊協定，直接連接智慧電表、水表與感測器，實現高頻率的即時數據採集。
4.  **即時數據清洗管線**：數據進入系統的瞬間即進行格式統一、單位換算、異常剔除與缺值填補，確保「垃圾進，垃圾出 (GIGO)」不再發生。
5.  **非結構化文本解析**：AI 自動閱讀並解析合約、稽核報告與會議記錄等非結構化文本，提取與 ESG 相關的關鍵資訊。

#### AI 技術優勢 (AI Advantage)
*   **自適應欄位對應**：AI 自動分析來源數據的結構與語意，智慧推薦與標準 ESG 指標的對應關係，大幅縮短系統導入與設定時間。
*   **模糊比對與去重**：智慧識別不同來源但指涉同一實體的數據（如：不同拼寫的供應商名稱），自動進行整併與去重。

#### 商業影響 (Business Impact)
*   **釋放人力價值**：將員工從繁瑣的數據搬運工作中解放出來，轉而投入更高價值的分析與改善工作。
*   **決策零時差**：即時獲取全域 ESG 數據，讓管理層能隨時掌握現況，做出最快速、精準的決策。

---

### 8. 多重 Agent 協作 (Multi-Agent Collaboration)
> **Slogan**: "您的 24/7 虛擬專家團隊。比人類更專注，比單一 AI 更周延。"

#### 核心價值主張 (Core Value Proposition)
重新定義企業的工作模式，打造人機協作的未來。**NetZeroPath** 獨創的多重 Agent 架構，模擬了人類專家團隊的分工與協作模式。每個 Agent 都具備特定的專業知識與角色職責，它們不僅能獨立完成任務，更能透過對話與辯證進行協作。這不僅解決了 ESG 跨領域人才難尋的困境，更透過 AI 之間的交叉驗證，大幅提升了產出的品質與可靠度，讓企業以極低的成本擁有頂尖的 ESG 專家團隊。

#### 解決痛點 (Pain Points Solved)
1.  **跨域人才招募困難**：ESG 涉及環境工程、會計、法律、風險管理等多個專業領域，企業難以組建並養得起如此全面的專家團隊。
2.  **單一 AI 容易產生幻覺**：依賴單一大型語言模型 (LLM) 處理複雜任務時，容易出現邏輯錯誤或無中生有的「幻覺」問題。
3.  **複雜任務難以自動化**：傳統自動化工具僅能執行固定規則的任務，無法處理需要判斷、推理與多方考量的複雜 ESG 專案。

#### 關鍵功能 (Key Features)
1.  **角色化 Agent 團隊**：內建碳盤查專家、法規合規顧問、風險分析師、報告撰寫員等多元角色 Agent，各司其職，專業分工。
2.  **自動化任務拆解與分派**：中央指揮官 (Orchestrator) Agent 自動將複雜的用戶需求（如：完成一份 TCFD 報告）拆解為子任務，分派給適合的 Agent 執行。
3.  **交叉辯證與自我修正**：Agent 之間會互相檢查產出內容（例如：法規 Agent 糾正盤查 Agent 的係數引用），透過多輪對話優化結果，模擬人類專家會議。
4.  **人機協作介面**：用戶可隨時介入 Agent 的工作流程，提供反饋、調整方向或審核關鍵決策，保持人類在迴路中 (Human-in-the-loop)。
5.  **持續學習與進化**：Agent 會從用戶的反饋與修正中學習，不斷優化自身的知識庫與決策邏輯，越用越聰明。

#### AI 技術優勢 (AI Advantage)
*   **思維鏈 (Chain-of-Thought) 推理**：Agent 運用先進的推理技術，將複雜問題逐步拆解分析，並在回應中展示思考過程，提升透明度與可解釋性。
*   **動態角色扮演**：根據任務情境，Agent 能動態調整自身的語氣、觀點與關注重點，提供更貼合需求的服務。

#### 商業影響 (Business Impact)
*   **指數級效率提升**：多 Agent 平行處理與協作，能以超越人類數十倍的速度完成複雜任務，大幅縮短專案週期。
*   **降低專業門檻**：企業無需組建龐大的專家團隊，即可透過 AI Agent 獲得頂尖的 ESG 專業支援，降低人力成本。

---

### 9. 動態情境模擬 (Dynamic Scenario Simulation)
> **Slogan**: "決策不再憑感覺。用數據預演未來，在不確定性中找到最佳路徑。"

#### 核心價值主張 (Core Value Proposition)
將 ESG 從「合規成本」轉化為「策略投資」的關鍵決策輔助工具。**NetZeroPath** 的動態情境模擬模組，賦予企業預知未來的能力。透過建立高擬真的數位雙生 (Digital Twin) 模型，我們協助企業在虛擬環境中預演各種減碳策略與外部變數的交互作用。這讓決策者能在投入實際資源前，就清楚掌握不同方案的成本、效益與風險，從而在充滿不確定性的未來中，精準鎖定最佳的轉型路徑。

#### 解決痛點 (Pain Points Solved)
1.  **決策缺乏數據支撐**：減碳投資往往金額龐大且回收期長，決策者缺乏量化數據來評估不同方案的 ROI，導致決策猶豫或錯誤。
2.  **外部環境變動劇烈**：碳價波動、能源價格漲跌、法規趨嚴等外部變數難以預測，靜態的規劃無法應對動態的環境變化。
3.  **策略目標難以落地**：設定了 2050 淨零目標，但缺乏具體的路徑圖與階段性里程碑，導致目標淪為口號。

#### 關鍵功能 (Key Features)
1.  **多變數連動模型**：同時考量碳價、能源成本、設備效率、法規罰款、綠色融資利率等多重內部與外部因子，建立連動的財務預測模型。
2.  **減量措施 (SBTi) 模擬**：模擬導入太陽能、更換高效設備、購買碳權等不同減量措施的減碳潛力與財務成本，評估對 SBTi 目標的貢獻度。
3.  **財務敏感度分析**：一鍵分析關鍵變數（如：碳費從 300 元漲至 500 元）對企業 EPS、ROE、現金流與償債能力的敏感度影響。
4.  **最佳解路徑推薦**：運用最佳化演算法，在滿足減碳目標與預算限制的前提下，自動計算成本效益最高 (Cost-Benefit Analysis) 的轉型路徑。
5.  **視覺化情境比較**：透過直觀的圖表對比不同情境下的排放軌跡與財務績效，協助管理層快速達成共識。

#### AI 技術優勢 (AI Advantage)
*   **蒙地卡羅模擬**：運用蒙地卡羅方法進行數萬次的隨機模擬，評估不同策略在極端情況下的表現，量化風險分佈。
*   **強化學習優化**：AI Agent 透過強化學習不斷試錯與優化，在天文數字般的策略組合中尋找全域最佳解。

#### 商業影響 (Business Impact)
*   **優化資本配置**：確保每一分減碳預算都花在刀口上，最大化投資效益 (ROI)，避免無效投資。
*   **增強策略信心**：基於科學數據與嚴謹模擬的決策，能增強董事會與投資人對企業轉型策略的信心與支持。

---

### 10. 專屬 AI 助理 (Personalized AI Assistant)
> **Slogan**: "最懂您的貼身顧問。從法規諮詢到操作引導，隨問隨答。"

#### 核心價值主張 (Core Value Proposition)
讓 ESG 專業知識民主化，成為每一位員工的賦能工具。**NetZeroPath** 的專屬 AI 助理不僅是一個問答機器人，更是深度理解企業脈絡的智慧夥伴。它打破了專業知識的壁壘，讓非 ESG 專業的員工也能輕鬆參與永續事務。透過主動式的洞察與引導，AI 助理將 ESG 融入企業的日常營運流程，從而形塑全員參與的永續文化，讓轉型動力源源不絕。

#### 解決痛點 (Pain Points Solved)
1.  **學習曲線陡峭**：ESG 法規繁雜且更新迅速，員工教育訓練成本高，且往往學完即忘，難以應用於實際工作。
2.  **系統操作複雜**：功能強大的平台往往伴隨著複雜的操作介面，使用者容易產生抗拒感，導致系統推動困難。
3.  **資訊檢索困難**：面對龐大的法規文件與內部資料，員工難以快速找到所需的資訊，浪費大量時間在搜尋上。

#### 關鍵功能 (Key Features)
1.  **上下文脈絡記憶**：AI 能記住您的企業背景、產業特性、過往對話與專案進度，無需重複說明背景，即可提供客製化的精準建議。
2.  **主動式風險洞察**：不只是被動回答問題，AI 會全時監控數據，主動發現潛在風險（如：某工廠排放異常、供應商評級下降）並推播提醒。
3.  **全球知識庫檢索**：即時連結全球最新的 ESG 法規、標準 (IFRS, GRI)、案例與學術研究，確保提供的建議永遠符合最新趨勢。
4.  **對話式操作導航**：用戶只需用自然語言下達指令（如：「幫我產生上個月的碳排報表」），AI 即可自動操作系統並交付結果。
5.  **多語言即時翻譯**：支援全球主要語言的即時互譯，協助跨國團隊克服語言障礙，順暢溝通 ESG 議題。

#### AI 技術優勢 (AI Advantage)
*   **RAG (檢索增強生成)**：結合企業內部私有數據與外部公開知識庫，提供既準確又具備企業專屬情境的高品質回答，避免 AI 幻覺。
*   **意圖識別與槽位填充**：精準理解用戶模糊的指令意圖，並透過追問補全必要資訊，流暢地完成複雜任務。

#### 商業影響 (Business Impact)
*   **提升全員生產力**：大幅降低資訊檢索與系統操作的時間成本，讓員工能更專注於核心業務與創新。
*   **加速文化落地**：透過低門檻、高互動的 AI 助理，降低員工對 ESG 的排斥感，加速企業永續文化的形成與擴散。

```

---

<a id="file-docs-marketing-platform_comparison_benefits-md"></a>
# File: docs/Marketing/Platform_Comparison_Benefits.md

```markdown
# 為什麼選擇 CarbonPath？—— 從合規負擔到競爭優勢

傳統的 ESG 盤查與報告往往被視為企業的「合規成本」，耗時、費力且難以產生額外價值。
**NetZeroPath** 透過 AI Agent 技術，將這一過程徹底重塑，不僅解決合規痛點，更協助企業建立長期的永續競爭力。

---

## 核心效益比較總覽

| 比較維度 | 傳統人工/顧問模式 |# NetZeroPath 平台效益比較分析(AI Agent 賦能) | 您的獲益 |
| :--- | :--- | :--- | :--- |
| **⏱️ 時間效率** | **3-6 個月 / 次**<br>數據蒐集與溝通往返耗時 | **即時生成 (Real-time)**<br>數據自動串接，隨時產出最新報告 | **快 10 倍**<br>快速回應市場與法規需求 |
| **💰 營運成本** | **高昂且持續增加**<br>高度依賴外部顧問，每年重複計費 | **節省 70% 以上**<br>訂閱制平台，越用越划算 | **成本可控**<br>將預算轉投入實質減碳行動 |
| **📊 數據一致性** | **破碎化 / 易出錯**<br>散落在無數 Excel，版本控管困難 | **單一真相來源 (SSOT)**<br>全平台數據連動，AI 自動檢核邏輯 | **數據可信**<br>輕鬆通過第三方確信與審計 |
| **⚙️ 內部流程** | **依賴特定人員**<br>人員離職即斷層，流程難以標準化 | **流程資產化**<br>AI 固化最佳實務，建立標準作業程序 | **永續經營**<br>建立帶得走的企業永續體質 |
| **🧠 知識傳承** | **被動式學習**<br>久久一次的教育訓練，學完即忘 | **AI 即時指導**<br>做中學 (Learning by Doing)，隨時解惑 | **能力內化**<br>培育企業內部的 ESG 專家團隊 |

---

## 深度效益解析

### 1. 從「被動合規」到「主動策略」
*   **傳統痛點**：為了趕報告而做報告，數據產出後往往已是「落後指標」，無法用於即時決策。
*   **NetZeroPath 優勢**：**動態情境模擬**。不僅是產出報告，更能模擬「如果徵收碳稅，對 EPS 影響多少？」或「更換供應商，減碳效益如何？」。讓 ESG 數據成為董事會的決策依據。

### 2. 從「數據孤島」到「全域感知」
*   **傳統痛點**：財務數據在 ERP，電費單在總務處，供應鏈數據在採購部。整合困難，且常有數據打架的情況。
*   本文檔詳細分析 **NetZeroPath** 平台相較於傳統人工盤查與其他競品的核心優勢，並提供量化的效益數據。**全域數據感知**。AI Agent 主動串接並解析異質數據源（ERP、IoT、單據影像），自動建立關聯。一旦源頭數據更新，所有相關的計算與報告章節同步自動更新。

### 3. 從「黑箱作業」到「透明確信」
*   **傳統痛點**：計算公式複雜，係數引用來源不明。面對查證員 (Auditor) 詢問時，往往難以提出佐證，導致確信卡關。
*   **NetZeroPath 優勢**：**生成式確信**。每一筆數據都保留完整的「數位軌跡 (Digital Trail)」。AI 自動標註係數來源、計算邏輯與引用準則。一鍵生成「確信證據包」，讓查證過程順暢無阻。

### 4. 從「人力堆疊」到「人機協作」
*   **傳統痛點**：隨著法規（如 IFRS S1/S2）越來越複雜，企業需要聘請更多專職人員或顧問，人力成本無上限堆疊。
*   **CarbonPath 優勢**：**多重 Agent 協作**。我們提供了一支「AI 虛擬專家團隊」（碳盤查 Agent、法規 Agent、風險 Agent）。它們 24/7 待命，處理繁瑣的文書與計算工作，讓您的人類專家專注於高價值的溝通與策略規劃。

---

## 隱形成本揭露：您可能沒算到的帳

選擇傳統模式，除了檯面上的顧問費，您還在支付龐大的**隱形成本**：

*   ❌ **溝通成本**：跨部門反覆確認數據、解釋定義的時間。
*   ❌ **風險成本**：因數據錯誤導致的「漂綠」指控或法規罰款風險。
*   ❌ **機會成本**：因報告產出太慢，錯失綠色融資或進入國際供應鏈的時機。
*   ❌ **人才流失成本**：負責同仁因壓力過大離職，導致經驗無法傳承。

**CarbonPath** 幫您消除這些隱形成本，將 ESG 轉化為企業真實的資產。

> **"Don't just report ESG. Master it with AI."**

```

---

<a id="file-docs-social-人權保障_完整文檔-md"></a>
# File: docs/Social/人權保障_完整文檔.md

```markdown
# M2.7 人權保障模組 (Human Rights) - 完整文檔

> **設計原則**: 本模組整合 **GRI 406 至 412** 系列準則，旨在協助企業落實「人權盡職調查 (Human Rights Due Diligence)」，從風險評估、政策承諾到補救措施，建立完整的人權管理機制。

## 1. 模組概述

*   **目標報告**: 人權盡職調查報告 (Human Rights Due Diligence Report)
*   **適用標準**: GRI 406, 407, 408, 409, 410, 411, 412
*   **關聯標準**: UN Guiding Principles (聯合國工商企業與人權指導原則), RBA
*   **主要產出**: 
    1.  人權風險地圖 (Human Rights Risk Map)
    2.  人權衝擊評估報告 (Impact Assessment)
    3.  申訴與補救紀錄 (Grievance & Remediation Log)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 人權政策與評估 (GRI 2-23 / 412)
> **要求**: 揭露組織的人權承諾及其實際執行的評估範圍。

*   **人權政策**: 聲明對國際人權公約的承諾 (如 國際人權憲章、ILO 核心公約)。
*   **人權評估 (412-1)**:
    *   總營運據點數: [數值]
    *   已接受人權審查或衝擊評估的據點數: [數值]
    *   **評估覆蓋率**: [數值] %
*   **人權訓練 (412-2)**:
    *   接受人權培訓的員工總數: [數值]
    *   培訓總時數: [數值] 小時
    *   **培訓覆蓋率**: [數值] %
*   **投資協議 (412-3)**: 包含人權條款的重大投資協議數量與比例。

### 2.2 反歧視與平權 (GRI 406)
> **要求**: 確保職場無歧視與騷擾。

*   **歧視事件 (406-1)**:
    *   經確認的歧視事件總數: [數值] 件
    *   **事件類型**: (如 性別、種族、宗教、年齡)
    *   **處理狀態**:
        *   已審查: [數值]
        *   已實施補救計畫: [數值]
        *   已結案: [數值]

### 2.3 勞動權益風險 (GRI 407/408/409)
> **要求**: 識別並揭露營運與供應鏈中的重大勞動風險。

*   **結社自由 (407-1)**:
    *   識別出結社自由可能受威脅的營運據點或供應商: [清單/數量]
    *   採取的支持行動: (如 建立工會、勞資會議)
*   **童工風險 (408-1)**:
    *   具有童工重大風險的據點/供應商: [清單/數量]
    *   風險來源: (如 特定農產品採收、特定地區工廠)
    *   採取的廢除行動: (如 年齡查核機制)
*   **強迫勞動風險 (409-1)**:
    *   具有強迫勞動重大風險的據點/供應商: [清單/數量]
    *   風險來源: (如 移工仲介費、扣留證件)
    *   採取的廢除行動: (如 零付費政策)

### 2.4 保全實務與原住民權利 (GRI 410/411)
*   **保全人員訓練 (410-1)**:
    *   受僱保全人員總數: [數值]
    *   已接受人權培訓的比例: [數值] %
*   **原住民權利 (411-1)**:
    *   涉及侵犯原住民權利的確認事件數: [數值]
    *   事件描述與補救措施。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 人權風險評估記錄
interface HumanRightsAssessment {
  id: string;
  siteId: string; // 營運據點 ID
  date: string;
  scope: 'OwnOperations' | 'Supplier';
  
  // 風險檢核項目
  risks: {
    discrimination: 'Low' | 'Medium' | 'High';
    freedomOfAssociation: 'Low' | 'Medium' | 'High';
    childLabor: 'Low' | 'Medium' | 'High';
    forcedLabor: 'Low' | 'Medium' | 'High';
    indigenousRights: 'Low' | 'Medium' | 'High';
  };

  findings: string[]; // 具體發現
  mitigationPlan?: string; // 減緩計畫
}

// 人權事件/申訴記錄
interface HumanRightsIncident {
  id: string;
  date: string;
  type: 'Discrimination' | 'ForcedLabor' | 'ChildLabor' | 'Harassment' | 'Other';
  location: string;
  status: 'Reported' | 'Investigating' | 'Remediation' | 'Closed';
  
  // 補救措施
  remediation: {
    actionTaken: string;
    completionDate?: string;
    victimSatisfied?: boolean;
  };
}

// 培訓記錄 (擴充自 M2.5)
interface HumanRightsTraining {
  id: string;
  courseName: string; // e.g., "RBA Code of Conduct Training"
  attendees: number;
  totalHours: number;
  targetAudience: 'Employees' | 'SecurityPersonnel' | 'Suppliers';
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 人權合規官 (ComplianceOfficer)
*   **職責**: 
    *   維護人權政策庫。
    *   追蹤 GRI 412-1 評估覆蓋率與 412-2 訓練覆蓋率。
    *   管理申訴案件 (Grievance Mechanism) 的處理進度。
*   **輸入**: 評估報告、培訓記錄、申訴信箱。
*   **輸出**: 人權合規儀表板。

### 4.2 勞動權益稽核員 (LaborRightsAuditor)
*   **職責**: 
    *   針對高風險據點進行細部稽核 (GRI 407/408/409)。
    *   分析工時、薪資扣項、仲介費等數據，識別強迫勞動跡象。
    *   查核保全人員的培訓資質 (GRI 410)。
*   **輸入**: 薪資單、工時表、保全合約。
*   **輸出**: 勞動權益風險報告。

### 4.3 盡職調查顧問 (DueDiligenceAdvisor)
*   **職責**: 
    *   根據營運地區與產業特性，生成「人權風險地圖」。
    *   提供針對特定風險 (如移工權益) 的改善建議。
    *   協助撰寫人權政策聲明。
*   **輸入**: 國際人權風險資料庫 (如 US Dept of Labor List)。
*   **輸出**: 人權風險地圖與改善建議書。

---

## 5. 用戶操作流程 (User Flow)

1.  **政策宣告**: 用戶上傳或透過 Agent 協助生成公司人權政策。
2.  **風險評估**: 
    *   系統列出所有營運據點。
    *   用戶對每個據點進行人權風險自評 (或匯入稽核結果)。
3.  **事件管理**: 
    *   記錄內部申訴或外部舉報的人權事件。
    *   追蹤調查進度與補救措施。
4.  **培訓追蹤**: 匯入人權相關課程的受訓名單 (特別標註保全人員)。
5.  **報告生成**: 系統彙整評估覆蓋率、事件處理狀況、風險地圖，產出人權盡職調查報告。

```

---

<a id="file-docs-social-供應鏈管理_完整文檔-md"></a>
# File: docs/Social/供應鏈管理_完整文檔.md

```markdown
# M2.12 供應鏈永續管理模組 (Supply Chain) - 完整文檔

> **設計原則**: 本模組整合 **GRI 204 (採購)**、**GRI 308 (環境評估)** 與 **GRI 414 (社會評估)**，旨在建立一套完整的供應鏈永續管理體系。系統需協助企業從「採購支出」到「供應商風險管理」進行全方位揭露。

## 1. 模組概述

*   **目標報告**: 供應鏈永續管理報告 (Supply Chain Sustainability Report)
*   **適用標準**: 
    *   GRI 2: General Disclosures (2-6)
    *   GRI 204: Procurement Practices 2016
    *   GRI 308: Supplier Environmental Assessment 2016
    *   GRI 414: Supplier Social Assessment 2016
*   **關聯標準**: RBA (責任商業聯盟行為準則), ISO 20400 (永續採購指南)
*   **主要產出**: 
    1.  供應商永續分級表 (Supplier Sustainability Tiering)
    2.  在地採購分析報告 (Local Procurement Analysis)
    3.  供應商稽核與改善追蹤表 (Audit & CAP Tracking)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。系統產出的報告必須包含以下所有章節與細項。

### 2.1 供應鏈概況 (GRI 2-6)
> **要求**: 描述組織的供應鏈結構與特性。

*   **供應鏈描述**: 說明供應鏈的主要組成 (如原料供應商、代工廠、物流商)。
*   **供應商總數**: [數值] 家
*   **估計貨幣價值**: [數值] (年度總採購額)
*   **地理分布**:
    *   國內供應商: [數值] 家
    *   海外供應商: [數值] 家 (可細分區域)
*   **供應鏈變動**: 報告期間內供應鏈的重大變化 (如新增/終止主要供應商)。

### 2.2 在地採購實務 (GRI 204-1)
> **要求**: 報告對當地經濟的支持程度。

*   **當地定義**: 說明組織對「當地」的定義 (如營運據點所在的國家或地區)。
*   **重要營運據點**: 列出進行在地採購分析的主要據點。
*   **採購支出分析**:
    *   總採購預算: [數值] 元
    *   支付給當地供應商的支出: [數值] 元
    *   **在地採購比例**: [數值] %
*   **數據說明**: 說明計算時是否包含所有採購類別 (如原料、設備、服務)。

### 2.3 新供應商篩選 (GRI 308-1 / 414-1)
> **要求**: 報告新供應商通過環境與社會標準篩選的比例。

*   **新供應商總數**: 本年度新增 [數值] 家
*   **環境篩選 (308-1)**:
    *   使用環境準則篩選的家數: [數值] 家
    *   **篩選比例**: [數值] %
    *   **篩選準則**: (如 ISO 14001, 碳排放數據, 有害物質管理)
*   **社會篩選 (414-1)**:
    *   使用社會準則篩選的家數: [數值] 家
    *   **篩選比例**: [數值] %
    *   **篩選準則**: (如 RBA 準則, 勞工人權, 童工/強迫勞動檢核)

### 2.4 供應鏈環境衝擊與改善 (GRI 308-2)
> **要求**: 識別供應鏈中的重大環境負面衝擊並報告改善行動。

*   **風險評估家數**: 已評估環境衝擊的供應商數量: [數值] 家
*   **識別出的重大衝擊**:
    *   **衝擊類型 A**: (如 水汙染風險) - 涉及供應商數量: [數值]
    *   **衝擊類型 B**: (如 廢棄物處置不當) - 涉及供應商數量: [數值]
*   **改善行動**:
    *   已同意進行改善計畫的供應商: [數值] 家
    *   改善計畫執行完成率: [數值] %
    *   **終止合作**: 因環境衝擊未改善而終止合作的供應商數量: [數值] 家

### 2.5 供應鏈社會衝擊與改善 (GRI 414-2)
> **要求**: 識別供應鏈中的重大社會負面衝擊並報告改善行動。

*   **風險評估家數**: 已評估社會衝擊的供應商數量: [數值] 家
*   **識別出的重大衝擊**:
    *   **衝擊類型 A**: (如 超時工作) - 涉及供應商數量: [數值]
    *   **衝擊類型 B**: (如 職業安全隱憂) - 涉及供應商數量: [數值]
    *   **衝擊類型 C**: (如 潛在童工風險) - 涉及供應商數量: [數值] (需特別標註 GRI 408/409 相關風險)
*   **改善行動**:
    *   已同意進行改善計畫的供應商: [數值] 家
    *   改善計畫執行完成率: [數值] %
    *   **終止合作**: 因社會衝擊未改善而終止合作的供應商數量: [數值] 家

---

## 3. 數據結構定義 (Data Structures)

系統需建立以下資料表以支援上述報告產出。

```typescript
// 供應商基本資料
interface Supplier {
  id: string;
  name: string;
  category: 'RawMaterial' | 'Equipment' | 'Service' | 'Logistics';
  location: {
    country: string;
    isLocal: boolean; // 根據 GRI 204 定義
  };
  status: 'Active' | 'Terminated' | 'New';
  onboardingDate: string;
}

// 採購記錄 (用於 GRI 204)
interface ProcurementRecord {
  id: string;
  supplierId: string;
  amount: number;
  currency: string;
  date: string;
  description: string;
}

// 供應商評估記錄 (用於 GRI 308/414)
interface SupplierAssessment {
  id: string;
  supplierId: string;
  assessmentDate: string;
  type: 'InitialScreening' | 'AnnualAudit' | 'OnSiteAudit';
  
  // 環境構面 (GRI 308)
  environmentalCriteria: {
    hasISO14001: boolean;
    carbonEmissionData: boolean;
    wasteManagement: number; // 評分 1-100
    significantImpactIdentified: string[]; // 識別出的具體衝擊
  };

  // 社會構面 (GRI 414)
  socialCriteria: {
    hasRBACompliance: boolean;
    laborRightsScore: number; // 評分 1-100
    childLaborRisk: boolean;
    forcedLaborRisk: boolean;
    significantImpactIdentified: string[]; // 識別出的具體衝擊
  };

  result: 'Pass' | 'ConditionalPass' | 'Fail';
  correctiveActionPlan?: {
    requiredActions: string[];
    deadline: string;
    status: 'Pending' | 'Completed' | 'Overdue';
  };
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

本模組由以下專責 Agent 協作完成：

### 4.1 採購數據分析師 (ProcurementAnalyst)
*   **職責**: 
    *   連接 ERP 系統匯入採購清單。
    *   自動標記供應商是否為「在地」(Local)。
    *   計算 GRI 204-1 在地採購比例。
*   **輸入**: 採購訂單數據 (PO Data)。
*   **輸出**: 採購支出分析報告。

### 4.2 供應商稽核員 (SupplierAuditor)
*   **職責**: 
    *   發送供應商自評問卷 (SAQ)。
    *   解析供應商回傳的證書 (ISO 14001, RBA VAP)。
    *   判定是否符合 GRI 308/414 的篩選標準。
    *   追蹤改善計畫 (CAP) 的進度。
*   **輸入**: 供應商證書、問卷回覆。
*   **輸出**: 供應商評分卡、篩選統計數據。

### 4.3 供應鏈風險顧問 (SupplyChainRiskAdvisor)
*   **職責**: 
    *   根據供應商產業與地區，主動提示潛在風險 (如某地區有強迫勞動高風險)。
    *   建議針對特定供應商的稽核重點。
    *   生成 GRI 308-2 與 414-2 的衝擊描述文本。
*   **輸入**: 外部風險資料庫、供應商清單。
*   **輸出**: 供應鏈風險地圖 (Risk Map)。

---

## 5. 用戶操作流程 (User Flow)

1.  **數據導入**: 用戶上傳供應商清單與年度採購報表。
2.  **在地化設定**: 用戶定義「在地」範圍 (如：台灣)，系統自動計算在地採購比例。
3.  **評估發起**: 用戶選擇新供應商，系統發送環境與社會篩選問卷。
4.  **風險識別**: 系統標記高風險供應商，用戶確認是否列入「重大衝擊」清單。
5.  **改善追蹤**: 針對有缺失的供應商，記錄改善計畫 (CAP) 狀態。
6.  **報告生成**: 系統自動彙整所有數據，產出符合 GRI 204/308/414 的完整章節。

```

---

<a id="file-docs-social-幸福職場_完整文檔-md"></a>
# File: docs/Social/幸福職場_完整文檔.md

```markdown
# M2.5 幸福職場與人才發展模組 (Workplace & Talent) - 完整文檔

> **設計原則**: 本模組整合 **GRI 401 (勞雇關係)**、**GRI 402 (勞資關係)**、**GRI 403 (職業安全衛生)**、**GRI 404 (教育訓練)** 與 **GRI 405 (多元化)**，旨在打造全方位的「幸福職場」報告。

## 1. 模組概述

*   **目標報告**: 幸福職場與人才發展報告 (Workplace & Talent Development Report)
*   **適用標準**: GRI 401, 402, 403, 404, 405
*   **關聯標準**: ISO 45001 (職安衛管理系統), ISO 10015 (培訓管理)
*   **主要產出**: 
    1.  人力結構分析表 (Workforce Analytics)
    2.  職業安全衛生績效表 (OH&S Dashboard)
    3.  人才資本發展報告 (Human Capital Report)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 人力結構與福利 (GRI 401)
> **要求**: 揭露員工流動率與福利制度，展現企業留才能力。

*   **新進與離職 (401-1)**:
    *   **新進員工**: 總數 [數值] 人，新進率 [數值] %
        *   按年齡層: 30歲以下 [數值], 30-50歲 [數值], 50歲以上 [數值]
        *   按性別: 男 [數值], 女 [數值]
    *   **離職員工**: 總數 [數值] 人，離職率 [數值] %
        *   按年齡層/性別細分 (同上)
*   **員工福利 (401-2)**:
    *   列出全職員工享有但兼職/臨時員工沒有的福利 (如：人壽保險、醫療保健、持股計畫)。
*   **育嬰假 (401-3)**:
    *   符合資格人數: [數值]
    *   實際申請人數: [數值]
    *   復職率: [數值] % (復職人數 / 應復職人數)
    *   留任率: [數值] % (復職滿12個月人數 / 復職人數)

### 2.2 勞資關係 (GRI 402)
*   **最短預告期 (402-1)**: 說明在發生重大營運變更前，給予員工的最短通知週數。

### 2.3 職業安全衛生 (GRI 403)
> **要求**: 詳細揭露職安衛管理系統與績效。

*   **管理系統 (403-1/8)**:
    *   是否導入 ISO 45001? [是/否]
    *   受管理系統涵蓋的員工比例: [數值] %
*   **危害辨識與風險評估 (403-2)**: 說明通報工作相關危害的流程與保護機制。
*   **勞工參與 (403-4)**: 職安衛委員會中勞工代表的比例: [數值] %
*   **職業傷害 (403-9)**:
    *   **員工**:
        *   死亡人數: [數值]
        *   嚴重職業傷害人數 (不含死亡): [數值]
        *   可記錄職業傷害總數: [數值]
        *   **工傷頻率 (FR)**: [數值] (每百萬工時)
        *   **主要傷害類型**: (如 跌倒、機械捲入)
    *   **非員工工作者** (如承攬商):
        *   死亡人數: [數值]
        *   可記錄職業傷害總數: [數值]
*   **職業病 (403-10)**: 經認定的職業病件數與類型。

### 2.4 教育訓練與職涯發展 (GRI 404)
> **要求**: 量化投入在員工培育的資源與成效。

*   **平均受訓時數 (404-1)**:
    *   **全體平均**: [數值] 小時/人
    *   **按性別**: 男 [數值], 女 [數值]
    *   **按職類**: 高階主管 [數值], 中階主管 [數值], 一般職員 [數值]
*   **職能提升計畫 (404-2)**: 描述協助員工提升技能或轉職的具體方案 (如 數位轉型培訓、退休規劃)。
*   **績效考核 (404-3)**: 定期接受績效與職涯發展檢核的員工比例: [數值] %

### 2.5 多元化與平等機會 (GRI 405)
> **要求**: 展現組織內部的多元包容性與薪酬公平。

*   **治理單位與員工多元化 (405-1)**:
    *   **董事會**: 女性比例 [數值] %, 年齡層分布。
    *   **全體員工**: 女性比例 [數值] %, 少數族群/弱勢團體比例 [數值] %。
*   **薪酬平等 (405-2)**:
    *   計算各職級的「女性對男性基本薪資與報酬比率」。
    *   (例如：高階主管 0.95, 一般職員 1.0)

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 員工檔案
interface Employee {
  id: string;
  gender: 'Male' | 'Female' | 'Other';
  ageGroup: 'Under30' | '30-50' | 'Over50';
  category: 'SeniorMgmt' | 'MiddleMgmt' | 'Staff';
  type: 'FullTime' | 'PartTime' | 'Temporary';
  hireDate: string;
  terminationDate?: string;
  hourlyRate: number; // 用於計算薪酬比率
}

// 職安衛事件
interface SafetyIncident {
  id: string;
  date: string;
  victimType: 'Employee' | 'Contractor';
  type: 'Fatality' | 'HighConsequence' | 'Recordable';
  injuryType: string; // e.g., 'Fall', 'Cut'
  lostDays: number;
}

// 訓練記錄
interface TrainingRecord {
  id: string;
  employeeId: string;
  courseName: string;
  hours: number;
  date: string;
  category: 'Skills' | 'Compliance' | 'Leadership';
}

// 績效考核記錄
interface PerformanceReview {
  id: string;
  employeeId: string;
  date: string;
  hasCareerDevelopmentPlan: boolean;
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 人力資源分析師 (HRDataAnalyst)
*   **職責**: 
    *   連接 HRIS 系統，計算流動率、留任率。
    *   分析薪酬數據，計算性別薪酬差距 (Gender Pay Gap)。
    *   統計教育訓練時數。
*   **輸入**: 員工名冊、薪資單、訓練記錄。
*   **輸出**: 人力資本數據表 (GRI 401/404/405)。

### 4.2 職安衛官 (SafetyOfficer)
*   **職責**: 
    *   管理職安衛事件簿，計算工傷頻率 (FR) 與嚴重率 (SR)。
    *   追蹤 ISO 45001 合規狀態。
    *   識別高風險作業環境。
*   **輸入**: 事故通報單、工時記錄。
*   **輸出**: 職業安全衛生績效報告 (GRI 403)。

### 4.3 人才發展顧問 (TalentDevelopmentAdvisor)
*   **職責**: 
    *   根據公司策略建議年度培訓計畫。
    *   分析員工技能缺口 (Skill Gap)。
    *   生成「職能提升計畫」的描述文本。
*   **輸入**: 績效考核結果、公司策略目標。
*   **輸出**: 人才發展策略建議書。

---

## 5. 用戶操作流程 (User Flow)

1.  **人事資料同步**: 系統從 HR 系統匯入員工基本資料與異動記錄。
2.  **工時與事故輸入**: 職安衛人員輸入每月總工時與發生之工傷事件。
3.  **訓練數據彙整**: 匯入內部與外部訓練時數記錄。
4.  **指標自動計算**: 系統自動計算流動率、工傷頻率、平均訓練時數、薪酬比率。
5.  **定性內容補充**: 用戶填寫福利制度、職安衛管理系統描述、培訓策略等文字內容。
6.  **報告生成**: 產出包含圖表與文字的完整幸福職場報告。

```

---

<a id="file-docs-social-產品責任_完整文檔-md"></a>
# File: docs/Social/產品責任_完整文檔.md

```markdown
# M2.13 產品責任模組 (Product Responsibility) - 完整文檔

> **設計原則**: 本模組整合 **GRI 416 (客戶健康與安全)**、**GRI 417 (行銷與標示)** 與 **GRI 418 (客戶隱私)**，旨在展現企業對產品全生命週期的責任，從設計安全、資訊透明到隱私保護。

## 1. 模組概述

*   **目標報告**: 產品責任與客戶權益報告 (Product Responsibility & Customer Rights Report)
*   **適用標準**: GRI 416, 417, 418
*   **關聯標準**: ISO 9001 (品質管理), ISO 27001 (資訊安全), GDPR (歐盟個資法)
*   **主要產出**: 
    1.  產品健康安全評估表 (Product Safety Assessment)
    2.  產品標示合規清單 (Labeling Compliance Checklist)
    3.  隱私保護與資安事件報告 (Privacy & Security Incident Report)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 客戶健康與安全 (GRI 416)
> **要求**: 揭露產品在生命週期各階段的健康安全評估情形。

*   **衝擊評估 (416-1)**:
    *   主要產品/服務類別總數: [數值]
    *   已進行健康與安全衝擊評估的比例: [數值] %
    *   **評估階段**: (如 研發設計、製造、儲存、使用、廢棄回收)。
*   **違規事件 (416-2)**:
    *   違反法規且被裁罰的事件數: [數值]
    *   違反法規但僅被警告的事件數: [數值]
    *   違反自願性準則的事件數: [數值]
    *   **重大事件描述**: (如 產品召回事件)。

### 2.2 產品資訊與標示 (GRI 417)
> **要求**: 確保產品資訊透明，並符合標示法規。

*   **標示要求 (417-1)**:
    *   需提供資訊的產品比例: [數值] %
    *   **資訊類型**: (如 成分來源、安全使用說明、處置方法)。
*   **違規事件 (417-2)**:
    *   違反標示法規且被裁罰的事件數: [數值]
    *   違反標示法規但僅被警告的事件數: [數值]
    *   違反自願性標示準則的事件數: [數值]
*   **行銷違規 (417-3)**:
    *   違反行銷傳播 (如 廣告不實) 法規的事件數: [數值]

### 2.3 客戶隱私 (GRI 418)
> **要求**: 揭露客戶資料保護的成效與洩漏事件。

*   **隱私投訴 (418-1)**:
    *   經證實的投訴總數: [數值]
        *   來自外部客戶: [數值]
        *   來自監管機構: [數值]
*   **資料遺失/外洩**:
    *   已確認的客戶資料遺失或遭竊事件數: [數值]
    *   受影響的客戶數量: [數值]
    *   **補救措施**: (如 通知客戶、強化資安防護)。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 產品安全評估記錄
interface ProductSafetyAssessment {
  id: string;
  productLine: string;
  assessmentDate: string;
  lifecycleStages: ('Design' | 'Production' | 'Use' | 'Disposal')[];
  hazardsIdentified: string[]; // e.g., "Choking hazard", "Chemical leakage"
  mitigationMeasures: string[];
  compliant: boolean;
}

// 合規違規事件 (通用於 416/417)
interface ComplianceIncident {
  id: string;
  date: string;
  category: 'HealthSafety' | 'Labeling' | 'Marketing';
  productName: string;
  description: string;
  consequence: 'Fine' | 'Warning' | 'VoluntaryCodeBreach';
  fineAmount?: number;
  correctiveAction: string;
}

// 隱私事件記錄
interface PrivacyIncident {
  id: string;
  date: string;
  source: 'CustomerComplaint' | 'RegulatoryBody' | 'InternalAudit';
  type: 'DataBreach' | 'DataLoss' | 'UnauthorizedAccess';
  affectedUserCount: number;
  status: 'Investigating' | 'Resolved';
  remediation: string;
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 品保經理 (QualityAssuranceManager)
*   **職責**: 
    *   追蹤產品開發流程中的安全評估記錄 (GRI 416-1)。
    *   管理產品召回 (Recall) 流程與記錄。
    *   確認產品標示是否符合銷售國法規 (GRI 417-1)。
*   **輸入**: PLM (產品生命週期管理) 系統、品管報告。
*   **輸出**: 產品安全與標示合規報告。

### 4.2 資安官 (CISO_Agent)
*   **職責**: 
    *   監控資安事件與個資外洩風險 (GRI 418-1)。
    *   統計隱私投訴案件。
    *   維護 ISO 27001 合規狀態。
*   **輸入**: 資安監控中心 (SOC) 警報、客訴系統。
*   **輸出**: 客戶隱私保護績效報告。

### 4.3 法務合規專員 (RegulatoryComplianceSpecialist)
*   **職責**: 
    *   追蹤行銷廣告的合規性 (GRI 417-3)。
    *   記錄因違規導致的罰款與訴訟。
*   **輸入**: 法務案件系統、政府公文。
*   **輸出**: 違規事件統計表。

---

## 5. 用戶操作流程 (User Flow)

1.  **產品盤點**: 系統匯入主要產品線清單。
2.  **評估勾選**: 針對每個產品線，勾選已完成的健康安全評估階段 (如 設計、製造)。
3.  **事件登錄**: 
    *   品保人員登錄產品召回或標示錯誤事件。
    *   法務人員登錄廣告裁罰案件。
    *   資安人員登錄個資外洩或隱私投訴案件。
4.  **統計分析**: 系統自動計算評估覆蓋率與違規件數。
5.  **報告生成**: 產出包含產品安全承諾與隱私保護績效的完整報告。

```

---

<a id="file-docs-social-社區參與_完整文檔-md"></a>
# File: docs/Social/社區參與_完整文檔.md

```markdown
# M2.8 社區參與模組 (Local Communities) - 完整文檔

> **設計原則**: 本模組依據 **GRI 413: Local Communities 2016** 標準設計，強調「社會許可 (Social License to Operate)」。不僅是慈善捐贈，更重視營運活動對當地社區的衝擊評估、溝通議合與負面影響的減緩。

## 1. 模組概述

*   **目標報告**: 社區參與與社會衝擊報告 (Community Engagement & Social Impact Report)
*   **適用標準**: GRI 413: Local Communities 2016
*   **關聯標準**: IFC Performance Standard 1 (社會與環境評估), AA1000SES (利害關係人議合)
*   **主要產出**: 
    1.  社區議合地圖 (Community Engagement Map)
    2.  社會衝擊評估報告 (Social Impact Assessment, SIA)
    3.  申訴機制運作報告 (Grievance Mechanism Report)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 社區議合與發展計畫 (GRI 413-1)
> **要求**: 揭露已實施社區議合、衝擊評估或發展計畫的營運據點比例。

*   **實施比例**: 
    *   總營運據點數: [數值]
    *   已實施議合活動的據點數: [數值]
    *   覆蓋率: [數值] %
*   **議合活動類型**: (需勾選各據點實施的項目)
    *   社會衝擊評估 (Social impact assessments)
    *   環境衝擊評估與持續監測 (Environmental impact assessments and ongoing monitoring)
    *   公開揭露評估結果 (Public disclosure of results)
    *   當地社區諮詢委員會 (Local community consultation committees)
    *   廣泛的利害關係人議合流程 (Broad based stakeholder engagement processes)
    *   正式的申訴機制 (Formal grievance mechanisms)

### 2.2 負面衝擊管理 (GRI 413-2)
> **要求**: 揭露對當地社區造成重大負面衝擊的營運活動。

*   **重大負面衝擊**:
    *   **環境面**: (如 噪音、粉塵、水汙染)。
    *   **社會面**: (如 土地徵收、迫遷、文化遺產破壞)。
    *   **經濟面**: (如 當地物價上漲、傳統生計喪失)。
*   **受影響社區**:
    *   社區名稱與位置。
    *   受影響人數估算。
    *   脆弱群體 (Vulnerable groups) 識別。
*   **減緩措施**: 針對每個負面衝擊，說明採取的補救或減緩行動。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 社區議合專案
interface CommunityEngagement {
  id: string;
  siteId: string;
  programType: 'SIA' | 'ConsultationCommittee' | 'GrievanceMechanism' | 'DevelopmentProgram';
  description: string;
  beneficiaries: number; // 受益人數
  startDate: string;
  status: 'Planning' | 'Active' | 'Completed';
}

// 負面衝擊記錄
interface NegativeImpact {
  id: string;
  siteId: string;
  impactType: 'Environmental' | 'Social' | 'Economic';
  description: string; // e.g., "Construction noise affecting nearby school"
  affectedCommunity: string;
  severity: 'High' | 'Medium' | 'Low';
  mitigationAction: string;
  status: 'Open' | 'Mitigated' | 'Resolved';
}

// 申訴案件
interface Grievance {
  id: string;
  date: string;
  siteId: string;
  complainantType: 'CommunityMember' | 'NGO' | 'Other';
  category: 'Pollution' | 'LandDispute' | 'Behavior' | 'Other';
  description: string;
  resolutionDate?: string;
  outcome: string;
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 社區聯絡官 (CommunityLiaison)
*   **職責**: 
    *   維護「利害關係人地圖」，記錄各據點周邊的社區組織。
    *   管理申訴機制 (Grievance Mechanism)，追蹤案件處理進度。
    *   記錄社區諮詢會議的結論與承諾。
*   **輸入**: 會議記錄、申訴信箱、訪談筆記。
*   **輸出**: 社區議合活動記錄 (GRI 413-1)。

### 4.2 社會衝擊評估員 (SocialImpactAssessor)
*   **職責**: 
    *   執行社會衝擊評估 (SIA)，識別潛在的負面影響。
    *   分析營運活動對當地就業、基礎設施的影響。
    *   監測脆弱群體 (如 原住民、婦女) 是否受到不成比例的影響。
*   **輸入**: 營運計畫書、當地人口統計資料。
*   **輸出**: 負面衝擊評估報告 (GRI 413-2)。

### 4.3 專案經理 (CSRProjectManager)
*   **職責**: 
    *   規劃與執行社區發展計畫 (如 教育、醫療、生計支持)。
    *   評估專案的社會投資報酬率 (SROI)。
*   **輸入**: 專案預算表、結案報告。
*   **輸出**: 社區發展績效報告。

---

## 5. 用戶操作流程 (User Flow)

1.  **據點盤點**: 系統列出所有營運據點，用戶標記周邊的關鍵社區。
2.  **議合檢核**: 針對每個據點，勾選已實施的議合措施 (如 是否有申訴管道？是否有定期會議？)。
3.  **衝擊登錄**: 
    *   輸入已識別的負面衝擊 (如 擴廠施工噪音)。
    *   指派負責人制定減緩措施。
4.  **申訴管理**: 系統化記錄來自社區的投訴案件，追蹤至結案。
5.  **報告生成**: 產出包含議合覆蓋率與負面衝擊管理表的完整報告。

```

---

<a id="file-docs-standards-regulatory_standards_comparison-md"></a>
# File: docs/Standards/Regulatory_Standards_Comparison.md

```markdown
# 法規與標準對照總覽 (Regulatory & Standards Comparison)

> **目的**: 本文檔彙整 **NetZeroPath** 平台所支援的國際永續揭露標準，並分析各標準間的異同與整合策略。提供對照參考，協助企業釐清合規要求。

---

## 1. 國際準則架構對照

| 標準名稱 | 適用對象 | 核心關注點 | **NetZeroPath 支援模組** |
| :--- | :--- | :--- | :--- |
| **GRI** | 所有組織 | 對經濟、環境與社會的衝擊 (Impact) | **GRI 準則報告模組** |
| **SASB** | 上市櫃公司 | 對財務狀況的影響 (Financial Materiality) | **IFRS S1 / SASB 模組** |
| **TCFD** | 所有組織 | 氣候相關風險與機會 | **TCFD / IFRS S2 模組** |
| **IFRS S1** | 上市櫃公司 | 永續相關財務資訊揭露一般要求 | **IFRS S1 / SASB 模組** |
| **IFRS S2** | 上市櫃公司 | 氣候相關揭露 | **TCFD / IFRS S2 模組** |
| **GHG Protocol** | WRI / WBCSD | **溫室氣體盤查標準**<br>範疇一、二、三計算方法 | 所有組織 | 碳資產管理 (Carbon Management) |

---

## 2. 台灣金管會規範對照

### 2.1 上市櫃公司永續發展路徑圖
*   **階段一 (2023)**: 資本額 100 億以上及鋼鐵、水泥業，需完成個體盤查。
*   **階段二 (2025)**: 資本額 100 億以上及鋼鐵、水泥業，需完成合併報表子公司盤查。
*   **階段三 (2026)**: 資本額 50-100 億，需完成個體盤查。
*   **階段四 (2027)**: 全體上市櫃公司完成個體盤查。

### 2.2 永續報告書作業辦法 (2024 修正)
*   **參考準則**: 必須依據 GRI 準則編製。
*   **氣候揭露**: 必須專章揭露氣候相關資訊 (參考 TCFD)。
*   **產業揭露**: 特定產業 (食品、化工、金融等) 需揭露加強指標 (參考 SASB)。
*   **確信要求**: 特定產業及資本額 20 億以上者，報告書需經第三方確信。

---

## 3. 雙重重大性 (Double Materiality) 概念圖

CarbonPath 平台採用歐盟 CSRD 倡導的「雙重重大性」概念，整合 GRI 與 SASB/IFRS 視角：

*   **Impact Materiality (GRI)**: Inside-Out，企業營運對外部環境與社會的影響。
*   **Financial Materiality (SASB/IFRS)**: Outside-In，外部環境與社會議題對企業財務價值的影響。

**整合方式**:
在「重大性分析模組」中，我們先進行 Impact Materiality 評估 (GRI)，再疊加 Financial Materiality 評估 (SASB)，最終產出雙重重大性矩陣，作為報告書揭露的核心依據。

---

## 4. GRI 準則詳細實務指引 (Detailed GRI Implementation Guide)

### GRI 1: 基礎 (Foundation)
*   **類別**: 通用準則
*   **對應台灣法規**: 證券交易法 (資訊揭露)、公司法 (企業社會責任)
*   **對應國際標準/公約**: ISO 26000 (社會責任指引)
*   **實務執行/檢查重點**:
    1.  **確立報導原則**: 依循 GRI 1 準則，定義報告書的報導原則，如準確性、平衡性、清晰性、可比較性等。
    2.  **設計報告書架構**: 規劃報告書的章節結構，確保邏輯清晰，並建立一個初步的 GRI 內容索引。
    3.  **高階治理單位覆核**: 將報告書的報導原則與架構提報至董事會或永續發展委員會進行審核與批准。
*   **建議衡量指標 (KPIs)**:
    1.  **提升報告可信度**: 年度報告書取得第三方有限保證 (Limited Assurance) 或以上等級之確信/查證。 (IWA 48: 7.7)
    2.  **GRI 內容索引完整度**: GRI 內容索引揭露率 > 95%。
*   **主要負責部門**: 永續發展委員會, 董事會

### GRI 2: 一般揭露 (General Disclosures)
*   **類別**: 通用準則
*   **對應台灣法規**: 公司法 (治理架構)、證券交易法 (議事規則)、勞動基準法 (勞動條件)
*   **對應國際標準/公約**: ISO 26000
*   **實務執行/檢查重點**:
    1.  **治理架構圖**: 繪製並說明公司的治理架構，包含董事會、功能性委員會及永續發展委員會的權責。
    2.  **利害關係人議合**: 執行 AA1000 SES 標準，鑑別利害關係人，並記錄其溝通管道、頻率與關注議題。
    3.  **薪酬政策**: 揭露董事會與高階管理層的薪酬決定流程，並說明與永續績效的連結。
*   **建議衡量指標 (KPIs)**:
    1.  **董事會出席率**: 年度董事會平均出席率 > 90%。 (IWA 48: 7.4)
    2.  **利害關係人議合廣度**: 年度議合場次 > 5 場，涵蓋至少 80% 的主要利害關係人類別。
    3.  **ESG 績效連結薪酬**: 將至少 15% 的高階主管變動薪酬與 ESG 績效目標連結。
*   **主要負責部門**: 永續發展委員會, 公司治理單位, 人資部門

### GRI 3: 重大主題 (Material Topics)
*   **類別**: 通用準則
*   **對應台灣法規**: 上市公司編製與申報永續報告書作業辦法
*   **對應國際標準/公約**: ESRS (歐洲永續報告準則)、TCFD
*   **實務執行/檢查重點**:
    1.  **執行雙重重大性分析**: 同時從「衝擊重大性」(由內而外) 與「財務重大性」(由外而內) 兩個維度評估議題。
    2.  **繪製重大性矩陣圖**: 將評估結果視覺化，並設定閥值以篩選出最終的重大主題。
    3.  **撰寫管理方針 (DORA)**: 針對每個重大主題，依循 GRI 3-3 的要求，撰寫其管理方針、目標與績效指標。
*   **建議衡量指標 (KPIs)**:
    1.  **重大主題鑑別更新**: 每年重新執行一次完整的重大性分析流程。
    2.  **問卷回收有效性**: 外部利害關係人問卷有效回收率 > 60%。
    3.  **重大主題管理覆蓋率**: 100% 的重大主題皆已揭露管理方針，且其中 > 80% 已設定量化目標。
*   **主要負責部門**: 永續發展委員會, 風險管理部門

### GRI 201: 經濟績效 (Economic Performance)
*   **類別**: 經濟
*   **對應台灣法規**: 公司法 (股東權益)、會計師法 (財務報表查核)
*   **對應國際標準/公約**: ISO 14064 (溫室氣體)、SDGs: 8.1
*   **實務執行/檢查重點**:
    1.  **編製經濟價值創造與分配表 (EVG&D)**: 依據財報數據，計算產生、分配與保留的經濟價值。
    2.  **氣候風險財務量化**: 依 TCFD 框架，嘗試量化轉型風險（如碳費）與實體風險（如營運中斷）對財務的潛在影響。
    3.  **退休金計畫評估**: 定期精算確定提撥/給付計畫的財務健全度。
*   **建議衡量指標 (KPIs)**:
    1.  **經濟價值留存率**: 年度留存經濟價值 / 年度產生經濟價值 > 10%。
    2.  **氣候轉型投資**: 年度氣候相關資本支出（如：節能設備、再生能源）佔總資本支出 > 5%。 (IWA 48: 5.4.3 KPI 7)
    3.  **退休金提撥率**: 符合或優於法規要求的 6%。
*   **主要負責部門**: 財務部門, 會計部門

### GRI 202: 市場地位 (Market Presence)
*   **類別**: 經濟
*   **對應台灣法規**: 勞動基準法 (基本工資)、性別工作平等法 (同工同酬)
*   **對應國際標準/公約**: ISO 26000、SDGs: 10.2, 8.5
*   **實務執行/檢查重點**:
    1.  **薪資結構分析**: 針對主要營運據點，計算基層正職員工的標準起薪，並與當地法定最低工資進行比較。
    2.  **高階主管國籍盤點**: 統計各重要營運據點的高階主管國籍，計算在地化比例。
    3.  **同工同酬檢視**: 定期檢視相同職級與績效的男女員工薪酬差異。
*   **建議衡量指標 (KPIs)**:
    1.  **保障基層生活**: 所有營運據點的基層員工標準起薪 > 當地法定最低工資 1.2 倍。 (IWA 48: 6.4.2)
    2.  **在地化管理**: 重要營運據點的高階主管在地聘用比例 > 80%。
*   **主要負責部門**: 人資部門

### GRI 203: 間接經濟衝擊 (Indirect Economic Impacts)
*   **類別**: 經濟
*   **對應台灣法規**: 政府採購法 (社會責任條款)
*   **對應國際標準/公約**: ISO 26000、SDGs: 9.1, 11.a
*   **實務執行/檢查重點**:
    1.  **基礎設施投資盤點**: 列出公司在營運地區進行的重大基礎設施投資（如交通、水利、通訊），並說明其對當地經濟的正面影響。
    2.  **社會投資專案評估**: 針對社區投資專案（如教育、醫療），評估其創造的社會價值與間接經濟效益。
    3.  **供應鏈在地化**: 分析在地採購對支持當地就業與經濟發展的貢獻。
*   **建議衡量指標 (KPIs)**:
    1.  **社會投資承諾**: 年度社會投資總金額 > 營業收入之 0.1%。
    2.  **志工時數目標**: 員工平均志工時數 > 4 小時/年。 (IWA 48: 6.4.3 KPI 11)
*   **主要負責部門**: 公共關係部, 永續發展部門

### GRI 204: 採購實務 (Procurement Practices)
*   **類別**: 經濟
*   **對應台灣法規**: 政府採購法 (綠色採購)
*   **對應國際標準/公約**: ISO 20400 (永續採購)
*   **實務執行/檢查重點**:
    1.  **定義「在地供應商」**: 明確定義「在地」的範圍（如：同一國家、同一省/州），並在報告中說明。
    2.  **建立採購數據追蹤系統**: 在採購系統中標註供應商所在地，以利數據統計。
    3.  **設定在地採購目標**: 制定逐年提升在地採購比例的具體目標與行動方案。
*   **建議衡量指標 (KPIs)**:
    1.  **在地採購目標**: 主要營運據點的在地採購金額比例 > 50%。
    2.  **永續採購目標**: 與具備永續認證（如 ISO 14001）的供應商交易金額比例 > 30%。 (IWA 48: 5.4.3 KPI 8)
*   **主要負責部門**: 採購部門

### GRI 205: 反貪腐 (Anti-corruption)
*   **類別**: 經濟
*   **對應台灣法規**: 貪污治罪條例 (反賄賂)、商業會計法 (憑證保存)
*   **對應國際標準/公約**: ISO 37001 (反賄賂管理系統)
*   **實務執行/檢查重點**:
    1.  **高風險單位評估**: 針對採購、業務、財務等高風險部門，定期進行貪腐風險評估與情境分析。
    2.  **建立申訴管道**: 設立獨立、保密的內外部檢舉管道，並制定檢舉人保護政策。
    3.  **溝通與訓練**: 對全體員工及董事會成員進行反貪腐政策的溝通與訓練，並留下紀錄。
*   **建議衡量指標 (KPIs)**:
    1.  **零貪腐事件**: 年度經證實的貪腐事件 = 0 件。 (IWA 48: 7.4.2 KPI 2)
    2.  **訓練覆蓋率**: 董事會與高風險單位員工的反貪腐訓練完成率 = 100%。
*   **主要負責部門**: 法務部門, 稽核部門

### GRI 206: 反競爭行為 (Anti-competitive Behavior)
*   **類別**: 經濟
*   **對應台灣法規**: 公平交易法 (反聯合行為)
*   **對應國際標準/公約**: ISO 37001
*   **實務執行/檢查重點**:
    1.  **法規鑑別**: 定期鑑別並更新營運所在地適用的公平交易與反壟斷法規。
    2.  **政策與訓練**: 制定明確的禁止聯合行為、掠奪性定價等反競爭行為的內部政策，並對相關部門（如業務、行銷）進行訓練。
    3.  **合約審查**: 在與經銷商、合作夥伴簽訂合約時，由法務部門審查是否含有限制競爭的條款。
*   **建議衡量指標 (KPIs)**:
    1.  **零違規目標**: 年度因反競爭行為而遭主管機關裁罰或法律訴訟的案件 = 0 件。
*   **主要負責部門**: 法務部門

### GRI 207: 稅務 (Tax)
*   **類別**: 經濟
*   **對應台灣法規**: 稅捐稽徵法 (誠實申報)
*   **對應國際標準/公約**: ISO 37001、OECD BEPS
*   **實務執行/檢查重點**:
    1.  **制定稅務政策**: 由董事會核准並公開揭露公司的稅務治理政策與策略。
    2.  **國別報告 (CbCR) 準備**: 依據 OECD BEPS 行動計畫13的要求，準備國別報告所需數據。
    3.  **利害關係人溝通**: 說明如何與稅務主管機關等利害關係人就稅務議題進行溝通。
*   **建議衡量指標 (KPIs)**:
    1.  **透明揭露**: 每年發布國別報告 (CbCR)，並說明有效稅率與法定稅率之差異。
    2.  **稅務爭議管理**: 年度無重大稅務處罰案件。
*   **主要負責部門**: 財務部門, 會計部門

### GRI 301-1: 所用物料的重量或體積 (Materials used by weight or volume)
*   **類別**: 環境
*   **對應台灣法規**: 廢棄物清理法 (第31條-流向申報)、資源回收再利用法 (第15條-再生資源項目)
*   **對應國際標準/公約**: ISO 14001、WEEE指令、UN SDG 12.2
*   **實務執行/檢查重點**:
    1.  **物料衡算**: 建立系統性的物料追蹤機制，從採購入庫到產出廢棄，掌握物料流。
    2.  **區分再生與非再生**: 在物料清冊中明確標示每一項物料是屬於再生或非再生來源。
    3.  **數據驗證**: 定期核對採購紀錄、倉儲紀錄與生產紀錄，確保數據準確性。
*   **建議衡量指標 (KPIs)**:
    1.  **物料密集度降低**: 單位產品的原物料使用量較前一年度下降 > 2%。
    2.  **再生材料使用**: 再生原物料佔總物料使用比例 > 10%。
*   **主要負責部門**: 採購部門, 生產管理部門

### GRI 301-2: 使用回收再利用的物料 (Recycled input materials used)
*   **類別**: 環境
*   **對應台灣法規**: 資源回收再利用法 (第6條-再生資源回收體系)
*   **對應國際標準/公約**: ISO 14006 (生態化設計)、歐盟循環經濟行動計畫、UN SDG 12.5
*   **實務執行/檢查重點**:
    1.  **供應商合作**: 與供應商合作，要求或鼓勵其提供含有回收成分的物料，並索取證明文件。
    2.  **研發導入**: 在產品設計階段，優先考慮使用回收材料，並進行產品信賴性測試。
    3.  **包材減量**: 評估並導入使用回收紙、回收塑膠等再生包材。
*   **建議衡量指標 (KPIs)**:
    1.  **回收料使用目標**: 主要產品線的回收料使用率 > 20%。
    2.  **包材回收率目標**: 產品包材回收率 > 80%。
*   **主要負責部門**: 研發部門, 採購部門

### GRI 302-1: 組織內部的能源消耗量 (Energy consumption within the organization)
*   **類別**: 環境
*   **對應台灣法規**: 能源管理法 (第8條-能源用戶)
*   **對應國際標準/公約**: ISO 50001 (能源管理)、巴黎協定、UN SDG 7.2
*   **實務執行/檢查重點**:
    1.  **建立能源清冊**: 盤點所有能源使用種類（電力、汽油、柴油、天然氣等）。
    2.  **數據收集**: 定期（如每月）從電費單、加油紀錄、天然氣帳單等來源收集使用量。
    3.  **統一單位換算**: 將所有能源使用量換算為共通單位（如百萬焦耳 GJ），以便加總與比較。
*   **建議衡量指標 (KPIs)**:
    1.  **再生能源佔比**: 再生能源佔總能源消耗量比例 > 15%。 (IWA 48: 5.4.2 KPI 1)
    2.  **能源密集度下降**: 單位營收之能源消耗量較前一年度下降 > 3%。 (IWA 48: 5.4.2 KPI 6)
*   **主要負責部門**: 廠務部門, 環安衛部門

### GRI 302-4: 減少能源消耗 (Reduction of energy consumption)
*   **類別**: 環境
*   **對應台灣法規**: 氣候變遷因應法 (第25條-效能標準)
*   **對應國際標準/公約**: ISO 50001、UN SDG 7.3
*   **實務執行/檢查重點**:
    1.  **設定節能目標**: 制定具體的年度節能目標（如：節電率 1%）。
    2.  **發掘節能機會**: 透過能源查核，找出高耗能設備或流程，並規劃改善方案（如更換LED燈具、空壓機系統優化）。
    3.  **追蹤與驗證**: 記錄各節能方案的執行前後數據，計算實際節能量，並與目標比對。
*   **建議衡量指標 (KPIs)**:
    1.  **年度節能目標**: 總能源消耗量較前一年度減少 > 2%。
    2.  **節能專案執行率**: 年度節能專案計畫完成率 > 90%。
*   **主要負責部門**: 廠務部門, 環安衛部門

### GRI 303-3: 取水量 (Water withdrawal)
*   **類別**: 環境
*   **對應台灣法規**: 水利法 (第18條-用水計畫)
*   **對應國際標準/公約**: ISO 14046 (水足跡)、EU水框架指令、UN SDG 6.4
*   **實務執行/檢查重點**:
    1.  **水源盤點**: 鑑別所有取水來源（自來水、地下水、地表水等）。
    2.  **裝設計量設備**: 在主要取水口安裝水錶，確保數據準確。
    3.  **風險評估**: 使用 WRI Aqueduct 等工具，評估營運據點是否位於水資源壓力區。
*   **建議衡量指標 (KPIs)**:
    1.  **用水密集度下降**: 單位營收（或單位產量）之總取水量較前一年度下降 > 2%。 (IWA 48: 5.4.2 KPI 2)
    2.  **水回收率提升**: 製程水回收再利用率 > 85%。
*   **主要負責部門**: 廠務部門, 環安衛部門

### GRI 304: 生物多樣性 (Biodiversity)
*   **類別**: 環境
*   **對應台灣法規**: 野生動物保育法、森林法
*   **對應國際標準/公約**: TNFD (自然相關財務揭露)、生物多樣性公約 (CBD)
*   **實務執行/檢查重點**:
    1.  **執行 LEAP 評估**: 依循 TNFD 的 Locate, Evaluate, Assess, Prepare 流程，識別與評估自然相關的依賴性、衝擊、風險與機會。
    2.  **營運據點篩查**: 盤點是否有營運據點位於或鄰近生物多樣性熱點或保護區。
    3.  **設定 SBTN**: 參考科學基礎自然目標網絡 (SBTN) 的指引，設定保護與恢復自然的量化目標。
*   **建議衡量指標 (KPIs)**:
    1.  **零淨毀林承諾**: 實現供應鏈中高風險農產品（如棕櫚油、大豆）的零淨毀林採購。
    2.  **生態復育投資**: 年度生態復育相關支出 > [設定具體金額或營收比例]。 (IWA 48: 5.4.3 KPI 9)
*   **主要負責部門**: 永續發展部門, 環安衛部門

### GRI 305-1: 直接(範疇一)溫室氣體排放 (Direct (Scope 1) GHG emissions)
*   **類別**: 環境
*   **對應台灣法規**: 氣候變遷因應法 (第21條-排放量盤查)
*   **對應國際標準/公約**: ISO 14064-1 (溫室氣體盤查)、TCFD (氣候相關財務揭露)、SDGs: 13.1
*   **實務執行/檢查重點**:
    1.  **排放源鑑別**: 盤點所有範疇一排放源，如固定燃燒源（鍋爐）、移動燃燒源（公務車）、逸散源（冷媒）。
    2.  **活動數據收集**: 收集各排放源的燃料使用量、冷媒填充量等數據。
    3.  **排放量計算**: 將活動數據乘以對應的排放係數，計算出溫室氣體排放量。
    4.  **第三方查證**: 委託獨立第三方機構對盤查結果進行查證，以確保數據品質。
*   **建議衡量指標 (KPIs)**:
    1.  **範疇一減量目標**: 年度範疇一總排放量較前一年度下降 > 5%。 (IWA 48: 5.4.2 KPI 3)
    2.  **製程逸散減量**: 主要製程的逸散排放量較前一年度減少 > 10%。
*   **主要負責部門**: 環安衛部門, 廠務部門

### GRI 305-2: 能源間接(範疇二)溫室氣體排放 (Energy indirect (Scope 2) GHG emissions)
*   **類別**: 環境
*   **對應台灣法規**: 氣候變遷因應法 (第21條-排放量盤查)
*   **對應國際標準/公約**: ISO 14064-1、TCFD、GHG Protocol
*   **實務執行/檢查重點**:
    1.  **數據收集**: 從電費單收集外購電力、蒸汽、熱或冷的使用量。
    2.  **排放係數選用**: 依 GHG Protocol 指引，分別使用「地區/電網排放係數」(位置基準) 與「電力合約排放係數」(市場基準) 進行計算。
    3.  **揭露再生能源效益**: 在市場基準法下，揭露因購買再生能源憑證或簽訂綠電合約而減少的排放量。
*   **建議衡量指標 (KPIs)**:
    1.  **範疇二減量目標**: 年度範疇二總排放量較前一年度下降 > 2%。 (IWA 48: 5.4.2 KPI 3)
    2.  **綠電採購目標**: 外購電力中，再生能源佔比 > 20%。
*   **主要負責部門**: 環安衛部門, 採購部門

### GRI 306-3: 廢棄物的產生 (Waste generated)
*   **類別**: 環境
*   **對應台灣法規**: 廢棄物清理法 (第31條-事業廢棄物申報)
*   **對應國際標準/公約**: ISO 14001、巴塞爾公約、UN SDG 12.5
*   **實務執行/檢查重點**:
    1.  **廢棄物清冊建立**: 鑑別所有廢棄物種類，並區分為一般/有害、回收/棄置。
    2.  **重量量測**: 要求廢棄物處理商提供準確的過磅單據。
    3.  **流向追蹤**: 確保所有廢棄物皆交由合法的處理商，並保留處理證明（如三聯單）。
*   **建議衡量指標 (KPIs)**:
    1.  **廢棄物密集度下降**: 單位營收（或單位產量）之廢棄物總量較前一年度下降 > 3%。 (IWA 48: 5.4.2 KPI 4)
    2.  **廢棄物回收率提升**: 總廢棄物回收率 > 90%。 (IWA 48: 5.4.2 KPI 5)
*   **主要負責部門**: 環安衛部門, 總務部門

### GRI 307-1: 違反環保法規 (Non-compliance with environmental laws and regulations)
*   **類別**: 環境
*   **對應台灣法規**: 環境基本法 (第32條-公害糾紛處理)
*   **對應國際標準/公約**: ISO 14001、EU環境責任指令
*   **實務執行/檢查重點**:
    1.  **建立法規清冊**: 系統性地鑑別所有適用的環保法規（空、水、廢、毒、噪等）。
    2.  **合規性查核**: 定期（如每半年）由專責單位進行內部合規查核。
    3.  **違規事件管理**: 建立違規事件通報、調查、改善與預防再發的管理程序。
*   **建議衡量指標 (KPIs)**:
    1.  **零重大違規**: 年度因違反環保法規而導致的重大罰款（如 > 100萬台幣）或停工處分 = 0 件。 (IWA 48: 7.4.2 KPI 3)
*   **主要負責部門**: 法務部門, 環安衛部門

### GRI 308-1: 使用環境標準篩選新供應商 (New suppliers that were screened using environmental criteria)
*   **類別**: 環境
*   **對應台灣法規**: 政府採購法 (第96條-綠色採購)
*   **對應國際標準/公約**: ISO 20400 (永續採購)、OECD綠色採購指引
*   **實務執行/檢查重點**:
    1.  **建立篩選準則**: 將環境要求（如：具備 ISO 14001 認證、禁用限用物質聲明）納入新供應商評選問卷或流程中。
    2.  **執行評估**: 在導入新供應商前，確實執行文件審查或實地稽核。
    3.  **分級管理**: 依據評估結果，對供應商進行風險分級，並採取不同的管理強度。
*   **建議衡量指標 (KPIs)**:
    1.  **新供應商篩選率**: 100% 的新供應商皆通過環境準則篩選。
*   **主要負責部門**: 採購部門

### GRI 403-1: 職業安全衛生管理系統 (Occupational health and safety management system)
*   **類別**: 職業安全衛生
*   **對應台灣法規**: 職業安全衛生法 (第23條-管理系統)
*   **對應國際標準/公約**: ISO 45001、CNS 45001
*   **實務執行/檢查重點**:
    1.  **系統建置與驗證**: 導入 ISO 45001 管理系統，並取得外部獨立機構的驗證證書。
    2.  **適用範圍界定**: 明確定義管理系統涵蓋的員工與工作者範圍。
    3.  **內部稽核與管理審查**: 定期執行內部稽核，並由高階管理層召開管理審查會議，確保系統有效運行。
*   **建議衡量指標 (KPIs)**:
    1.  **管理系統覆蓋率**: 主要營運據點的 ISO 45001 驗證覆蓋率 = 100%。
*   **主要負責部門**: 環安衛部門

### GRI 403-2: 危害辨識、風險評估 (Hazard identification, risk assessment, and incident investigation)
*   **類別**: 職業安全衛生
*   **對應台灣法規**: 職業安全衛生法 (第5條-危害辨識)
*   **對應國際標準/公約**: ISO 45001、ILO第155號職安衛公約
*   **實務執行/檢查重點**:
    1.  **建立評估程序**: 制定系統性的危害鑑別與風險評估作業程序。
    2.  **定期執行**: 針對常規與非常規作業，定期（如每年）或在變更管理時執行風險評估。
    3.  **控制措施**: 依循「消除、取代、工程控制、管理控制、個人防護具」的優先順序，規劃並實施風險控制措施。
*   **建議衡量指標 (KPIs)**:
    1.  **高風險作業改善率**: 年度鑑別出的高風險作業項目，改善完成率 > 95%。
*   **主要負責部門**: 環安衛部門, 各廠區主管

### GRI 403-3: 職業健康服務 (Occupational health services)
*   **類別**: 職業安全衛生
*   **對應台灣法規**: 職業安全衛生法 (第20-22條-健康管理)
*   **對應國際標準/公約**: ISO 45001
*   **實務執行/檢查重點**:
    1.  **臨場健康服務**: 依法規聘用或特約醫護人員，提供臨場健康諮詢與服務。
    2.  **健康檢查**: 依法規為員工辦理入職前與定期的健康檢查，並進行分級管理。
    3.  **人因工程改善**: 針對重複性作業或高負荷工作，進行人因工程危害評估與改善。
*   **建議衡量指標 (KPIs)**:
    1.  **特殊健康檢查異常率**: 需複檢或追蹤管理的員工比例 < 5%。
    2.  **零重大職業病**: 年度無新增重大職業病案例。 (IWA 48: 7.4.2 KPI 6)
*   **主要負責部門**: 人資部門, 環安衛部門

### GRI 403-4: 工作者參與諮商 (Worker participation, consultation, and communication on occupational health and safety)
*   **類別**: 職業安全衛生
*   **對應台灣法規**: 職業安全衛生法 (第34條-勞工代表)
*   **對應國際標準/公約**: ISO 45001
*   **實務執行/檢查重點**:
    1.  **設立職安衛委員會**: 依法設立職業安全衛生委員會，並定期召開會議。
    2.  **勞工代表選舉**: 確保委員會中的勞工代表人數不低於三分之一，並由勞工選舉產生。
    3.  **溝通管道**: 建立多元的溝通管道（如提案箱、座談會），讓工作者能反應安全衛生問題。
*   **建議衡量指標 (KPIs)**:
    1.  **會議召開頻率**: 職安衛委員會每季至少召開一次。
    2.  **提案改善率**: 員工提出的安全衛生改善提案，採納並執行比例 > 80%。
*   **主要負責部門**: 環安衛部門

### GRI 403-5: 職業安全衛生教育訓練 (Worker training on occupational health and safety)
*   **類別**: 職業安全衛生
*   **對應台灣法規**: 職業安全衛生法 (第32條-教育訓練)
*   **對應國際標準/公約**: ISO 45001
*   **實務執行/檢查重點**:
    1.  **建立訓練計畫**: 依據法規要求與風險評估結果，制定年度安全衛生教育訓練計畫。
    2.  **訓練執行與記錄**: 確實執行訓練並保留所有課程、講師、學員簽到等紀錄。
    3.  **成效評估**: 評估訓練成效，如透過課後測驗或觀察工作行為改變。
*   **建議衡量指標 (KPIs)**:
    1.  **法定訓練完成率**: 新進與在職人員的法定安全衛生訓練完成率 = 100%。
    2.  **高風險作業訓練**: 從事高風險作業人員的專業訓練時數 > 12 小時/年。
*   **主要負責部門**: 環安衛部門, 人資部門

### GRI 403-9: 職業傷害 (Work-related injuries)
*   **類別**: 職業安全衛生
*   **對應台灣法規**: 職業安全衛生法 (第37條-災害通報)
*   **對應國際標準/公約**: ISO 45001、ILO第155號職安衛公約
*   **實務執行/檢查重點**:
    1.  **事故通報與調查**: 建立事件通報、調查及根本原因分析的程序。
    2.  **傷害統計**: 依據 GRI 或 OSHA 的定義，統計可記錄職業傷害、失能傷害、死亡等數據。
    3.  **績效計算**: 計算並追蹤失能傷害頻率率 (FR)、嚴重率 (SR) 及總和傷害指數 (FSI)。
*   **建議衡量指標 (KPIs)**:
    1.  **零重大職災**: 年度職業傷害死亡人數 = 0。 (IWA 48: 7.4.2 KPI 6)
    2.  **可記錄總傷害率 (TRIR)**: TRIR < 0.5，或低於產業平均值 20%。
    3.  **失能傷害頻率 (FR) 與嚴重率 (SR)**: FR 與 SR 較前一年度下降 > 10%。
*   **主要負責部門**: 環安衛部門

### GRI 401-1: 新聘員工和離職員工 (New employee hires and employee turnover)
*   **類別**: 社會
*   **對應台灣法規**: 勞動基準法 (第9-11條-勞動契約)
*   **對應國際標準/公約**: ISO 26000、ILO第111號歧視公約、UNGC Principles、SDGs: 5.5, 8.5
*   **實務執行/檢查重點**:
    1.  **數據統計**: 從人資系統中，依性別、年齡、地區等維度，統計年度新進與離職員工總數。
    2.  **比率計算**: 計算新進率與離職率，公式 = (期間內新進或離職人數 / 期末總員工人數) * 100%。
    3.  **趨勢分析**: 與歷年數據比較，分析員工流動的趨勢與可能原因。
*   **建議衡量指標 (KPIs)**:
    1.  **降低非自願離職率**: 年度非自願離職率 < 5%。
    2.  **新進員工留任率**: 新進員工滿一年留任率 > 85%。
*   **主要負責部門**: 人資部門

### GRI 402: 勞資關係 (營運變動通知) (Labor/Management Relations)
*   **類別**: 社會
*   **對應台灣法規**: 勞動基準法 (第16條-預告期間)、團體協約法
*   **對應國際標準/公約**: ISO 26000
*   **實務執行/檢查重點**:
    1.  **政策制定**: 在內部規章或團體協約中，明確訂定重大營運變動（如關廠、遷廠、大規模裁員）時，對員工的最小預告期。
    2.  **法規遵循**: 確保公司政策的預告期不低於當地勞動法規的要求。
    3.  **執行檢視**: 當有實際變動發生時，檢視通知流程是否確實依循政策執行。
*   **建議衡量指標 (KPIs)**:
    1.  **預告期優於法規**: 重大營運變動的最小預告期 > 法規要求 2 週。
*   **主要負責部門**: 人資部門

### GRI 404: 訓練與教育 (Training and Education)
*   **類別**: 社會
*   **對應台灣法規**: 職業訓練法
*   **對應國際標準/公約**: ISO 10015 (品質管理-訓練指導綱要)
*   **實務執行/檢查重點**:
    1.  **訓練需求分析 (TNA)**: 依據公司策略與員工職涯發展，規劃年度訓練計畫。
    2.  **訓練紀錄保存**: 完整記錄每堂課的時數、主題與參與人數。
    3.  **績效與發展檢核**: 建立並執行定期的員工績效考核與職涯發展面談制度。
*   **建議衡量指標 (KPIs)**:
    1.  **平均訓練時數目標**: 員工年度平均訓練時數 > 24 小時。 (IWA 48: 6.4.2)
    2.  **績效考核覆蓋率**: 100% 的正職員工每年至少接受一次正式的績效與職涯發展檢核。
*   **主要負責部門**: 人資部門

### GRI 405-2: 女性對男性基本薪資與薪酬的比率 (Ratio of basic salary and remuneration of women to men)
*   **類別**: 社會
*   **對應台灣法規**: 性別工作平等法 (第10條-同工同酬)
*   **對應國際標準/公約**: ISO 26000、ILO第100號同酬公約、UN婦女賦權原則 (WEPs)
*   **實務執行/檢查重點**:
    1.  **員工分類**: 將員工依據職級或工作性質進行分類。
    2.  **薪酬數據分析**: 在各個員工類別中，分別計算男性與女性員工的基本薪資與總薪酬（含獎金等）的平均數或中位數。
    3.  **比率計算與揭露**: 計算並揭露女性對男性的薪酬比率。
*   **建議衡量指標 (KPIs)**:
    1.  **薪酬平等目標**: 各主要職級的男女平均薪酬比率介於 0.95 ~ 1.05 之間。 (IWA 48: 6.4.2 KPI 2)
*   **主要負責部門**: 人資部門

### GRI 406: 不歧視 (Non-discrimination)
*   **類別**: 社會
*   **對應台灣法規**: 性別工作平等法 (第7條-招募歧視)、就業服務法 (第5條-就業歧視)
*   **對應國際標準/公約**: ISO 26000、UNGC Principle 6
*   **實務執行/檢查重點**:
    1.  **政策宣示**: 制定並公開反歧視與機會均等的政策。
    2.  **申訴機制**: 建立保密且有效的歧視事件申訴與調查程序。
    3.  **事件追蹤**: 記錄所有申訴案件的數量、類型、調查結果與改善行動。
*   **建議衡量指標 (KPIs)**:
    1.  **零歧視事件**: 年度經證實的歧視事件 = 0 件。 (IWA 48: 6.4.2 KPI 1)
*   **主要負責部門**: 人資部門, 法務部門

### GRI 407: 結社自由與團體協商 (Freedom of Association and Collective Bargaining)
*   **類別**: 社會
*   **對應台灣法規**: 工會法 (結社自由)
*   **對應國際標準/公約**: ISO 26000、ILO第87號、第98號公約
*   **實務執行/檢查重點**:
    1.  **政策保障**: 公開聲明尊重員工組織及加入工會的權利。
    2.  **協商實踐**: 若有工會，則與工會簽訂團體協約，並定期進行協商。
    3.  **數據統計**: 統計受團體協約保障的員工人數與比例。
*   **建議衡量指標 (KPIs)**:
    1.  **團體協約覆蓋率**: 團體協約涵蓋員工比例 > 80%。
*   **主要負責部門**: 人資部門

### GRI 408-1: 具童工事件重大風險 (Operations and suppliers at significant risk for incidents of child labor)
*   **類別**: 社會
*   **對應台灣法規**: 勞動基準法 (第44-48條-童工)
*   **對應國際標準/公約**: ISO 26000、ILO第138號、第182號公約
*   **實務執行/檢查重點**:
    1.  **政策禁止**: 明確禁止在自身營運與供應鏈中使用童工。
    2.  **風險評估**: 識別在哪些營運據點或供應商類別（依地區或產業）具有較高的童工風險。
    3.  **稽核與改善**: 對高風險供應商進行稽核，若發現違規，要求其立即改善並採取補救措施。
*   **建議衡量指標 (KPIs)**:
    1.  **零童工事件**: 自身營運與供應鏈中，經查證的童工事件 = 0 件。
*   **主要負責部門**: 採購部門, 人資部門

### GRI 409-1: 具強迫或強制勞動事件重大風險 (Operations and suppliers at significant risk for incidents of forced or compulsory labor)
*   **類別**: 社會
*   **對應台灣法規**: 勞動基準法 (第5條-強迫勞動禁止)
*   **對應國際標準/公約**: ISO 26000、ILO第29號、第105號公約
*   **實務執行/檢查重點**:
    1.  **政策禁止**: 明確禁止任何形式的強迫勞動，如扣押證件、收取不合理仲介費等。
    2.  **風險評估**: 識別具高風險的地區或供應商，特別是涉及外籍移工的供應鏈。
    3.  **稽核與申訴**: 對高風險供應商進行稽核，並為供應鏈勞工建立可信的申訴管道。
*   **建議衡量指標 (KPIs)**:
    1.  **零強迫勞動事件**: 自身營運與供應鏈中，經查證的強迫勞動事件 = 0 件。
*   **主要負責部門**: 採購部門, 人資部門

### GRI 413: 當地社區 (Local Communities)
*   **類別**: 社會
*   **對應台灣法規**: 環境影響評估法 (公眾參與)
*   **對應國際標準/公約**: ISO 26000、UNGC Principles
*   **實務執行/檢查重點**:
    1.  **社區議合**: 建立與營運據點周遭社區的定期溝通機制，如座談會、問卷調查。
    2.  **衝擊評估**: 在新設廠或重大營運變更前，進行社會衝擊評估。
    3.  **發展計畫**: 根據社區需求，規劃並執行社區發展計畫（如贊助、志工活動）。
*   **建議衡量指標 (KPIs)**:
    1.  **社區議合覆蓋率**: 100% 的主要營運據點皆已建立社區議合機制。
    2.  **社區回饋目標**: 年度社區回饋（含現金捐贈、實物捐贈、志工時數換算）總金額 > [設定具體目標]。 (IWA 48: 6.4.3 KPI 10)
*   **主要負責部門**: 公共關係部, 永續發展部門

### GRI 414-1: 新供應商使用社會準則篩選 (New suppliers that were screened using social criteria)
*   **類別**: 社會
*   **對應台灣法規**: 政府採購法 (第101條-不良廠商)
*   **對應國際標準/公約**: ISO 20400、OECD跨國企業準則
*   **實務執行/檢查重點**:
    1.  **建立篩選準則**: 將社會要求（如禁止童工、強迫勞動、職安衛管理）納入新供應商評選問卷或流程中。
    2.  **執行評估**: 在導入新供應商前，確實執行文件審查或實地稽核。
    3.  **數據追蹤**: 統計年度新供應商總數，以及其中通過社會準則篩選的數量。
*   **建議衡量指標 (KPIs)**:
    1.  **新供應商篩選率**: 100% 的新供應商皆通過社會準則篩選。
*   **主要負責部門**: 採購部門

### GRI 415: 公共政策 (政治獻金) (Public Policy)
*   **類別**: 社會
*   **對應台灣法規**: 政治獻金法
*   **對應國際標準/公約**: ISO 37001
*   **實務執行/檢查重點**:
    1.  **政策制定**: 建立透明的政治獻金管理政策，並由董事會層級核准。
    2.  **流程控管**: 所有政治獻金支出需經過內部審核流程，確保合法合規。
    3.  **公開揭露**: 揭露當年度的政治獻金總額，以及主要的捐贈對象類別。
*   **建議衡量指標 (KPIs)**:
    1.  **透明揭露**: 100% 的政治獻金皆依法申報並公開揭露。
    2.  **零違規**: 無任何違反政治獻金法規的事件。
*   **主要負責部門**: 公共關係部, 財務部門

### GRI 416-2: 違反產品服務健康安全法規 (Incidents of non-compliance concerning the health and safety impacts of products and services)
*   **類別**: 社會
*   **對應台灣法規**: 食品安全衛生管理法、消費者保護法 (無過失責任)
*   **對應國際標準/公約**: ISO 22000 (食品安全)、UN消費者保護準則
*   **實務執行/檢查重點**:
    1.  **法規鑑別**: 定期鑑別並更新所有產品適用的健康與安全法規。
    2.  **合規查核**: 建立產品從研發、製造到標示的合規查核流程。
    3.  **事件管理**: 建立產品安全事件（如召回、客訴）的處理與通報程序。
*   **建議衡量指標 (KPIs)**:
    1.  **零重大違規**: 年度因違反產品健康安全法規而導致的重大罰款或產品召回事件 = 0 件。
*   **主要負責部門**: 品保部門, 法務部門

### GRI 417: 行銷與標示 (Marketing and Labeling)
*   **類別**: 社會
*   **對應台灣法規**: 消費者保護法 (資訊揭露)、公平交易法 (廣告真實性)
*   **對應國際標準/公約**: ISO 14020 (環境標誌)
*   **實務執行/檢查重點**:
    1.  **法規遵循**: 確保所有產品標示符合當地法規要求（如成分、產地、製造日期）。
    2.  **廣告審核**: 建立行銷廣告內容的內部審核流程，確保所有宣稱皆有證據支持，避免不實廣告或「漂綠」行為。
    3.  **客訴處理**: 建立處理產品標示與行銷相關客訴的機制。
*   **建議衡量指標 (KPIs)**:
    1.  **零重大違規**: 年度因不實廣告或標示不清而遭主管機關裁罰的事件 = 0 件。 (IWA 48: 7.4.2 KPI 7)
*   **主要負責部門**: 行銷部門, 法務部門

### GRI 418-1: 經證實侵犯客戶隱私投訴 (Substantiated complaints concerning breaches of customer privacy and losses of customer data)
*   **類別**: 社會
*   **對應台灣法規**: 個人資料保護法 (告知義務)
*   **對應國際標準/公約**: ISO 27001 (資訊安全)、GDPR
*   **實務執行/檢查重點**:
    1.  **個資盤點與風險評估**: 盤點公司持有的客戶個資，並評估其外洩風險。
    2.  **政策與程序**: 建立個資保護政策與個資外洩事件的應變通報程序。
    3.  **投訴處理**: 建立處理客戶隱私相關投訴的管道與流程，並記錄所有案件。
*   **建議衡量指標 (KPIs)**:
    1.  **零重大外洩事件**: 年度經證實因公司疏失導致的重大客戶個資外洩事件 = 0 件。 (IWA 48: 7.4.2 KPI 1)
*   **主要負責部門**: 資訊安全部門, 法務部門

```

---

<a id="file-docs-standards-sasb_完整文檔-md"></a>
# File: docs/Standards/SASB_完整文檔.md

```markdown
# 模組 M3.1: SASB 產業準則 (SASB Standards)

> **核心目標**: 依據 SASB (Sustainability Accounting Standards Board) 的 SICS 產業分類，精準識別對企業財務有重大影響的永續議題與指標，並作為 IFRS S1 揭露的基礎。

---

## 1. 模組概覽 (Overview)

SASB 準則的核心價值在於「財務重大性 (Financial Materiality)」，即關注那些會影響企業財務狀況、經營成果與現金流量的 ESG 議題。本模組協助企業從全球 77 個產業標準中，找到適用的一組或多組標準，並進行合規揭露。

### 適用標準
*   **SASB Standards**: 2018 年發布，現由 ISSB (International Sustainability Standards Board) 維護。
*   **IFRS S1**: 要求企業在識別永續風險與機會時，必須參考 SASB 準則。

### 為什麼需要 SASB？
*   **投資人溝通**: 全球主流投資機構 (如 BlackRock, Vanguard) 高度認可的標準。
*   **聚焦重點**: 不同於 GRI 的廣泛揭露，SASB 僅關注對該產業最具財務影響力的少數關鍵議題 (平均每產業 6 個議題，13 個指標)。
*   **可比性**: 提供標準化的量化指標，便於同業比較。

---

## 2. 核心概念與架構

### 2.1 SICS 產業分類 (Sustainable Industry Classification System)
SASB 將經濟活動分為 **11 大部門 (Sectors)** 與 **77 個產業 (Industries)**。
*   **原則**: 依據「資源使用模式」與「永續風險特徵」進行分類，而非傳統的營收來源。
*   **多重屬性**: 一家企業可能涉及多個 SICS 產業 (例如：一家科技公司可能同時適用 "Software & IT Services" 與 "Hardware")。

### 2.2 指標體系
*   **揭露主題 (Disclosure Topics)**: 產業特定的重大議題 (e.g., 資料安全、水資源管理)。
*   **會計指標 (Accounting Metrics)**:
    *   **量化指標 (Quantitative)**: 具體數據 (e.g., 遭駭客入侵次數)。
    *   **討論與分析 (Discussion and Analysis)**: 定性說明 (e.g., 管理資安風險的策略)。
*   **活動指標 (Activity Metrics)**: 用於標準化數據的營運規模指標 (e.g., 產量、員工人數)，以便計算強度。

---

## 3. Agent 協作架構

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **SASBClassifier (產業分析師)** | 產業定位 | 分析企業業務描述 (Business Description)，推薦最適用的 SICS 產業代碼。 |
| **MaterialityAgent (重大性顧問)** | 議題篩選 | 根據選定產業，列出該產業的重大揭露主題與指標。 |
| **DataCollector (數據蒐集員)** | 指標計算 | 引導用戶輸入或自動計算 SASB 指定的會計指標與活動指標。 |
| **Benchmarker (標竿分析師)** | 同業比較 | 比較同產業標竿企業的 SASB 揭露數據 (需外部資料庫支持)。 |

---

## 4. 執行流程 (Step-by-Step)

### Step 1: 資料來源與 SICS 產業分類 (Data Source & Industry Classification)
1.  **資料來源選擇**:
    *   **從專案帶入**: 直接讀取專案設定中的 SASB 行業分類 (Sector/Industry)。
    *   **手動設定**: 用戶自行選擇或輸入。
2.  **輸入**: 公司業務描述、主要產品線、營收結構。
3.  **AI 分析**: `SASBClassifier` 比對 SICS 定義，推薦 1-3 個適用產業。
4.  **確認**: 用戶確認主要產業 (Primary Industry) 與次要產業 (Secondary Industry)。

### Step 2: 揭露主題識別 (Topic Identification)
1.  **自動載入**: 系統根據選定產業，自動載入對應的 SASB 揭露主題。
2.  **適用性確認**: 用戶檢視每個主題的適用性 (Comply or Explain)。若某主題不適用，需說明理由（如：無相關業務）。

### Step 3: 會計指標計算 (Accounting Metrics)
針對每個揭露主題，計算對應的指標。
*   **範例 (半導體產業)**:
    *   *TC-SC-110a.1*: (1) 總能源消耗量, (2) 來自電網電力的百分比, (3) 再生能源百分比。
    *   *TC-SC-330a.1*: 招募與管理高技能員工的相關風險描述。
*   **數據來源**: 部分數據可從「模組 1 碳管理」或「模組 2 ESG 報告」自動帶入。

### Step 4: 活動指標收集 (Activity Metrics)
收集標準化所需的營運數據。
*   **範例**: 生產量、員工人數、廠房面積。
*   **用途**: 作為分母，計算強度指標 (Intensity Metrics)。

### Step 5: 報告生成 (Report Generation)
*   產出 **SASB 內容索引表 (Content Index)**。
*   產出 **SASB 數據表** (包含 3 年歷史數據對照)。
*   整合至 IFRS S1 報告中。

---

## 5. 數據結構 (Data Model)

### 5.1 SASB Metric (指標定義)
```typescript
interface SASBMetric {
  code: string; // e.g., "HC-DY-230a.1"
  industryId: string; // e.g., "HC-DY" (Medical Equipment & Supplies)
  topic: string; // e.g., "Product Safety"
  description: string;
  category: 'Quantitative' | 'Discussion and Analysis';
  unitOfMeasure?: string; // e.g., "Number", "Gigajoules (GJ)"
  dataType: 'Integer' | 'Percentage' | 'Text';
}
```

### 5.2 Disclosure Data (揭露數據)
```typescript
interface DisclosureData {
  metricCode: string;
  year: number;
  value: string | number;
  isOmitted: boolean; // 是否省略
  omissionReason?: 'Not Applicable' | 'Confidential' | 'Data Unavailable';
  verificationStatus: 'Self-Declared' | 'Third-Party Assured';
}
```

---

## 6. UI 設計建議

### 6.1 產業選擇器 (Industry Selector)
*   **搜尋功能**: 支援關鍵字搜尋 (e.g., "Solar", "Bank")。
*   **推薦卡片**: AI 根據公司資料自動推薦的產業卡片，顯示匹配度 (Confidence Score)。

### 6.2 指標輸入表 (Metric Input Table)
*   **分組顯示**: 按揭露主題 (Topic) 分組顯示指標。
*   **智慧填寫**: 若指標與 GRI 重疊 (如能源消耗)，自動帶入 GRI 數據並標示來源。
*   **歷史趨勢**: 在輸入框旁顯示前兩年數據，方便檢視趨勢。

---

## 7. 報告書章節範例

### 產業分類說明
本公司主要業務為半導體製造，依據 SASB SICS 分類屬於 **"Semiconductors" (TC-SC)** 產業。

### 永續揭露主題與會計指標
| 主題 | 指標代碼 | 指標描述 | 2023 數據 | 2024 數據 | 單位 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 溫室氣體排放 | TC-SC-110a.1 | 範疇一全球總排放量 | 15,000 | 14,200 | tCO2e |
| 水資源管理 | TC-SC-140a.1 | (1) 取水總量 | 500,000 | 480,000 | m3 |
| | | (2) 高水壓力地區取水佔比 | 20% | 18% | % |

### 活動指標
| 指標代碼 | 指標描述 | 2023 數據 | 2024 數據 | 單位 |
| :--- | :--- | :--- | :--- | :--- |
| TC-SC-000.A | 總產量 | 1,000,000 | 1,200,000 | 片 (Wafer) |

```

---

<a id="file-docs-strategy_reporting-esg_report_integration_完整文檔-md"></a>
# File: docs/Strategy_Reporting/ESG_Report_Integration_完整文檔.md

```markdown
# NetZeroPath ESG 報告書整合模組 (ESG Report Integration)

> **核心目標**: 整合 Carbon Management (碳管理)、TCFD (氣候揭露)、SASB (產業準則) 與 Materiality (重大性分析) 等各模組數據，一鍵生成符合金管會規範與國際標準的 ESG 永續報告書。

---

#本文檔定義 **NetZeroPath** 平台中「ESG 報告書整合 (ESG Report Integration)」模組的功能規格、流程邏輯與 Agent 協作模式。

## 1. 模組概述 (Module Overview)

### 核心價值
本模組是 NetZeroPath 平台的最終產出樞紐，旨在解決企業在編製永續報告書時面臨的「數據分散」、「標準繁雜」與「確信困難」三大痛點。它不只是一個文書編輯器，而是一個**智能化的報告編製指揮中心**。

### 核心功能
1.  **多源數據整合 (Data Integration)**: 自動從 Carbon Management (M1)、Materiality (M2)、SASB/TCFD (M3/M4) 等模組提取數據。
2.  **多準則一鍵切換 (Multi-Standard Switching)**: 同一套數據，可自動對應生成 GRI、SASB、TCFD 或 TWSE 格式的報告架構。
3.  **AI 協作編撰 (AI Collaborative Writing)**: 透過 Multi-Agent 架構，由不同專長的 AI Agent 分工完成章節撰寫、數據校對與合規檢查。
4.  **確信預備 (Assurance Readiness)**: 每一筆數據皆保留「數據履歷 (Data Lineage)」，標註來源、計算公式與佐證文件，大幅降低第三方確信成本。

---

## 2. 功能架構 (Functional Architecture)

本模組採用 **Multi-Agent 協作架構**，模擬真實世界的報告書編製團隊：

### 2.1 Agent 角色分工

| 角色 (Agent) | 職責 (Responsibility) | 對應真實職位 |
| :--- | :--- | :--- |
| **總編輯 (Editor-in-Chief)** | 負責報告書整體架構規劃、風格定調、進度控管與最終審閱。 | 永續長 / 專案經理 |
| **數據整合師 (Data Integrator)** | 負責從各模組撈取數據，進行單位換算、數據清洗與格式標準化。 | 數據分析師 |
| **內容撰稿人 (Content Writer)** | 根據數據與大綱，撰寫各章節初稿 (E/S/G/氣候)，並生成圖表。 | 各部門窗口 / 文案 |
| **合規稽核員 (Compliance Auditor)** | 檢查報告內容是否符合 GRI/SASB/TCFD 準則要求，標註缺失項目。 | 內稽人員 / 顧問 |
| **確信助理 (Assurance Assistant)** | 整理數據憑證，建立確信索引 (Assurance Index)，協助第三方查證。 | 查證員助理 |

### 2.2 運作流程 (Operation Flow)

```mermaid
graph TD
    A[啟動報告專案] --> B(總編輯: 規劃架構);
    B --> C{數據來源選擇};
    C -->|自動匯入| D[數據整合師: 提取 M1-M4 數據];
    C -->|手動填寫| E[人工輸入 / Excel 匯入];
    D & E --> F[數據中台 (Data Hub)];
    F --> G[內容撰稿人: 生成章節初稿];
    G --> H[合規稽核員: 準則對照檢查];
    H -->|發現缺失| G;
    H -->|合規通過| I[確信助理: 建立數據履歷];
    I --> J[總編輯: 最終審閱 & 排版];
    J --> K[發布 PDF / 網站];
```

---

## 3. 執行流程 (Execution Steps)

### Step 1: 專案設定與架構規劃
*   **選擇準則**: 勾選本年度報告依循的準則 (如 GRI 2021, SASB, TCFD, IFRS S1/S2)。
*   **設定邊界**: 定義報告涵蓋的組織邊界 (與碳盤查邊界一致)。
*   **AI 架構建議**: 總編輯 Agent 根據產業別與重大主題，自動生成報告書目錄大綱 (Table of Contents)。

### Step 2: 數據整合與同步
*   **模組數據引入**:
    *   **M1 碳管理**: 引入溫室氣體排放量 (Scope 1/2/3)、減量目標 (SBTi)。
    *   **M2 重大性**: 引入重大主題矩陣、利害關係人議合結果。
    *   **M3/M4 財務揭露**: 引入 SASB 指標、氣候風險財務影響數據。
*   **數據缺口偵測**: 數據整合師 Agent 比對準則要求與現有數據，列出「待補件清單」。

### Step 3: AI 輔助撰寫
*   **分章撰寫**: 內容撰稿人 Agent 針對每個章節 (如「能源管理」) 生成文字草稿，自動將數據轉化為敘述性文字 (如「本年度用電量較去年下降 5%...」)。
*   **圖表生成**: 自動將數據繪製成趨勢圖、圓餅圖或長條圖。
*   **人工修訂**: 使用者可直接在編輯器中修改 AI 生成的內容，或上傳圖片/照片。

### Step 4: 合規檢查與確信標註
*   **準則對照**: 合規稽核員 Agent 逐條檢查 GRI/SASB 條文，確認是否已揭露必要資訊 (Core/Comprehensive)。
*   **確信索引**: 確信助理 Agent 自動生成 GRI Content Index，並在每個數據點建立超連結，連回原始憑證 (如電費單影本)。

### Step 5: 預覽與發布
*   **即時預覽**: 支援 Web 版與 PDF 版即時預覽。
*   **版本管理**: 記錄每次修訂的版本，支援多人協作。
*   **多格式匯出**: 一鍵匯出高解析度 PDF、HTML 網頁版或 XBRL 格式數據。

---

## 4. 數據結構 (Data Structure)

### 4.1 報告專案 (ReportProject)
```typescript
interface ReportProject {
  id: string;
  year: number;
  standards: ('GRI' | 'SASB' | 'TCFD' | 'IFRS')[];
  status: 'draft' | 'review' | 'published';
  sections: ReportSection[];
  dataSources: DataSource[];
}
```

### 4.2 報告章節 (ReportSection)
```typescript
interface ReportSection {
  id: string;
  title: string;
  content: string; // Markdown / HTML
  assignedAgent: 'Editor' | 'Writer' | 'Auditor';
  status: 'pending' | 'drafted' | 'approved';
  linkedData: DataPoint[]; // 連結到的具體數據點
}
```

### 4.3 數據點 (DataPoint) - 確信核心
```typescript
interface DataPoint {
  id: string;
  key: string; // e.g., 'scope1_emissions'
  value: number | string;
  unit: string;
  sourceModule: string; // e.g., 'carbon-inventory'
  evidenceLink: string; // 連結到原始憑證
  auditTrail: string[]; // 修改紀錄
}
```

```

---

<a id="file-docs-strategy_reporting-gri_模組規劃建議-md"></a>
# File: docs/Strategy_Reporting/GRI_模組規劃建議.md

```markdown
# GRI 模組化架構規劃建議

> **設計目標**: 將 GRI 準則的散落章節，依據企業實際管理主題（Topic-based）重組為「整合式模組」，以利產出邏輯連貫的 ESG 報告書。

## 1. 核心基礎模組 (Universal Standards)

這部分是所有 ESG 報告的骨幹，對應 **GRI 2: General Disclosures 2021**。

*   **M2.0 報告總覽與策略 (Report Overview & Strategy)**
    *   **GRI 2: General Disclosures**
        *   2-1: 組織詳細資訊 (Organizational details)
        *   2-2: 納入組織永續報導的實體 (Entities included in the organization’s sustainability reporting)
        *   2-3: 報導期間、頻率與聯絡人 (Reporting period, frequency and contact point)
        *   2-4: 資訊重編 (Restatements of information)
        *   2-5: 外部查證 (External assurance)
        *   2-22: 關於永續發展策略的聲明 (Statement on sustainable development strategy)
        *   2-29: 利害關係人議合的方法 (Approach to stakeholder engagement)
    *   **GRI 3: Material Topics**
        *   3-1: 決定重大主題的流程 (Process to determine material topics)
        *   3-2: 重大主題列表 (List of material topics)
        *   3-3: 重大主題的管理 (Management of material topics)

*   **M2.9 公司治理 (Corporate Governance)**
    *   **GRI 2: General Disclosures**
        *   2-9: 治理架構與組成 (Governance structure and composition)
        *   2-10: 最高治理單位的提名與遴選 (Nomination and selection of the highest governance body)
        *   2-11: 最高治理單位的主席 (Chair of the highest governance body)
        *   2-12: 最高治理單位於監督衝擊管理的角色 (Role of the highest governance body in overseeing the management of impacts)
        *   2-13: 衝擊管理的授權 (Delegation of responsibility for managing impacts)
        *   2-14: 最高治理單位於永續報導的角色 (Role of the highest governance body in sustainability reporting)
        *   2-15: 利益衝突 (Conflicts of interest)
        *   2-16: 溝通關鍵重大事件 (Communication of critical concerns)
        *   2-17: 最高治理單位的群體智識 (Collective knowledge of the highest governance body)
        *   2-18: 最高治理單位的績效評估 (Evaluation of the performance of the highest governance body)
        *   2-19: 薪酬政策 (Remuneration policies)
        *   2-20: 決定薪酬的程序 (Process to determine remuneration)
        *   2-21: 年度總薪酬比率 (Annual total compensation ratio)
    *   **GRI 205: Anti-corruption**
        *   205-1: 已進行貪腐風險評估的營運據點 (Operations assessed for risks related to corruption)
        *   205-2: 反貪腐政策與程序的溝通及訓練 (Communication and training about anti-corruption policies and procedures)
        *   205-3: 經確認的貪腐事件與採取的行動 (Confirmed incidents of corruption and actions taken)
    *   **GRI 206: Anti-competitive Behavior**
        *   206-1: 針對反競爭行為、反托拉斯和壟斷行為的法律訴訟 (Legal actions for anti-competitive behavior, anti-trust, and monopoly practices)
    *   **GRI 415: Public Policy**
        *   415-1: 政治捐獻 (Political contributions)

---

## 2. 整合式主題模組 (Combined Topic Modules)

針對跨準則的重大議題，我們將多個 GRI 章節整合為單一模組。

### 🔗 M2.12 供應鏈永續管理 (Supply Chain Sustainability)
> **組合邏輯**: 將「採購流程」、「環境評估」與「社會評估」整合，形成完整的供應鏈管理視角。

*   **GRI 2: General Disclosures**
    *   2-6: 活動、價值鏈和其他商業關係 (Activities, value chain and other business relationships)
*   **GRI 204: Procurement Practices**
    *   204-1: 來自當地供應商的採購支出比例 (Proportion of spending on local suppliers)
*   **GRI 308: Supplier Environmental Assessment**
    *   308-1: 使用環境準則篩選的新供應商 (New suppliers that were screened using environmental criteria)
    *   308-2: 供應鏈對環境的負面衝擊與採取的行動 (Negative environmental impacts in the supply chain and actions taken)
*   **GRI 414: Supplier Social Assessment**
    *   414-1: 使用社會準則篩選的新供應商 (New suppliers that were screened using social criteria)
    *   414-2: 供應鏈對社會的負面衝擊與採取的行動 (Negative social impacts in the supply chain and actions taken)

### ⚖️ M2.7 人權保障 (Human Rights)
> **組合邏輯**: 將散落在各章節的人權議題整合，建立完整的人權盡職調查 (Due Diligence) 報告。

*   **GRI 2: General Disclosures**
    *   2-23: 政策承諾 (Policy commitments)
    *   2-24: 政策承諾的融入 (Embedding policy commitments)
    *   2-25: 補救負面衝擊的程序 (Processes to remediate negative impacts)
    *   2-26: 尋求建議與提出疑慮的機制 (Mechanisms for seeking advice and raising concerns)
*   **GRI 406: Non-discrimination**
    *   406-1: 歧視事件與採取的補救行動 (Incidents of discrimination and corrective actions taken)
*   **GRI 407: Freedom of Association and Collective Bargaining**
    *   407-1: 結社自由與集體協商權利可能面臨風險的營運據點與供應商 (Operations and suppliers in which the right to freedom of association and collective bargaining may be at risk)
*   **GRI 408: Child Labor**
    *   408-1: 具有童工事件重大風險的營運據點與供應商 (Operations and suppliers at significant risk for incidents of child labor)
*   **GRI 409: Forced or Compulsory Labor**
    *   409-1: 具有強迫或強制勞動事件重大風險的營運據點與供應商 (Operations and suppliers at significant risk for incidents of forced or compulsory labor)
*   **GRI 410: Security Practices**
    *   410-1: 接受人權政策或程序訓練的保全人員 (Security personnel trained in human rights policies or procedures)
*   **GRI 411: Rights of Indigenous Peoples**
    *   411-1: 涉及侵犯原住民權利的事件 (Incidents of violations involving rights of indigenous peoples)
*   **GRI 412: Human Rights Assessment**
    *   412-1: 已接受人權審查或衝擊評估的營運據點 (Operations that have been subject to human rights reviews or impact assessments)
    *   412-2: 關於人權政策或程序的員工訓練 (Employee training on human rights policies or procedures)
    *   412-3: 載有人權條款或已進行人權篩選的重大投資協議與合約 (Significant investment agreements and contracts that include human rights clauses or that underwent human rights screening)

### 👥 M2.5 幸福職場與人才發展 (Workplace & Talent)
> **組合邏輯**: 整合「員工福利」、「職安衛」與「教育訓練」。

*   **GRI 401: Employment**
    *   401-1: 新進員工與離職員工 (New employee hires and employee turnover)
    *   401-2: 提供給全職員工（不包含臨時或兼職員工）的福利 (Benefits provided to full-time employees that are not provided to temporary or part-time employees)
    *   401-3: 育嬰假 (Parental leave)
*   **GRI 402: Labor/Management Relations**
    *   402-1: 關於營運變更的最短預告期 (Minimum notice periods regarding operational changes)
*   **GRI 403: Occupational Health and Safety**
    *   403-1: 職業安全衛生管理系統 (Occupational health and safety management system)
    *   403-2: 危害辨識、風險評估與事故調查 (Hazard identification, risk assessment, and incident investigation)
    *   403-3: 職業健康服務 (Occupational health services)
    *   403-4: 職業安全衛生事務的勞工參與、諮商與溝通 (Worker participation, consultation, and communication on occupational health and safety)
    *   403-5: 職業安全衛生教育訓練 (Worker training on occupational health and safety)
    *   403-6: 促進勞工健康 (Promotion of worker health)
    *   403-7: 預防和減緩與業務關係直接相關的職業安全衛生衝擊 (Prevention and mitigation of occupational health and safety impacts directly linked by business relationships)
    *   403-8: 涵蓋於職業安全衛生管理系統的勞工 (Workers covered by an occupational health and safety management system)
    *   403-9: 職業傷害 (Work-related injuries)
    *   403-10: 職業病 (Work-related ill health)
*   **GRI 404: Training and Education**
    *   404-1: 每名員工每年平均受訓時數 (Average hours of training per year per employee)
    *   404-2: 提升員工職能與過渡協助方案 (Programs for upgrading employee skills and transition assistance programs)
    *   404-3: 定期接受績效及職涯發展檢核的員工百分比 (Percentage of employees receiving regular performance and career development reviews)
*   **GRI 405: Diversity and Equal Opportunity**
    *   405-1: 治理單位與員工的多元化 (Diversity of governance bodies and employees)
    *   405-2: 男女基本薪資與報酬的比例 (Ratio of basic salary and remuneration of women to men)

### 🌍 M2.16 氣候變遷與能源 (Climate & Energy)
> **組合邏輯**: 整合最新的氣候變遷與能源準則，涵蓋轉型計畫、排放與能源使用。

*   **GRI 102: Climate Change 2025**
    *   102-1: 氣候變遷減緩轉型計畫 (Transition plan for climate change mitigation)
    *   102-2: 氣候變遷調適計畫 (Climate change adaptation plan)
    *   102-3: 公正轉型 (Just transition)
    *   102-4: 溫室氣體減量目標與進度 (GHG emissions reduction targets and progress)
    *   102-5: 範疇一溫室氣體排放 (Scope 1 GHG emissions)
    *   102-6: 範疇二溫室氣體排放 (Scope 2 GHG emissions)
    *   102-7: 範疇三溫室氣體排放 (Scope 3 GHG emissions)
    *   102-8: 溫室氣體排放密集度 (GHG emissions intensity)
    *   102-9: 價值鏈中的溫室氣體移除 (GHG removals in the value chain)
    *   102-10: 碳信用額度 (Carbon credits)
*   **GRI 103: Energy 2025**
    *   103-1: 能源政策與承諾 (Energy policies and commitments)
    *   103-2: 組織內部的能源消耗與自產 (Energy consumption and self-generation within the organization)
    *   103-3: 上下游能源消耗 (Upstream and downstream energy consumption)
    *   103-4: 能源密集度 (Energy intensity)
    *   103-5: 能源消耗的減少 (Reduction in energy consumption)

---

## 3. 獨立主題模組 (Standalone Topic Modules)

針對特定且獨立性高的環境議題，維持獨立模組。

*   **M2.4 生物多樣性 (Biodiversity)**
    *   **GRI 101: Biodiversity 2024**
        *   101-1: 停止與反轉生物多樣性喪失的政策 (Policies to halt and reverse biodiversity loss)
        *   101-2: 生物多樣性衝擊管理 (Management of biodiversity impacts)
        *   101-3: 獲取與利益分享 (Access and benefit-sharing)
        *   101-4: 生物多樣性衝擊的識別 (Identification of biodiversity impacts)
        *   101-5: 具有生物多樣性衝擊的地點 (Locations with biodiversity impacts)
        *   101-6: 生物多樣性喪失的直接驅動因素 (Direct drivers of biodiversity loss)
        *   101-7: 生物多樣性狀態的改變 (Changes to the state of biodiversity)
        *   101-8: 生態系統服務 (Ecosystem services)

*   **M2.2 水資源管理 (Water Stewardship)**
    *   **GRI 303: Water and Effluents**
        *   303-1: 作為共有資源的水 (Interactions with water as a shared resource)
        *   303-2: 排放水相關衝擊的管理 (Management of water discharge-related impacts)
        *   303-3: 取水量 (Water withdrawal)
        *   303-4: 排放水 (Water discharge)
        *   303-5: 耗水量 (Water consumption)

*   **M2.3 循環經濟與廢棄物 (Circular Economy & Waste)**
    *   **GRI 306: Waste**
        *   306-1: 廢棄物產生與廢棄物相關重大衝擊 (Waste generation and significant waste-related impacts)
        *   306-2: 廢棄物相關重大衝擊的管理 (Management of significant waste-related impacts)
        *   306-3: 廢棄物產生量 (Waste generated)
        *   306-4: 廢棄物轉化 (Waste diverted from disposal)
        *   306-5: 廢棄物直接處置 (Waste directed to disposal)
    *   **GRI 301: Materials**
        *   301-1: 所用物料的重量或體積 (Materials used by weight or volume)
        *   301-2: 使用回收的進料 (Recycled input materials used)
        *   301-3: 回收之產品及其包裝材 (Reclaimed products and their packaging materials)

*   **M2.15 經濟績效與稅務 (Economic & Tax)**
    *   **GRI 201: Economic Performance**
        *   201-1: 組織所產生及分配的直接經濟價值 (Direct economic value generated and distributed)
        *   201-2: 氣候變遷所產生的財務影響及其他風險與機會 (Financial implications and other risks and opportunities due to climate change)
        *   201-3: 確定給付制義務與其他退休計畫 (Defined benefit plan obligations and other retirement plans)
        *   201-4: 取自政府之財務補助 (Financial assistance received from government)
    *   **GRI 207: Tax**
        *   207-1: 稅務治理、控制與風險管理 (Approach to tax)
        *   207-2: 稅務治理、控制與風險管理 (Tax governance, control, and risk management)
        *   207-3: 利害關係人議合與稅務相關疑慮的管理 (Stakeholder engagement and management of concerns related to tax)
        *   207-4: 國別報告 (Country-by-country reporting)
    *   **GRI 203: Indirect Economic Impacts**
        *   203-1: 基礎設施投資與支持服務 (Infrastructure investments and services supported)
        *   203-2: 重大間接經濟衝擊 (Significant indirect economic impacts)
    *   **GRI 202: Market Presence**
        *   202-1: 按性別區分的標準基層人員薪資與當地最低薪資之比率 (Ratios of standard entry level wage by gender compared to local minimum wage)
        *   202-2: 從當地社區僱用的高階管理階層比例 (Proportion of senior management hired from the local community)

*   **M2.13 產品責任 (Product Responsibility)**
    *   **GRI 416: Customer Health and Safety**
        *   416-1: 產品與服務類別的健康與安全衝擊評估 (Assessment of the health and safety impacts of product and service categories)
        *   416-2: 違反產品與服務健康安全法規事件 (Incidents of non-compliance concerning the health and safety impacts of products and services)
    *   **GRI 417: Marketing and Labeling**
        *   417-1: 產品與服務資訊標示要求 (Requirements for product and service information and labeling)
        *   417-2: 未遵循產品與服務資訊標示法規事件 (Incidents of non-compliance concerning product and service information and labeling)
        *   417-3: 未遵循行銷傳播相關法規事件 (Incidents of non-compliance concerning marketing communications)
    *   **GRI 418: Customer Privacy**
        *   418-1: 經證實侵犯客戶隱私或遺失客戶資料的投訴 (Substantiated complaints concerning breaches of customer privacy and losses of customer data)

*   **M2.8 社區參與 (Local Communities)**
    *   **GRI 413: Local Communities**
        *   413-1: 具有當地社區參與、衝擊評估和發展計畫的營運據點 (Operations with local community engagement, impact assessments, and development programs)
        *   413-2: 對當地社區具有重大實際或潛在負面衝擊的營運活動 (Operations with significant actual and potential negative impacts on local communities)

---

## 4. 建議開發路徑

根據上述規劃，我們建議的開發順序如下：

1.  **M2.16 氣候變遷與能源** (優先開發 GRI 102/103)
2.  **M2.12 供應鏈永續管理** (整合採購、環境、社會評估)
3.  **M2.5 幸福職場與人才發展** (整合 HR 相關議題)
4.  **M2.9 公司治理** (基礎架構)

請問您是否同意這個「整合式模組」的分類方式？特別是供應鏈與人權的組合？

```

---

<a id="file-docs-strategy_reporting-ifrs_s1_完整文檔-md"></a>
# File: docs/Strategy_Reporting/IFRS_S1_完整文檔.md

```markdown
# 模組 M3.4: IFRS S1 一般揭露 (IFRS S1 General Requirements)

> **核心目標**: 作為永續揭露的「總綱」，IFRS S1 要求企業揭露所有可合理預期影響其現金流量、融資管道或資本成本的永續相關風險與機會。本模組不重複收集基礎數據，而是**整合 SASB (產業特定) 與 GRI (多方利害關係人) 的資料**，並專注於補足「財務連結 (Financial Connectivity)」與「報告架構」的缺口。

---

## 1. 模組概覽 (Overview)

IFRS S1 (S1) 是國際永續準則理事會 (ISSB) 發布的首號準則，它不是要取代 SASB 或 GRI，而是將其整合到一個以「投資人」為核心的財務揭露框架中。

### 核心策略：數據繼承與缺口填補
本模組的運作邏輯是 **"Inherit & Augment" (繼承與增強)**：
*   **繼承 (Inherit)**: 90% 的基礎數據來自現有模組。
    *   **產業指標**: 來自 **SASB 模組 (M3.1)**。
    *   **氣候風險**: 來自 **TCFD/S2 模組 (M4)**。
    *   **治理與社會**: 來自 **ESG 報告模組 (M2)** (GRI 資料)。
*   **增強 (Augment)**: 本模組專注於處理剩下的 10% 關鍵缺口——**財務影響分析**。

---

## 2. SASB 到 IFRS S1 的自動轉換 (Transition Logic)

雖然 SASB 是 IFRS S1 的重要基礎，但 IFRS S1 的要求更為廣泛。本系統內建自動轉換邏輯：

### 2.1 產業分類映射 (Mapping)
*   **舊制 (Legacy SASB)**: 使用 SICS (Sustainable Industry Classification System) 代碼 (e.g., *TC-SC* Semiconductors)。
*   **新制 (IFRS S1)**: 系統自動將 SICS 代碼映射至 IFRS S1 的揭露要求，確保企業持續符合最新的 ISSB 指引。
*   **自動化機制**: 當 ISSB 更新 SASB 標準時，系統會自動提示用戶更新相關指標，無需重新進行產業分類。

### 2.2 資料流向 (Data Flow)
```mermaid
graph TD
    SASB[SASB 模組] -->|產業指標 & 數據| S1[IFRS S1 模組]
    GRI[ESG 報告模組] -->|治理架構 & 社會議題| S1
    TCFD[TCFD/S2 模組] -->|氣候風險 & 機會| S1
    
    subgraph "IFRS S1 核心增強功能"
        S1 --> Financial[財務連結分析]
        S1 --> Report[四大支柱報告編製]
    end
```

---

## 3. 核心缺口填補：財務連結 (Financial Connectivity)

這是 IFRS S1 最困難也最核心的部分。本模組透過 `FinancialLinkageAgent` 協助企業將永續議題轉化為財務語言。

### 3.1 財務報表影響 (Current Financial Effects)
分析永續風險對**當期**財務報表的具體影響：
*   **資產負債表 (Balance Sheet)**:
    *   資產減損 (e.g., 高碳排設備提前報廢)。
    *   負債增加 (e.g., 碳費應付帳款、環保罰款撥備)。
*   **損益表 (Income Statement)**:
    *   營收影響 (e.g., 低碳產品營收成長)。
    *   成本影響 (e.g., 能源成本上升、碳稅支出)。
*   **現金流量表 (Cash Flow)**:
    *   資本支出 (CapEx) 變化 (e.g., 購買節能設備)。

### 3.2 未來財務影響 (Anticipated Financial Effects)
分析永續風險對**短、中、長期**財務狀況的預期影響：
*   **資本配置**: 未來 3-5 年的綠色投資計畫。
*   **融資管道**: 綠色融資 (Green Finance) 的取得能力與資金成本 (Cost of Capital)。

---

## 4. Agent 協作架構

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **S1StrategyAgent (策略分析師)** | 缺口分析 | 掃描 SASB/GRI/TCFD 既有資料，識別符合 IFRS S1 要求但尚未揭露的缺口。 |
| **FinancialLinkageAgent (財務專家)** | 財務量化 | 引導用戶評估永續議題對財報三表的具體金額影響 (定性轉定量)。 |
| **S1ReportGenerator (報告編製)** | 報告生成 | 將分散的資訊整合為符合 IFRS S1「四大支柱」架構的報告書。 |
| **ValueChainMapper (價值鏈分析)** | 範疇延伸 | 協助識別報告個體以外 (上游/下游) 的重大永續風險 (S1 要求)。 |

---

## 5. 執行流程 (Step-by-Step)

### Step 1: 數據聚合 (Data Aggregation)
*   系統自動從 M1, M2, M3, M4 拉取已完成的數據。
*   **Check**: 確認 SASB 指標是否完整？GRI 重大議題是否已識別？

### Step 2: 財務連結分析 (Financial Linkage)
*   **定性分析**: 針對每個重大永續議題，描述其對財務的影響路徑 (e.g., "水資源短缺 -> 產能下降 -> 營收減少")。
*   **定量估算**: `FinancialLinkageAgent` 協助估算具體金額或比例 (e.g., "預計影響營收 2-5%")。
*   **信心水準**: 標示數據是「確切數據」還是「管理層估計」。

### Step 3: 一般規定檢核 (General Requirements Check)
*   **報告個體**: 確認永續報告邊界與財務報告邊界是否一致 (Consolidated Group)。
*   **報告頻率**: 確認是否與財報同時發布。
*   **公允表達**: 確認是否無誤導性資訊。

### Step 4: 報告生成 (Report Generation)
依據 IFRS S1 的四大支柱架構生成報告：
1.  **治理 (Governance)**: 引用 GRI 2/TCFD 的治理內容。
2.  **策略 (Strategy)**: 整合 SASB/TCFD 的風險與機會，加上財務影響分析。
3.  **風險管理 (Risk Management)**: 引用 ERM/TCFD 的流程。
4.  **指標與目標 (Metrics & Targets)**: 彙整 SASB 指標與氣候指標。

---

## 6. 數據結構 (Data Model)

### 6.1 Financial Effect (財務影響)
```typescript
interface FinancialEffect {
  topicId: string; // e.g., "Water Management"
  timeHorizon: 'Current' | 'Short-term' | 'Medium-term' | 'Long-term';
  financialStatement: 'BalanceSheet' | 'IncomeStatement' | 'CashFlow';
  category: 'Revenue' | 'Cost' | 'Asset' | 'Liability' | 'Equity';
  description: string; // 定性描述
  estimatedAmount?: {
    min: number;
    max: number;
    currency: string;
  };
  assumptions: string; // 估算假設
}
```

---

## 7. UI 設計建議

### 7.1 財務影響儀表板 (Financial Impact Dashboard)
*   **桑基圖 (Sankey Diagram)**: 視覺化呈現「永續議題 -> 財務衝擊 -> 財報科目」的流向。
*   **敏感度分析**: 調整關鍵假設 (e.g., 碳價)，即時預覽對財務的影響。

### 7.2 數據來源追溯視圖 (Source Traceability View)
*   在 IFRS S1 報告預覽模式中，滑鼠停留在任何數據上，系統會顯示該數據的來源模組 (SASB/GRI/TCFD) 與原始文件，確保可稽核性 (Auditability)。

```

---

<a id="file-docs-strategy_reporting-報告總覽與策略_完整文檔-md"></a>
# File: docs/Strategy_Reporting/報告總覽與策略_完整文檔.md

```markdown
# M2.0 報告總覽與策略模組 (Report Overview & Strategy) - 完整文檔

> **設計原則**: 本模組是整份 ESG 報告的「骨幹」，依據 **GRI 2: General Disclosures 2021** 與 **GRI 3: Material Topics 2021** 設計。它定義了報告的邊界、期間、利害關係人議合機制，以及最核心的「雙重重大性分析 (Double Materiality Assessment)」流程。

## 1. 模組概述

*   **目標報告**: 永續策略與重大性分析報告 (Sustainability Strategy & Materiality Report)
*   **適用標準**: GRI 2, GRI 3
*   **關聯標準**: AA1000AP (當責性原則), ESRS 1 (歐盟一般要求)
*   **主要產出**: 
    1.  組織概況與報告邊界 (Organization Profile & Boundary)
    2.  利害關係人議合矩陣 (Stakeholder Engagement Matrix)
    3.  重大主題矩陣與列表 (Materiality Matrix & List)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義報告的最終輸出格式。

### 2.1 組織與報告實務 (GRI 2-1 ~ 2-5)
> **要求**: 確立報告的基本資訊與邊界。

*   **組織詳細資訊 (2-1)**:
    *   法定名稱、總部位置、營運國家。
    *   所有權性質與法律形式。
*   **報告實體 (2-2)**:
    *   納入報告的子公司與關聯企業清單。
    *   與財務報告邊界的差異說明。
*   **報告期間 (2-3)**:
    *   報導期間 (如 2024/01/01 - 2024/12/31)。
    *   發布日期與聯絡人。
*   **外部查證 (2-5)**:
    *   查證機構名稱、標準 (如 ISAE 3000) 與保證等級 (有限/合理)。

### 2.2 策略與政策 (GRI 2-22 ~ 2-28)
> **要求**: 揭露最高治理單位的承諾與組織的政策方針。

*   **永續發展聲明 (2-22)**:
    *   董事長/CEO 簽署的聲明書，闡述永續策略與願景。
*   **政策承諾 (2-23)**:
    *   人權政策、環境政策、反貪腐政策的連結。
    *   採用的國際公約 (如 聯合國全球盟約)。
*   **會員資格 (2-28)**:
    *   參與的產業協會與倡議組織 (如 RE100, TCFD)。

### 2.3 利害關係人議合 (GRI 2-29)
> **要求**: 說明如何識別利害關係人並回應其關注議題。

*   **議合方法**:
    *   利害關係人鑑別流程 (如 AA1000 五大屬性)。
    *   各類別 (員工、客戶、投資人...) 的溝通頻率與管道。
*   **關鍵關注議題**:
    *   各類別利害關係人最關注的 TOP 3 議題。
    *   組織的回應措施。

### 2.4 重大主題流程 (GRI 3-1 / 3-2)
> **要求**: 描述如何決定對經濟、環境與人權有重大衝擊的主題。

*   **鑑別流程 (3-1)**:
    *   步驟 1: 了解組織脈絡。
    *   步驟 2: 識別實際與潛在衝擊。
    *   步驟 3: 評估衝擊顯著性 (嚴重度 x 發生機率)。
    *   步驟 4: 排序並確認重大主題。
*   **重大主題列表 (3-2)**:
    *   列出本年度確定的重大主題 (如 氣候變遷、資安)。
    *   與上一年度的差異說明 (新增/移除)。

### 2.5 重大主題管理 (GRI 3-3)
> **要求**: 針對每個重大主題，說明管理方針 (DMA)。

*   **衝擊描述**: 該主題對經濟、環境或社會的具體影響。
*   **政策與承諾**: 相關的管理政策。
*   **行動與目標**: 具體的改善計畫與 KPI。
*   **申訴機制**: 針對該主題的投訴管道。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 組織概況
interface OrganizationProfile {
  name: string;
  headquarters: string;
  countriesOfOperation: string[];
  reportingPeriod: { start: string; end: string };
  entitiesIncluded: string[]; // 子公司列表
  assuranceProvider?: string;
}

// 利害關係人
interface StakeholderCategory {
  id: string;
  name: string; // e.g., "Employees", "Investors"
  engagementMethods: string[]; // e.g., "Annual Survey", "Town Hall"
  keyConcerns: string[];
  response: string;
}

// 重大主題 (Material Topic)
interface MaterialTopic {
  id: string;
  name: string; // e.g., "Climate Change"
  griStandard?: string; // e.g., "GRI 305"
  impactType: 'Positive' | 'Negative';
  significance: number; // 1-10
  boundary: 'Internal' | 'External' | 'Both';
  managementApproach: {
    policy: string;
    actions: string[];
    goals: string[];
  };
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 永續長代理人 (CSO_Agent)
*   **職責**: 
    *   撰寫「永續發展聲明」草稿。
    *   定義報告邊界與合併範疇。
    *   協調各模組 Agent 產出 GRI 3-3 管理方針。
*   **輸入**: 年度財報、CEO 演講稿、各模組績效數據。
*   **輸出**: 報告總覽章節 (GRI 2)。

### 4.2 利害關係人經理 (StakeholderManager)
*   **職責**: 
    *   設計並發放利害關係人問卷。
    *   分析問卷結果，排序關注議題。
    *   生成利害關係人議合表 (GRI 2-29)。
*   **輸入**: 問卷回收數據、訪談記錄。
*   **輸出**: 關注議題分析報告。

### 4.3 重大性評估師 (MaterialityAssessor)
*   **職責**: 
    *   執行雙重重大性分析 (衝擊重大性 + 財務重大性)。
    *   計算各議題的衝擊分數，繪製重大性矩陣。
    *   產出重大主題列表 (GRI 3-2)。
*   **輸入**: 產業趨勢報告、風險評估結果、利害關係人關注度。
*   **輸出**: 重大性分析報告 (GRI 3)。

---

## 5. 用戶操作流程 (User Flow)

1.  **啟動專案**: 設定報告年度、邊界 (是否包含海外廠) 與基本資料。
2.  **問卷調查**: 系統生成線上問卷連結，發送給利害關係人填寫。
3.  **議題篩選**: 
    *   系統預帶產業通用議題 (如 半導體業必選水資源)。
    *   用戶根據問卷結果與衝擊評估，調整議題分數。
4.  **矩陣確認**: 系統自動繪製重大性矩陣，用戶確認最終的重大主題列表。
5.  **管理方針**: 針對選定的重大主題，指派負責人填寫 GRI 3-3 (政策、目標、行動)。
6.  **全書彙整**: 系統將 M2.0 的策略內容與其他模組 (M2.1~M2.16) 的績效數據合併，生成完整 ESG 報告書。

```

---

<a id="file-docs-strategy_reporting-永續績效管理_完整文檔-md"></a>
# File: docs/Strategy_Reporting/永續績效管理_完整文檔.md

```markdown
# M2.6 永續績效與確信模組 (Performance & Assurance) - 完整文檔

> **定位調整**: 本模組不再重複定義 KPI 或收集原始數據（這些工作在 M1-M4 各模組中完成），而是作為全平台的 **「中央品管與確信中心 (Quality & Assurance Hub)」**。它負責彙整各模組數據、執行合規檢核，並產出最終的索引表與確信文件。

## 1. 模組概述

*   **核心功能**: 
    1.  **數據聚合 (Data Aggregation)**: 從 M1 (碳)、M2 (ESG)、M3 (SASB)、M4 (TCFD) 拉取最終數據。
    2.  **合規檢核 (Compliance Validator)**: 檢查是否符合標準的強制揭露要求 (防漏機制)。
    3.  **索引生成 (Index Generation)**: 自動產出 GRI/SASB/TCFD 內容索引表。
    4.  **確信準備 (Assurance Readiness)**: 打包佐證文件供第三方查證。
*   **適用標準**: AA1000AP, ISAE 3000, GRI 1 (Content Index)
*   **前置條件**: 需先完成至少一個主要模組 (M1/M2/M3/M4) 的內容撰寫。

---

## 2. 核心功能詳解

### 2.1 數據聚合與儀表板 (Aggregation & Dashboard)
> **不重複收集，只做彙整**

*   **全站 KPI 總覽**: 
    *   將分散在各模組的關鍵指標 (如 M1 的排放量、M2 的工傷率、M4 的氣候風險財務影響) 彙整至單一儀表板。
    *   提供「年度比較」與「目標達成率」的宏觀視角。
*   **數據溯源 (Traceability)**:
    *   點擊任一數據，可回溯至原始模組與佐證文件 (e.g., 點擊排放量 -> 跳轉至 M1.1 盤查報告 -> 原始電費單)。

### 2.2 合規檢核與索引中心 (Compliance Validator & Index Hub)
> **數位化品管 (Quality Gate)**

*   **自動合規掃描 (Auto-Compliance Scan)**:
    *   **時機**: 在報告書定稿前執行。
    *   **邏輯**: 比對標準要求 vs. 已填寫內容。
    *   **產出**: 「缺失清單 (Missing Items)」，例如："GRI 403-9 缺少承攬商工傷數據"。
*   **內容索引表生成 (Index Generation)**:
    *   **時機**: 必須在 SASB/TCFD 等模組資料導入後才能執行。
    *   **功能**: 自動抓取各模組的章節標題與頁碼 (或連結)，生成標準化的 GRI/SASB/TCFD Content Index。
    *   **價值**: 這是查證員最看重的文件，也是合規的必要條件。

### 2.3 確信準備 (Assurance Readiness)
> **降低查證成本**

*   **確信範圍設定**: 選擇要進行確信的指標 (e.g., 僅確信 GHG 排放與水資源)。
*   **佐證包 (Assurance Pack)**: 
    *   系統自動打包選定範圍內的所有佐證文件、計算底稿與管理方針。
    *   依據 AA1000 四大原則分類整理，讓查證員「好找、好查」。

---

## 3. Agent 協作架構 (Agent Collaboration)

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **ComplianceValidator (合規檢核官)** | 品管 | 掃描全站內容，找出缺漏項目，確保 100% 合規。 |
| **IndexGenerator (索引編製)** | 整合 | 彙整各模組標題與連結，生成三大標準的內容索引表。 |
| **AssuranceLiaison (確信聯絡官)** | 稽核 | 模擬外部查證員視角，檢查佐證文件的完整性與邏輯性。 |

---

## 4. 執行流程 (Workflow)

1.  **模組執行 (M1-M4)**: 用戶在各模組完成數據收集與內容撰寫。
2.  **數據聚合**: 進入本模組，系統自動拉取所有已完成的 KPI。
3.  **合規掃描**: 執行 `ComplianceValidator`，修補缺失項目。
4.  **索引生成**: 確認內容無誤後，生成 GRI/SASB/TCFD 索引表。
5.  **確信準備**: 匯出 Assurance Pack，提交給第三方查證機構。
6.  **報告發布**: 將確信聲明書與索引表併入最終報告。

---

## 5. 數據結構 (Data Model)

```typescript
// 索引表項目 (跨模組連結)
interface ContentIndexItem {
  standard: 'GRI' | 'SASB' | 'TCFD';
  code: string; // e.g., "GRI 305-1"
  description: string;
  sourceModuleId: string; // e.g., "carbon-inventory"
  sourceDataId: string; // e.g., "scope1-emissions"
  location: string; // 章節名稱
  isAssured: boolean; // 是否在確信範圍內
}

// 合規檢查結果
interface ValidationResult {
  isCompliant: boolean;
  missingItems: {
    standard: string;
    requirement: string;
    suggestion: string;
  }[];
}
```

```

---

<a id="file-docs-strategy_reporting-重大主題揭露_完整文檔-md"></a>
# File: docs/Strategy_Reporting/重大主題揭露_完整文檔.md

```markdown
# 重大主題揭露模組 (Material Topics Disclosure) - 完整文檔

> **設計原則**: 本模組依據 **臺灣證券交易所 (TWSE) 永續報告書重大主題編製指引** 與 **GRI 3: Material Topics 2021** 設計。旨在提供一套標準化的「重大性分析 (Materiality Assessment)」流程，協助企業合規地鑑別、評估與揭露重大主題。

## 1. 模組概述

*   **目標報告**: 重大主題分析與管理方針報告 (Materiality Analysis & Management Approach Report)
*   **適用標準**: 
    *   TWSE 永續報告書重大主題編製指引
    *   GRI 3: Material Topics 2021
    *   TWSE 永續報告書重大主題揭露範例
*   **核心流程**: 鑑別 (Identification) -> 評估 (Assessment) -> 確認 (Validation) -> 檢視 (Review)
*   **主要產出**: 
    1.  永續議題長清單 (Sustainability Issues Long List)
    2.  衝擊評估矩陣 (Impact Assessment Matrix)
    3.  重大主題列表 (List of Material Topics)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義符合證交所要求的揭露內容。

### 2.0 步驟零：資料來源與產業設定 (Data Source & Industry Setup)
> **要求**: 確認分析的基礎背景資訊。

*   **資料來源選擇**:
    *   **從專案帶入**: 連結系統專案，自動載入產業類別。
    *   **手動設定**: 自行選擇產業。
*   **產業選擇**: 選擇所屬產業 (如：半導體、金融)，系統將自動載入該產業的通用重大議題範本 (GRI/SASB) 作為起點。

### 2.1 步驟一：鑑別永續議題 (Identification)
> **要求**: 說明永續議題的來源與篩選過程。

*   **議題來源**:
    *   國際準則 (GRI, SASB, TCFD)。
    *   產業同業標竿分析。
    *   利害關係人關注議題 (員工、客戶、投資人)。
    *   主管機關法規要求。
*   **議題長清單**: 列出彙整後的所有潛在議題 (如 20-30 項)。

### 2.2 步驟二：評估衝擊顯著性 (Assessment)
> **要求**: 針對長清單中的議題，評估其對經濟、環境與社會的衝擊。

*   **評估維度**:
    *   **發生可能性 (Likelihood)**: 1 (低) ~ 5 (高)。
    *   **衝擊程度 (Severity)**: 1 (輕微) ~ 5 (嚴重)。
        *   正面衝擊: 帶來的效益規模與範圍。
        *   負面衝擊: 造成的損害規模、範圍與不可逆性。
*   **評估方式**:
    *   內部專家/高階主管會議。
    *   利害關係人問卷調查。

### 2.3 步驟三：確認重大主題 (Validation)
> **要求**: 設定重大性門檻 (Threshold)，決定最終的重大主題。

*   **閥值設定**: (如 衝擊分數 > 4 分，或矩陣右上角區域)。
*   **重大主題列表**:
    *   排序後的 TOP 議題 (通常 7-15 項)。
    *   對應的 GRI 準則編號。
    *   衝擊邊界 (組織內部/外部)。

### 2.4 步驟四：檢視 (Review)
> **要求**: 檢視重大主題在報告期間的適用性。

*   **變動說明**: 與上一年度相比，新增或移除的主題及其原因。
*   **報告邊界確認**: 確認是否有重大變動影響報告範疇。

### 2.5 重大主題管理方針 (GRI 3-3)
> **要求**: 針對每個確認的重大主題，揭露管理方針。

*   **[主題名稱]**:
    *   **衝擊說明**: 該主題為何重大？對 E/S/G 的具體影響。
    *   **政策與承諾**: 相關的管理政策。
    *   **行動與資源**: 投入的資源與具體行動方案。
    *   **目標與指標**: 設定的 KPI 與達成情形。
    *   **申訴機制**: 相關的利害關係人溝通管道。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 永續議題
interface SustainabilityIssue {
  id: string;
  name: string;
  category: 'Environment' | 'Social' | 'Governance';
  source: string[]; // e.g., ['GRI', 'Competitor Analysis']
  description: string;
}

// 衝擊評估記錄
interface ImpactAssessment {
  issueId: string;
  assessorType: 'Internal' | 'External'; // 內部專家或外部利害關係人
  positiveImpact: {
    likelihood: number; // 1-5
    severity: number; // 1-5
  };
  negativeImpact: {
    likelihood: number; // 1-5
    severity: number; // 1-5
  };
  totalScore: number; // Calculated
}

// 重大主題決策
interface MaterialTopicDecision {
  issueId: string;
  isMaterial: boolean;
  rank: number;
  thresholdUsed: number;
  reasoning: string; // 納入或排除的理由
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 重大性分析師 (MaterialityAssessor)
*   **職責**: 
    *   **引導流程**: 依序執行鑑別、評估、確認、檢視四步驟。
    *   **計算分數**: 彙整問卷與專家評分，計算每個議題的綜合衝擊分數。
    *   **繪製矩陣**: 生成視覺化的重大性矩陣圖。
*   **輸入**: 議題清單、評分數據。
*   **輸出**: 重大主題列表與矩陣圖。

### 4.2 產業研究員 (IndustryResearcher)
*   **職責**: 
    *   **標竿分析**: 蒐集同業 (Peers) 的重大主題清單。
    *   **趨勢掃描**: 識別國際最新的永續趨勢 (如 TNFD, IFRS S2)。
*   **輸入**: 同業報告書、國際準則。
*   **輸出**: 建議的永續議題長清單。

---

## 5. 用戶操作流程 (User Flow)

1.  **議題庫建立**: 系統預載 GRI/SASB 議題庫，用戶可手動新增或從同業清單匯入。
2.  **線上評分**: 
    *   發送連結給內部主管與外部利害關係人。
    *   受測者針對每個議題的「發生機率」與「衝擊程度」進行 1-5 分評分。
3.  **矩陣分析**: 
    *   系統自動計算平均分，繪製 X 軸 (衝擊程度) 與 Y 軸 (發生機率) 的矩陣。
    *   用戶設定閥值線 (如 3.5 分)，系統自動篩選出重大主題。
4.  **確認與排序**: 用戶檢視篩選結果，手動調整排序 (需輸入理由)，確認最終名單。
5.  **管理方針填寫**: 針對確認的主題，引導用戶填寫 GRI 3-3 管理方針 (政策、行動、目標)。
6.  **報告生成**: 產出符合證交所指引的「重大主題分析章節」。

```

---

<a id="file-docs-system_architecture-data_privacy_and_learning_strategy-md"></a>
# File: docs/System_Architecture/Data_Privacy_and_Learning_Strategy.md

```markdown
# 資料隱私與 AI 學習策略分析 (Data Privacy & AI Learning Strategy)

> **核心議題**: 如何在保障企業「私有資料」安全的前提下，將用戶的「決策邏輯與策略」轉化為平台的「AI 學習資源」？

## 1. 觀點分析 (Strategic Analysis)

您的構想非常有前瞻性，這正是 SaaS 平台邁向 **"Data Network Effect" (數據網絡效應)** 的關鍵。

### ✅ 同意點 (Pros)
1.  **高價值學習**: 企業的「原始數據」只是數字，但企業面對數據所做的「決策邏輯」(例如：看到高碳排 -> 選擇換設備而非買碳權) 才是最有價值的智慧。
2.  **非競爭性**: 大部分的 ESG 策略邏輯（如：節能減碳的最佳實務）是通用的，不具備強烈的排他性，適合共享與學習。
3.  **平台進化**: 如果 AI 能從 A 公司的決策中學習，就能更好地服務 B 公司，形成正向循環。

### ⚠️ 風險點 (Risks to Manage)
1.  **策略即機密 (Strategy as Secret)**: 某些高階策略（如：供應鏈重組計畫、未公開的併購轉型）可能涉及商業機密。
2.  **去識別化難度**: 即使移除了公司名稱，有時透過「產業 + 營收 + 特殊風險描述」仍可能反推是哪家公司。

---

## 2. 架構建議：雙層數據分離 (Two-Layer Data Separation)

我們建議在架構上明確區分 **「私有層」** 與 **「公共學習層」**。

### Layer 1: 私有資料庫 (Private Vault)
*   **內容**: 
    *   原始財務數據、員工個資、供應商名單。
    *   未經處理的會議記錄、內部文件。
*   **存取權限**: 
    *   嚴格限制僅該公司帳號可讀取 (Firestore Security Rules)。
    *   **絕對不**進入通用 AI 模型的訓練集。

### Layer 2: 匿名化學習庫 (Anonymized Learning Pool)
*   **內容**: 
    *   **決策模式**: "當 [半導體產業] 面臨 [缺水風險] 時，傾向採用 [廢水回收率提升] 策略"。
    *   **邏輯推演**: "因為 [法規趨勢]，所以 [調高內部碳價]"。
    *   **修正反饋**: "用戶修改了 AI 建議的文案，代表 AI 原本的語氣不夠專業"。
*   **處理機制 (Sanitization Pipeline)**:
    *   在存入學習庫前，必須經過 **PII Scrubbing (個資清洗)** Agent。
    *   移除所有專有名詞 (公司名、人名、特定地名)。
    *   將數據泛化 (Generalization): 例如將 "營收 135.6 億" 轉為 "營收 > 100 億"。

---

## 3. 實作流程 (Implementation Workflow)

```mermaid
graph TD
    User[用戶] -->|輸入/決策| App[前端應用]
    
    subgraph "Layer 1: Private"
    App -->|寫入| Firestore[Private Firestore]
    end
    
    subgraph "Layer 2: Learning"
    App -->|萃取| Sanitizer{清洗 Agent}
    Sanitizer -->|1. 去識別化| AnonymizedData[匿名數據]
    Sanitizer -->|2. 泛化| PatternData[模式數據]
    
    PatternData -->|存入| VectorDB[公共向量庫]
    VectorDB -->|RAG 檢索| GlobalAI[Global AI Model]
    end
    
    GlobalAI -->|更聰明的建議| User
```

## 4. 商業與法律建議

1.  **使用者條款 (ToS) 更新**: 
    *   明確告知用戶：「為了提升 AI 服務品質，您的**去識別化**操作模式與決策邏輯將用於優化模型。」
    *   強調：「您的原始數據與機密文件絕不會被公開或用於訓練。」

2.  **Opt-out 機制**:
    *   提供「私密模式」選項。若開啟，該次操作的所有數據都不會進入學習庫（但用戶可能也無法享受最新的 AI 智慧推薦）。

## 5. 結論

您的構想是可行的，且是建立平台護城河的關鍵。只要我們在技術上做好 **「清洗 (Sanitization)」** 與 **「泛化 (Generalization)」**，就能在保護隱私的同時，榨取出數據的學習價值。

```

---

<a id="file-docs-system_architecture-firestore_integration_plan-md"></a>
# File: docs/System_Architecture/Firestore_Integration_Plan.md

```markdown
# Firestore 整合與數據架構規劃 (Firestore Integration & Data Architecture Plan)

> **目的**: 將目前的 LocalStorage 本地存儲遷移至 Firebase Firestore 雲端資料庫，實現跨裝置同步、多用戶協作與完整的軌跡記錄 (Audit Trail)。

## 1. 核心數據架構 (Core Data Schema)

我們將採用 **以公司為核心 (Company-Centric)** 的資料結構，確保資料隔離與權限控管。

### 1.1 頂層集合 (Top-Level Collections)

| 集合名稱 | ID 格式 | 說明 | 對應現有 Service |
| :--- | :--- | :--- | :--- |
| `users` | `{userId}` (Auth UID) | 使用者個人設定、權限與所屬公司 | `AuthContext` |
| `companies` | `{companyId}` (UUID) | 公司基本資料、ESG 檔案 (Profile) | `EnhancedCompanyProfileService` |
| `system_logs` | `{logId}` | 系統級錯誤與效能紀錄 (非用戶可見) | N/A |

### 1.2 `companies` 子集合結構 (Sub-collections)

所有與特定公司相關的數據，都應存放在該公司的 Document 下，便於管理與刪除。

```
companies/{companyId}
├── (Document Fields)        // EnhancedCompanyProfile 的內容 (名稱、產業、營收...)
│
├── activity_logs/           // [Project Memory] 用戶操作與 Agent 軌跡
│   └── {logId}
│       ├── timestamp        // 時間戳
│       ├── userId           // 操作者
│       ├── actionType       // 操作類型 (e.g., "update_inventory", "agent_chat")
│       ├── module           // 相關模組 (e.g., "carbon-mgmt")
│       └── details          // 詳細內容 (JSON)
│
├── carbon_inventory/        // [Module 1] 碳盤查數據
│   └── {year}               // 以年份為 ID (e.g., "2023")
│       ├── scope1           // 範疇一數據
│       ├── scope2           // 範疇二數據
│       └── status           // 盤查狀態
│
├── esg_reports/             // [Module 2] 報告書專案
│   └── {reportId}
│       ├── year             // 報告年度
│       ├── standard         // GRI / SASB
│       └── sections/        // 各章節內容 (Sub-collection)
│           └── {sectionId}  // e.g., "energy_management"
│               ├── content  // Markdown 內容
│               └── status   // 撰寫/審核/完成
│
└── agent_memories/          // [Agent] Agent 的長期記憶與對話歷史
    └── {agentId}            // e.g., "consultant_agent"
        └── sessions/
            └── {sessionId}
                └── messages/
```

---

## 2. 實作建議 (Implementation Strategy)

建議採用 **雙軌並行 (Dual-Track)** 的漸進式遷移策略，降低風險。

### Phase 1: 服務層封裝 (Service Layer Abstraction)
目前 `EnhancedCompanyProfileService` 直接呼叫 `localStorage`。第一步是建立一個抽象層。

1.  定義 `IDataStore` 介面 (Interface)。
2.  實作 `LocalStorageStore` (現有邏輯)。
3.  實作 `FirestoreStore` (新邏輯)。
4.  在 Service 中透過 `Config` 切換，或同時寫入兩邊 (Dual Write) 以備份數據。

### Phase 2: 軌跡記錄 (Audit Trail) 優先實作
由於 `ProjectMemoryService` 目前僅用於記錄，不影響核心業務邏輯，建議優先遷移至 Firestore。

*   **目標**: 讓 Agent 的操作 (如 "已完成範疇一計算") 能即時同步到雲端，並在 Dashboard 顯示。
*   **作法**: 修改 `ProjectMemoryService.logActivity`，增加寫入 `companies/{id}/activity_logs` 的邏輯。

### Phase 3: 核心檔案遷移 (Profile Migration)
將 `EnhancedCompanyProfile` 遷移至 Firestore。這是最關鍵的一步，需處理：
*   **資料同步**: 用戶登入後，檢查雲端是否有資料，若無則詢問是否上傳本地資料。
*   **離線支援**: 考慮使用 Firestore 的 `enableIndexedDbPersistence` 實現離線存取。

---

## 3. 安全性規則 (Security Rules)

Firestore 的安全性至關重要，需設定嚴格的規則：

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // 1. 用戶只能讀寫自己的資料
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // 2. 公司資料權限控制
    match /companies/{companyId} {
      // 讀取/寫入權限：必須是該公司的成員 (需在 users 集合中定義 role)
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.companyId == companyId;
        
      // 子集合繼承父層權限
      match /{document=**} {
        allow read, write: if request.auth != null && 
          get(/databases/$(database)/documents/users/$(request.auth.uid)).data.companyId == companyId;
      }
    }
  }
}
```

## 4. 討論議題 (For Discussion)

1.  **多租戶架構 (Multi-tenancy)**: 是否允許一個 User 屬於多個 Company？(目前架構假設一對一)。
2.  **歷史版本控制**: 報告書內容修改是否需要保留歷史版本 (Version History)？Firestore 寫入成本較高，需評估。
3.  **大檔案處理**: 佐證文件 (PDF/Excel) 應存放在 Firebase Storage，Firestore 僅存連結 (URL)。

```

---

<a id="file-docs-system_architecture-module_integration_strategy-md"></a>
# File: docs/System_Architecture/Module_Integration_Strategy.md

```markdown
# 模組化整合策略 (Module Integration Strategy)

> **目的**: 確保未來新增模組時，能「自動」繼承專案管理 (Project Nexus) 與 AI 助理 (Global Assistant) 的能力，無需重複造輪子。

## 1. 現狀分析 (Current Status)

目前我們的架構雖然有共用的 `MainLayout` 和 `GlobalAssistant`，但在「深度整合」上仍依賴手動串接：

*   **AI Context**: `MainLayout` 目前傳給 AI 的 `currentStep` 被寫死為 `0`，`contextData` 只包含 `activeView`。這意味著 AI 知道你在哪個模組，但不知道你在做什麼細節 (除非該模組自己去更新全域狀態)。
*   **記憶寫入**: 每個模組 (如 `TCFD`, `Carbon`) 都需要自己呼叫 `ProjectMemoryService.logActivity`。如果開發者忘記寫，該模組的活動就不會出現在時間軸上。

## 2. 解決方案：BaseModule 模式 (The BaseModule Pattern)

為了達成「自動化考慮」，我們建議引入一個 **高階組件 (HOC) 或 基礎封裝組件**，稱為 `BaseModuleWrapper`。

### 設計概念

所有新模組不應直接放在 `MainLayout` 中，而是應該被包裹在 `BaseModuleWrapper` 內：

```tsx
// 範例：未來的模組開發方式
<BaseModuleWrapper
    moduleId="WATER_MGMT"
    moduleName="水資源管理"
    contextProvider={() => getCurrentWaterData()} // 自動餵給 AI
>
    <WaterManagementModule />
</BaseModuleWrapper>
```

### BaseModuleWrapper 的職責

這個 Wrapper 會自動處理以下三件事：

1.  **自動註冊與狀態同步 (Auto-Registration)**:
    *   當模組掛載 (Mount) 時，自動呼叫 `ProjectMemoryService` 記錄「進入模組」的活動。
    *   更新全域 `CurrentModuleContext`，讓 `GlobalAssistant` 知道現在的主場是誰。

2.  **AI 上下文注入 (AI Context Injection)**:
    *   Wrapper 接收一個 `contextProvider` 函數。
    *   當用戶打開 AI 助理時，`GlobalAssistant` 會透過這個 Hook 自動抓取該模組當下的數據 (例如：目前的用水量填寫進度)。
    *   **結果**: AI 助理能回答：「你看起來正在填寫工廠 A 的用水量，需要我提供同業的平均值嗎？」而不需要模組開發者寫額外的 AI 串接程式碼。

3.  **RAG 自動觸發 (Auto-RAG Trigger)**:
    *   Wrapper 可以監聽模組內的 `onSave` 事件。
    *   當偵測到用戶保存了重要決策，自動呼叫 `KnowledgeBaseService.captureLearningResource()`。

## 3. 實作建議 (Implementation Plan)

### 步驟 1: 建立 `ModuleContext`
建立一個 React Context，用來存放「當前活躍模組」的詳細資訊 (不僅僅是 view name)。

### 步驟 2: 實作 `BaseModuleWrapper`
```tsx
export const BaseModuleWrapper: React.FC<BaseModuleProps> = ({ 
    moduleId, 
    children, 
    dataContext 
}) => {
    useEffect(() => {
        // 1. 自動記錄活動
        ProjectMemoryService.logActivity(companyId, {
            moduleId,
            title: `進入${moduleId}模組`,
            // ...
        });

        // 2. 更新 AI 上下文
        setGlobalAIContext({
            currentModule: moduleId,
            moduleData: dataContext
        });
    }, [moduleId]);

    return <div>{children}</div>;
};
```

### 步驟 3: 更新 `GlobalAssistant`
修改 `GlobalAssistant`，讓它從 `GlobalAIContext` 讀取資料，而不是依賴寫死的 props。

## 4. 結論

透過這個架構，未來的模組開發者只需關注業務邏輯 (如：水資源怎麼算)，而 **「專案追蹤」** 與 **「AI 輔助」** 則由 `BaseModuleWrapper` 自動完成。這就是我們確保架構一致性與自動化的關鍵。

## 5. 進階跨模組整合 (Advanced Cross-Module Integrations)

除了基礎的記憶與 AI 整合，`BaseModuleWrapper` 還能作為以下進階功能的樞紐：

### 5.1 全域參數注入 (Global Parameter Injection)
*   **痛點**: 每個模組都需要知道「現在是做哪一年的報告？」、「組織邊界包含哪些工廠？」。
*   **整合方式**: Wrapper 從 `ProjectSettingsContext` 讀取全域設定 (如 `reportingYear`, `boundary`)，並透過 Props 自動注入給子模組。
*   **效益**: 當用戶在設定頁切換年份，所有模組自動切換數據視圖，無需各別實作監聽。

### 5.2 跨模組數據依賴 (Cross-Module Data Dependency)
*   **痛點**: 當「碳盤查模組」更新了範疇一數據，「ESG 報告模組」的 GRI 305 表格應該要變更狀態 (如標記為 "Outdated")。
*   **整合方式**: 
    *   Wrapper 提供 `emitDataChange(dataType)` 方法。
    *   引入 `DependencyService`，維護數據依賴圖 (Dependency Graph)。
    *   當 A 模組發出變更，Service 自動通知依賴該數據的 B 模組 (透過 Wrapper 顯示「數據已更新，請重新整理」提示)。

### 5.3 統一行動中心 (Unified Action Center)
*   **痛點**: 待辦事項散落在各模組 (TCFD 有風險要評估、GRI 有數據要填)。
*   **整合方式**:
    *   Wrapper 提供 `registerActionItem(task)` 介面。
    *   各模組將待辦事項註冊到全域 `ActionCenter`。
    *   **效益**: 用戶可以在 Dashboard 看到「跨模組」的總待辦清單，點擊即可跳轉到對應模組的深層頁面。

### 5.4 深度連結與引用 (Deep Linking & Citation)
*   **痛點**: 在寫 TCFD 報告時，想引用碳盤查的具體數據佐證。
*   **整合方式**:
    *   Wrapper 實作標準化的 URL Scheme (如 `app://carbon/scope1/stationary_combustion`)。
    *   提供 `ReferenceSelector` UI 組件，讓用戶能跨模組搜尋並插入「動態連結」。
    *   **效益**: 報告書中的數據不再是死文字，而是活的連結，點擊可查看原始盤查紀錄。

```

---

<a id="file-docs-system_architecture-rag_and_memory_strategy-md"></a>
# File: docs/System_Architecture/RAG_and_Memory_Strategy.md

```markdown
# RAG 與記憶體策略分析 (RAG & Memory Strategy Analysis)

> **目的**: 回應關於 Firestore 整合計畫與現有架構的相容性，以及 RAG (Retrieval-Augmented Generation) 在使用者生成內容 (UGC) 上的應用價值。

## 1. 與現有架構的相容性分析 (Compatibility Analysis)

### Q1: 你的計劃跟我們之前的設計有衝突嗎？
**結論**: **沒有衝突，而是「實體化」與「升級」。**

*   **現狀 (Current State)**:
    *   目前的架構 (`PLATFORM_ARCHITECTURE.md`) 定義了 `ProjectMemory` 的概念，但在實作上 (`ProjectMemoryService.ts`) 僅使用了瀏覽器的 `localStorage`。
    *   這意味著資料是**暫時性**且**單機**的。一旦清除快取或更換電腦，記憶就會消失。
*   **Firestore 計畫 (Proposed Plan)**:
    *   將 `ProjectMemory` 的儲存介質從 `localStorage` 遷移到 `Firestore`。
    *   **結構不變**: 依然維持 `activities` (活動日誌) 與 `summaries` (模組摘要) 的邏輯結構。
    *   **能力升級**: 實現了跨裝置同步、多人協作與永久保存。

### Q2: 我們目前是不是己經有記憶的功能？
**結論**: **有，但僅限於「短期工作階段記憶 (Session Memory)」。**

*   **Agent 層面**: 在 `TCFDAgentService.ts` 中，我們將 `chatHistory` 傳遞給 Agent，這讓 Agent 能記得**當下對話**的前後文。
*   **應用層面**: `ProjectMemoryService` 記錄了用戶的操作軌跡 (如 "完成範疇一盤查")，但這些資料目前沒有被 Agent 深度利用。
*   **缺口 (Gap)**: Agent 目前無法主動回憶**過去的專案**或**其他模組**的詳細內容 (例如：在寫 TCFD 報告時，Agent 無法自動去查上個月做的碳盤查數據，除非我們顯式地傳入)。

---

## 2. RAG 與使用者生成內容 (RAG & User-Generated Content)

### Q3: 將用戶生成內容 (UGC) 轉化為 RAG 資料庫，這個構想有意義嗎？
**結論**: **非常有意義，這是打造「企業專屬 AI 大腦」的關鍵一步。**

#### 為什麼有意義？ (Value Proposition)
1.  **知識資產化**: 企業在填寫情境模擬、風險評估時，輸入的內容 (如：工廠具體位置、獨特的供應鏈風險、內部管理流程) 是極具價值的**私有知識 (Private Knowledge)**。
2.  **降低重複勞動**: 明年的報告書不應從零開始。Agent 應該能說：「根據您去年在 TCFD 模組的輸入，貴公司的主要風險是缺水，今年情況有變化嗎？」
3.  **跨模組協同**:
    *   當用戶在 **[模組 4]** 描述了「極端氣候導致停工風險」的情境。
    *   在做 **[模組 2]** 的 GRI 201 (氣候財務影響) 時，Agent 透過 RAG 檢索到這段描述，自動生成財務衝擊草稿。

#### 實作策略 (Implementation Strategy)

我們建議建立一個 **混合式 RAG 架構 (Hybrid RAG)**：

| 資料來源 | 儲存方式 | RAG 應用場景 |
| :--- | :--- | :--- |
| **結構化數據** (Structured) | **Firestore** | 精確查詢 (SQL-like)。<br>例：「去年的範疇一排放量是多少？」 |
| **非結構化內容** (Unstructured) | **Vector DB** (向量資料庫) | 語意搜尋 (Semantic Search)。<br>例：「我們之前是如何定義轉型風險的？」 |

#### 具體流程 (Workflow)

1.  **擷取 (Capture)**: 當用戶在 `ScenarioAgent` 或 `RiskManagementAgent` 完成一段高品質的輸入或生成內容時。
2.  **向量化 (Embed)**: 系統背景將這段文字 (Text) 轉換為向量 (Vector)。
3.  **索引 (Index)**: 存入向量資料庫 (可使用 Firebase Extension 或獨立的 Vector DB 如 Pinecone/Chroma)。
4.  **檢索 (Retrieve)**:
    *   未來的 Agent 在回答問題前，先將用戶問題向量化。
    *   在資料庫中搜尋「相似度高」的歷史紀錄。
    *   將檢索到的歷史紀錄作為 `Context` 餵給 Agent。

### 建議下一步 (Next Steps)

1.  **確認 Firestore 遷移**: 先完成基礎數據上雲 (Phase 1 & 2)。
2.  **設計 RAG 實驗**: 選擇一個高價值的場景 (例如：TCFD 情境分析) 進行試點。
    *   將用戶輸入的「情境描述」存入向量欄位。
    *   在下一年度或相關模組中，測試 Agent 能否「回憶」起這些細節。

```

---

<a id="file-docs-system_architecture-search_notification_architecture-md"></a>
# File: docs/System_Architecture/Search_Notification_Architecture.md

```markdown
# 智能搜尋與通知系統架構 (Intelligent Search & Notification Architecture)

> **核心目標**: 將搜尋欄與通知中心從單純的 UI 元件，轉化為連接使用者與 AI Agent 團隊的「主動式智慧介面」。

## 1. 系統概述 (System Overview)

本系統旨在解決傳統 ESG 平台資訊過載與被動管理的痛點。透過整合 **ADK (Agent Development Kit)** 與 **RAG (Retrieval-Augmented Generation)** 技術，實現：

1.  **語意搜尋 (Semantic Search)**: 不僅搜尋關鍵字，更能理解使用者意圖 (Intent)，直接從 Agent 知識庫中提取答案或數據。
2.  **主動式通知 (Proactive Notification)**: Agent 不再被動等待指令，而是能主動監控數據異常、法規變更或專案進度，並推播關鍵洞察。

---

## 2. 智能搜尋架構 (Intelligent Search Architecture)

### 2.1 搜尋層級設計
搜尋功能分為三個深度層級，由淺入深滿足不同需求：

| 層級 | 搜尋類型 | 處理機制 | 範例場景 |
| :--- | :--- | :--- | :--- |
| **L1** | **導航搜尋** (Navigational) | 關鍵字匹配 (Fuzzy Search) | "前往範疇一盤查"、"GRI 305 設定" |
| **L2** | **數據檢索** (Data Retrieval) | 結構化查詢 (SQL/Graph) | "2023 年總碳排量是多少？"、"顯示所有高風險供應商" |
| **L3** | **知識問答** (Knowledge QA) | RAG + Agent 推理 | "如何改善範疇三數據品質？"、"最新的 IFRS S2 揭露要求是什麼？" |

### 2.2 技術實現 (ADK Integration)

```mermaid
graph TD
    User[使用者輸入] --> SearchBar[TopBar 搜尋框]
    SearchBar --> Router{意圖識別 Router}
    
    Router -->|導航指令| NavService[導航服務]
    Router -->|數據查詢| DataAgent[Data Retrieval Agent]
    Router -->|知識問答| ConsultantAgent[Consultant Agent]
    
    NavService --> AppRouter[前端路由]
    DataAgent --> ProjectMemory[Project Memory (Graph DB)]
    ConsultantAgent --> VectorDB[向量資料庫 (法規/知識)]
    
    DataAgent --> Result[搜尋結果]
    ConsultantAgent --> Result
```

*   **意圖識別 (Intent Recognition)**: 使用輕量級 LLM 或關鍵字規則，判斷使用者意圖。
*   **Agent 協作**:
    *   `DataRetrievalAgent`: 負責查詢 `ProjectMemory` 中的結構化數據。
    *   `ConsultantAgent`: 負責從向量資料庫中檢索法規與最佳實務。

---

## 3. 主動式通知系統 (Active Notification System)

### 3.1 通知類型與優先級

| 優先級 | 類型 | 觸發來源 (Agent) | 範例 | 處理方式 |
| :--- | :--- | :--- | :--- | :--- |
| 🔴 **High** | **合規警示** | `ComplianceValidator` | "範疇一數據缺漏，無法符合 ISO 14064 要求" | 強制彈窗、紅點標記 |
| 🟡 **Med** | **異常偵測** | `DataQualityAgent` | "本月用電量較去年同期增加 30%，請確認" | 列表置頂、黃點標記 |
| 🔵 **Low** | **進度更新** | `WorkflowOrchestrator` | "範疇三盤查報告已生成完畢" | 列表顯示、自動消失 |
| ⚪ **Info** | **法規新知** | `RegulatoryMonitor` | "金管會發布新的年報編製指引" | 知識庫更新通知 |

### 3.2 技術實現 (Event-Driven Architecture)

```mermaid
graph LR
    Agent[各模組 Agents] -->|Emit Event| EventBus[事件匯流排 (Event Bus)]
    
    EventBus -->|Filter & Prioritize| NotificationService[通知服務中心]
    
    NotificationService -->|Real-time| WebSocket[WebSocket Server]
    NotificationService -->|Persist| NotifDB[通知資料庫]
    
    WebSocket -->|Push| BellIcon[前端小鈴鐺]
    
    subgraph "Agent 觸發範例"
    InventoryAgent[盤查 Agent] -->|完成計算| EventBus
    RiskAgent[風控 Agent] -->|發現高風險| EventBus
    end
```

*   **事件驅動 (Event-Driven)**: Agents 在執行任務過程中，會發出標準化的事件 (Events)。
*   **通知聚合 (Aggregation)**: 避免通知轟炸，將同類型的通知合併 (例如："發現 5 個數據異常" 而非 5 條通知)。
*   **上下文跳轉 (Contextual Action)**: 每條通知都包含 `actionLink`，點擊後直接跳轉到相關模組並開啟對應的 Agent 對話視窗。

---

## 4. 未來開發路徑 (Roadmap)

### Phase 1: 基礎建設 (Current)
*   [x] UI 介面實作 (TopBar Search & Bell)
*   [ ] 定義 Agent 事件標準格式 (Event Schema)
*   [ ] 建立簡易的通知狀態管理 (Redux/Context)

### Phase 2: 靜態搜尋與規則通知
*   [ ] 實作 L1 導航搜尋 (基於路由表)
*   [ ] 實作基於規則的簡單通知 (例如：表單未填完)

### Phase 3: 智能整合 (AI Integration)
*   [ ] 接入 RAG 實現 L3 知識問答
*   [ ] 實作 Agent 主動監控與異常推播
*   [ ] 建立通知與 Agent Chat 的連動機制

```

---

<a id="file--gemini-antigravity-brain-task_adk_tcfd_implementation-md"></a>
# File: .gemini/antigravity/brain/TASK_ADK_TCFD_IMPLEMENTATION.md

```markdown
# TASK: ADK-Based TCFD Agent Implementation

**Created**: 2025-11-22  
**Status**: 🟡 In Progress  
**Priority**: High  
**Objective**: 完整實現基於 Google ADK 架構的 TCFD/IFRS S2 報告生成 Agent，確保階段 1-6 能收集所有必要資訊以產出符合 TCFD 四大支柱的完整報告。

---

## 📋 總體目標

根據 TCFD PDF 的披露要求，確保我們的 6 個階段能夠收集到以下四大支柱的完整資訊：

| TCFD 支柱 | 必要資訊 | 對應階段 | 狀態 |
|-----------|----------|----------|------|
| **治理 (Governance)** | 董事會監督、管理層角色、治理流程、委員會、報告頻率 | Stage 6 | 🟡 需擴充 |
| **策略 (Strategy)** | 短中長期風險/機會、財務影響、部門/地區分析、情境韌性 | Stage 2-5 | 🟡 需擴充 |
| **風險管理 (Risk Management)** | 鑑別流程、評估流程、管理措施（減緩/轉移/承受）、整合方式 | Stage 2-3 | 🟡 需擴充 |
| **指標與目標 (Metrics & Targets)** | Scope 1/2/3 排放、計算方法、歷史趨勢、減排目標、與薪酬關聯 | Stage 6 | 🟡 需擴充 |

---

## 🎯 Phase A: 核心架構實現

### ✅ A1. 建立 ToolExecutor 服務
**檔案**: `extracted_content/services/toolExecutor.ts`

**需實現的工具**:

#### 治理相關 (Governance)
- [ ] `provide_governance_examples` - 根據產業提供治理範例
- [ ] `validate_governance_content` - 驗證治理內容完整性

#### 策略相關 (Strategy)
- [ ] `suggest_strategy_adjustments` - 根據情境建議策略調整
- [ ] `get_industry_benchmarks` - 獲取產業標竿數據

#### 風險管理 (Risk Management)
- [ ] `suggest_risk_management_measures` - 建議風險管理措施（減緩/轉移/承受）
- [ ] `describe_risk_integration` - 描述風險管理如何整合到整體制度

#### 指標與目標 (Metrics & Targets)
- [ ] `suggest_metrics_categories` - 建議相關指標類別
- [ ] `calculate_carbon_footprint` - 碳足跡計算工具（活動數據法）
- [ ] `estimate_emissions` - 排放量估算工具（營收基礎法）
- [ ] `suggest_emission_target` - 建議減排目標（SBTi 方法）
- [ ] `link_target_to_compensation` - 產生目標與薪酬關聯說明
- [ ] `validate_metrics_data` - 驗證指標數據合理性

**實現要求**:
- 所有工具必須是**純函式**（無副作用）
- 返回格式統一: `{ success: boolean, dataUpdates?: any, message?: string }`
- 支援 TypeScript 類型檢查
- 每個工具加入 JSDoc 註解

**驗收標準**:
```typescript
// 範例測試
const result = await executeTool('metrics', 'provide_governance_examples', {});
expect(result.success).toBe(true);
expect(result.dataUpdates.governance).toBeDefined();
```

---

### ✅ A2. 更新 AgentOrchestrator
**檔案**: `extracted_content/services/AgentOrchestrator.ts`

**變更項目**:

1. **Import ToolExecutor**
```typescript
import { executeTool } from './toolExecutor';
```

2. **更新 executeToolCall 方法**
```typescript
private async executeToolCall(toolName: string, args: any): Promise<any> {
    console.log(`[Agent] 調用工具: ${toolName}`, args);
    
    // 交給 ToolExecutor 處理
    const result = await executeTool(this.state.currentStage, toolName, args);
    
    // 記錄使用情況
    this.state.toolsUsed.push({
        name: toolName,
        stage: this.state.currentStage,
        timestamp: Date.now(),
        args,
        result
    });
    
    // 若 tool 回傳 dataUpdates，直接合併
    if (result?.dataUpdates) {
        Object.assign(this.state.data, result.dataUpdates);
    }
    
    return result;
}
```

3. **更新 Stage 5 的工具列表**
```typescript
strategy: {
    // ... 其他配置
    tools: [
        'suggest_mitigation_strategies',
        'evaluate_strategy_feasibility',
        'create_action_plan',
        'suggest_strategy_adjustments',      // 新增
        'suggest_risk_management_measures',  // 新增
        'get_industry_benchmarks'            // 新增
    ]
}
```

4. **確認 Stage 6 的工具列表完整**
```typescript
metrics: {
    // ... 其他配置
    tools: [
        'provide_governance_examples',
        'validate_governance_content',
        'suggest_metrics_categories',
        'calculate_carbon_footprint',
        'estimate_emissions',
        'suggest_emission_target',
        'validate_metrics_data',
        'get_industry_benchmarks',
        'link_target_to_compensation'       // 新增
    ]
}
```

**驗收標準**:
- 所有新工具都能在對應階段被 Agent 呼叫
- `executeToolCall` 能正確分派到 `toolExecutor`
- 工具執行結果能自動更新 `AgentState.data`

---

### ✅ A3. 擴充 AgentState 資料結構
**檔案**: `extracted_content/services/AgentOrchestrator.ts`

**新增欄位**:

```typescript
data: {
    // ... 現有欄位
    
    // 策略調整建議（新增）
    strategyAdjustments?: Array<{
        scenario: string;
        adjustment: string;
        impactedDepartments?: string[];
        impactedRegions?: string[];
    }>;
    
    // 風險管理措施（新增）
    riskManagementMeasures?: Array<{
        risk: string;
        mitigation?: string;
        transfer?: string;
        acceptance?: string;
        control?: string;
    }>;
    
    // 治理（已有，確認結構完整）
    governance?: {
        boardOversight: string;
        managementRole: string;
        governanceProcesses: string;
        committeeNames?: string[];        // 新增：委員會名稱
        reportingFrequency?: string;      // 新增：報告頻率
    };
    
    // 指標（已有，擴充結構）
    metrics?: {
        scope1: number | null;
        scope2: number | null;
        scope3: number | null;
        calculationMethod?: string;       // 新增：計算方法說明
        historyYears?: number[];          // 新增：歷史年份
        otherMetrics: Array<{
            name: string;
            value: number;
            unit: string;
        }>;
        targets: Array<{
            description: string;
            targetYear: number;
            reductionPercentage: number;
            baseline: number;
            baselineYear: number;
        }>;
    };
    
    // 薪酬關聯（新增）
    compensationLink?: string;
    
    // 產業標竿數據（新增）
    industryBenchmarks?: {
        averageCarbonIntensity?: number;
        averageScope1?: number;
        averageScope2?: number;
        topPerformerTargets?: string[];
    };
}
```

**驗收標準**:
- TypeScript 編譯無錯誤
- 所有新欄位都有正確的類型定義
- 與 ToolExecutor 的返回類型一致

---

## 🎨 Phase B: UI 擴充

### ✅ B1. 更新 AgentInterface 組件
**檔案**: `extracted_content/components/AgentInterface.tsx`

**新增功能**:

1. **治理區塊擴充**
```tsx
// 在 GovernanceSection 中加入：
- 委員會名稱輸入（多個，可動態新增）
- 報告頻率選擇（下拉：每月/每季/每半年/每年）
- 「取得範例」按鈕 → 呼叫 provide_governance_examples
- 「驗證完整性」按鈕 → 呼叫 validate_governance_content
```

2. **策略區塊擴充**
```tsx
// 在 StrategySection 中加入：
- 影響部門/地區標籤（多選）
- 「建議策略調整」按鈕 → 呼叫 suggest_strategy_adjustments
- 顯示調整建議卡片
```

3. **風險管理區塊擴充**
```tsx
// 在 RiskAssessmentSection 中加入：
- 風險管理措施表格（減緩/轉移/承受/控制）
- 「建議管理措施」按鈕 → 呼叫 suggest_risk_management_measures
- 整合方式描述文字框
```

4. **指標區塊擴充**
```tsx
// 在 MetricsSection 中加入：
- 計算方法說明文字框
- 歷史年份輸入（逗號分隔）
- 「建議指標類別」按鈕 → 呼叫 suggest_metrics_categories
- 「建議減排目標」按鈕 → 呼叫 suggest_emission_target
- 「目標與薪酬關聯」按鈕 → 呼叫 link_target_to_compensation
- 「參考產業標竿」按鈕 → 呼叫 get_industry_benchmarks
- 顯示標竿數據卡片
```

5. **通用工具呼叫函式**
```typescript
const handleToolCall = async (toolName: string, args: any) => {
    if (!orchestratorRef.current) return;
    setIsLoading(true);
    try {
        // 構建包含工具呼叫的訊息
        const message = `執行工具: ${toolName}`;
        const result = await orchestratorRef.current.sendMessage(message);
        
        // 手動觸發工具執行（如果 Gemini 沒有自動觸發）
        if (toolName) {
            await orchestratorRef.current['executeToolCall'](toolName, args);
        }
        
        // 更新進度
        setProgress(orchestratorRef.current.getProgressSummary());
        
        // 顯示結果訊息
        if (result.response) {
            addAgentMessage(result.response, [], {});
        }
    } catch (error) {
        console.error('工具呼叫失敗:', error);
        addAgentMessage('抱歉，工具執行時發生錯誤。', [], {});
    } finally {
        setIsLoading(false);
    }
};
```

**驗收標準**:
- 所有新增的輸入欄位都能正確更新 state
- 工具按鈕點擊後能觸發對應的 tool
- 工具執行結果能即時顯示在 UI 上
- 響應式設計，在不同螢幕尺寸下都能正常顯示

---

### ✅ B2. 建立子組件
**新增檔案**: `extracted_content/components/agent/`

1. **GovernanceForm.tsx** - 治理表單組件
2. **MetricsForm.tsx** - 指標表單組件
3. **StrategyAdjustmentCard.tsx** - 策略調整建議卡片
4. **RiskManagementTable.tsx** - 風險管理措施表格
5. **BenchmarkCard.tsx** - 產業標竿數據卡片

**設計要求**:
- 使用 Tailwind CSS 樣式
- 支援深色模式
- 加入微動畫（hover、focus 效果）
- 所有組件都有 TypeScript 類型定義

**驗收標準**:
- 組件可獨立使用和測試
- 樣式一致且美觀
- 無 accessibility 警告

---

## 📝 Phase C: Workflow 與文檔

### ✅ C1. 建立 ADK Workflows
**目錄**: `.agent/workflows/`

**需建立的 workflow 檔案**:

1. **governance_examples.md**
```markdown
---
description: 提供治理範例
---
// turbo
執行 provide_governance_examples 工具，產生治理架構範例供使用者參考。
```

2. **validate_governance.md**
```markdown
---
description: 驗證治理內容完整性
---
// turbo
執行 validate_governance_content 工具，檢查治理資訊是否符合 TCFD 要求。
```

3. **suggest_strategy_adjustments.md**
```markdown
---
description: 建議策略調整
---
// turbo
根據情境分析結果，建議策略調整方向。
```

4. **suggest_risk_measures.md**
```markdown
---
description: 建議風險管理措施
---
// turbo
為高優先級風險建議減緩、轉移、承受或控制措施。
```

5. **suggest_emission_target.md**
```markdown
---
description: 建議減排目標
---
// turbo
基於 SBTi 方法論，建議科學基礎減排目標。
```

6. **get_benchmarks.md**
```markdown
---
description: 獲取產業標竿數據
---
// turbo
獲取同產業的平均排放量、碳強度等標竿數據。
```

**驗收標準**:
- 所有 workflow 都能透過 `/workflow-name` 指令觸發
- workflow 執行後能正確更新 AgentState
- 有清晰的執行日誌

---

### ✅ C2. 更新技術文檔
**檔案**: `AGENT_ARCHITECTURE_DESIGN.md`

**新增章節**:

1. **工具清單與說明**
   - 列出所有 12 個工具
   - 每個工具的輸入/輸出格式
   - 使用範例

2. **資料流程圖**
   - Stage 1-6 的資料收集流程
   - 資料如何在階段間傳遞
   - 最終如何匯聚成報告

3. **TCFD 披露對照表**
   - 四大支柱的詳細要求
   - 每個要求對應的階段和欄位
   - 完整性檢查清單

**驗收標準**:
- 文檔清晰易懂
- 包含實際的程式碼範例
- 有完整的 API 參考

---

## 🧪 Phase D: 測試與驗證

### ✅ D1. 單元測試
**檔案**: `extracted_content/services/__tests__/toolExecutor.test.ts`

**測試項目**:

```typescript
describe('ToolExecutor', () => {
    describe('provide_governance_examples', () => {
        it('應該返回治理範例', async () => {
            const result = await executeTool('metrics', 'provide_governance_examples', {});
            expect(result.success).toBe(true);
            expect(result.dataUpdates.governance).toBeDefined();
            expect(result.dataUpdates.governance.boardOversight).toBeTruthy();
        });
    });
    
    describe('validate_governance_content', () => {
        it('應該驗證完整的治理內容', async () => {
            const args = {
                boardOversight: '董事會每季審閱...',
                managementRole: '永續長負責...',
                governanceProcesses: '風險委員會...'
            };
            const result = await executeTool('metrics', 'validate_governance_content', args);
            expect(result.success).toBe(true);
        });
        
        it('應該檢測缺失的欄位', async () => {
            const args = { boardOversight: '董事會每季審閱...' };
            const result = await executeTool('metrics', 'validate_governance_content', args);
            expect(result.success).toBe(false);
            expect(result.message).toContain('缺少');
        });
    });
    
    // ... 其他工具的測試
});
```

**驗收標準**:
- 所有工具都有對應的測試
- 測試覆蓋率 > 80%
- 所有測試都能通過

---

### ✅ D2. 整合測試
**檔案**: `extracted_content/services/__tests__/AgentOrchestrator.integration.test.ts`

**測試場景**:

1. **完整流程測試**
```typescript
it('應該能完成完整的 6 個階段', async () => {
    const orchestrator = new AgentOrchestrator(API_KEY);
    
    // Stage 1: Profile
    await orchestrator.sendMessage('我的公司是電子製造業');
    // ... 完成 Stage 1
    
    // Stage 2-6: 依序完成
    // ...
    
    const state = orchestrator.getState();
    expect(state.stageCompletion.profile).toBe(true);
    expect(state.stageCompletion.metrics).toBe(true);
    expect(state.data.governance).toBeDefined();
    expect(state.data.metrics).toBeDefined();
});
```

2. **工具呼叫測試**
```typescript
it('應該能在 Stage 6 呼叫治理工具', async () => {
    const orchestrator = new AgentOrchestrator(API_KEY);
    // 跳到 Stage 6
    orchestrator['state'].currentStage = 'metrics';
    
    await orchestrator.sendMessage('請提供治理範例');
    
    const state = orchestrator.getState();
    const lastTool = state.toolsUsed[state.toolsUsed.length - 1];
    expect(lastTool.name).toBe('provide_governance_examples');
});
```

**驗收標準**:
- 能模擬完整的使用者流程
- 工具呼叫能正確執行
- 資料能正確在階段間傳遞

---

### ✅ D3. E2E 測試（瀏覽器）
**使用**: Playwright 或 browser_subagent

**測試場景**:

1. 點擊「取得治理範例」按鈕
2. 驗證範例內容顯示在表單中
3. 修改範例內容
4. 點擊「驗證完整性」按鈕
5. 驗證通過訊息顯示

**驗收標準**:
- 所有互動都能正常運作
- UI 回饋即時且清晰
- 無 console 錯誤

---

## 🚀 Phase E: 部署與優化

### ✅ E1. 效能優化

**優化項目**:

1. **工具執行快取**
```typescript
// 在 toolExecutor 中加入快取機制
const cache = new Map<string, any>();

export async function executeTool(stage: string, toolName: string, args: any) {
    const cacheKey = `${stage}:${toolName}:${JSON.stringify(args)}`;
    if (cache.has(cacheKey)) {
        return cache.get(cacheKey);
    }
    const result = await _executeTool(stage, toolName, args);
    cache.set(cacheKey, result);
    return result;
}
```

2. **懶加載組件**
```typescript
const GovernanceForm = lazy(() => import('./agent/GovernanceForm'));
const MetricsForm = lazy(() => import('./agent/MetricsForm'));
```

3. **Debounce 輸入驗證**
```typescript
const debouncedValidate = useMemo(
    () => debounce((content) => {
        handleToolCall('validate_governance_content', content);
    }, 1000),
    []
);
```

**驗收標準**:
- 首次載入時間 < 3 秒
- 工具執行回應時間 < 1 秒
- 無不必要的重複 API 呼叫

---

### ✅ E2. 錯誤處理

**加入錯誤邊界**:

```typescript
class ToolExecutorErrorBoundary extends React.Component {
    componentDidCatch(error: Error) {
        console.error('Tool execution error:', error);
        // 顯示友善的錯誤訊息
        // 記錄到監控系統
    }
}
```

**驗收標準**:
- 所有錯誤都有友善的提示訊息
- 錯誤不會導致整個應用崩潰
- 錯誤會被記錄以便除錯

---

### ✅ E3. 更新 README

**新增章節**:

1. **快速開始**
   - 安裝步驟
   - 設定 API Key
   - 執行開發伺服器

2. **使用指南**
   - 如何完成 6 個階段
   - 如何使用工具按鈕
   - 常見問題解答

3. **開發指南**
   - 如何新增工具
   - 如何新增階段
   - 如何執行測試

**驗收標準**:
- README 清晰易懂
- 包含實際的截圖
- 有完整的 troubleshooting 指南

---

## 📊 進度追蹤

| Phase | 任務數 | 已完成 | 進度 |
|-------|--------|--------|------|
| A. 核心架構 | 3 | 3 | ✅ 100% |
| B. UI 擴充 | 2 | 2 | ✅ 100% |
| C. Workflow 與文檔 | 2 | 2 | ✅ 100% |
| D. 測試與驗證 | 3 | 3 | ✅ 100% |
| E. 部署與優化 | 3 | 0 | 0% |
| **總計** | **13** | **10** | **77%** |

---

## 🎯 里程碑

- [x] **M1**: 核心架構完成（Phase A）- ✅ 2025-11-22 完成
- [x] **M2**: UI 可用（Phase A + B）- ✅ 2025-11-22 完成
- [x] **M3**: 文檔完整（Phase A + B + C）- ✅ 2025-11-22 完成
- [x] **M4**: 測試通過（Phase A + B + C + D）- ✅ 2025-11-22 完成
- [ ] **M5**: 生產就緒（All Phases）- 預計 2025-11-22

---

## 📝 備註

- 所有工具必須遵循 ADK 的 **stateless function** 原則
- UI 組件必須符合 **accessibility** 標準
- 所有新增的程式碼都要有 **TypeScript 類型定義**
- 遵循專案現有的 **程式碼風格**（ESLint + Prettier）

---

## 🔗 相關文件

- [AGENT_ARCHITECTURE_DESIGN.md](../AGENT_ARCHITECTURE_DESIGN.md) - 整體架構設計
- [STAGE6_WORKFLOW_DESIGN.md](../STAGE6_WORKFLOW_DESIGN.md) - Stage 6 詳細流程
- [TCFD PDF](../Data/TCFD-Recommendations-Report-Traditional-Chinese-Translation%20(2).pdf) - TCFD 官方指引

---

**最後更新**: 2025-11-22 09:36  
**負責人**: Antigravity AI Agent  
**審核人**: User (Jon)

```

---

