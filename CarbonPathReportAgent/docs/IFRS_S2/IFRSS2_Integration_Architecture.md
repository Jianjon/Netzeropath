# IFRS S2 模組整合架構 (Integration Architecture)

## 1. 生態系總覽 (Ecosystem Overview)

IFRS S2 模組並非獨立運作的孤島，而是 NetZeroPath 平台生態系中的核心財務量化引擎。它承接上游的風險識別與碳數據，經過內部的財務模型運算後，向下游輸出合規的財務揭露報告。

### 系統整合圖 (System Integration Diagram)

```mermaid
graph TD
    %% Upstream Modules
    TCFD[TCFD 模組\n(風險與機會庫)] -->|Risk Profile & Governance| IFRSS2
    Carbon[碳管理模組\n(範疇 1,2,3 數據)] -.->|GHG Emissions (Pending)| IFRSS2
    
    %% Core Services
    Nexus[Project Nexus\n(專案記憶中樞)] <-->|Save/Load Progress| IFRSS2
    RAG[RAG Service\n(法規知識庫)] -->|Regulations & Templates| IFRSS2
    Consultant[AI Consultant\n(全域顧問)] <-->|Context & Guidance| IFRSS2
    
    %% IFRS S2 Internal Logic
    subgraph IFRSS2 [IFRS S2 Module]
        Step1[數據導入]
        Step3[財務影響量化]
        Step4[策略成本分析]
        Step7[報告生成]
    end
    
    %% Downstream Outputs
    IFRSS2 -->|Financial Disclosures| ESGReport[ESG 報告書模組]
    IFRSS2 -->|XBRL Tagging (Future)| XBRL[XBRL 申報系統]
```

## 2. 整合介面詳細規格 (Integration Interfaces)

### 2.1 上游：TCFD 模組 (TCFD Module)
*   **狀態**: ✅ 已整合
*   **數據流向**: TCFD -> IFRS S2
*   **關鍵數據**:
    *   `CompanyProfile`: 產業、營收、營運地區 (用於決定財務模型參數)。
    *   `SelectedRisks`: 已識別的高優先級實體與轉型風險 (作為量化標的)。
    *   `GovernanceStructure`: 董事會監督與管理層角色 (直接填入 IFRS S2 治理章節)。
*   **實作機制**: 透過 `ProjectMemoryService.getTCFDData(projectId)` 獲取。

### 2.2 上游：碳管理模組 (Carbon Management)
*   **狀態**: 🚧 待實作 (Pending)
*   **數據流向**: Carbon Management -> IFRS S2
*   **關鍵數據**:
    *   `Scope1And2`: 範疇一與範疇二排放總量 (tCO2e)。
    *   `Scope3`: 範疇三各類別排放量 (tCO2e)。
    *   `ReductionTargets`: SBTi 或其他減量目標 (用於「指標與目標」章節)。
*   **實作規劃**: 
    *   預計在 `ProjectMemoryService` 新增 `getCarbonData(projectId)`。
    *   目前 IFRS S2 模組內暫時使用手動填寫或模擬數據。

### 2.3 核心：Project Nexus (專案記憶中樞)
*   **狀態**: ✅ 已整合
*   **數據流向**: 雙向 (Read/Write)
*   **功能**:
    *   **Persistence**: 將 IFRS S2 的 `currentStep`, `financialImpacts`, `strategyCosts` 等狀態持久化至 Firestore。
    *   **Cross-Module Sharing**: 允許其他模組 (如 ESG 報告書) 讀取 IFRS S2 的最終產出。
*   **實作機制**: `ProjectMemoryService.saveIFRSS2Data` 與 `getIFRSS2Data`。

### 2.4 核心：AI Consultant (全域顧問)
*   **狀態**: ✅ 已整合
*   **數據流向**: IFRS S2 -> Consultant
*   **功能**:
    *   **Context Awareness**: 將 IFRS S2 的當前計算結果 (如 ROI, 預估損失) 注入 Consultant 的 Context。
    *   **Advisory**: Consultant 依據財務數據提供策略建議 (例如：「您的策略成本過高，建議考慮保險轉移」)。

### 2.5 核心：RAG Service (法規檢索)
*   **狀態**: ✅ 已整合
*   **數據流向**: RAG -> IFRS S2
*   **功能**:
    *   **Knowledge Retrieval**: 在生成報告時，自動檢索 IFRS S2 官方指引與產業範本。
*   **實作機制**: `IFRSS2AgentService.retrieveContext()`。

## 3. 未來擴充規劃 (Future Roadmap)

1.  **ESG 報告書自動化**: 
    *   當 IFRS S2 模組完成後，自動將生成的 Markdown 報告章節注入 ESG 報告書模組的對應區塊。
2.  **財務報表連結**:
    *   與企業 ERP 系統對接，自動獲取資產價值與營收數據，減少手動輸入。
3.  **XBRL 數位標籤**:
    *   支援 IFRS S2 數位分類標準 (Digital Taxonomy)，自動為數據加上 XBRL 標籤。
