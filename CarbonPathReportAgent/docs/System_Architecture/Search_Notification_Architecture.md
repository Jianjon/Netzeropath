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
