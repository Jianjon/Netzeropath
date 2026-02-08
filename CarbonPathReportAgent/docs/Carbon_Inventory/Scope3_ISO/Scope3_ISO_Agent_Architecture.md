# Carbon Inventory (Scope 3 - ISO 14064-1): Multi-Agent Architecture

## 1. 架構總覽 (Architecture Overview)

本模組架構專為滿足 **ISO 14064-1:2018** 的「重大間接排放 (Significant Indirect Emissions)」要求而設計。
核心在於透過 Agent 協助用戶建立「重大性評估模型」，監控盤查過程的合規性與數據品質。

```mermaid
graph TD
    Orchestrator[ISO Orchestrator] --> PlanAgent
    Orchestrator --> DoAgent_Source
    Orchestrator --> DoAgent_Quant
    Orchestrator --> CheckAgent
    Orchestrator --> ActAgent

    subgraph Plan [Phase 1: Plan]
        PlanAgent[SignificanceEvaluator]
        Context[Scope 1 Context] -.-> PlanAgent
    end

    subgraph Do [Phase 2: Do]
        DoAgent_Source[IndirectSourceManager]
        DoAgent_Quant[QuantificationAgent]
        DoAgent_Source --> DoAgent_Quant
    end

    subgraph Check [Phase 3: Check]
        CheckAgent[VerificationReadyAuditor]
    end

    subgraph Act [Phase 4: Act]
        ActAgent[ISOReportGenerator]
    end
```

---

## 2. Agent 職責詳解 (Agent Responsibilities)

### 2.1 SignificanceEvaluator (重大性評估師)
*   **Phase**: Plan
*   **Role**: 引導用戶建立並執行重大性評估程序。
*   **Capabilities**:
    *   **Criteria Setup**: 協助設定評估準則 (規模、影響力、風險) 與權重。
    *   **AI Auto-Benchmark**: 基於 SASB 產業類別 (e.g. Tech, F&B) 自動推薦重大性準則與預設權重。
    *   **Evidence-based Scoring**: 要求用戶輸入佐證數據 (Proxy Data) 後才允許評分。
    *   **Threshold Determination**: 根據評分分佈，建議合理的「重大性門檻」。
*   **Output**: `SignificanceMatrix`, `SignificantSourceList`.

### 2.2 IndirectSourceManager (間接排放源管理員)
*   **Phase**: Do (Step 1)
*   **Role**: 管理重大排放源的層級結構。
*   **Capabilities**:
    *   **Source Hierarchy**: 建立 類別 -> 子類別 -> 排放源 的樹狀結構。
    *   **Locking Mechanism**: 鎖定「重大」項目，防止用戶隨意刪除，確保與評估結果一致。
    *   **Supplier Normalization**: 自動清洗與合併供應商清單，確保活動數據的一致性。
    *   **Data Imputation**: 對於缺漏的活動數據，提供 AI 估算功能 (Flagged as Estimated)。
*   **Output**: `DetailedEmissionSourceList`.

### 2.3 QuantificationAgent (量化計算師)
*   **Phase**: Do (Step 2)
*   **Role**: 執行排放量計算與不確定性標註。
*   **Capabilities**:
    *   **Method Selection**: 協助選擇量化方法 (排放係數法、質量平衡法等)。
    *   **Factor Matching**: 智能匹配係數。
    *   **Smart Mapping**: 支援自然語言輸入，自動匹配最佳量化方法與係數。
    *   **Uncertainty Analysis**: 針對每筆計算，評估數據與係數的不確定性 ( Qualitative/Quantitative)。
*   **Output**: `QuantifiedInventory` (含不確定性標籤).

### 2.4 VerificationReadyAuditor (查證預備稽核員)
*   **Phase**: Check
*   **Role**: 模擬 ISO 14064-3 查證程序。
*   **Capabilities**:
    *   **Criteria Compliance**: 檢查評估準則是否被一致性地應用。
    *   **Justification Integrity**: 檢查「非重大」排除理由的合理性。
    *   **Misstatement Check**: 偵測潛在的重大錯報 (Material Misstatement)。
*   **Output**: `InternalAuditLog`.

### 2.5 ISOReportGenerator (ISO 報告專員)
*   **Phase**: Act
*   **Role**: 生成規範性報告。
*   **Capabilities**:
    *   **Disclosure**: 揭露評估程序、準則、邊界與排除事項。
    *   **Audit Trail Generation**: 自動生成詳細計算說明書與審計鏈，符合 ISO 14064-1 第 9 章與 ISO 14064-3 查證需求。
    *   **Formatting**: 按照 ISO 14064-1 第 9 章要求編排報告結構。
*   **Output**: ISO 14064-1 Report Specification.

---

## 3. Agent 通訊與協作

**SignificanceEvaluator -> IndirectSourceManager**
*   傳遞 `SignificantSourceList`，指示 SourceManager 必須為這些項目建立詳細數據容器。

**QuantificationAgent -> VerificationReadyAuditor**
*   傳遞計算細節與不確定性評估，供 Auditor 進行複核。

---

## 4. 設計優勢

1.  **合規導向 (Compliance-First)**: 架構核心圍繞著 ISO 的「重大性」精神，確保產出符合標準。
2.  **不確定性管理**: 將不確定性評估內建於量化過程中，解決一般盤查軟體忽略此要求的痛點。
3.  **稽核友善**: 完整的評估軌跡 (Audit Trail)，讓外部查證員能輕易追溯決策過程。
