# NetZeroPath ESGxAgent Framework (NetZeroPath 通用模組開發架構)

**"Guiding Enterprises through the ESG Labyrinth."**

本文件定義了 **NetZeroPath OS** 的核心開發哲學與標準工法。我們不只是在開發軟體，而是在打造一位能引導企業穿越複雜 ESG 合規迷宮的 **數位領航員 (Digital Navigator)**。

所有 NetZeroPath 的模組（TCFD, IFRS S2, GRI, Carbon Inventory）皆必須遵循此架構，以確保我們提供給客戶的是一套**有靈魂、有邏輯、且高度協作**的解決方案。

---

## 1. 核心哲學 (Core Philosophy)

### 1.1 The "Pathfinder" Logic (以終為始：路徑導向)
*   **信念**: 企業不需要更多的數據，他們需要的是「路徑 (Path)」。
*   **實踐**: 我們的每一個 Agent 任務，都是為了鋪設通往最終報告（合規終點）的一塊磚。
    *   **Report-Driven**: 從 TCFD/IFRS S2 的最終揭露要求，反推 Agent 的每一步行動。不做無效功，不走冤枉路。

### 1.2 The "Co-Pilot" Experience (人機共駕：三明治模型)
*   **信念**: AI 是副駕駛 (Co-Pilot)，用戶是駕駛 (Pilot)。AI 提供導航與路況，用戶決定轉彎與加速。
*   **實踐**:
    *   **Top (AI Suggests)**: 基於 NetZeroPath 龐大的產業知識庫，主動拋出「建議選項」。
    *   **Middle (User Decides)**: 用戶握有最終決定權，進行選擇、微調或否決。
    *   **Bottom (AI Refines)**: AI 負責收尾，將用戶的決策轉化為專業的合規語言。

### 1.3 The "Chain of Insight" (反向觸發：洞察鏈)
*   **信念**: 洞察不是單點的，是連鎖的。
*   **實踐**: 透過 **Pull-Based** 機制，由最終目標 (Final Report) 觸發一連串的 Agent 協作。
    *   Editor 呼叫 Strategist -> Strategist 呼叫 Analyst -> Analyst 呼叫 Scanner。
    *   這條鏈確保了每一個數據點（如碳排量）最終都能連結到一個策略決策（如減碳目標）。

---

## 2. NetZeroPath Agent Roles (通用角色定義)

我們將 Agent 定義為企業內部的虛擬專家團隊：

### 2.1 The Architect (架構師)
*   **Mission**: "Define the Territory." (定義疆界)
*   **職責**: 為企業劃定治理邊界與權責架構。
*   **對應**: `GovernanceAgent`

### 2.2 The Scanner (掃描者)
*   **Mission**: "Sense the Environment." (感知環境)
*   **職責**: 作為企業的雷達，掃描外部法規變動與內部營運數據。
*   **對應**: `ConsultantAgent`

### 2.3 The Analyst (分析師)
*   **Mission**: "Quantify the Impact." (量化衝擊)
*   **職責**: 將模糊的風險轉化為精確的財務數字與重大性排序。
*   **對應**: `RiskAssetMapping`, `ScenarioAgent`

### 2.4 The Strategist (策略家)
*   **Mission**: "Chart the Course." (規劃航道)
*   **職責**: 根據分析結果，制定具體的行動方案與 KPI 目標。
*   **對應**: `MetricsAgent`, `RiskManagement`

### 2.5 The Editor (總編輯)
*   **Mission**: "Tell the Story." (講述故事)
*   **職責**: 將所有分析與策略串聯成一份邏輯嚴密、語氣專業的 ESG 報告。
*   **對應**: `ReportRefinerAgent`

---

## 3. NetZeroPath Protocol (A2A 通訊協議)

Agent 之間的溝通必須精準且富含上下文 (Context-Rich)。我們定義了標準的 JSON Schema：

### 3.1 Agent Input Context (標準輸入)
```json
{
  "netzeropath_context": {
    "project_id": "prj_tsmc_2024",
    "industry_vertical": "Semiconductor", // 啟動產業特化知識庫
    "user_expertise": "Expert"            // 調整 AI 引導深度
  },
  "wrapper_context": {        // Wrapper 提供的環境參數
    "module_id": "tcfd_2024_q1",
    "db_session_id": "sess_123",
    "lifecycle_state": "RUNNING"
  },
  "upstream_intelligence": { ... },       // 上游 Agent 的智慧產出 (e.g., Risk List)
  "user_override": { ... },               // 用戶的最高指令 (e.g., 強制指定某個風險為 High)
  "memory_ref": "id:project_memory_001"
}
```

### 3.2 Agent Output Artifact (標準輸出)
```json
{
  "agent_role": "The Analyst",
  "status": "complete",
  "insight_payload": {
    "critical_risks": [ ... ],
    "financial_impact_forecast": [ ... ]
  },
  "next_step_recommendation": "Suggest Strategist to focus on Renewable Energy procurement.",
  "ready_for": "The Strategist"
}
```

### 3.3 Agent Capability Declaration (能力宣告)
供 ADK 註冊與調度使用：
```json
{
  "agent": "StrategistAgent",
  "can_generate": ["strategy", "kpi", "target"],
  "requires": ["scenario_analysis", "risk_ranking"],
  "outputs": ["strategy_package"]
}
```

---

## 4. Industry Intelligence Layer (產業智慧層)

NetZeroPath 的護城河在於我們比通用 AI 更懂產業。

*   **Static Knowledge (靜態知識)**: 內建 77 行業的標準風險庫與 KPI 範本。
    *   *例*: 餐飲業 -> 食安風險、翻桌率；半導體 -> 水資源風險、良率。
*   **Dynamic Regulations (動態法規)**: 即時更新的碳費費率、CBAM 規範。
*   **User DNA (企業基因)**: 學習企業過去的報告風格與決策偏好。

---

## 5. The NetZeroPath Workflow (標準作業流程)

適用於任何模組的標準作業程序 (SOP)，確保 "Pathfinder" 的引導邏輯一致：

1.  **Step 0: Onboarding (啟航)**
    *   Scanner 確認必要資料（產業、規模、目標）。
    *   Architect 定義邊界。
2.  **Step 1: Scanning (環境掃描)**
    *   Scanner 啟動雷達，注入產業知識，生成風險/機會/數據清單（草稿）。
    *   用戶確認/補充。
3.  **Step 2: Analysis (深度分析)**
    *   Analyst 執行運算（碳排、財務、重大性）。
    *   產出量化結果。
4.  **Step 3: Strategy (策略規劃)**
    *   Strategist 根據分析結果，提出行動方案與目標。
    *   用戶確認預算與可行性。
5.  **Step 4: Reporting (完稿整合)**
    *   Editor 串聯所有產出，消除邏輯斷點，生成最終報告。

---

## 6. System Integration & Wrapper Architecture (系統整合與 Wrapper 架構)

為了讓這些模組化 Agent 能在 NetZeroPath OS 中順暢運行，我們需要一個強大的 **Wrapper (外殼)** 來管理它們的生命週期與對外溝通。

### 6.1 The Module Wrapper (模組外殼)
每個 ESG 模組（如 TCFD Module）都由一個 Wrapper 包覆，負責：
*   **生命週期管理 (Lifecycle Management)**:
    *   `Init`: 載入 Context。
    *   `Run`: 啟動 Agent Chain。
    *   `Interrupt`: 當 Agent 需要用戶決策時，暫停並呼叫 UI。
    *   `Resume`: 用戶提交後，恢復執行。
*   **狀態保存 (State Persistence)**: 將 Agent 的暫存記憶寫入資料庫 (Save to DB)。
*   **外部介面 (External Interface)**: 作為 Agent 群與前端 UI (React) 之間的唯一窗口。

### 6.2 System Agents (系統級 Agent)
除了模組內的 5 大角色，還有 3 個全域 Agent 負責跨模組支援：
*   **Orchestrator (指揮官)**: 負責路由 (Routing)。當 TCFD 需要碳盤查數據時，由指揮官調度請求。
*   **MemoryManager (記憶管理員)**: 負責長期記憶 (Long-term Memory)。存取跨專案的企業基本資料 (Company Profile)。
*   **AI Assistant (全域助理)**: 負責與用戶的自然語言對話 (Chat Interface)，並能呼叫特定模組的 Agent 來回答問題。

### 6.3 Wrapper 與 Agent 的協作模式 (Human-in-the-Loop)
1.  **初始化 (Init)**: Wrapper 載入 `ProjectContext` (from MemoryManager) 並注入給 `Architect`。
2.  **執行 (Run)**: Wrapper 監聽前端事件，觸發 `FinalReportAgent` (Editor) 開始 Pull-based 流程。
3.  **人機協作 (Interrupt)**: 當 Agent 發出 `INTERRUPT` 訊號 -> Wrapper 彈出 UI Modal 讓用戶填寫 -> 用戶送出 -> Wrapper 恢復 Agent 執行。
4.  **結案 (Finalize)**: Wrapper 接收最終報告，存檔並標記模組狀態為 `Completed`。

---

## 7. Scalability & Future Proofing (擴展性與未來性)

本架構支援無限擴展，是 NetZeroPath OS 的基石：
*   **碳盤查模組**: 可拆解為 20+ Agents (e.g., 電力計算 Agent, 冷媒計算 Agent, 運輸計算 Agent...)，但都歸類在 `Analyst` 角色下。
*   **複雜度管理**: 透過 `Architect` 定義邊界，透過 `Editor` 收斂結果，中間無論有多少 Agent 協作，都不會讓系統失控。
*   **跨模組數據流**: TCFD 的 `Analyst` 可以直接訂閱碳盤查模組 `Editor` 的產出，實現數據不落地、不重複輸入。

