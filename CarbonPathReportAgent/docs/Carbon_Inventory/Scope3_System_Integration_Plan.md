# Scope 3 System Integration Plan: Wrapper, Database, RAG & AI Assistant

本文件詳細規劃 **Scope 3 GHG Protocol** 與 **Scope 3 ISO 14064-1** 兩個模組如何整合至 NetZeroPath 平台的標準基礎設施中。
目標是確保模組非孤島運行，而是具備**狀態管理**、**持久化存儲**、**知識檢索**與**智能助理**的完整能力。

---

## 1. 模組包裝器 (Module Wrapper Integration)

所有 ESG 模組皆需繼承 `BaseModuleWrapper`，以取得統一的上下文管理與 AI 全局感知能力。

### 1.1 Scope 3 GHG Module Wrapper
*   **ModuleID**: `carbon-inventory-scope3-ghg`
*   **Context Initialization**:
    *   **Auto-Inherit**: 啟動時自動呼叫 `ProjectService` 抓取 Scope 1 `ActivityData` (作為基準年與邊界依據)。
    *   **State Management**: 使用 `useModuleContext` 管理 `ghgInventory` (15類別清單) 與 `hotspotAnalysis` 狀態。
*   **Logging**:
    *   自動記錄用戶行為至 `ProjectMemory` (如：`USER_STEP_COMPLETED: Category 1 Screening`)。

### 1.2 Scope 3 ISO Module Wrapper
*   **ModuleID**: `carbon-inventory-scope3-iso`
*   **Context Initialization**:
    *   **Auto-Inherit**: 同樣繼承 Scope 1 Context。
    *   **Interoperability Check**: 啟動時檢查是否已存在 GHG 數據；若有，提示用戶執行 "Import from GHG"。
*   **State Management**: 管理 `significanceMatrix` (評分表) 與 `isoInventory` (重大排放清冊)。

---

## 2. 資料庫架構 (Firestore Database Schema)

採用 Firestore NoSQL 結構，支援高擴展性與彈性 schema。

### 2.1 Collection: `projects/{projectId}/scope3_ghg`
儲存 GHG Protocol 相關數據。
*   **Document: `metadata`**:
    *   `boundaryMethod`: "OPERATIONAL_CONTROL" | "EQUITY_SHARE"
    *   `baseYear`: 2023
    *   `status`: "IN_PROGRESS" | "COMPLETED"
*   **Collection: `categories`** (Sub-collection):
    *   Doc ID: `C1_PURCHASE`
    *   Fields:
        *   `relevance`: "RELEVANT"
        *   `method`: "HYBRID"
        *   `exclusionJustification`: string
*   **Collection: `activity_data`** (Sub-collection):
    *   Doc ID: `auto-gen-id`
    *   Fields:
        *   `categoryId`: "C1_PURCHASE"
        *   `name`: "Stainless Steel 304"
        *   `quantity`: 5000
        *   `unit`: "kg"
        *   `factorId`: "ecoinvent_steel_304" (Reference to Factor DB)
        *   `emissions`: 30500 (calculated)

### 2.2 Collection: `projects/{projectId}/scope3_iso`
儲存 ISO 14064-1 相關數據。
*   **Document: `significance_assessment`**:
    *   Fields:
        *   `criteria`: { scale: 0.4, influence: 0.3 ... }
        *   `threshold`: 3.5
*   **Collection: `inventory_items`** (Sub-collection):
    *   Doc ID: `auto-gen-id`
    *   Fields:
        *   `sourceId`: "Logistics_001"
        *   `isSignificant`: true
        *   `uncertainty`: "LOW" | "MEDIUM" | "HIGH"
        *   `uncertaintyRange`: 0.05 (+/- 5%)

---

## 3. RAG 整合 (L4 Growing RAG Strategy)

整合 **Growing RAG** 架構，讓系統越用越聰明。

### 3.1 檢索增強 (Retrieval - Input Side)
*   **Emission Factor RAG**:
    *   **Scenario**: 用戶輸入 "買了 50 台 MacBook Pro"。
    *   **Vector Search**: 檢索係數庫 (Embedding of standard factors)。
    *   **Result**: 找到 "Laptop, Apple, 14-inch" 的 LCA 碳足跡數據 (約 180kg CO2e/unit)。
*   **Justification RAG**:
    *   **Scenario**: 用戶在 ISO 模組排除 "Cat 5 Product Use"。
    *   **Vector Search**: 檢索同產業 (Industry=Software) 的最佳實務報告。
    *   **Suggestion**: "參考同業微軟/Adobe案例：軟體產品使用階段耗能通常歸類於客戶 Scope 2，故排除。您是否採用此理由？"

### 3.2 知識成長 (Growing - Output Side)
*   **Report Embedding**:
    *   當用戶完成一份 Scope 3 報告並定稿後。
    *   **Action**: 系統將 "排除理由"、"重大性準則" 等非機密文字段落進行 Vectorization。
    *   **Benefit**: 成為公司內部的 "Private Knowledge Base"。明年做盤查時，Agent 可直接調閱：「去年您排除 Cat 5 的理由是...今年是否沿用？」

---

## 4. 全局 AI 助理 (Cross-Module AI Assistant)

AI Assistant (位於右下角或側邊欄) 不僅是聊天機器人，更是**全知管家**。

### 4.1 上下文感知 (Context Awareness)
*   當用戶停留在 `Scope3_GHG` 頁面時，Assistant 自動載入 `Scope3Context`。
*   **User Query**: "為什麼我的 Cat 1 排放這麼高？"
*   **AI Answer**: 
    1.  讀取當前 `activity_data` collection。
    2.  排序找出 Top contributor。
    3.  回答：「主要原因是 '伺服器採購' 項目，佔了 Cat 1 的 80%。且您使用的是 Spend-based 係數 (不確定性高)，建議改用重量法可能有助於精準化數據。」

### 4.2 跨模組一致性檢查 (Cross-Module Auditor)
*   AI Assistant 會在背景監控：
*   **Check**: 用戶在 Scope 3 ISO 說是「非重大」，但在 Scope 3 GHG 卻標記為「Priority」。
*   **Action**: 主動彈出提示：「偵測到您在 ISO 模組排除了運輸，但在 GHG 模組運輸是您的 Top 3 排放源。建議檢查兩邊標準的一致性。」

---

## 5. 實作優先序 (Implementation Roadmap)

1.  **Phase 1 (Foundation)**: 建立 Firestore Schema 與 Wrapper Context 連接。
2.  **Phase 2 (Basic Agents)**: 實作 Screening & Data Collection Agents (Rule-based)。
3.  **Phase 3 (RAG Integration)**: 對接係數庫 RAG 與既有知識庫。
4.  **Phase 4 (Cross-Module AI)**: 啟用全域助理的跨模組監控功能。
