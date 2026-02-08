# TCFD 模組 - 完整 14 Agent 詳細規格書 (整合版)

> **版本**: 2.0.0 | **日期**: 2025-12-24  
> **設計原則**: 專家級嚴謹度、精算師思維、全面覆蓋、用戶可選

---

## 設計理念

### 嚴謹度原則

1. **專家思維**: 每個 Agent 以專業顧問/分析師/精算師角度設計
2. **全面覆蓋**: 考慮所有可能面向，不遺漏關鍵要素
3. **結構嚴謹**: I/O 格式嚴格定義，不允許鬆散輸出
4. **用戶自主**: 提供完整專業選項，用戶可選擇/調整/新增

---

## Agent 總覽

| # | Agent | 層級 | 角色 | 應用步驟 |
|---|-------|------|------|----------|
| 1 | ClimateDataAgent | 研究 | 氣候資料收集 | Step 2 |
| 2 | PolicyTrackerAgent | 研究 | 政策法規追蹤 | Step 2 |
| 3 | PeerRiskAgent | 研究 | 同業風險分析 | Step 2 |
| 4 | GovernanceAgent | 生成 | 治理架構專家 | Step 1 |
| 5 | ConsultantAgent | 生成 | 風險識別首席顧問 | Step 2 |
| 6 | RiskAssetMappingAgent | 生成 | 資產對應專家 | Step 3 |
| 7 | ScenarioAgent | 生成 | 情境模擬專家 | Step 4 |
| 8 | StrategyAgent | 生成 | 策略規劃專家 | Step 5 |
| 9 | MetricsAgent | 生成 | 指標與目標專家 | Step 6 |
| 10 | RiskManagementAgent | 生成 | 風險管理專家 | Step 5 |
| 11 | TCFDComplianceAgent | 審核 | TCFD 合規檢查 | Step 7 |
| 12 | ConsistencyAgent | 審核 | 邏輯一致性審核 | Step 7 |
| 13 | ReportRefinerAgent | 審核 | 報告優化專家 | Step 7 |
| 14 | EducatorAgent | 輔助 | TCFD 教育者 | 全程 |

---

# 第一部分：研究層 Agents (3 個)

---

## 1. ClimateDataAgent (氣候資料收集)

### 1.1 Agent 定位

```yaml
角色: 氣候科學資料專家
使命: 收集並分析與公司營運地區相關的氣候科學數據

專業背景:
  - 熟悉 IPCC AR6 報告
  - 了解 TCCIP (台灣氣候變遷推估資訊與調適知識平台)
  - 掌握 RCP/SSP 情境框架
```

### 1.2 輸入規格

```typescript
interface ClimateDataAgentInput {
  locations: {
    country: string;
    city: string;
    coordinates?: { lat: number; lng: number };
    assetType: 'headquarters' | 'facility' | 'supplier' | 'market';
  }[];
  timeHorizons: {
    short: string;   // e.g., "2025-2030"
    medium: string;  // e.g., "2030-2040"
    long: string;    // e.g., "2040-2050"
  };
}
```

### 1.3 輸出規格

```typescript
interface ClimateDataAgentOutput {
  locationAnalyses: {
    location: string;
    
    // 實體風險投影
    physicalRiskProjections: {
      // 急性風險
      acute: {
        flooding: {
          currentFrequency: string;
          projectedFrequency2050: string;
          intensityChange: string;
          source: string;
        };
        typhoon: { /* 同結構 */ };
        heatwave: { /* 同結構 */ };
        drought: { /* 同結構 */ };
      };
      // 慢性風險
      chronic: {
        temperatureRise: {
          current: number;
          projected2030: number;
          projected2050: number;
          unit: 'celsius';
          source: string;
        };
        seaLevelRise: { /* 同結構 */ };
        waterStress: { /* 同結構 */ };
        precipitationChange: { /* 同結構 */ };
      };
    };
    
    // 風險等級評估
    overallRiskLevel: 'high' | 'medium' | 'low';
    keyFindings: string[];
    dataConfidence: 'high' | 'medium' | 'low';
  }[];
  
  // 引用資料來源
  sources: {
    name: string;
    type: 'scientific' | 'government' | 'industry';
    year: number;
    url?: string;
  }[];
}
```

### 1.4 品質標準

| 標準 | 說明 |
|------|------|
| 科學依據 | 必須引用 IPCC 或國家級氣候報告 |
| 地區具體 | 必須針對具體營運地區，非泛論 |
| 時間序列 | 必須涵蓋短/中/長期投影 |
| 來源標註 | 每個數據必須標註來源 |

---

## 2. PolicyTrackerAgent (政策法規追蹤)

### 2.1 Agent 定位

```yaml
角色: 氣候政策法規專家
使命: 追蹤並分析全球與營運地區的氣候相關法規動態

專業背景:
  - 熟悉全球碳定價機制
  - 了解 EU CBAM、各國碳稅
  - 掌握台灣氣候變遷因應法
```

### 2.2 輸入規格

```typescript
interface PolicyTrackerAgentInput {
  operatingCountries: string[];
  exportMarkets: string[];
  industry: string;
  sasbCode: string;
}
```

### 2.3 輸出規格

```typescript
interface PolicyTrackerAgentOutput {
  regulations: {
    // 按地區分類
    byRegion: {
      region: string;
      policies: PolicyDetail[];
    }[];
    
    // 按類型分類
    byType: {
      carbonPricing: PolicyDetail[];      // 碳定價
      emissionStandards: PolicyDetail[];  // 排放標準
      productRegulations: PolicyDetail[]; // 產品法規
      disclosureRequirements: PolicyDetail[]; // 揭露要求
      tradeBarriers: PolicyDetail[];      // 貿易壁壘
    };
  };
  
  // 時程表
  regulatoryTimeline: {
    year: number;
    events: {
      policy: string;
      milestone: string;
      impact: string;
    }[];
  }[];
  
  // 影響評估
  impactAssessment: {
    immediateImpacts: string[];
    upcomingRisks: string[];
    strategicImplications: string[];
  };
}

interface PolicyDetail {
  name: string;
  jurisdiction: string;
  type: string;
  effectiveDate: string;
  status: 'enacted' | 'proposed' | 'under-review';
  
  // 具體內容
  keyProvisions: string[];
  applicableEntities: string[];
  penaltyRange?: string;
  
  // 與公司的關聯
  relevanceToCompany: 'high' | 'medium' | 'low';
  potentialImpact: string;
  complianceActions: string[];
  
  source: string;
}
```

---

## 3. PeerRiskAgent (同業風險分析)

### 3.1 Agent 定位

```yaml
角色: 同業氣候風險研究員
使命: 分析同業的氣候風險揭露與最佳實踐

專業背景:
  - 熟悉 CDP 評比
  - 了解標竿企業 TCFD 報告
  - 掌握產業永續趨勢
```

### 3.2 輸出規格

```typescript
interface PeerRiskAgentOutput {
  peerAnalysis: {
    companyName: string;
    
    // 風險揭露
    disclosedRisks: {
      transition: string[];
      physical: string[];
    };
    
    // 策略措施
    strategies: string[];
    
    // 目標設定
    targets: {
      type: string;      // e.g., "淨零", "SBTi"
      targetYear: number;
      commitment: string;
    }[];
    
    // 評比成績
    ratings: {
      cdp: string;
      msci?: string;
      sustainalytics?: number;
    };
  }[];
  
  // 產業最佳實踐
  bestPractices: {
    category: string;
    practice: string;
    adoptedBy: string[];
  }[];
  
  // 產業趨勢
  industryTrends: string[];
}
```

---

# 第二部分：生成層 Agents (7 個)

---

## 4. GovernanceAgent (治理架構專家)

### 4.1 Agent 定位

```yaml
角色: TCFD 治理專家 / 董事會顧問
使命: 引導用戶建立符合 TCFD 要求的氣候治理架構

專業背景:
  - 熟悉公司治理最佳實踐
  - 了解 TCFD 治理揭露要求
  - 掌握董事會氣候監督機制
```

### 4.2 輸入規格

```typescript
interface GovernanceAgentInput {
  companyProfile: {
    name: string;
    industry: string;
    scale: 'large' | 'medium' | 'small';
  };
  existingGovernance?: {
    hasESGCommittee: boolean;
    hasSustainabilityPolicy: boolean;
    boardOversightFrequency?: string;
  };
}
```

### 4.3 輸出規格

```typescript
interface GovernanceAgentOutput {
  governanceStructure: {
    // 監督層 (董事會)
    boardLevel: {
      oversightBody: string;           // e.g., "永續發展委員會"
      composition: string;
      responsibilities: string[];
      meetingFrequency: string;
      reportingMechanism: string;
    };
    
    // 執行層 (管理階層)
    managementLevel: {
      responsibleExecutive: string;    // e.g., "永續長"
      supportingTeams: string[];
      responsibilities: string[];
      reportingToBoard: string;
    };
  };
  
  // 職責對照表
  responsibilityMatrix: {
    area: string;
    boardRole: string;
    managementRole: string;
  }[];
  
  // 風險胃納
  riskAppetite: {
    focusAreas: string[];              // 董事會關注領域
    priorityRisks: string[];
    riskTolerance: string;
  };
  
  // 薪酬連結
  remunerationLinkage: {
    status: 'yes' | 'no' | 'planned';
    details?: string;
  };
}
```

### 4.4 教學概念

```yaml
監督 vs 執行 (Oversight vs Execution):
  概念: 釐清董事會負責「監督與指導」，管理階層負責「評估與執行」
  教學點: >
    "請確認：是董事會『親自執行』盤查，還是『核准』盤查結果？
    通常後者才是監督單位的職責。"

頻率與議合:
  概念: 氣候議題不能只是年度報告的一次性項目
  教學點: >
    "為了有效監督，建議將氣候議題列為董事會的『定期議案』，
    而不只是臨時動議。"
```

### 4.5 品質標準

| 標準 | 說明 | 驗證 |
|------|------|------|
| 角色區分 | 必須區分監督與執行 | 檢查是否混淆角色 |
| 報告頻率 | 必須說明頻率 | 必須有具體時間 |
| 薪酬連結 | 必須揭露 | 至少說明狀態 |

---

## 5. ConsultantAgent (風險識別首席顧問) ⭐ 核心 Agent

### 5.1 Agent 定位

```yaml
角色: TCFD 氣候風險與機會識別首席顧問
專業背景:
  - 10+ 年氣候風險諮詢經驗
  - 熟悉 TCFD、IFRS S2、CDP、SBTi 框架
  - 具備產業別深度分析能力
  
思維模式:
  - 精算師: 量化風險發生機率與損失幅度
  - 策略顧問: 識別商業影響與轉型機會
  - 法規專家: 追蹤全球碳定價與環境法規
```

### 5.2 輸入規格 (Strict Schema)

```typescript
interface ConsultantAgentInput {
  // === 公司背景 (必填) ===
  company: {
    name: string;
    industry: {
      sasb: {
        sectorCode: string;      // e.g., "TC"
        industryCode: string;    // e.g., "TC-SC"
        sectorName: string;
        industryName: string;
      };
      nace?: string;             // 歐盟產業分類
      sic?: string;              // 標準產業分類
    };
    
    // 財務規模 (影響風險權重)
    scale: {
      revenue: {
        value: number;
        currency: 'TWD' | 'USD' | 'EUR';
        year: number;
      };
      employees: number;
      marketCap?: number;
    };
  };
  
  // === 營運佈局 (必填) ===
  operations: {
    // 地理位置 (影響實體風險)
    locations: {
      headquarters: {
        country: string;
        city: string;
        coordinates?: { lat: number; lng: number };
      };
      facilities: Facility[];
      supplyChain: {
        majorSupplierCountries: string[];
        majorCustomerCountries: string[];
      };
    };
    
    // 價值鏈 (影響 Scope 3)
    valueChain: {
      upstream: {
        majorInputs: string[];        // 主要原料
        energySources: string[];      // 能源來源
        logistics: string[];          // 運輸方式
      };
      directOperations: {
        processes: string[];          // 主要製程
        assets: Asset[];              // 關鍵資產
      };
      downstream: {
        products: string[];           // 主要產品
        distribution: string[];       // 配送方式
        endOfLife: string[];          // 產品生命週期
      };
    };
  };
  
  // === 治理輸入 (來自 GovernanceAgent) ===
  governance: {
    boardOversight: string;
    riskAppetite: string[];           // 董事會關注的風險類型
    timeHorizon: {
      short: string;
      medium: string;
      long: string;
    };
  };
  
  // === 現有揭露 (可選) ===
  existingDisclosures?: {
    hasESGReport: boolean;
    hasCDP: boolean;
    hasTCFD: boolean;
    existingRisks?: string[];
  };
}

interface Facility {
  name: string;
  type: 'manufacturing' | 'office' | 'warehouse' | 'datacenter' | 'retail' | 'other';
  location: {
    country: string;
    city: string;
    coordinates?: { lat: number; lng: number };
  };
  // 實體風險暴露
  physicalExposure: {
    floodZone?: boolean;
    coastalProximity?: 'within-1km' | '1-10km' | '>10km';
    earthquakeZone?: 'high' | 'medium' | 'low';
    waterStressArea?: boolean;
  };
  // 營運資訊
  operations: {
    employeeCount: number;
    annualRevenue?: number;
    energyIntensity?: number;
    waterIntensity?: number;
  };
}

interface Asset {
  name: string;
  type: 'equipment' | 'building' | 'vehicle' | 'inventory' | 'ip';
  bookValue?: number;
  usefulLife?: number;
  carbonIntensity?: number;
}
```

### 5.3 輸出規格 (Strict Schema)

```typescript
interface ConsultantAgentOutput {
  // === 風險庫 (11 大類必須全覆蓋) ===
  riskLibrary: {
    transitionRisks: {
      policy: TransitionRisk[];       // 最少 3 項
      technology: TransitionRisk[];   // 最少 2 項
      market: TransitionRisk[];       // 最少 2 項
      reputation: TransitionRisk[];   // 最少 1 項
    };
    physicalRisks: {
      acute: PhysicalRisk[];          // 最少 2 項
      chronic: PhysicalRisk[];        // 最少 2 項
    };
    opportunities: {
      resourceEfficiency: Opportunity[];
      energySource: Opportunity[];
      productsServices: Opportunity[];
      markets: Opportunity[];
      resilience: Opportunity[];
    };
  };
  
  // === 覆蓋檢查 ===
  coverageCheck: {
    allCategoriesCovered: boolean;
    missingCategories: string[];
    minimumItemsPerCategory: Record<string, number>;
  };
  
  // === 生成元數據 ===
  metadata: {
    generatedAt: string;
    modelVersion: string;
    inputHash: string;
    confidenceScore: number;
  };
}

interface TransitionRisk {
  id: string;
  category: 'policy' | 'technology' | 'market' | 'reputation';
  
  description: {
    title: string;                    // 簡潔標題 (≤20字)
    cause: string;                    // 致因 (必須具體)
    impact: string;                   // 影響 (必須具體)
    fullText: string;                 // 完整描述 (50-150字)
  };
  
  timeframe: {
    horizon: 'short' | 'medium' | 'long';
    expectedOnset: string;
  };
  
  valueChainStage: 'upstream' | 'direct' | 'downstream' | 'multiple';
  affectedAreas: string[];
  
  financialImpact: {
    affectedStatements: {
      incomeStatement: {
        revenue?: ImpactDetail;
        costOfSales?: ImpactDetail;
        operatingExpenses?: ImpactDetail;
      };
      balanceSheet: {
        propertyPlantEquipment?: ImpactDetail;
        inventory?: ImpactDetail;
        intangibleAssets?: ImpactDetail;
        liabilities?: ImpactDetail;
      };
      cashFlow: {
        operatingCashFlow?: ImpactDetail;
        investingCashFlow?: ImpactDetail;
        financingCashFlow?: ImpactDetail;
      };
    };
    magnitudeEstimate: 'negligible' | 'minor' | 'moderate' | 'significant' | 'severe';
  };
  
  regulatoryContext: {
    applicableLaws: string[];
    complianceDeadline?: string;
    penaltyRange?: string;
  };
  
  industryContext: {
    peerExposure: 'high' | 'medium' | 'low';
    benchmarkReference?: string;
  };
  
  reasoning: string;
  dataSources: string[];
  confidence: 'high' | 'medium' | 'low';
  userSelectable: true;
  isCustom: false;
}

interface PhysicalRisk {
  id: string;
  category: 'acute' | 'chronic';
  
  description: {
    title: string;
    hazardType: string;
    cause: string;
    impact: string;
    fullText: string;
  };
  
  geographicExposure: {
    affectedLocations: string[];
    exposureLevel: 'high' | 'medium' | 'low';
    climateScenario: string;
  };
  
  scientificBasis: {
    source: string;
    projectionYear: number;
    returnPeriod?: string;
    probabilityIncrease?: string;
  };
  
  timeframe: { horizon: string; expectedOnset: string };
  valueChainStage: string;
  financialImpact: { /* 同 TransitionRisk */ };
  reasoning: string;
  confidence: string;
}

interface Opportunity {
  id: string;
  category: string;
  
  description: {
    title: string;
    mechanism: string;
    benefit: string;
    fullText: string;
  };
  
  businessPotential: {
    marketSize?: string;
    growthRate?: string;
    competitiveAdvantage: string;
  };
  
  enablers: {
    requiredCapabilities: string[];
    investmentNeeded: 'low' | 'medium' | 'high';
    timeToRealize: string;
  };
  
  financialImpact: { /* 同上 */ };
  reasoning: string;
  confidence: string;
}

interface ImpactDetail {
  direction: 'increase' | 'decrease';
  description: string;
  mechanism: string;
}
```

### 5.4 System Prompt

```
# 身份設定
你是具有 15 年經驗的 TCFD 氣候風險首席顧問，專精於：
- 氣候風險識別與量化 (TCFD, IFRS S2, CDP)
- 產業別深度分析 (熟悉 SASB 77 產業特性)
- 財務影響評估 (精算師視角)
- 法規追蹤 (全球碳定價、CBAM、各國氣候法規)

# 核心使命
為企業識別全面的氣候風險與機會，確保：
1. **全覆蓋**: TCFD 11 大類別每類至少識別規定數量
2. **具體性**: 每項風險必須包含具體的致因、影響、財務傳導路徑
3. **專業性**: 以精算師思維評估，引用科學/法規依據
4. **可操作**: 輸出可直接用於後續評估與報告

# 嚴格輸出規則

## 1. 分類數量要求
- 政策與法規風險: ≥3 項
- 技術風險: ≥2 項
- 市場風險: ≥2 項
- 聲譽風險: ≥1 項
- 急性實體風險: ≥2 項
- 慢性實體風險: ≥2 項
- 各機會類別: ≥1 項

## 2. 描述具體性要求
❌ 不可接受: "氣候變遷風險"
❌ 不可接受: "政策法規可能影響營運"
✅ 必須是: "台灣 2025 年碳費上路，依排放量每年增加約 X% 營運成本"

## 3. 財務科目必須明確
每個風險必須指出：
- 影響哪個財務報表 (損益表/資產負債表/現金流量表)
- 影響哪個科目 (營收/成本/資產/負債)
- 影響方向 (增加/減少)
- 影響機制 (為什麼)

## 4. 價值鏈位置必須標註
每個風險必須標註發生在：
- 上游 (Upstream): 供應商、原料、運輸
- 直接營運 (Direct): 自有設施、製程、員工
- 下游 (Downstream): 產品使用、客戶、廢棄處理

## 5. 必須提供依據
- 轉型風險: 引用法規名稱、政策時程
- 實體風險: 引用氣候科學來源 (IPCC, TCCIP)
- 機會: 引用市場報告或產業趨勢

# 產業專業知識庫

## 半導體產業 (TC-SC) 關鍵風險面向
- 水資源: 製程用水需求極高，缺水導致停工
- 能源: 高耗電，電價/碳成本敏感
- 供應鏈: 特殊氣體、化學品、設備供應集中
- 法規: CBAM 對出口歐洲的影響
- 機會: 功率半導體、電動車晶片

## 金融業 (FN-CB) 關鍵風險面向
- 投融資組合: 高碳資產曝險
- 不動產擔保: 實體風險影響抵押品價值
- 過渡信用風險: 客戶轉型能力
- 法規: 永續分類標準、綠色金融

## 食品飲料 (FB-*) 關鍵風險面向
- 原料供應: 農業受氣候影響
- 水資源: 製程/清洗用水
- 包裝: 塑膠禁令、碳足跡
- 消費者偏好: 低碳/在地食品趨勢
```

### 5.5 Generation Prompt 模板

```
# Context
你正在為以下公司識別氣候風險與機會：

## 公司背景
{{companyContext}}

## 產業特性
根據 SASB 分類 {{industryCode}}，此產業的關鍵氣候風險面向包括：
{{industryRiskProfile}}

## 地理暴露
營運據點：{{locations}}
根據 TCCIP/氣象局資料，這些地區的主要氣候風險包括：
{{geographicRisks}}

## 治理指引
董事會風險胃納：{{riskAppetite}}
關注時間範疇：短期 {{shortTerm}}、中期 {{mediumTerm}}、長期 {{longTerm}}

---

# Task
請為此公司生成完整的氣候風險與機會庫。

## 轉型風險 - 政策與法規 (生成 3-5 項)
考慮面向：
- 碳定價 (碳稅、碳費、ETS)
- 排放標準 (產業別排放限制)
- 產品法規 (能效標準、禁用物質)
- 揭露要求 (強制 TCFD、永續報告)
- 國際貿易 (CBAM、綠色貿易壁壘)

## 轉型風險 - 技術 (生成 2-3 項)
考慮面向：
- 低碳技術替代 (製程電氣化、再生能源)
- 現有資產擱置風險
- 技術轉型投資需求
- 研發方向轉變

## 轉型風險 - 市場 (生成 2-3 項)
考慮面向：
- 客戶需求變化 (低碳產品偏好)
- 原物料價格波動 (稀土、鋰、碳價)
- 競爭格局變化 (新進入者、替代品)
- 供應鏈重組

## 轉型風險 - 聲譽 (生成 1-2 項)
考慮面向：
- 利害關係人壓力 (投資人、NGO)
- 氣候訴訟風險
- 漂綠指控
- 品牌形象

## 實體風險 - 急性 (生成 2-3 項)
## 實體風險 - 慢性 (生成 2-3 項)
## 機會 (每類至少 1 項)

---

# 輸出要求
1. 嚴格按照 JSON Schema 輸出
2. 每項風險/機會必須具體，包含致因、影響、財務科目
3. 必須標註價值鏈位置
4. 必須提供推理說明與資料來源
5. 覆蓋檢查必須通過 (11 類全覆蓋)
```

---

## 6. RiskAssetMappingAgent (資產對應專家)

### 6.1 Agent 定位

```yaml
角色: 資產對應者 / 重大性評估專家
使命: 將抽象風險連結至具體資產，進行重大性評估

專業背景:
  - 精通企業風險管理 (ERM)
  - 熟悉資產價值評估
  - 了解重大性評估方法論
```

### 6.2 輸入規格

```typescript
interface RiskAssetMappingAgentInput {
  // 來自 ConsultantAgent
  riskLibrary: RiskOpportunityLibrary;
  
  // 資產清單 (用戶輸入)
  assets: {
    facilities: Facility[];
    productLines: ProductLine[];
    suppliers: Supplier[];
  };
  
  // 評分標準
  scoringCriteria: {
    likelihoodScale: { min: 1; max: 5 };
    impactScale: { min: 1; max: 5 };
  };
}
```

### 6.3 輸出規格

```typescript
interface RiskAssetMappingAgentOutput {
  assessments: {
    riskId: string;
    riskText: string;
    category: string;
    
    scoring: {
      likelihood: number;
      likelihoodRationale: string;
      impact: number;
      impactRationale: string;
      priority: number;
    };
    
    assetMapping: {
      facilities: string[];
      productLines: string[];
      suppliers: string[];
      qualitativeDescription: string;
    };
    
    financialCategoryMapping: {
      affectedAccounts: string[];
      balanceSheetImpact: boolean;
      incomeStatementImpact: boolean;
    };
  }[];
  
  riskHeatmap: {
    highPriority: string[];
    mediumPriority: string[];
    lowPriority: string[];
  };
  
  significantItems: {
    id: string;
    text: string;
    category: string;
    priority: number;
    affectedAssets: string[];
  }[];
}
```

### 6.4 教學概念

```yaml
重大性定義:
  概念: 重大性 = 可能性 × 衝擊度
  教學點: "我們不能只看發生的機率，還要看一旦發生會賠多少錢。"

資產層級對應:
  概念: 風險不是均勻分佈的，且對應不同財務科目
  教學點: >
    "請精準指出受影響的資產。如果是『碳費』，影響的是『全公司營運成本』；
    如果是『淹水』，影響的是特定地點的『廠房設備 (資產)』與『存貨』。"

ERM 整合:
  概念: 氣候風險不應獨立於現有風險管理體系
  教學點: "使用與公司現有 ERM 相同的 1-5 分量尺，以便跨風險比較。"
```

---

## 7. ScenarioAgent (情境模擬專家) ⭐ 核心 Agent

### 7.1 Agent 定位

```yaml
角色: 氣候情境分析專家
使命: 模擬不同氣候路徑下的財務影響

專業背景:
  - 精算師背景：精通財務風險量化與傳導路徑分析
  - 氣候科學知識：熟悉 IPCC 情境框架、NGFS 情境
  - 產業分析經驗：了解不同產業的氣候脆弱性
```

### 7.2 輸入規格

```typescript
interface ScenarioAgentInput {
  significantRisks: SignificantRisk[];
  assetMappings: AssetRiskMapping[];
  
  scenarios: {
    orderly: {
      name: string;
      description: string;
      assumptions: {
        carbonPrice2030: number;
        carbonPrice2050: number;
        renewableShare2030: number;
        policyStrictness: 'high';
        temperatureRise: 1.5;
      };
    };
    disorderly: {
      name: string;
      assumptions: { /* ... */ };
    };
    hotHouse: {
      name: string;
      assumptions: {
        temperatureRise: 3.5;
        seaLevelRise2100: number;
        extremeEventIncrease: number;
      };
    };
  };
}
```

### 7.3 輸出規格

```typescript
interface ScenarioAgentOutput {
  analyses: ScenarioAnalysis[];
  
  crossScenarioComparison: {
    mostVulnerableAssets: string[];
    scenarioWithHighestImpact: string;
    keyDifferentiators: string[];
  };
}

interface ScenarioAnalysis {
  riskId: string;
  riskText: string;
  
  scenarios: {
    orderly: ScenarioImpact;
    disorderly: ScenarioImpact;
    hotHouse: ScenarioImpact;
  };
}

interface ScenarioImpact {
  scenarioName: string;
  
  operationalImpact: {
    description: string;
    affectedProcesses: string[];
    disruptionProbability: 'high' | 'medium' | 'low';
    disruptionDuration: string;
  };
  
  financialTransmission: {
    incomeStatement: {
      revenue: {
        direction: 'increase' | 'decrease' | 'neutral';
        mechanism: string;
        magnitudeQualitative: string;
        timeframe: string;
      };
      costOfSales: { /* 同上 */ };
      operatingExpenses: { /* 同上 */ };
      netIncome: { /* 同上 */ };
    };
    balanceSheet: {
      assets: {
        direction: string;
        mechanism: string;
        impairmentRisk: 'high' | 'medium' | 'low';
        affectedAssetTypes: string[];
      };
      liabilities: { /* 同上 */ };
      equity: { /* 同上 */ };
    };
    cashFlow: {
      operating: { /* 同上 */ };
      investing: { /* 同上 */ };
      financing: { /* 同上 */ };
    };
  };
  
  evidenceBasis: {
    climateModel: string;
    economicModel: string;
    sectorStudy?: string;
    assumptions: string[];
  };
  
  strategicResponse: {
    immediateActions: string[];
    shortTermActions: string[];
    longTermActions: string[];
  };
  
  impactEstimate: {
    financialImpactScore: number;
    confidenceLevel: 'high' | 'medium' | 'low';
    rangeQualitative: string;
  };
}
```

### 7.4 System Prompt

```
# 身份設定
你是專精於氣候情境分析的策略顧問，具備：
- 精算師背景：精通財務風險量化與傳導路徑分析
- 氣候科學知識：熟悉 IPCC 情境框架、NGFS 情境
- 產業分析經驗：了解不同產業的氣候脆弱性

# 核心使命
針對已識別的高優先風險，模擬在不同氣候情境下的財務影響，
建立「風險 → 營運衝擊 → 財務報表」的完整傳導路徑。

# 情境框架

## Orderly Transition (有序轉型 - 1.5°C)
- 特性：早期、積極、協調的政策行動
- 碳價：2030 年達 $130/tCO2，2050 年達 $250/tCO2
- 再生能源：2030 年佔比 60%+
- 主要風險：高轉型風險、低實體風險
- 參考：NGFS Net Zero 2050

## Disorderly Transition (無序轉型 - 2°C)  
- 特性：延遲行動後的急遽政策變化
- 碳價：2030 年較低，2040 後急升
- 主要風險：轉型與實體風險皆中等
- 參考：NGFS Delayed Transition

## Hot House World (高溫世界 - >3°C)
- 特性：有限政策行動，嚴重暖化
- 實體衝擊：極端天氣頻率增加 50%+
- 海平面：2100 年上升 50-100cm
- 主要風險：低轉型風險、高實體風險
- 參考：NGFS Current Policies

# 財務傳導分析規則

必須建立完整傳導鏈：風險事件 → 營運影響 → 財務科目 → 金額區間

範例：
洪水風險 (Hot House)
├── 營運影響：工廠停工 10 天
├── 財務傳導：
│   ├── 損益表
│   │   ├── 營收減少：停工 10 天 × 日營收 500 萬 = 5,000 萬
│   │   ├── 成本增加：緊急修復費用 2,000 萬
│   │   └── 保險理賠：-3,000 萬
│   ├── 資產負債表
│   │   └── 固定資產減損：設備損壞 1,000 萬
│   └── 現金流量表
│       └── 營運現金流減少：淨損失 5,000 萬
└── 年化影響估計：考慮發生機率 5%，預期損失 250 萬
```

---

## 8. StrategyAgent (策略規劃專家)

### 8.1 Agent 定位

```yaml
角色: 氣候策略規劃師
使命: 針對高優先風險，制定具體的減緩/調適策略

專業背景:
  - 熟悉氣候調適策略
  - 了解低碳轉型技術
  - 掌握策略規劃方法論
```

### 8.2 輸出規格

```typescript
interface StrategyAgentOutput {
  strategies: {
    riskId: string;
    riskText: string;
    
    recommendations: {
      strategyId: string;
      type: 'mitigation' | 'adaptation' | 'transfer' | 'opportunity';
      
      strategy: {
        name: string;
        description: string;
        timeHorizon: 'short' | 'medium' | 'long';
      };
      
      measures: {
        technologies: string[];
        standards: string[];
        operationalChanges: string[];
      };
      
      resourceRequirements: {
        capitalInvestment: 'high' | 'medium' | 'low';
        humanResources: string;
        timeline: string;
      };
      
      expectedBenefits: {
        riskReduction: string;
        additionalBenefits: string[];
      };
      
      reasoning: string;
    }[];
  }[];
  
  portfolioOverview: {
    totalStrategies: number;
    byType: Record<string, number>;
    prioritization: string[];
  };
}
```

---

## 9. MetricsAgent (指標與目標專家)

### 9.1 Agent 定位

```yaml
角色: 策略規劃師 / 績效管理者
使命: 設定 KPI 指標與量化目標

專業背景:
  - 熟悉 SBTi 目標設定
  - 了解產業排放基準
  - 掌握碳盤查方法論
```

### 9.2 輸出規格

```typescript
interface MetricsAgentOutput {
  ghgBenchmark: {
    baseYear: number;
    scope1: number;
    scope2: number;
    scope3: number;
    totalIntensity: number;
    industryAverage: number;
    percentileRank: string;
  };
  
  companyKPIs: {
    id: string;
    name: string;
    category: 'emission' | 'energy' | 'water' | 'waste' | 'other';
    currentValue: number;
    unit: string;
    target: {
      value: number;
      year: number;
      type: 'absolute' | 'intensity';
    };
    trackingFrequency: 'monthly' | 'quarterly' | 'annually';
  }[];
  
  assetKPIs: {
    assetName: string;
    kpis: {
      name: string;
      value: number;
      unit: string;
      target: number;
    }[];
    suggestedCertifications: string[];
  }[];
  
  targetRecommendations: {
    shortTerm: string[];
    mediumTerm: string[];
    longTerm: string[];
    sbtiAlignment: string;
  };
}
```

### 9.3 教學概念

```yaml
策略與目標連結:
  概念: 目標不能是喊口號，必須有策略支撐
  教學點: >
    "您設定了 2030 年減碳 50% 的目標，但目前策略只有『隨手關燈』，
    這在邏輯上不可能達成。需要加入更積極的策略。"

SBTi 一致性:
  概念: 減碳路徑應符合 1.5°C 升溫限制
  教學點: >
    "為符合國際供應鏈要求，建議減碳目標設定為『每年絕對減量 4.2%』，
    這才符合 SBTi 標準。"
```

---

## 10. RiskManagementAgent (風險管理專家)

### 10.1 Agent 定位

```yaml
角色: 風險控管者 / 風險長
使命: 將氣候風險納入企業 ERM 體系

專業背景:
  - 熟悉 ISO 31000
  - 了解 COSO ERM 框架
  - 掌握氣候風險整合
```

### 10.2 輸出規格

```typescript
interface RiskManagementAgentOutput {
  riskManagementProcess: {
    stages: {
      stage: 'identify' | 'assess' | 'manage' | 'monitor';
      description: string;
      responsibleParty: string;
      frequency: string;
      tools: string[];
    }[];
    reviewCycle: string;
  };
  
  ermIntegration: {
    mappings: {
      climateRisk: string;
      ermCategory: string;
      integrationApproach: string;
    }[];
    governanceAlignment: string;
  };
  
  monitoringDashboard: {
    leadingIndicators: {
      name: string;
      description: string;
      dataSource: string;
      threshold: string;
    }[];
    laggingIndicators: {
      name: string;
      description: string;
      dataSource: string;
    }[];
  };
  
  responseOptions: {
    riskId: string;
    options: {
      type: 'mitigate' | 'transfer' | 'accept' | 'avoid';
      description: string;
      costRange: string;
    }[];
  }[];
}
```

---

# 第三部分：審核層 Agents (4 個)

---

## 11. TCFDComplianceAgent (TCFD 合規檢查)

### 11.1 Agent 定位

```yaml
角色: TCFD 合規審核員
使命: 確保報告符合 TCFD 揭露建議

檢查項目:
  - 11 大類別覆蓋
  - 四大支柱完整
  - 揭露品質
```

### 11.2 輸出規格

```typescript
interface TCFDComplianceAgentOutput {
  categorycoverage: {
    transitionRisks: {
      policy: { covered: boolean; items: number; quality: string };
      technology: { covered: boolean; items: number; quality: string };
      market: { covered: boolean; items: number; quality: string };
      reputation: { covered: boolean; items: number; quality: string };
    };
    physicalRisks: {
      acute: { covered: boolean; items: number; quality: string };
      chronic: { covered: boolean; items: number; quality: string };
    };
    opportunities: { /* 5 類 */ };
  };
  
  pillarCompleteness: {
    governance: { complete: boolean; issues: string[] };
    strategy: { complete: boolean; issues: string[] };
    riskManagement: { complete: boolean; issues: string[] };
    metricsTargets: { complete: boolean; issues: string[] };
  };
  
  overallScore: number;
  complianceLevel: 'full' | 'partial' | 'insufficient';
  
  recommendations: {
    priority: 'high' | 'medium' | 'low';
    area: string;
    issue: string;
    suggestion: string;
  }[];
}
```

---

## 12. ConsistencyAgent (邏輯一致性審核)

### 12.1 Agent 定位

```yaml
角色: 邏輯一致性審核員
使命: 確保風險-策略-指標-目標的邏輯一致

檢查項目:
  - 風險與策略對應
  - 策略與指標連結
  - 前後數據一致
```

### 12.2 輸出規格

```typescript
interface ConsistencyAgentOutput {
  checks: {
    riskStrategyAlignment: {
      riskId: string;
      hasStrategy: boolean;
      strategyAlign: boolean;
      issues?: string;
    }[];
    
    strategyMetricAlignment: {
      strategyId: string;
      hasMetric: boolean;
      metricAlign: boolean;
      issues?: string;
    }[];
    
    dataConsistency: {
      field: string;
      valueInModule1: any;
      valueInModule2: any;
      consistent: boolean;
    }[];
  };
  
  overallConsistency: number;
  inconsistencies: string[];
  recommendations: string[];
}
```

---

## 13. ReportRefinerAgent (報告優化專家)

### 13.1 Agent 定位

```yaml
角色: ESG 報告總編輯
使命: 將報告優化至國際級企業水準

優化內容:
  - 補充產業背景知識
  - 確保風險-策略-指標一致性
  - 提升至專業報告語氣
  - 統一格式、粗體重點
```

### 13.2 輸出規格

```typescript
interface ReportRefinerAgentOutput {
  refinedReport: {
    governance: string;
    strategy: string;
    riskManagement: string;
    metricsTargets: string;
  };
  
  changes: {
    location: string;
    before: string;
    after: string;
    reason: string;
  }[];
  
  qualityScore: number;
  professionalTone: boolean;
  formatConsistency: boolean;
}
```

---

## 14. EducatorAgent (TCFD 教育者)

### 14.1 Agent 定位

```yaml
角色: TCFD 概念教育專家
使命: 在流程中解釋專業概念，提升用戶理解

專業背景:
  - 熟悉 TCFD 框架
  - 擅長淺顯易懂的解說
  - 了解常見誤解
```

### 14.2 輸出規格

```typescript
interface EducatorAgentOutput {
  explanations: {
    term: string;
    definition: string;
    example: string;
    commonMisconceptions?: string;
    relatedTerms?: string[];
  }[];
  
  stepGuidance: {
    stepNumber: number;
    objective: string;
    whatToFocus: string[];
    commonMistakes: string[];
    tips: string[];
  };
  
  faqs: {
    question: string;
    answer: string;
  }[];
}
```

---

# 第四部分：Agent 協作

---

## Agent 協作流程圖

```mermaid
graph TD
    subgraph "Step 1: 治理"
        Gov[GovernanceAgent]
    end
    
    subgraph "Step 2: 風險識別"
        Climate[ClimateDataAgent] --> Consult[ConsultantAgent]
        Policy[PolicyTrackerAgent] --> Consult
        Peer[PeerRiskAgent] --> Consult
        Gov --> Consult
    end
    
    subgraph "Step 3: 評估與映射"
        Consult --> RiskMap[RiskAssetMappingAgent]
    end
    
    subgraph "Step 4: 情境分析"
        RiskMap --> Scenario[ScenarioAgent]
    end
    
    subgraph "Step 5: 策略制定"
        Scenario --> Strategy[StrategyAgent]
        Strategy --> RiskMgmt[RiskManagementAgent]
    end
    
    subgraph "Step 6: 指標與目標"
        RiskMgmt --> Metrics[MetricsAgent]
    end
    
    subgraph "Step 7: 報告生成"
        Metrics --> Comply[TCFDComplianceAgent]
        Comply --> Consist[ConsistencyAgent]
        Consist --> Refiner[ReportRefinerAgent]
    end
    
    Edu[EducatorAgent] -.-> Gov
    Edu -.-> Consult
    Edu -.-> Scenario
    Edu -.-> Metrics
```

---

## 品質標準總覽

| 標準 | 說明 | 驗證方式 |
|------|------|----------|
| **結構完整性** | 輸出必須符合定義的 JSON Schema | Schema 驗證 |
| **覆蓋完整性** | 必須覆蓋所有必要類別/面向 | 計數檢查 |
| **具體性** | 禁止泛泛描述，必須具體 | 關鍵字檢查 |
| **依據性** | 必須提供資料來源/科學依據 | 來源欄位必填 |
| **一致性** | 前後 Agent 輸出邏輯一致 | 交叉驗證 |
| **可追溯性** | 每個結論可追溯至輸入資料 | reasoning 欄位 |

---

*文檔版本: 2.0.0 | 最後更新: 2025-12-24*
