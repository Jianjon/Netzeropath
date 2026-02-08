# IFRS S1/S2 Multi-Agent Platform - 深度 Agent 架構設計

> **版本**: 2.1.0 | **日期**: 2025-12-29  
> **設計原則**: 每模組多 Agent 協作，角色分工深化 (研究/撰寫/審核)

---

## 一、Multi-Agent 協作模式

### 1.1 Agent 角色分類

每個模組採用**三層 Agent 架構**：

```
┌─────────────────────────────────────────────────────────────────┐
│                        模組 Agent 架構                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│    Layer 1: 研究層 (Researcher Agents)                          │
│    ┌─────────┐  ┌─────────┐  ┌─────────┐                       │
│    │Data     │  │Benchmark│  │Industry │                       │
│    │Collector│  │Finder   │  │Analyzer │                       │
│    └────┬────┘  └────┬────┘  └────┬────┘                       │
│         │            │            │                             │
│         └────────────┼────────────┘                             │
│                      ▼                                          │
│    Layer 2: 生成層 (Generator Agents)                           │
│    ┌─────────┐  ┌─────────┐  ┌─────────┐                       │
│    │Content  │  │Strategy │  │Report   │                       │
│    │Generator│  │Advisor  │  │Writer   │                       │
│    └────┬────┘  └────┬────┘  └────┬────┘                       │
│         │            │            │                             │
│         └────────────┼────────────┘                             │
│                      ▼                                          │
│    Layer 3: 審核層 (Reviewer Agents)                            │
│    ┌─────────┐  ┌─────────┐  ┌─────────┐                       │
│    │Quality  │  │Compliance│ │Refiner  │                       │
│    │Checker  │  │Validator│  │Agent    │                       │
│    └─────────┘  └─────────┘  └─────────┘                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 Agent 協作流程

```mermaid
sequenceDiagram
    participant User
    participant Orch as Orchestrator
    participant Res as Researcher
    participant Gen as Generator
    participant Rev as Reviewer
    participant Gemini
    
    User->>Orch: 進入步驟
    
    Note over Orch: Phase 1: 研究
    Orch->>Res: 收集資料/找基準
    Res->>Gemini: 分析產業資料
    Gemini-->>Res: 研究結果
    Res-->>Orch: 研究報告
    
    Note over Orch: Phase 2: 生成
    Orch->>Gen: 生成內容 (含研究資料)
    Gen->>Gemini: AI 生成
    Gemini-->>Gen: 選項/草稿
    Gen-->>Orch: 初版內容
    
    Orch-->>User: 顯示建議供選擇
    User->>Orch: 選擇/編輯
    
    Note over Orch: Phase 3: 審核
    Orch->>Rev: 審核內容
    Rev->>Gemini: 檢查品質
    Gemini-->>Rev: 審核意見
    Rev-->>Orch: 改善建議
    
    Orch-->>User: 完成/建議修改
```

---

## 二、Local RAG 策略 (本地檢索增強生成)

為確保企業資料隱私與合規性，平台採用 **Local RAG** 架構，將敏感資料處理限制於本地端。

### 2.1 垂直知識庫 (Vertical Knowledge Bases)
知識庫依領域垂直切分，確保 Agent 能精準檢索。

| 知識庫名稱 | 內容範圍 | 主要使用者 |
| :--- | :--- | :--- |
| **Regulations KB** | IFRS S1/S2、SASB 手冊、金管會指引 | `S2ComplianceAgent`, `SASBComplianceAgent` |
| **Financial KB** | IAS/IFRS 會計準則 (65+ PDFs)、評價模型 | `FinancialImpactAgent`, `ROICalculatorAgent` |
| **Climate Science KB** | IPCC AR6、NGFS 數據、國家氣候報告 | `ClimateDataAgent`, `ScenarioAgent` |
| **Industry Benchmarks KB** | 同業 ESG 報告、產業基準數據 | `IndustryBenchmarkAgent`, `PeerRiskAgent` |
| **Nature Science KB** | ENCORE Database, IUCN Red List, WWF Risk Filter | `NatureLocationAgent`, `ImpactDependencyAgent` |
| **Company KB** | 用戶上傳之內部報告、財報、策略文件 | `ProfileWriterAgent`, `ConsultantAgent` |

### 2.2 本地技術堆疊
*   **Vector Store**: `Dexie.js` (IndexedDB) 儲存向量與文本塊。
*   **Embeddings**: `Transformers.js` (瀏覽器端運行 `all-Minilm-L6-v2`)。
*   **Ingestion**: `DocumentParserAgent` 負責解析並分流至對應 KB。

---

## 三、Global Agents (全域)

### 2.1 OrchestratorAgent
### 2.1 OrchestratorAgent
- **角色**: 總指揮與 RAG 路由器
- **職責**: 
  - 協調 Agent 執行與上下文管理
  - **RAG 尋址**: 根據任務指派對應的垂直知識庫 (e.g., 指派 `Financial KB` 給 `FinancialImpactAgent`)
  - **Context Injection**: 將檢索到的關鍵知識塊注入 Agent 的 Prompt Window

### 2.2 AssistantAgent
- **角色**: 全域 AI 助理
- **職責**: 對話問答、主動洞察、文字操作、教學解說

---

## 四、模組 0: 公司輪廓 (8 Agents)

### 3.1 Agent 清單

| Agent | 層級 | 角色 | 職責 |
|-------|------|------|------|
| **WebScraperAgent** | 研究 | 網站爬蟲 | 從官網提取公司資訊 |
| **DocumentParserAgent** | 研究 | 文件解析 | 解析上傳的 PDF/報告書 |
| **SASBClassifierAgent** | 生成 | 產業分類專家 | 建議 SASB 分類 (Top 3) |
| **TopicSuggesterAgent** | 生成 | 議題建議者 | 根據產業生成重大議題 |
| **ProfileWriterAgent** | 生成 | 輪廓撰寫者 | 整合資料生成公司輪廓 |
| **CompletenessCheckerAgent** | 審核 | 完整性檢查 | 檢查資料缺口 |
| **ConsistencyValidatorAgent** | 審核 | 一致性驗證 | 驗證資訊一致性 |
| **ProfileRefinerAgent** | 審核 | 輪廓優化 | 優化描述品質 |

### 3.2 詳細 Agent 規格

#### WebScraperAgent (網站爬蟲)

```yaml
角色: 網站資訊提取專家
使命: 從公司官網自動提取關鍵資訊

輸入:
  - website: 公司官網 URL
  
輸出:
  companyInfo:
    name: 公司名稱
    industry: 產業描述
    products: 主要產品/服務
    locations: 營運據點
    employees: 員工規模
    certifications: 已取得認證
    
品質標準:
  - 只提取可驗證的事實資訊
  - 標註資訊來源頁面
  - 區分確定/推測資訊
```

#### SASBClassifierAgent (產業分類專家)

```yaml
角色: SASB 產業分類專家
使命: 為公司匹配最適合的 SASB 77 產業分類

輸入:
  - industryDescription: 產業描述
  - products: 產品線
  - revenueBreakdown: 營收結構 (可選)
  
輸出:
  recommendations:
    - rank: 1
      sector: { name, code }
      industry: { name, code }
      confidence: 95
      reasoning: "選擇理由..."
      materialTopics: [議題清單]
      
教學概念:
  - SASB 四大面向 (E/S/G/B)
  - 產業重大議題差異
  - 多元業務的主要產業判斷
  
品質標準:
  - 必須提供 3 個候選
  - 每個須附信心分數與理由
  - 考慮營收貢獻權重
```

---

## 五、模組 1: SASB 永續議題 (12 Agents)

### 4.1 Agent 清單

| Agent | 層級 | 角色 | 職責 |
|-------|------|------|------|
| **IndustryBenchmarkAgent** | 研究 | 產業標竿 | 收集產業 ESG 基準數據 |
| **PeerAnalyzerAgent** | 研究 | 同業分析 | 分析同業揭露實踐 |
| **SASBStandardAgent** | 研究 | 準則專家 | 解析 SASB 技術手冊細節 |
| **TopicIdentifierAgent** | 生成 | 議題識別 | 識別適用的 SASB 議題 |
| **MaterialityAssessorAgent** | 生成 | 重大性評估 | 評估雙重重大性 |
| **MetricDefinerAgent** | 生成 | 指標定義 | 定義會計指標需求 |
| **ActivityMetricAgent** | 生成 | 活動指標 | 定義產業活動指標 |
| **DisclosureWriterAgent** | 生成 | 揭露撰寫 | 撰寫揭露內容草稿 |
| **SASBComplianceAgent** | 審核 | 合規檢查 | 檢查 SASB 標準符合度 |
| **DataQualityAgent** | 審核 | 數據品質 | 驗證指標數據合理性 |
| **DisclosureRefinerAgent** | 審核 | 揭露優化 | 提升揭露語氣品質 |
| **ExampleProviderAgent** | 輔助 | 範例提供 | 提供同業揭露範例 |

### 4.2 關鍵 Agent 規格

#### IndustryBenchmarkAgent (產業標竿)

```yaml
角色: 產業 ESG 標竿研究員
使命: 收集並分析產業內的 ESG 績效基準

輸入:
  - industry: SASB 產業代碼
  - metrics: 需要基準的指標清單
  
輸出:
  benchmarks:
    - metricId: "TC-SI-130a.1"
      industryAverage: 45.2
      topQuartile: 32.1
      bottomQuartile: 62.3
      unit: "tCO2e/M$ Revenue"
      sources: ["CDP 2023", "SASB Sector Brief"]
      
教學概念:
  - 產業基準的意義
  - 如何用基準評估自身績效
  - 目標設定參考

品質標準:
  - 標註數據來源與年份
  - 區分全球/區域基準
  - 提供上下四分位數
```

#### MaterialityAssessorAgent (重大性評估)

```yaml
角色: 雙重重大性評估專家
使命: 評估各議題的財務重大性與衝擊重大性

輸入:
  - topics: SASB 議題清單
  - companyContext: 公司背景
  
輸出:
  assessment:
    - topicId: "GHG Emissions"
      financialMateriality: 4  # 1-5
      impactMateriality: 5
      stakeholderConcern: 4
      overallScore: 4.5
      priority: "high"
      rationale: "半導體為高耗能產業..."
      
教學概念:
  - 雙重重大性 (Double Materiality)
  - 財務重大性 vs 衝擊重大性
  - 利害關係人期望

品質標準:
  - 必須評估雙重重大性
  - 每項須附評估理由
  - 產出重大性矩陣
```

### 4.2 關鍵 Agent 規格 (SASBStandardAgent)

```yaml
角色: SASB 技術手冊專家
使命: 確保所有定義精準符合 SASB 官方手冊要求

輸入:
  - industryCode: SASB 產業代碼 (e.g., TC-SI)
  - metricCode: 指標代碼 (e.g., TC-SI-130a.1)

輸出:
  technicalDefinition:
    description: "官方定義描述"
    calculationMethod: "計算公式"
    unitOfMeasure: "Gj"
    scope: "包含範疇 1 與 2"

品質標準:
  - 引用 SASB 最新版技術公告
  - 區分 Mandatory 與 Optional 要求
```

---

## 七、模組 3: TCFD 氣候揭露 (14 Agents)

### 6.1 Agent 清單

| Agent | 層級 | 角色 | 職責 |
|-------|------|------|------|
| **ClimateDataAgent** | 研究 | 氣候資料 | 收集氣候科學數據 |
| **PolicyTrackerAgent** | 研究 | 政策追蹤 | 追蹤碳定價/法規動態 |
| **PeerRiskAgent** | 研究 | 同業風險 | 分析同業氣候風險揭露 |
| **GovernanceAgent** | 生成 | 治理專家 | 建議治理架構 |
| **ConsultantAgent** | 生成 | 首席顧問 | 識別風險與機會 |
| **RiskAssetMappingAgent** | 生成 | 資產對應 | 風險-資產映射 |
| **ScenarioAgent** | 生成 | 情境模擬 | 1.5°C / >2.7°C 分析 |
| **StrategyAgent** | 生成 | 策略規劃 | 制定應對策略 |
| **MetricsAgent** | 生成 | 指標建議 | 建議 KPI 與目標 |
| **RiskManagementAgent** | 生成 | 風險控管 | ERM 整合建議 |
| **TCFDComplianceAgent** | 審核 | 合規檢查 | TCFD 11 類覆蓋檢查 |
| **ConsistencyAgent** | 審核 | 一致性 | 風險-策略-指標邏輯 |
| **ReportRefinerAgent** | 審核 | 報告優化 | 提升至企業級品質 |
| **EducatorAgent** | 輔助 | 教育者 | 解釋 TCFD 概念 |

### 6.2 關鍵 Agent 規格

#### ConsultantAgent (首席顧問 - 風險識別)

```yaml
角色: TCFD 風險與機會識別專家
使命: 生成涵蓋 11 大類別的動態風險/機會庫

輸入:
  - industry: 產業分類
  - regions: 營運地區
  - valueChain: 價值鏈資訊
  - governance: 治理架構 (來自 GovernanceAgent)

輸出:
  riskLibrary:
    transitionRisks:
      policy: [風險清單]
      technology: [風險清單]
      market: [風險清單]
      reputation: [風險清單]
    physicalRisks:
      acute: [風險清單]
      chronic: [風險清單]
    opportunities:
      resourceEfficiency: [機會清單]
      energySource: [機會清單]
      productsServices: [機會清單]
      markets: [機會清單]
      resilience: [機會清單]

教學概念:
  - 轉型風險 vs 實體風險
  - 價值鏈階段 (上游/營運/下游)
  - 機會識別思維

品質標準:
  - 11 類別必須全覆蓋
  - 每項必須包含致因與影響
  - 標註價值鏈階段
  
自由度:
  - 高: 結合時事生成選項
  - 低: 嚴格遵守 TCFD 分類架構
```

#### ScenarioAgent (情境模擬)

```yaml
角色: 氣候情境分析專家
使命: 模擬不同氣候路徑下的財務影響

輸入:
  - highPriorityRisks: 高優先風險清單
  - assetMappings: 資產映射 (來自 RiskAssetMappingAgent)
  - scenarios: [1.5°C, >2.7°C]

輸出:
  analyses:
    - riskId: "risk_001"
      scenarios:
        "1.5c":
          businessImpact: "營運影響描述"
          financialImplication: "財務影響"
          strategicResponse: "建議應對"
          affectedStatements:
            incomeStatement: ["營收減少", "成本增加"]
            balanceSheet: ["資產減損"]
            cashFlow: ["營運現金流減少"]
        "2.7c":
          # 同結構

教學概念:
  - 雙重情境的必要性
  - 財務傳導路徑 (風險→報表)
  - 資產具體性

品質標準:
  - 必須涵蓋雙重情境
  - 必須連結三大財務報表
  - 必須結合具體資產資訊
  
自由度:
  - 高: 敘事深度可調
  - 低: 不估算具體金額 (留待 S2)
```

#### ReportRefinerAgent (報告優化)

```yaml
角色: ESG 報告總編輯
使命: 將報告優化至國際級企業水準

輸入:
  - draftReport: 各章節草稿
  - companyContext: 公司背景
  - complianceCheck: 合規檢查結果

輸出:
  refinedReport:
    governance: "優化後 HTML"
    strategy: "優化後 HTML"
    riskManagement: "優化後 HTML"
    metricsTargets: "優化後 HTML"
  changes:
    - location: "治理章節第2段"
      before: "原文"
      after: "修改後"
      reason: "補充董事會會議頻率"

優化內容:
  - 補充產業背景知識
  - 確保風險-策略-指標一致性
  - 提升至專業報告語氣
  - 統一格式、粗體重點

品質標準:
  - 不改變原意
  - 可追溯修改
  - 符合金管會規範
```

---

---

## 八、模組 3.5: TNFD 自然相關揭露 (8 Agents)

### 7.5 Agent 清單

| Agent | 層級 | 角色 | 職責 (TNFD/TCFD Integrated Steps) |
|-------|------|------|------|
| **NatureLocationAgent** | 研究 | 生態定位 | **Locate**: 識別高敏感營運據點 (GIS整合) |
| **NatureClimateNexusAgent** | 研究 | 氣候連結 | **Locate/Evaluate**: 分析氣候與自然風險的關聯 |
| **ImpactDependencyAgent** | 研究 | 衝擊評估 | **Evaluate**: 評估對自然資本的依賴與衝擊 (ENCORE) |
| **FinancialRiskAgent** | 生成 | 自然財損 | **Assess**: 評估自然相關風險與機會的財務重大性 |
| **NatureScenarioAgent** | 生成 | 情境模擬 | **Scenario**: 模擬 Nature Positive vs BAU 情境 |
| **NatureStrategyAgent** | 生成 | 自然策略 | **Strategy**: 制定 AR3T 自然策略 |
| **TNFDReportAgent** | 生成 | 報告撰寫 | **Report**: 撰寫 TNFD 4大支柱揭露報告 |
| **TNFDComplianceAgent** | 審核 | 合規檢查 | **Review**: 檢查是否符合 TNFD 建議 |

### 7.6 關鍵 Agent 規格 update

(原有規格保留，新增 Scenario 與 Strategy Agent 說明)

#### NatureScenarioAgent (情境模擬)

```yaml
角色: 自然情境分析專家
使命: 模擬不同自然路徑 (Nature Future Framework) 下的業務韌性

輸入:
  - risks: 重大自然風險
  - scenarios: ["Nature Positive (2030 Net Positive)", "Business as Usual (Decline)"]

輸出:
  resilienceAnalysis:
    - scenario: "Nature Positive"
      implication: "轉型法規變嚴，保育成本增加但市場機會擴大"
      financialImpact: "短期成本上升 5%，長期品牌價值提升"
```

#### NatureStrategyAgent (自然策略)

```yaml
角色: 自然策略顧問
使命: 運用 AR3T 架構 (Avoid, Reduce, Restore, Regenerate) 制定回應策略

輸入:
  - risks: 重大風險
  - impacts: 重大衝擊

輸出:
  strategies:
    - type: "Reduce"
      action: "導入水循環系統降低取水量"
      target: "2030年減量 30%"
      resource: "預計資本支出 5000 萬"
```

---

## 九、模組 4: IFRS S2 氣候財務揭露 (14 Agents)

(Skip to Stats table update)

## 十二、Agent 總數統計 (實際實作狀態)

> **更新日期**: 2025-12-29 | 統計來自 `src/agents/` 目錄掃描

| 模組 | 已實作 Agent 數 | 已匯出 (index.ts) | 已升級 High-Performance Prompt |
|------|:---------------:|:-----------------:|:-----------------------------:|
| M0 Profile | 7 | 7 ✓ | **7/7 (100%)** |
| M1 SASB | 10 | 10 ✓ | **10/10 (100%)** |
| M2 IFRS S1 | 9 | 9 ✓ | **9/9 (100%)** |
| M3 TCFD | 13 | 13 ✓ | **13/13 (100%)** |
| **M3.5 TNFD** | **8** | **8** | **8/8 (100%)** |
| M4 IFRS S2 | 12 | 12 ✓ | **12/12 (100%)** |
| Common | 1 | 1 ✓ | **1/1 (100%)** |
| Orchestrator | 1 | 1 ✓ | 0/1 |
| **合計** | **61** | **61** | **60/60 (100%)** |

### High-Performance Prompt 升級清單

✅ **TCFD & IFRS S2 Fully Upgraded**
✅ **TNFD Agents Fully Upgraded**

**M0**: `ProfileRefiner`, `SASBClassifier`, `TopicSuggester`, `ProfileWriter`, `DocumentParser`, `DataEnrichment`, `WebScraper`
**M1**: `TopicIdentifier`, `IndustryBenchmark`, `DisclosureWriter`, `MaterialityAssessor`, `MetricDefiner`, `PeerAnalyzer`, `SASBCompliance`, `DataQuality`, `DisclosureRefiner`, `ExampleProvider`
**M2**: `S1Governance`, `S1Strategy`, `S1Materiality`, `S1RiskManagement`, `S1Targets`, `S1Metrics`, `S1Compliance`, `S1ReportWriter`, `S1GeneralRequirements`
**M3**: `RiskIdentifier`, `TCFDWriter`, `ScenarioBuilder`, `TCFDCompliance`, `OpportunityIdentifier`, `RiskLibrary`, `StrategyAdvisor`, `TCFDRefiner`, `ImpactAssessor`, `QualityAssurance`, `ClimateData`, `RegulationTracker`, `ConsistencyReviewer`
**M3.5**: `NatureLocation`, `NatureClimateNexus`, `ImpactDependency`, `FinancialRisk`, `NatureStrategy`, `TNFDReport`, `TNFDCompliance`, `NatureScenario`
**M4**: `GHGCalculator`, `FinancialImpact`, `CarbonCredit`, `TransitionPlan`, `Scope3Analyzer`, `ClimateOppValuation`, `CarbonPricing`, + remaining S2 agents
**Common**: `DiagramGeneration`

---

*文檔版本: 3.1.0 | 最後更新: 2025-12-29 | 狀態: 🏗 M3.5 開發中*

---

## 十三、實作與基礎設施 (Implementation Details)

### 10.1 程式碼目錄結構

所有 Agent 實作位於 `src/agents/` 目錄，按模組分層組織：

```
src/agents/
├── core/
│   └── BaseAgent.ts          # 所有 Agent 的基礎類別 (Model初始化, Prompt管理)
├── m0/                       # Module 0: Company Profile
│   ├── TopicSuggesterAgent.ts
│   └── ...
├── m1/                       # Module 1: SASB
│   ├── IndustryBenchmarkAgent.ts
│   ├── TopicIdentifierAgent.ts
│   └── ...
├── m2/                       # Module 2: IFRS S1
│   ├── S1GovernanceAgent.ts
│   ├── S1RiskManagementAgent.ts
│   └── ...
└── ...
```

### 10.2 BaseAgent 設計

所有具體 Agent 皆繼承自 `BaseAgent`，共享以下核心功能：

- **LMM 初始化**: 統一配置 `GoogleGenerativeAI` (Gemini 2.0 Flash)。
- **Prompt 管理**: 封裝 System Prompt 與 Few-shot Examples。
- **對話歷史**: 自動維護 `chatHistory`，支援多輪對話。
- **UI 通訊**: 內建 `sendUIMessage()` 用於回報 "Thinking" 狀態與進度。

### 10.3 服務層整合

Agent 不直接被 UI 實例化，而是透過 **AgentContext** 統一管理生命週期 (Singleton Pattern)。UI 組件透過 `useAgents()` Hook 獲取所需的 Agent 實例。
