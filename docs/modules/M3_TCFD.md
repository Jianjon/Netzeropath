# 模組 3：TCFD 氣候揭露 (TCFD Climate Disclosure)

> **版本**: v1.0  
> **最後更新**: 2025-12-26  
> **狀態**: 🚧 開發中  
> **參考**: CarbonPathReportAgent TCFD Module

---

## 📋 模組概述

**M3 TCFD** 是 NetZeroPath 平台的核心氣候揭露模組，遵循 TCFD（氣候相關財務揭露工作小組）框架，協助企業識別、評估並揭露氣候相關的風險與機會。

### 核心目標
1. **識別氣候風險與機會**：根據產業特性識別實體風險與轉型風險
2. **情境分析**：模擬 1.5°C 與 >2.7°C 路徑下的財務影響
3. **策略制定**：建議具體的減緩與調適策略
4. **報告生成**：產出符合 TCFD 四大支柱的完整報告

---

## 🔗 跨模組資料導入

### Step 1：匯入 M0 + M1 資料

TCFD 模組的第一步**不是重新收集資料**，而是從已完成的模組導入：

| 來源模組 | 導入資料 |
|----------|----------|
| M0 企業背景 | `companyName`, `industry`, `region`, `governance` |
| M0 企業背景 | `sasbSectors`, `sasbIndustries`, `materialTopics` |
| M1 SASB | `sasbMetrics`, 產業特定永續指標 |

```typescript
// Step1_ImportData.tsx
const importFromM0 = () => {
    const m0Data = useProjectStore.getState().sharedContext.companyProfile;
    return {
        companyName: m0Data.companyName,
        industry: m0Data.industry,
        region: m0Data.region,
        governance: m0Data.governance,
        materialTopics: m0Data.materialTopics,
    };
};
```

---

## 🧙 8 步驟精靈流程

| 步驟 | 名稱 | Agent | 說明 |
|------|------|-------|------|
| 1 | 專案導入 | - | 從 M0/M1 導入資料，確認範圍 |
| 2 | 治理架構 | `GovernanceAgent` | 董事會監督、管理層氣候職責 |
| 3 | 風險識別 | `ConsultantAgent` | 實體風險 + 轉型風險庫生成 |
| 4 | 重大性評估 | `RiskAssetMappingAgent` | 風險矩陣、資產映射 |
| 5 | 情境分析 | `ScenarioAgent` | 1.5°C vs >2.7°C 模擬 |
| 6 | 指標與目標 | `MetricsAgent` | GHG 排放、SBTi 目標 |
| 7 | 風險管理 | `RiskManagementAgent` | ERM 整合、價值鏈分析 |
| 8 | 報告生成 | `ReportRefinerAgent` | 完整 TCFD 報告 + AI 優化 |

---

## 🤖 AI Agent 說明

### GovernanceAgent
- **角色**: 公司治理專家
- **輸入**: M0 治理架構 + 產業類型
- **輸出**: 符合 TCFD 的董事會監督與管理層職責描述

### ConsultantAgent
- **角色**: 首席顧問 / 風險識別
- **輸入**: 產業、地區、價值鏈資訊
- **輸出**: 
  - 轉型風險 (政策、市場、技術、聲譽)
  - 實體風險 (急性、慢性)
  - 氣候機會

### RiskAssetMappingAgent
- **角色**: 營運衝擊分析師
- **輸入**: 風險清單 + 公司資產
- **輸出**: 風險-資產關聯矩陣

### ScenarioAgent
- **角色**: 氣候情境模擬師
- **輸入**: 高優先級風險 + 資產
- **輸出**: 不同情境下的營運/財務影響

### MetricsAgent
- **角色**: 數據與績效分析師
- **輸入**: 產業類型 + 現有數據
- **輸出**: GHG 排放建議、KPI 框架

### RiskManagementAgent
- **角色**: 風險控管專家
- **輸入**: 識別的風險 + 公司規模
- **輸出**: 風險管理流程建議 (ERM 整合、審查頻率)

### ReportRefinerAgent
- **角色**: ESG 報告總編輯
- **輸入**: 所有前述步驟的輸出
- **輸出**: 優化後的完整 TCFD 報告

---

## 📊 數據結構

### TCFDData (主要狀態)

```typescript
interface TCFDData {
    // Step 1: Imported from M0/M1
    importedProfile: {
        companyName: string;
        industry: string;
        region: string[];
        governance: GovernanceInfo;
        materialTopics: MaterialTopic[];
    };
    
    // Step 2: Governance
    tcfdGovernance: {
        boardOversight: string;
        managementRole: string;
        reportingToBoard: string;
    };
    
    // Step 3: Risks & Opportunities
    transitionRisks: ClimateRisk[];
    physicalRisks: ClimateRisk[];
    opportunities: ClimateOpportunity[];
    
    // Step 4: Materiality
    riskMatrix: RiskMatrixItem[];
    assetMappings: AssetMapping[];
    
    // Step 5: Scenario Analysis
    scenarios: {
        baseline: ScenarioResult;
        lowCarbon: ScenarioResult;  // 1.5°C
        highCarbon: ScenarioResult; // >2.7°C
    };
    
    // Step 6: Metrics
    ghgEmissions: GHGData;
    targets: ClimateTarget[];
    
    // Step 7: Risk Management
    riskManagementProcess: {
        ermIntegration: boolean;
        reviewFrequency: string;
        materialityThreshold: string;
    };
    
    // Step 8: Report
    generatedReport: string;
    refinedReport: string;
    
    // Gap Tracking
    unknownItems: UnknownItem[];
}
```

---

## 🎨 UI 元件架構

```
src/modules/tcfd-wizard/
├── TCFDWizard.tsx              # 主精靈容器
├── context/
│   └── TCFDContext.tsx         # M3 專屬狀態管理
└── steps/
    ├── Step0_ImportData.tsx    # 從 M0/M1 導入
    ├── Step1_Governance.tsx    # 治理架構
    ├── Step2_RiskIdentify.tsx  # 風險識別
    ├── Step3_Materiality.tsx   # 重大性評估
    ├── Step4_Scenario.tsx      # 情境分析
    ├── Step5_Metrics.tsx       # 指標與目標
    ├── Step6_RiskMgmt.tsx      # 風險管理
    └── Step7_Report.tsx        # 報告生成
```

---

## 🔄 Agent 協作流程

```mermaid
graph TD
    A[M0 Profile] --> B[Step 1: Import]
    B --> C[GovernanceAgent]
    C --> D[ConsultantAgent]
    D --> E[RiskAssetMappingAgent]
    E --> F[ScenarioAgent]
    F --> G[MetricsAgent]
    G --> H[RiskManagementAgent]
    H --> I[ReportRefinerAgent]
    I --> J[Final TCFD Report]
```

**Orchestrator 模式**：
- 每個 Agent 的輸出直接傳遞給下游 Agent
- 確保報告的一致性與連貫性

---

## ✅ 驗證清單

- [ ] Step 1 正確導入 M0/M1 資料
- [ ] GovernanceAgent 生成合規內容
- [ ] 風險庫完整 (轉型 + 實體)
- [ ] 風險矩陣互動正常
- [ ] 情境分析模擬準確
- [ ] GHG 指標建議正確
- [ ] 報告四大支柱完整
- [ ] AI 優化功能運作
- [ ] Unknown Mode 追蹤
- [ ] 匯出功能正常

---

## 🔁 Step I/O & Agent Interaction Matrix (A2UI Design)

本模組遵循 **"Zero Input, Maximum Selection"** (零輸入，最大化選擇) 設計哲學，但嚴格執行 **"User Validation First"** (用戶驗證優先) 原則。

| 步驟 (Step) | UI Component | 負責 Agent | Input Context (Context) | AI Output & Options (Draft) | **User Validation (Critial Gate)** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 專案導入** | `ImporterCard` | - | M0/M1 完整 Context | **導入狀態檢查**<br/>- 建議導入的產業議題<br/>- 建議導入的治理架構 | **勾選確認導入項目**<br/>(未勾選則不導入) |
| **2. 治理架構** | `GovernanceForm` | `GovernanceAgent` | M0 治理架構 | **氣候治理職責草案**<br/>- 董事會: 審查頻率/事項<br/>- 管理層: KPI 連結方式 | **審閱並修訂指派**<br/>(確保符合公司實際規章) |
| **3. 風險識別** | `RiskLibrary` | `ConsultantAgent` | 產業、營運地區 | **風險候選清單 (Candidates)**<br/>- 轉型風險庫 (10+ 項)<br/>- 實體風險庫 (5+ 項) | **從清單中篩選/確認**<br/>(AI 僅提供選項，不決定最終風險) |
| **4. 重大性評估** | `RiskMatrix` | `RiskAssetMappingAgent` | 財務報表、資產清單 | **建議的風險矩陣**<br/>- 基於同業的衝擊預估位置 | **拖曳調整至正確位置**<br/>(確認符合公司風險偏好) |
| **5. 情境分析** | `ScenarioSimulator` | `ScenarioAgent` | 重大氣候風險 | **情境模擬參數設定**<br/>- 碳價假設 (IEA NZE/STEPS)<br/>- 升溫幅度假設 | **確認/調整模擬參數**<br/>(確保參數符合合規要求) |
| **6. 指標與目標** | `GHGTracker` | `MetricsAgent` | 能源數據、活動數據 | **SBTi 目標建議路徑**<br/>- 基於產業的減排曲線 | **簽核減排目標**<br/>(確認目標具可行性) |
| **7. 風險管理** | `ERMFlow` | `RiskManagementAgent` | 現有風控流程 | **整合流程建議圖**<br/>- 建議的 ERM 整合點 | **確認整合流程**<br/>(確保流程可執行) |
| **8. 報告生成** | `ReportPreview` | `ReportRefinerAgent` | 完整 TCFD 數據 | **完整報告草稿**<br/>- 逐章節呈現 | **最終審閱與發布**<br/>(確保無 AI 幻覺內容) |
