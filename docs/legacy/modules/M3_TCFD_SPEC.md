# 模組 3: TCFD 氣候揭露 - 完整需求規格

> **版本**: 1.0.0 | **日期**: 2025-12-24

---

## 模組概述

### 目的
完成 TCFD (Task Force on Climate-related Financial Disclosures) 框架的氣候風險識別、情境分析與策略制定，產出符合四大支柱的氣候揭露報告。

### 依賴
- 模組 0: 公司輪廓 (必要)

### 產出
- TCFD 報告 (四大支柱)
- 氣候風險/機會清單
- 情境分析結果
- 策略與 KPI 設定
- 導出數據至 IFRS S2 模組

---

## 報告產出規格

### TCFD 四大支柱報告結構

```
TCFD 氣候相關財務揭露報告
│
├── 1. 治理 (Governance)
│   ├── 1.1 董事會氣候監督
│   │   ├── 監督機制描述
│   │   ├── 報告頻率
│   │   └── 決策參與
│   └── 1.2 管理層氣候職責
│       ├── 職責分工
│       ├── 能力培養
│       └── 績效連結
│
├── 2. 策略 (Strategy)
│   ├── 2.1 氣候風險與機會
│   │   ├── 轉型風險 (政策/市場/技術/聲譽)
│   │   ├── 實體風險 (急性/慢性)
│   │   └── 氣候機會 (5大類)
│   ├── 2.2 商業模式影響
│   │   ├── 短期影響
│   │   ├── 中期影響
│   │   └── 長期影響
│   ├── 2.3 情境分析
│   │   ├── 1.5°C 路徑
│   │   ├── >2.7°C 路徑
│   │   └── 財務影響評估
│   └── 2.4 氣候韌性
│       └── 應對策略
│
├── 3. 風險管理 (Risk Management)
│   ├── 3.1 風險識別流程
│   ├── 3.2 風險評估方法
│   │   └── 風險矩陣
│   ├── 3.3 資產映射
│   │   ├── 工廠/據點
│   │   ├── 產品線
│   │   └── 供應商
│   └── 3.4 ERM 整合
│
└── 4. 指標與目標 (Metrics & Targets)
    ├── 4.1 GHG 排放
    │   ├── Scope 1
    │   ├── Scope 2
    │   └── Scope 3
    ├── 4.2 氣候相關 KPI
    │   ├── 公司層級
    │   └── 資產層級
    └── 4.3 減量目標與進度
```

---

## 流程設計 (7 Steps)

### 流程總覽

```mermaid
graph LR
    S1[Step 1<br/>公司概況與治理] --> S2[Step 2<br/>風險機會識別]
    S2 --> S3[Step 3<br/>風險評估]
    S3 --> S4[Step 4<br/>情境分析]
    S4 --> S5[Step 5<br/>策略制定]
    S5 --> S6[Step 6<br/>指標目標]
    S6 --> S7[Step 7<br/>報告生成]
```

---

### Step 1: 公司概況與治理

#### 目的
導入公司輪廓並建立氣候治理架構

#### 輸入

**從模組 0 導入：**
| 欄位 | 說明 |
|------|------|
| companyProfile | 完整公司輪廓 |

**用戶輸入：**
| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| boardOversight | select | ✅ | 董事會監督方式 |
| managementRole | text | ✅ | 管理層氣候職責 |
| reportFrequency | select | ✅ | 報告頻率 |
| timeHorizon | object | ✅ | 時間範疇定義 |

**時間範疇選項：**
```typescript
timeHorizon: {
  short: string;   // e.g., "1-3 年"
  medium: string;  // e.g., "3-10 年"
  long: string;    // e.g., "10-30 年"
}
```

#### 輸出
```typescript
{
  profile: CompanyProfile;  // 來自 M0
  governance: {
    boardOversight: string;
    managementRole: string;
    reportFrequency: 'quarterly' | 'semi-annually' | 'annually';
    timeHorizon: TimeHorizon;
  };
}
```

#### AI 功能
- **治理架構建議**: 根據公司規模建議適當的監督機制

---

### Step 2: 風險與機會識別

#### 目的
識別與公司相關的氣候風險與機會

#### 輸入

**AI 分析輸入：**
| 欄位 | 來源 | 說明 |
|------|------|------|
| industry | Step 1 | 產業類別 |
| operatingRegions | Step 1 | 營運地區 |
| valueChain | Step 1 | 價值鏈階段 |

**用戶選擇/自訂：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| selectedRisks | multi-select | 從 AI 生成清單選擇 |
| selectedOpportunities | multi-select | 從 AI 生成清單選擇 |
| customRisks | text-list | 自訂風險 |
| customOpportunities | text-list | 自訂機會 |

#### 風險分類架構

**轉型風險 (Transition Risks):**
| 子類別 | 說明 | 範例 |
|--------|------|------|
| 政策與法規 | 碳定價、排放規範 | 碳稅增加、禁用特定製程 |
| 市場 | 消費者偏好改變 | 低碳產品需求上升 |
| 技術 | 技術轉型成本 | 再生能源替代 |
| 聲譽 | 利害關係人觀感 | 氣候訴訟風險 |

**實體風險 (Physical Risks):**
| 子類別 | 說明 | 範例 |
|--------|------|------|
| 急性 | 極端天氣事件 | 颱風、洪水、野火 |
| 慢性 | 長期氣候變化 | 海平面上升、缺水 |

**氣候機會 (Climate Opportunities):**
| 類別 | 說明 |
|------|------|
| 資源效率 | 降低能源/水/廢棄物成本 |
| 能源來源 | 再生能源採用 |
| 產品與服務 | 低碳產品開發 |
| 市場 | 新市場機會 |
| 韌性 | 供應鏈多元化 |

#### 輸出
```typescript
{
  transitionRisks: ClimateRisk[];
  physicalRisks: ClimateRisk[];
  opportunities: ClimateOpportunity[];
}

interface ClimateRisk {
  id: string;
  category: 'transition-policy' | 'transition-market' | 'transition-technology' | 'transition-reputation' | 'physical-acute' | 'physical-chronic';
  text: string;
  description?: string;
  isCustom: boolean;
}
```

#### AI 功能
- **風險來源分析**: 根據產業/地區分析潛在風險來源
- **動態風險庫**: 為每個子類別生成 3-5 個相關風險
- **針對性生成**: 每個子類別獨立的「生成更多」功能

---

### Step 3: 風險評估與資產映射

#### 目的
評估風險優先級並建立風險與資產的關聯

#### 輸入

**風險評估：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| likelihood | slider (1-5) | 發生可能性 |
| impact | slider (1-5) | 衝擊程度 |
| riskThreshold | object | 風險閾值設定 |
| opportunityThreshold | object | 機會閾值設定 |

**資產映射：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| facilities | multi-select | 受影響工廠/據點 |
| productLines | multi-select | 受影響產品線 |
| suppliers | multi-select | 受影響供應商 |
| qualitativeDescription | text | 風險-資產關聯說明 |

**風險管理流程：**
| 欄位 | 類型 | 選項 |
|------|------|------|
| ermIntegration | boolean | 是否整合至 ERM |
| materialityThreshold | select | 低/中/高/自訂 |
| reviewFrequency | select | 每季/每半年/每年/自訂 |

#### 輸出
```typescript
{
  riskAssessments: {
    [riskId: string]: {
      likelihood: 1 | 2 | 3 | 4 | 5;
      impact: 1 | 2 | 3 | 4 | 5;
      score: number;  // likelihood * impact
      isSignificant: boolean;
    };
  };
  assetMappings: RiskAssetMapping[];
  significantItems: SignificantItem[];
  riskManagementProcess: {
    ermIntegration: boolean;
    materialityThreshold: string;
    reviewFrequency: string;
  };
}

interface RiskAssetMapping {
  riskId: string;
  mapping: {
    facilities: string[];
    productLines: string[];
    suppliers: string[];
  };
  qualitativeDescription: string;
}

interface SignificantItem {
  id: string;
  type: 'risk' | 'opportunity';
  text: string;
  category: string;
  score: number;
}
```

#### AI 功能
- **資產映射建議**: 分析風險對哪些具體資產有影響
- **風險管理流程建議**: 建議 ERM 整合方式、閾值、頻率

---

### Step 4: 情境分析

#### 目的
模擬不同氣候情境下的營運與財務影響

#### 輸入

**情境選擇：**
| 情境 | 說明 | 特性 |
|------|------|------|
| 1.5°C | 積極減碳 | 嚴格碳定價、快速技術轉型 |
| >2.7°C | 高排放 | 有限政策、嚴重實體風險 |
| 自訂 | 用戶定義 | 客製化參數 |

**針對每個高優先項進行分析：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| businessImpact | text | 營運影響描述 |
| financialImplication | text | 財務影響描述 |
| strategicResponse | text | 策略應對建議 |
| financialImpactScore | slider (-5 to +5) | 財務影響評分 |

#### 輸出
```typescript
{
  scenarios: Scenario[];
  analyses: {
    [itemId: string]: {
      [scenarioId: string]: ScenarioAnalysis;
    };
  };
}

interface Scenario {
  id: string;
  name: string;  // '1.5°C' | '>2.7°C' | 'Custom'
  description: string;
  parameters: Record<string, any>;
}

interface ScenarioAnalysis {
  businessImpact: string;
  financialImplication: string;
  strategicResponse: string;
  financialImpactScore: number;
}
```

#### AI 功能
- **情境影響模擬**: 針對每個風險/機會，模擬不同情境下的影響
- **財務影響評估**: 提供定性財務影響分析
- **策略建議**: 根據情境提供應對策略

---

### Step 5: 策略制定

#### 目的
制定具體的氣候應對策略

#### 輸入

**針對每個高優先項：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| strategyText | text | 策略描述 |
| timeHorizon | select | 短期/中期/長期 |
| category | select | 減緩/調適/轉移/機會捕捉 |
| financialImplication | text | 財務影響說明 |

#### 策略類別
| 類別 | 說明 | 範例 |
|------|------|------|
| 減緩 (Mitigation) | 減少溫室氣體排放 | 導入再生能源 |
| 調適 (Adaptation) | 適應氣候變化影響 | 改善排水設施 |
| 風險轉移 (Transfer) | 透過保險等方式轉移風險 | 購買氣候保險 |
| 機會捕捉 (Opportunity) | 把握氣候商機 | 開發低碳產品 |

#### 輸出
```typescript
{
  strategies: {
    [itemId: string]: Strategy[];
  };
}

interface Strategy {
  id: string;
  strategyText: string;
  timeHorizon: 'short' | 'medium' | 'long';
  category: 'mitigation' | 'adaptation' | 'transfer' | 'opportunity';
  financialImplication: string;
  technologies?: string[];  // 具體技術
  standards?: string[];     // 國際標準
}
```

#### AI 功能
- **策略建議**: 針對產業提出具體技術與標準建議
- **國際標準引用**: ISO 50001, RE100, SBTi 等

---

### Step 6: 指標與目標

#### 目的
設定公司層級與資產層級的 KPI

#### 輸入

**GHG 排放：**
| 欄位 | 類型 | 單位 |
|------|------|------|
| scope1 | number | tCO2e |
| scope2 | number | tCO2e |
| scope3 | number | tCO2e |
| intensity | number | tCO2e/單位 |

**公司層級 KPI：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| kpiName | text | 指標名稱 |
| unit | text | 單位 |
| baselineValue | number | 基準值 |
| targetValue | number | 目標值 |
| targetYear | number | 目標年度 |

**資產層級 KPI：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| assetName | text | 資產名稱 |
| kpiCategory | select | 能源/排放/水資源/廢棄物/其他 |
| kpiName | text | 指標名稱 |
| certification | text | 相關認證 |

#### 輸出
```typescript
{
  ghgEmissions: {
    scope1: number;
    scope2: number;
    scope3?: number;
    intensity: number;
    unit: string;
  };
  companyKPIs: KPI[];
  assetKPIs: AssetKPI[];
}

interface KPI {
  id: string;
  name: string;
  unit: string;
  baselineValue: number;
  baselineYear: number;
  targetValue: number;
  targetYear: number;
  currentValue?: number;
}

interface AssetKPI {
  assetName: string;
  category: 'energy' | 'emissions' | 'water' | 'waste' | 'other';
  kpis: KPI[];
  certifications: string[];
}
```

#### AI 功能
- **GHG 基準建議**: 根據產業建議 Scope 1/2/3 基準值
- **資產 KPI 建議**: 針對受影響資產建議非財務 KPI
- **認證建議**: ISO 50001, UL 2799, LEED 等

---

### Step 7: 報告生成

#### 目的
整合所有數據，生成完整 TCFD 報告

#### 輸入
- Step 1-6 所有數據

#### 輸出
```typescript
{
  report: {
    governance: string;   // HTML
    strategy: string;     // HTML
    riskManagement: string;  // HTML
    metricsTargets: string;  // HTML
  };
  exportData: TCFDExportData;  // 給 IFRS S2 模組
}
```

#### AI 功能
- **報告撰寫**: 整合所有數據生成四大章節
- **深度優化**: Report Refiner Agent 優化至企業級水準
- **一致性檢查**: 確保風險-策略-指標邏輯連貫

---

## Agent 設計

### Agent 清單 (7 個)

| Agent | 職責 | 應用步驟 |
|-------|------|----------|
| ConsultantAgent | 引導、解釋、收集資訊 | 全程 |
| GovernanceAgent | 建議治理架構 | Step 1 |
| RiskManagementAgent | 設計風險管理流程 | Step 3 |
| RiskAssetMappingAgent | 分析風險-資產關聯 | Step 3 |
| ScenarioAgent | 模擬氣候情境影響 | Step 4 |
| MetricsAgent | 建議 KPI 與目標 | Step 6 |
| ReportRefinerAgent | 優化報告至企業級 | Step 7 |

### Orchestrator 架構

```mermaid
sequenceDiagram
    participant User
    participant Orchestrator
    participant Step_Agent
    participant Gemini
    
    User->>Orchestrator: 進入步驟
    Orchestrator->>Step_Agent: 分派任務 (含上游 Context)
    Step_Agent->>Gemini: AI 推理
    Gemini-->>Step_Agent: 回應
    Step_Agent-->>Orchestrator: 返回結果
    Note over Orchestrator: 儲存輸出，注入下一步 Context
    Orchestrator-->>User: 顯示結果 (A2UI)
```

---

## 導出至 IFRS S2

### 導出資料結構

```typescript
interface TCFDExportData {
  profile: CompanyProfile;
  significantItems: SignificantItem[];  // 高優先風險/機會
  riskAssetMappings: RiskAssetMapping[];
  scenarios: Scenario[];
  analyses: ScenarioAnalysis[];
  strategies: Strategy[];
  metrics: {
    ghg: GHGData;
    companyKPIs: KPI[];
    assetKPIs: AssetKPI[];
  };
}
```

---

*文檔版本: 1.0.0 | 最後更新: 2025-12-24*
