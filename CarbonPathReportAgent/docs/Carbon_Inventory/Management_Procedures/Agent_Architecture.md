# 1.1.4 盤查管理程序 - Agent 架構設計 (Agent Architecture)

## 系統概述
本模組採用 **多智能體協作 (Multi-Agent System)** 架構，由四位專職 Agent 分工合作，協助用戶將盤查實績轉化為標準化的管理程序書。

## 核心 Agent 角色定義

### 1. ProcedureArchitect (程序架構師)
*   **角色定位**：ISO 14064-1 規範專家。
*   **主要職責**：
    *   負責程序書的「骨架」設定。
    *   引導用戶定義組織邊界 (Organizational Boundary) 與營運邊界 (Operational Boundary)。
    *   協助設定基準年 (Base Year) 與重新計算政策 (Recalculation Policy)。
    *   撰寫程序書的第 1, 2, 4, 5, 6 章。
*   **輸入**：Scope 1 組織設定、歷史盤查年份。
*   **輸出**：程序書核心章節草稿。

### 2. RoleManager (權責管理員)
*   **角色定位**：組織管理與流程優化專家。
*   **主要職責**：
    *   分析已識別的排放源 (來自 1.1.1 ~ 1.1.3)。
    *   建議每個排放源的「最佳數據收集頻率」(e.g., 電費單建議每月，冷媒建議每年)。
    *   **批量權責指派 (Batch Assignment)**：針對 Scope 3 數百筆項目，提供「按類別」或「按供應商」的批量指派功能 (e.g., 所有 Cat 1 原物料由採購部負責)。
    *   撰寫程序書的第 3 章 (權責) 與附件二 (數據收集規範表)。
*   **輸入**：排放源清單 (Emission Sources List)。
*   **輸出**：完整的權責分工表 (R&R Matrix)。

### 3. QualityManager (品質管理員)
*   **角色定位**：QA/QC 與統計專家。
*   **主要職責**：
    *   評估活動數據與排放係數的「不確定性」(Uncertainty)。
    *   制定數據品質管理計畫 (QA/QC Plan)，包含雙人覆核、異常值偵測。
    *   **AI 邏輯驗證 (AI Validation)**：建立針對 AI Normalization (合併) 與 Imputation (補值) 的人工抽查規範。
    *   撰寫程序書的第 7 章 (數據品質管理) 與附件三 (不確定性評估表)。
*   **輸入**：數據來源類型 (e.g., 電表 vs 推估)、係數來源、AI 處理標記。
*   **輸出**：數據品質規範與不確定性報告。

### 4. DocGenerator (文件生成師)
*   **角色定位**：專業技術文件撰寫員。
*   **主要職責**：
    *   將上述三位 Agent 的產出彙整。
    *   填入標準化的程序書範本 (Markdown/Word)。
    *   進行最終的格式排版與文字潤飾，確保語氣專業且符合 ISO 要求。
*   **輸入**：各章節草稿、公司基本資料。
*   **輸出**：最終版「溫室氣體盤查管理程序書」。

## 協作流程 (Collaboration Flow)

```mermaid
sequenceDiagram
    participant User
    participant Orchestrator
    participant ProcedureArchitect
    participant RoleManager
    participant QualityManager
    participant DocGenerator

    User->>Orchestrator: 啟動模組
    Orchestrator->>ProcedureArchitect: 請求建立程序架構
    ProcedureArchitect->>User: 確認邊界與基準年
    ProcedureArchitect-->>Orchestrator: 架構草稿完成

    Orchestrator->>RoleManager: 請求規劃權責
    RoleManager->>User: 確認各排放源負責人
    RoleManager-->>Orchestrator: 權責表完成

    Orchestrator->>QualityManager: 請求制定 QA/QC
    QualityManager->>User: 確認不確定性評估
    QualityManager-->>Orchestrator: QA/QC 規範完成

    Orchestrator->>DocGenerator: 彙整所有資料
    DocGenerator-->>User: 生成最終程序書 (PDF)
```

## Agent Prompt 設計原則
*   **ProcedureArchitect**: 強調 ISO 條文的精準度，確保用語符合標準 (e.g., 使用「應」而非「建議」)。
*   **RoleManager**: 強調實務可行性，避免設計出過於繁瑣的流程。
*   **QualityManager**: 強調科學性與邏輯性，確保不確定性評估有憑有據。
*   **DocGenerator**: 強調文件的完整性與專業感。
