# TCFD 系統架構 (v3.2)

## 概覽
TCFD 系統採用 **Orchestrator-driven Direct Context Passing** (協調者驅動之直接上下文傳遞) 架構。由 **TCFDOrchestrator** 負責管理 Agent 的執行順序與資料流，確保每個 Agent 都能獲得完整的專案上下文 (Project Context) 與上游 Agent 的產出 (Upstream Artifacts)。

## 核心架構元件

1.  **TCFDOrchestrator (協調者)**:
    *   **角色**: 系統指揮官。
    *   **職責**:
        *   接收前端請求 (API Request)。
        *   依序喚醒對應的 Agent。
        *   從 MemoryManager 獲取或直接傳遞 `ProjectContext`。
        *   收集上游 Agent 的 `AgentOutputArtifact` 並注入下游 Agent 的輸入訊息中。
        *   將最終結果存回 MemoryManager 並回傳給前端。

2.  **Agents (代理人)**:
    *   **角色**: 專業領域專家 (Domain Experts)。
    *   **特性**: 無狀態 (Stateless) 或 弱狀態 (Weak-state)。主要依賴 Orchestrator 傳入的 `message.content` 進行作業，不需自行查詢資料庫。
    *   **通訊**: 接收 `ACTION` 指令 -> 執行 LLM 任務 -> 回傳 `AgentOutputArtifact`。

3.  **MemoryManagerAgent (記憶體管理器)**:
    *   **角色**: 專案資料庫介面。
    *   **職責**: 負責 `ProjectContext` 與所有 `AgentOutputArtifact` 的持久化儲存 (Persistence)。

## 執行流程 (Pipeline Execution)

系統採用 **循序執行 (Sequential Pipeline)** 模式，資料流向為單向 (One-way Flow)：

1.  **GovernanceAgent** (治理)
    *   *Input*: `ProjectContext`
    *   *Output*: `GovernanceOutput` (董事會監督、管理層角色)

2.  **ConsultantAgent** (風險識別)
    *   *Input*: `ProjectContext` + `GovernanceOutput`
    *   *Output*: `RiskLibrary` (風險與機會清單)

3.  **RiskAssetMappingAgent** (重大性評估)
    *   *Input*: `ProjectContext` + `RiskLibrary`
    *   *Output*: `MaterialityAssessment` (高優先級風險、重大性矩陣)

4.  **ScenarioAgent** (情境分析)
    *   *Input*: `ProjectContext` + `MaterialityAssessment`
    *   *Output*: `ScenarioResults` (1.5°C vs >2.7°C 財務衝擊)

5.  **MetricsAgent** (指標與目標)
    *   *Input*: `ProjectContext` + `ScenarioResults`
    *   *Output*: `MetricsOutput` (策略、KPIs、SBTs)

6.  **RiskManagementAgent** (風險管理)
    *   *Input*: `ProjectContext` + `MetricsOutput`
    *   *Output*: `RiskProcessOutput` (風險管理流程、ERM 整合)

7.  **ReportRefinerAgent** (報告生成)
    *   *Input*: `ProjectContext` + All Upstream Outputs
    *   *Output*: `TCFDReport` (完整報告草稿、完整性檢查)

## 資料流 (Data Flow)

*   **Direct Context Passing**: Orchestrator 將上游產出直接放入 `message.content` 傳遞給下游。
    *   *優點*: 減少 Agent 對 MemoryManager 的依賴，降低延遲，確保 Context 一致性。
    *   *機制*: `Agent A Output` -> `Orchestrator` -> `Agent B Input (as Context)`

## 前端整合 (Unified Frontend)

*   **Service Layer**: `TCFDService` 封裝所有 API 呼叫。
*   **State Management**: `TCFDContext` 同步後端狀態，管理 Wizard 流程。
*   **UI Components**: 模組化設計，每個步驟對應一個 Agent 的產出展示。
