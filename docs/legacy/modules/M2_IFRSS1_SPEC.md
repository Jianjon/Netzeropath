# 模組 2: IFRS S1 永續財務揭露 - 完整需求規格

> **版本**: 1.0.0 | **日期**: 2025-12-24

---

## 模組概述

### 目的
整合 SASB 議題，產出符合 IFRS S1 (General Requirements for Disclosure of Sustainability-related Financial Information) 四大支柱的永續財務揭露報告。

### 依賴
- 模組 0: 公司輪廓 (必要)
- 模組 1: SASB 議題與指標 (必要)

### 產出
- IFRS S1 完整報告 (四大支柱)
- 永續風險與機會分析
- 財務影響評估
- 策略與目標說明

---

## 報告產出規格

### IFRS S1 四大支柱結構

```
IFRS S1 永續相關財務資訊揭露報告
│
├── 1. 治理 (Governance)
│   ├── 1.1 監督機構與程序
│   │   ├── 負責監督的治理機構
│   │   ├── 監督如何納入治理程序
│   │   ├── 責任與能力確保方式
│   │   └── 監督頻率與議程整合
│   └── 1.2 管理層角色
│       ├── 永續風險管理職責分工
│       ├── 授權控制與監控程序
│       └── 與治理機構的報告機制
│
├── 2. 策略 (Strategy)
│   ├── 2.1 永續風險與機會
│   │   ├── 已識別的重大風險
│   │   ├── 已識別的重大機會
│   │   └── 影響的時間範圍
│   ├── 2.2 商業模式與價值鏈
│   │   ├── 對商業模式的影響
│   │   ├── 價值鏈的影響點
│   │   └── 資源與關係的依賴
│   ├── 2.3 策略與決策
│   │   ├── 策略、計畫的處理方式
│   │   ├── 已做出的調整
│   │   └── 計畫中的轉型
│   ├── 2.4 財務狀況影響
│   │   ├── 當期財務影響
│   │   ├── 預期未來影響
│   │   └── 財務規劃整合
│   └── 2.5 韌性評估
│       └── 策略對風險與機會的韌性
│
├── 3. 風險管理 (Risk Management)
│   ├── 3.1 識別與評估流程
│   │   ├── 風險識別方式
│   │   ├── 情境使用
│   │   └── 評估優先順序方法
│   ├── 3.2 監控與管理流程
│   │   ├── 風險監控機制
│   │   └── 因應措施
│   └── 3.3 整合至整體風險管理
│       ├── 與 ERM 的整合程度
│       └── 整體風險框架連結
│
└── 4. 指標與目標 (Metrics & Targets)
    ├── 4.1 跨產業指標
    │   ├── GHG 排放 (Scope 1/2/3)
    │   └── 氣候相關實體風險資產
    ├── 4.2 產業特定指標
    │   └── SASB 產業指標 (來自 M1)
    ├── 4.3 自訂績效指標
    │   └── 公司特定 KPI
    └── 4.4 目標設定與進度
        ├── 減量目標
        ├── 效率目標
        └── 進度追蹤
```

---

## 流程設計 (7 Steps)

### 流程總覽

```mermaid
graph LR
    S1[Step 1<br/>數據導入] --> S2[Step 2<br/>治理章節]
    S2 --> S3[Step 3<br/>策略章節]
    S3 --> S4[Step 4<br/>風險管理]
    S4 --> S5[Step 5<br/>指標目標]
    S5 --> S6[Step 6<br/>財務連結]
    S6 --> S7[Step 7<br/>報告生成]
```

---

### Step 1: 數據導入

#### 目的
從 M0 和 M1 導入必要資料

#### 輸入

**從模組 0 導入：**
| 欄位 | 說明 |
|------|------|
| companyProfile | 完整公司輪廓 |
| sasbClassification | SASB 分類 |

**從模組 1 導入：**
| 欄位 | 說明 |
|------|------|
| materialTopics | 重大議題清單 |
| metrics | 指標數據 |
| disclosures | 揭露內容 |

#### 輸出
```typescript
{
  importedData: {
    profile: CompanyProfile;
    sasbData: SASBExportData;
    importTimestamp: Date;
  };
  readinessScore: number;  // 準備就緒程度
}
```

---

### Step 2: 治理章節

#### 目的
揭露永續相關財務資訊的治理架構

#### 輸入

**治理機構：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| oversightBody | select | 負責監督的機構 (董事會/委員會/其他) |
| oversightProcess | text | 監督程序描述 |
| responsibilityAssurance | text | 能力確保方式 |
| oversightFrequency | select | 監督頻率 |

**管理層：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| managementRoles | text-list | 相關職位與職責 |
| controlProcedures | text | 控制與監控程序 |
| reportingMechanism | text | 向治理機構的報告機制 |

#### 輸出
```typescript
{
  governance: {
    oversightBody: string;
    oversightDescription: string;
    responsibilityAssurance: string;
    frequency: string;
    managementRoles: string[];
    controlProcedures: string;
    reportingMechanism: string;
  };
  disclosureContent: string;  // 生成的揭露文字
}
```

#### AI 功能
- **架構建議**: 根據公司規模建議治理架構
- **內容生成**: 生成符合 S1 格式的治理揭露

---

### Step 3: 策略章節

#### 目的
揭露永續風險與機會對策略的影響

#### 輸入

**風險與機會：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| risks | list | 重大永續風險 (含時間範圍) |
| opportunities | list | 重大永續機會 (含時間範圍) |

**商業影響：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| businessModelImpact | text | 對商業模式的影響 |
| valueChainImpact | text | 對價值鏈的影響 |
| strategyAdjustments | text | 策略調整說明 |
| transitionPlan | text | 轉型計畫 |

#### 輸出
```typescript
{
  strategy: {
    risksAndOpportunities: {
      risks: StrategicRisk[];
      opportunities: StrategicOpportunity[];
    };
    businessImpact: {
      modelImpact: string;
      valueChainImpact: string;
    };
    response: {
      adjustments: string;
      transitionPlan: string;
    };
    resilience: string;
  };
  disclosureContent: string;
}

interface StrategicRisk {
  description: string;
  category: string;
  timeHorizon: 'short' | 'medium' | 'long';
  financialImpact?: string;
}
```

#### AI 功能
- **風險識別**: 從 SASB 議題提取相關風險
- **影響分析**: 分析對商業模式與價值鏈的影響
- **策略建議**: 建議應對策略

---

### Step 4: 風險管理章節

#### 目的
揭露永續風險的識別、評估與管理流程

#### 輸入

| 欄位 | 類型 | 說明 |
|------|------|------|
| identificationProcess | text | 風險識別流程 |
| scenarioUsage | boolean + text | 是否使用情境分析 |
| prioritizationMethod | text | 優先排序方法 |
| monitoringMechanism | text | 監控機制 |
| responseMeasures | text | 因應措施 |
| ermIntegration | text | 與整體風險管理的整合 |

#### 輸出
```typescript
{
  riskManagement: {
    identification: {
      process: string;
      scenarioUsed: boolean;
      scenarioDescription?: string;
    };
    prioritization: string;
    monitoring: string;
    response: string;
    integration: string;
  };
  disclosureContent: string;
}
```

#### AI 功能
- **流程建議**: 根據產業建議適當的風險管理流程
- **最佳實踐**: 引用國際標準與最佳實踐

---

### Step 5: 指標與目標章節

#### 目的
揭露永續相關的指標與目標

#### 輸入

**跨產業指標：**
| 指標 | 類型 | 單位 |
|------|------|------|
| scope1 | number | tCO2e |
| scope2 | number | tCO2e |
| scope3 | number | tCO2e |
| climateRelatedAssets | number | % of total assets |

**產業指標：**
- 來自 M1 SASB 的指標數據

**目標設定：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| targetDescription | text | 目標描述 |
| targetValue | number | 目標值 |
| baselineYear | number | 基準年 |
| targetYear | number | 目標年 |
| progress | number | 當前進度 |

#### 輸出
```typescript
{
  metrics: {
    crossIndustry: {
      ghg: GHGData;
      climateAssets: number;
    };
    industrySpecific: MetricData[];
    custom: MetricData[];
  };
  targets: Target[];
  disclosureContent: string;
}

interface Target {
  id: string;
  description: string;
  type: 'reduction' | 'efficiency' | 'coverage' | 'other';
  metric: string;
  baselineValue: number;
  baselineYear: number;
  targetValue: number;
  targetYear: number;
  currentProgress: number;
}
```

#### AI 功能
- **指標整合**: 從 SASB 導入並補充跨產業指標
- **目標建議**: 根據產業基準建議目標值

---

### Step 6: 財務連結分析

#### 目的
分析永續議題與財務報表的連結

#### 輸入

| 欄位 | 類型 | 說明 |
|------|------|------|
| currentFinancialImpact | text | 當期財務影響 |
| expectedImpact | text | 預期未來影響 |
| planningIntegration | text | 財務規劃整合 |

#### 財務報表影響分析

**資產負債表：**
| 項目 | 分析重點 |
|------|----------|
| 固定資產 | 減損風險、有用年限 |
| 無形資產 | 研發投資、品牌價值 |
| 負債 | 環境負債、碳債務 |

**損益表：**
| 項目 | 分析重點 |
|------|----------|
| 營收 | 低碳產品收入、市場機會 |
| 成本 | 環境成本、碳定價 |
| 減損 | 資產價值調整 |

**現金流量：**
| 項目 | 分析重點 |
|------|----------|
| 營運 | 效率改善效益 |
| 投資 | 永續投資支出 |
| 融資 | 綠色融資機會 |

#### 輸出
```typescript
{
  financialLinkage: {
    currentImpact: {
      balanceSheet: string;
      incomeStatement: string;
      cashFlow: string;
    };
    expectedImpact: {
      shortTerm: string;
      mediumTerm: string;
      longTerm: string;
    };
    planningIntegration: string;
  };
  disclosureContent: string;
}
```

#### AI 功能
- **財務分析**: 分析永續議題對財務報表的影響
- **量化建議**: 建議財務影響的量化方法

---

### Step 7: 報告生成

#### 目的
整合所有章節，生成完整 IFRS S1 報告

#### 輸入
- Step 1-6 所有數據

#### 輸出
```typescript
{
  report: {
    governance: string;      // HTML
    strategy: string;        // HTML
    riskManagement: string;  // HTML
    metricsTargets: string;  // HTML
    financialLinkage: string; // HTML
  };
  metadata: {
    version: string;
    generatedAt: Date;
    reportingPeriod: {
      start: Date;
      end: Date;
    };
  };
}
```

#### AI 功能
- **報告整合**: 整合四大支柱內容
- **一致性檢查**: 確保各章節邏輯一致
- **語氣優化**: 提升至專業報告水準

---

## Agent 設計

### Agent 清單 (5 個)

| Agent | 職責 | 應用步驟 |
|-------|------|----------|
| DataImportAgent | 導入與驗證資料 | Step 1 |
| GovernanceAdvisorAgent | 建議治理架構 | Step 2 |
| StrategyAnalyzerAgent | 分析策略影響 | Step 3 |
| FinancialLinkageAgent | 財務連結分析 | Step 6 |
| S1ReportGeneratorAgent | 生成完整報告 | Step 7 |

---

## 與其他模組的關係

### 數據流入
```
M0 (公司輪廓) ──→ S1
                  ↑
M1 (SASB) ────────┘
```

### 數據共享
```
S1 (IFRS S1) ←──→ S2 (IFRS S2)
     │                │
     └── 可共享治理與風管架構 ──┘
```

---

*文檔版本: 1.0.0 | 最後更新: 2025-12-24*
