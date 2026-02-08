# Carbon Inventory (Scope 3 - GHG Protocol): Multi-Agent Architecture

## 1. 架構總覽 (Architecture Overview)

本模組採用 **PDCA 循環驅動 (PDCA-Driven)** 的 Multi-Agent 架構。
不同於傳統將 Agent 按「類別」劃分 (如 Upstream vs Downstream Agent)，新架構按 **「功能職責」** 劃分，確保每個盤查步驟 (篩選、數據、係數、稽核) 都有專職 Agent 負責。此設計與 Scope 1 & 2 架構高度一致。

```mermaid
graph TD
    Orchestrator[Scope3 Orchestrator] --> PlanAgent
    Orchestrator --> DoAgent_Data
    Orchestrator --> DoAgent_Factor
    Orchestrator --> CheckAgent
    Orchestrator --> ActAgent

    subgraph Plan [Phase 1: Plan]
        PlanAgent[CategoryScreeningAgent]
        Context[Scope 1 Context] -.-> PlanAgent
    end

    subgraph Do [Phase 2: Do]
        DoAgent_Data[ActivityDataAgent]
        DoAgent_Factor[EmissionFactorAgent]
        DoAgent_Data --> DoAgent_Factor
    end

    subgraph Check [Phase 3: Check]
        CheckAgent[InventoryAuditor]
    end

    subgraph Act [Phase 4: Act]
        ActAgent[Scope3Reporter]
    end
```

---

## 2. Agent 職責詳解 (Agent Responsibilities)

### 2.1 CategoryScreeningAgent (類別篩選顧問)
*   **Phase**: Plan
*   **Role**: 負責界定盤查邊界與優先順序。
*   **Capabilities**:
    *   **Context Inheritance**: 讀取 Scope 1 的 `ProjectContext` (產業、規模、據點、邊界設定)。
    *   **AI Industry Auto-Detection**: 自動解析專案產業 (SASB) 並 mapping 至 5 大類別 (F&B, Manufacturing, etc.)，推薦優先盤查項目。
    *   **Relevance Assessment**: 基於產業特徵快篩 15 類別。
    *   **Spend-based Analysis**: 讀取財務支出數據，執行 EEIO 估算，標示 "Priority" (重大) 類別。
*   **Output**: `Scope3Boundary` (含類別清單與優先級標籤)。

### 2.2 ActivityDataAgent (活動數據專家)
*   **Phase**: Do (Step 1)
*   **Role**: 引導用戶將籠統的類別拆解為具體的活動數據 (Activity Data)。
*   **Capabilities**:
    *   **Granular Decomposition**: 根據類別建議細項 (Line Items)。
        *   *Scenario*: 用戶選 "Cat 4 上游運輸"。
        *   *Agent Action*: 建議拆解為 "海運", "空運", "陸運" 並要求輸入距離與重量。
    *   **Data Validation**: 檢查數據格式、單位與數值合理性 (Outlier Detection)。
    *   **Supplier Normalization (Feature 2)**: AI 自動合併重複的供應商名稱與項目 (e.g., "Supplier A " + "Supplier A Inc.")。
    *   **Data Imputation (Feature 4)**: 針對缺失數據，自動填入產業平均值並標註 "Estimated"。
*   **Input**: `Scope3Boundary`, User Activity Data.
*   **Output**: `RawActivityList` (未匹配係數的活動清單)。

### 2.3 EmissionFactorAgent (係數匹配師)
*   **Phase**: Do (Step 2)
*   **Role**: 負責為每一筆活動數據匹配最精確的排放係數。
*   **Capabilities**:
    *   **Smart Search**: 檢索係數資料庫 (IPCC, DEFRA, Ecoinvent, USEEIO)。
    *   **Smart Mapping (Feature 3)**: 解析自然語言輸入 (e.g. "Printing 5000") 自動匹配類別與係數。
    *   **Ranking Logic**: 依照準確度排序係數建議 (Supplier > Hybrid > Average > Spend)。
    *   **Unit Conversion**: 自動處理單位換算 (如：L -> kg -> tCO2e)。
*   **Interaction**: 推薦Top 3係數供用戶確認 (Human-in-the-loop)。
*   **Output**: `CalculatedInventory` (含係數與排放量的完整清冊)。

### 2.4 InventoryAuditor (盤查稽核員)
*   **Phase**: Check
*   **Role**: 模擬第三方查證員，檢查數據品質。
*   **Capabilities**:
    *   **Completeness Check**: 確認所有 Priority 類別皆已盤查。
    *   **Double Counting Check**: 檢查 Scope 1/2 與 Scope 3 是否重複 (如：公司車輛油耗是否重複計入 Cat 3)。
    *   **Significance Check**: 檢查 "Not Relevant" 類別的排除理由是否充分。
*   **Output**: `AuditReport` (含缺失清單與改進建議)。

### 2.5 Scope3Reporter (價值鏈報告員)
*   **Phase**: Act
*   **Role**: 彙整數據並撰寫報告。
*   **Capabilities**:
    *   **Report Generation**: 產出符合 GHG Protocol 要求的清冊與揭露事項。
    *   **Audit Trail Generation (Feature 6)**: 生成詳細計算說明書，記錄每筆數據的公式、係數來源與 AI 補值標記。
    *   **SBTi Alignment**: 評估 Scope 3 總量，建議是否需設定 SBTi 目標。
*   **Output**: Final Report & SBTi Suggestions.

---

## 3. Agent 通訊協議 (Inter-Agent Communication)

### 3.1 共享上下文 (Shared Context)
所有 Agent 皆共享 `Scope3Context`，包含：
*   `projectInfo`: 繼承自 Scope 1 的公司基本資料。
*   `boundary`: 15 類別的篩選狀態。
*   `inventory`: 目前的盤查數據清單。

### 3.2 訊息範例 (Message Examples)

**Orchestrator -> ActivityDataAgent (Action)**
```json
{
  "type": "ACTION",
  "task": "Process Priority Category",
  "payload": {
    "category": "C1_PURCHASED_GOODS",
    "status": "PRIORITY",
    "requiredDataLevel": "ACTIVITY_DATA"
  }
}
```

**EmissionFactorAgent -> Orchestrator (Inform)**
```json
{
  "type": "INFORM",
  "task": "Factor Selection",
  "payload": {
    "item": "Stainless Steel 304",
    "suggestedFactor": {
      "id": "ecoinvent_steel_304",
      "value": 6.1,
      "unit": "kgCO2e/kg",
      "source": "Ecoinvent v3.8",
      "confidence": "HIGH"
    }
  }
}
```

---

## 4. 設計優勢

1.  **一致性 (Consistency)**: 與 Scope 1 & 2 使用相同的 Logic (Source -> Data -> Factor)。
2.  **專業分工 (Specialization)**: 數據收集與係數匹配分開，讓 Agent 專注於各自的領域知識。
3.  **可擴展性 (Extensibility)**: 未來若需增加新的係數庫或檢查規則，只需更新對應的 Agent。
