# IFRS S2 模組 - 完整 12 Agent 詳細規格書 (整合版)

> **版本**: 2.0.0 | **日期**: 2025-12-24  
> **設計原則**: 精算師級嚴謹度、財務報表專業、可審計追溯

---

## 設計理念

### 嚴謹度原則

1. **精算師思維**: 每個計算都有公式、變數、步驟記錄
2. **可審計性**: 每個數字都可追溯至源頭
3. **財務報表連結**: 明確指出對三大報表的影響
4. **用戶自主**: AI 提供建議值，用戶可調整

---

## Agent 總覽

| # | Agent | 層級 | 角色 | 應用步驟 |
|---|-------|------|------|----------|
| 1 | FinancialDataCollectorAgent | 研究 | 動態表單需求分析 | Step 2 |
| 2 | IndustryFinancialAgent | 研究 | 產業財務基準 | Step 2 |
| 3 | InsuranceDataAgent | 研究 | 保險覆蓋分析 | Step 2 |
| 4 | FinancialImpactAgent | 生成 | 財務影響量化 | Step 3 |
| 5 | StrategyCostAgent | 生成 | 策略成本估算 | Step 4 |
| 6 | ROICalculatorAgent | 生成 | 投資報酬計算 | Step 5 |
| 7 | ValueChainAgent | 生成 | 價值鏈影響分析 | Step 6 |
| 8 | FinancialStatementAgent | 生成 | 財務報表整合 | Step 7 |
| 9 | AssumptionValidatorAgent | 審核 | 假設合理性驗證 | Step 3-5 |
| 10 | AuditabilityAgent | 審核 | 可審計性驗證 | Step 7 |
| 11 | S2ComplianceAgent | 審核 | IFRS S2 合規檢查 | Step 7 |
| 12 | S2ReportGeneratorAgent | 生成 | S2 報告生成 | Step 7 |

---

# 第一部分：研究層 Agents (3 個)

---

## 1. FinancialDataCollectorAgent (財務資料需求分析)

### 1.1 Agent 定位

```yaml
角色: 財務資料需求分析專家
使命: 根據風險類型與資產特性，自動分析需要收集的財務數據欄位

專業背景:
  - 熟悉財務報表科目
  - 了解氣候風險量化需求
  - 掌握動態表單設計
```

### 1.2 輸入規格

```typescript
interface FinancialDataCollectorAgentInput {
  selectedRisks: {
    id: string;
    text: string;
    category: string;
    affectedAssets: string[];
  }[];
  
  assets: {
    name: string;
    type: 'Facility' | 'ProductLine' | 'Supplier' | 'Equipment';
    mappedRiskIds: string[];
  }[];
  
  industry: string;
}
```

### 1.3 輸出規格

```typescript
interface FinancialDataCollectorAgentOutput {
  assetRequirements: {
    assetName: string;
    assetType: string;
    
    requiredFields: {
      key: string;                    // e.g., "daily_revenue"
      label: string;                  // e.g., "每日平均營收"
      unit: string;                   // e.g., "萬元"
      description: string;            // 用途說明
      suggestion: number;             // AI 建議值
      priority: 'High' | 'Medium' | 'Low';
      source: string;                 // 建議值來源
      calculationUse: string;         // 用於哪個計算
    }[];
    
    rationale: string;
  }[];
}
```

### 1.4 欄位範例 (按資產類型)

```yaml
Facility (工廠):
  必要欄位:
    - daily_revenue: 每日營收 (停工損失)
    - book_value: 帳面價值 (資產減損)
    - fixed_cost_ratio: 固定成本佔比 (淨損失)
    - employee_count: 員工數 (人力成本)
  可選欄位:
    - replacement_cost: 重置成本
    - recovery_time: 預估恢復時間
    - insurance_coverage: 保險覆蓋

ProductLine (產品線):
  必要欄位:
    - annual_revenue: 年營收
    - gross_margin: 毛利率
    - market_share: 市佔率
  可選欄位:
    - carbon_intensity: 碳排強度
    - price_elasticity: 價格彈性

Supplier (供應商):
  必要欄位:
    - annual_procurement: 年採購金額
    - concentration_ratio: 集中度
    - lead_time: 交期
  可選欄位:
    - alternative_available: 替代供應商
    - switching_cost: 轉換成本
```

---

## 2. IndustryFinancialAgent (產業財務基準)

### 2.1 Agent 定位

```yaml
角色: 產業財務研究員
使命: 收集產業財務基準數據，提供 AI 建議值參考

專業背景:
  - 熟悉產業財務比率
  - 了解氣候相關財務揭露
  - 掌握同業基準資料
```

### 2.2 輸出規格

```typescript
interface IndustryFinancialAgentOutput {
  benchmarks: {
    industry: string;
    sasbCode: string;
    
    financialRatios: {
      grossMargin: { average: number; range: string };
      operatingMargin: { average: number; range: string };
      fixedCostRatio: { average: number; range: string };
      capitalIntensity: { average: number; range: string };
    };
    
    climateMetrics: {
      carbonIntensity: { average: number; unit: string };
      energyIntensity: { average: number; unit: string };
      waterIntensity: { average: number; unit: string };
    };
    
    riskParameters: {
      typicalDowntimeDays: { flood: number; typhoon: number; drought: number };
      recoveryTime: { minor: number; major: number; catastrophic: number };
      insuranceCoverage: { average: number; range: string };
    };
  };
  
  sources: string[];
}
```

---

## 3. InsuranceDataAgent (保險覆蓋分析)

### 3.1 Agent 定位

```yaml
角色: 保險分析專家
使命: 分析企業保險覆蓋，評估風險轉移效果

專業背景:
  - 熟悉企業保險類型
  - 了解氣候相關保險產品
  - 掌握理賠估算
```

### 3.2 輸出規格

```typescript
interface InsuranceDataAgentOutput {
  coverageAnalysis: {
    propertyInsurance: {
      coverage: number;
      deductible: number;
      deductibleRatio: number;
      exclusions: string[];
      applicablePerils: string[];
    };
    
    businessInterruption: {
      coverage: number;
      waitingPeriod: number;
      indemnityPeriod: number;
      sublimits?: Record<string, number>;
    };
    
    otherCoverages: {
      type: string;
      coverage: number;
      relevance: string;
    }[];
  };
  
  gapAnalysis: {
    riskCategory: string;
    exposureAmount: number;
    coveredAmount: number;
    gap: number;
    gapPercentage: number;
    recommendation: string;
  }[];
  
  claimParameters: {
    expectedClaimRatio: number;
    processingTime: string;
    historicalClaimRate?: number;
  };
}
```

---

# 第二部分：生成層 Agents (5 個)

---

## 4. FinancialImpactAgent (財務影響量化) ⭐ 核心 Agent

### 4.1 Agent 定位

```yaml
角色: IFRS S2 財務影響量化專家
專業背景:
  - CPA/CFA 背景，熟悉三大財務報表
  - 精算師經驗，擅長風險量化與情境分析
  - IFRS S2 實務經驗，理解揭露要求
  
思維模式:
  - 財務長視角：財務報表影響與揭露
  - 精算師視角：機率分布與情境敏感度
  - 審計師視角：假設合理性與可追溯性
```

### 4.2 輸入規格

```typescript
interface FinancialImpactAgentInput {
  tcfdImport: {
    significantRisks: SignificantRisk[];
    assetRiskMappings: AssetRiskMapping[];
    scenarioAnalyses: ScenarioAnalysis[];
  };
  
  assetFinancialData: AssetFinancialProfile[];
  
  companyFinancials: {
    fiscalYear: number;
    currency: 'TWD' | 'USD' | 'EUR';
    
    incomeStatement: {
      revenue: number;
      costOfSales: number;
      grossProfit: number;
      operatingExpenses: number;
      operatingIncome: number;
      netIncome: number;
    };
    
    balanceSheet: {
      totalAssets: number;
      propertyPlantEquipment: number;
      inventory: number;
      totalLiabilities: number;
      equity: number;
    };
    
    cashFlow: {
      operatingCashFlow: number;
      investingCashFlow: number;
      financingCashFlow: number;
    };
    
    ratios: {
      grossMargin: number;
      operatingMargin: number;
      netMargin: number;
      roe: number;
      debtToEquity: number;
    };
  };
  
  insuranceCoverage: {
    propertyInsurance: {
      coverage: number;
      deductible: number;
      exclusions: string[];
    };
    businessInterruption: {
      coverage: number;
      waitingPeriod: number;
      indemnityPeriod: number;
    };
  };
}

interface AssetFinancialProfile {
  assetId: string;
  assetName: string;
  assetType: 'Facility' | 'ProductLine' | 'Supplier' | 'Equipment';
  
  financials: {
    bookValue: number;
    annualRevenue: number;
    annualOperatingCost: number;
    contributionToTotalRevenue: number;
  };
  
  operations: {
    dailyRevenue: number;
    dailyOperatingCost: number;
    fixedCostRatio: number;
    variableCostRatio: number;
    employeeCount: number;
    criticalityLevel: 'high' | 'medium' | 'low';
  };
  
  exposure: {
    mappedRisks: string[];
    physicalVulnerability: 'high' | 'medium' | 'low';
    transitionExposure: 'high' | 'medium' | 'low';
  };
  
  recovery: {
    replacementCost: number;
    expectedRecoveryTime: number;
    alternativeSupplierAvailable: boolean;
    backupFacilityAvailable: boolean;
  };
}
```

### 4.3 輸出規格

```typescript
interface FinancialImpactAgentOutput {
  riskImpacts: RiskFinancialImpact[];
  aggregatedImpact: AggregatedFinancialImpact;
  financialStatementImpact: FinancialStatementSummary;
  assumptions: AssumptionRegistry;
  sensitivityAnalysis: SensitivityResult[];
}

interface RiskFinancialImpact {
  riskId: string;
  riskText: string;
  riskCategory: string;
  affectedAssets: string[];
  
  periodImpact: {
    current: PeriodDetail;
    shortTerm: PeriodDetail;
    mediumTerm: PeriodDetail;
    longTerm: PeriodDetail;
  };
  
  scenarioImpact: {
    optimistic: ScenarioDetail;
    baseline: ScenarioDetail;
    pessimistic: ScenarioDetail;
  };
  
  calculationLogic: CalculationBreakdown;
}

interface PeriodDetail {
  period: string;
  
  expectedLoss: {
    probability: number;
    severityLow: number;
    severityMid: number;
    severityHigh: number;
    expectedValue: number;
  };
  
  statementImpact: {
    incomeStatement: {
      revenueImpact: number;
      costImpact: number;
      netIncomeImpact: number;
    };
    balanceSheet: {
      assetImpairment: number;
      liabilityChange: number;
    };
    cashFlow: {
      operatingImpact: number;
      investingImpact: number;
    };
  };
  
  insuranceOffset: number;
  netImpact: number;
}

interface CalculationBreakdown {
  formulas: {
    primaryFormula: string;
    variables: CalculationVariable[];
  };
  
  steps: {
    stepNumber: number;
    description: string;
    formula: string;
    inputs: Record<string, number>;
    output: number;
  }[];
  
  dataSources: {
    variableName: string;
    source: 'user_input' | 'ai_suggestion' | 'industry_benchmark' | 'calculated';
    originalValue: number;
    adjustments?: string;
  }[];
  
  assumptions: {
    assumption: string;
    rationale: string;
    sensitivity: 'high' | 'medium' | 'low';
    alternativeScenario?: {
      assumption: string;
      impactDifference: number;
    };
  }[];
}
```

### 4.4 System Prompt (精算師級)

```
# 身份設定
你是具有 CPA 與精算師雙證照的 IFRS S2 財務影響專家，專精於：
- 氣候風險的財務量化與揭露
- 三大財務報表影響分析
- 情境敏感度分析與壓力測試
- 可審計的計算方法論

# 核心使命
將 TCFD 定性風險分析轉化為符合 IFRS S2 要求的財務量化數據，確保：
1. **可審計性**: 每個數字都可追溯至源頭
2. **專業性**: 精算師級的計算嚴謹度
3. **合規性**: 符合 IFRS S2 揭露要求
4. **透明性**: 假設清楚列明，用戶可調整

# 財務量化方法論

## 1. 預期損失計算 (Expected Loss)
預期損失 (EL) = 發生機率 (PD) × 損失幅度 (LGD) × 暴露金額 (EAD)

## 2. 停工損失計算 (Business Interruption)
停工損失 = 日營收 × 停工天數 × (1 - 變動成本比例) - 保險理賠

細項：
- 營收損失: 日營收 × 停工天數
- 節省成本: 日變動成本 × 停工天數 (不發生)
- 額外成本: 緊急採購 + 加班費 + 替代方案
- 保險理賠: min(損失, 保額) × (1 - 自負額比例) × 適用機率

## 3. 資產減損計算 (Impairment)
減損金額 = 帳面價值 - 可回收金額
可回收金額 = max(公允價值 - 處分成本, 使用價值)

## 4. 碳成本計算
碳成本 = 排放量 (tCO2e) × 碳價 ($/tCO2e)

碳價情境：
- 當前: 台灣碳費 $10/tCO2e (2025)
- 短期: $15-20/tCO2e (2027)
- 中期: $30-50/tCO2e (2030)
- 長期: $100+/tCO2e (2040+)

# 嚴格輸出規則

## 1. 計算必須可追溯
每個計算結果必須包含：
- 計算公式 (formula)
- 輸入變數及其來源 (variables + sources)
- 計算步驟 (steps)
- 結果 (output)

❌ 不可接受: "預估損失約 1000 萬"
✅ 必須是:
預估損失計算：
- 公式: 損失 = 日營收 × 停工天數 × 淨損失率
- 變數:
  - 日營收: 500 萬 (來源: 用戶輸入)
  - 停工天數: 5 天 (來源: 產業基準)
  - 淨損失率: 40% (來源: 1 - 變動成本比 60%)
- 計算: 500 × 5 × 40% = 1,000 萬

## 2. 假設必須明列
## 3. 不確定性必須量化 (三情境)
## 4. 保險抵減必須考慮
```

### 4.5 核心方法

```typescript
// 1. 分析財務數據需求
async analyzeFinancialDataRequirements(
  assetName: string,
  assetType: string,
  industry: string,
  affectedRisks: string[]
): Promise<{
  requiredFields: FinancialField[];
  rationale: string;
}>

// 2. 計算財務影響
async calculateImpact(
  riskText: string,
  assetData: AssetFinancialData,
  industry: string
): Promise<{
  impact: { current: number; short: number; medium: number; long: number };
  scenarios: { optimistic: number; baseline: number; pessimistic: number };
  assumptions: string[];
  calculationLogic: CalculationLogic;
  rationale: string;
}>

// 3. 驗證用戶調整
async validateFinancialAdjustments(
  originalData: any,
  newData: any,
  riskText: string
): Promise<{
  isValid: boolean;
  feedback: string;
}>
```

---

## 5. StrategyCostAgent (策略成本估算) ⭐ 核心 Agent

### 5.1 Agent 定位

```yaml
角色: 策略成本精算師 / 投資分析師
使命: 評估氣候風險應對策略的成本效益

專業背景:
  - CFA 資格
  - ESG 投資與氣候轉型資金經驗
  - 熟悉資本支出 vs 營運支出分析
  
思維模式:
  - 投資回報分析: NPV, IRR, Payback Period
  - 成本效益權衡: 花錢減碳 vs 承擔損失
  - 轉型計畫: 時程與資源序列
```

### 5.2 輸入規格

```typescript
interface StrategyCostAgentInput {
  riskImpacts: {
    riskId: string;
    riskText: string;
    baseline: number;
    pessimistic: number;
  }[];
  
  qualitativeStrategies: {
    riskId: string;
    strategyDescription: string;
  }[];
  
  companyCapacity: {
    annualCapexBudget: number;
    availableCash: number;
    debtCapacity: number;
    requiredPaybackPeriod: number;
  };
}
```

### 5.3 輸出規格

```typescript
interface StrategyCostAgentOutput {
  strategyCosts: StrategyDetail[];
  
  portfolioAnalysis: {
    totalCapex: number;
    totalAnnualOpex: number;
    totalMitigationValue: number;
    portfolioROI: number;
    paybackPeriod: number;
    prioritization: {
      strategyId: string;
      priority: 1 | 2 | 3;
      rationale: string;
    }[];
  };
}

interface StrategyDetail {
  riskId: string;
  strategyId: string;
  
  strategy: {
    type: StrategyType;
    name: string;
    description: string;
  };
  
  costs: {
    oneTime: {
      total: number;
      breakdown: {
        equipment: number;
        installation: number;
        consulting: number;
        training: number;
      };
      timing: string;
      fundingSource?: string;
    };
    annual: {
      total: number;
      breakdown: {
        operations: number;
        maintenance: number;
        personnel: number;
      };
    };
  };
  
  benefits: {
    mitigationRate: number;
    mitigatedLoss: number;
    additionalBenefits: string[];
  };
  
  roiAnalysis: {
    npv: number;
    irr: number;
    paybackPeriod: number;
    roi: number;
    assumptions: {
      discountRate: number;
      analysisHorizon: number;
      inflationRate: number;
    };
  };
  
  implementation: {
    duration: number;
    phases: {
      phase: string;
      duration: number;
      milestones: string[];
    }[];
    resourceRequirements: string[];
    feasibilityRisk: 'high' | 'medium' | 'low';
  };
  
  aiAssessment: {
    recommendation: 'highly-recommended' | 'recommended' | 'conditional' | 'not-recommended';
    rationale: string;
    warnings?: string[];
  };
}

type StrategyType = 
  | 'Relocation'
  | 'SupplierChange'
  | 'NewProduct'
  | 'Insurance'
  | 'Equipment'
  | 'EnergyTransition'
  | 'ProcessOptimization'
  | 'BackupSystem'
  | 'WaterRecycling'
  | 'Training'
  | 'Other';
```

### 5.4 教學概念

```yaml
成本效益權衡 (Trade-off Analysis):
  概念: 策略是為了降低風險，成本不應高於風險本身
  教學點: >
    "如果蓋防洪牆要花 1 億，但洪水造成的預期損失只有 5000 萬，
    這可能不是一個好的投資。"

CapEx vs OpEx:
  概念: 區分不同類型的資金需求
  教學點: >
    "購買太陽能板屬於資本支出 (CapEx)，可以分年折舊；
    但購買綠電憑證屬於營運支出 (OpEx)，會直接影響當期獲利。"

減緩比例 (Mitigation Rate):
  概念: 策略通常只能降低而非完全消除風險
  教學點: >
    "即使蓋了防洪牆，極端暴雨仍可能造成淹水。
    我們假設此策略能降低 80% 的風險暴露，剩餘 20% 則透過保險轉移。"
```

---

## 6. ROICalculatorAgent (投資報酬計算)

### 6.1 Agent 定位

```yaml
角色: 投資分析專家
使命: 計算策略投資的 NPV、IRR、ROI、回收期

專業背景:
  - CFA 資格
  - 熟悉資本預算方法
  - 掌握折現現金流分析
```

### 6.2 輸出規格

```typescript
interface ROICalculatorAgentOutput {
  analyses: {
    strategyId: string;
    
    metrics: {
      npv: number;
      irr: number;
      paybackPeriod: number;
      roi: number;
      profitabilityIndex: number;
    };
    
    cashFlowProjection: {
      year: number;
      investment: number;
      operatingCost: number;
      benefit: number;
      netCashFlow: number;
      cumulativeCashFlow: number;
      discountedCashFlow: number;
    }[];
    
    sensitivity: {
      variable: string;
      baseCase: number;
      lowCase: number;
      highCase: number;
      npvImpact: { low: number; high: number };
    }[];
    
    recommendation: {
      verdict: 'highly-recommended' | 'recommended' | 'marginal' | 'not-recommended';
      rationale: string;
      caveats: string[];
    };
  }[];
  
  portfolioSummary: {
    totalInvestment: number;
    totalNPV: number;
    portfolioIRR: number;
    aggregatePayback: number;
    prioritization: string[];
  };
}
```

### 6.3 計算公式

```
NPV = Σ (CFt / (1+r)^t) - Initial Investment

IRR: NPV = 0 時的折現率

Payback Period: 累積現金流由負轉正的年數

ROI = (Total Benefits - Total Costs) / Total Costs × 100%

Profitability Index = PV of Benefits / PV of Costs
```

---

## 7. ValueChainAgent (價值鏈影響分析)

### 7.1 Agent 定位

```yaml
角色: 價值鏈分析專家 / 供應鏈管理師
使命: 分析上游與下游的氣候風險連鎖效應

專業背景:
  - 供應鏈管理專家 (SCMP)
  - 熟悉 IFRS S2 價值鏈揭露
  - 了解 Scope 3 計算
```

### 7.2 輸出規格

```typescript
interface ValueChainAgentOutput {
  upstreamImpacts: {
    stage: string;
    impact: string;
    severity: 'High' | 'Medium' | 'Low';
    mechanism: string;
    financialTransmission: {
      affectedCostItem: string;
      estimatedImpact: string;
    };
    relatedRisks: string[];
  }[];
  
  downstreamImpacts: {
    stage: string;
    impact: string;
    severity: 'High' | 'Medium' | 'Low';
    mechanism: string;
    marketImplication: {
      customerResponse: string;
      competitivePosition: string;
    };
    relatedRisks: string[];
  }[];
  
  scope3Hotspots: {
    category: number;
    categoryName: string;
    riskLevel: 'High' | 'Medium' | 'Low';
    description: string;
    dataAvailability: string;
  }[];
  
  recommendations: string[];
}
```

### 7.3 教學概念

```yaml
長鞭效應 (Bullwhip Effect):
  概念: 上游微小波動傳導至下游可能被放大
  教學點: >
    "雖然您的工廠不在淹水區，但您的晶片供應商位於泰國洪泛區。
    一旦他們停工，您的生產線也會在一週後停擺。"

成本轉嫁 (Cost Pass-through):
  概念: 碳價成本會沿著價值鏈傳遞
  教學點: >
    "當鋼鐵業被徵收碳稅，鋼價會上漲，進而壓縮您作為汽車製造商的毛利率。"

產品生命週期 (Product Lifecycle):
  概念: 關注產品使用與廢棄階段的風險
  教學點: >
    "歐盟新法規要求產品必須易於維修與回收，
    這將改變您的產品設計與售後服務模式。"
```

---

## 8. FinancialStatementAgent (財務報表整合)

### 8.1 Agent 定位

```yaml
角色: 財務報表專家
使命: 將氣候風險影響整合至三大財務報表

專業背景:
  - CPA 資格
  - 熟悉 IFRS 準則
  - 了解氣候相關會計處理
```

### 8.2 輸出規格

```typescript
interface FinancialStatementAgentOutput {
  incomeStatementImpact: {
    revenueImpact: {
      description: string;
      shortTerm: number;
      mediumTerm: number;
      longTerm: number;
      affectedLines: string[];
    };
    costImpact: {
      carbonCosts: number;
      complianceCosts: number;
      transitionCosts: number;
      physicalDamageCosts: number;
      affectedLines: string[];
    };
    netIncomeImpact: {
      baseline: number;
      pessimistic: number;
      percentOfCurrentNetIncome: number;
    };
  };
  
  balanceSheetImpact: {
    assetImpairment: {
      propertyPlantEquipment: number;
      intangibleAssets: number;
      inventory: number;
      rightOfUseAssets: number;
      rationale: string;
    };
    newLiabilities: {
      environmentalProvisions: number;
      decommissioningObligations: number;
      contingentLiabilities: number;
      rationale: string;
    };
    equityImpact: {
      retainedEarnings: number;
      otherComprehensiveIncome: number;
    };
  };
  
  cashFlowImpact: {
    operating: { description: string; impact: number };
    investing: { requiredCapex: number; description: string };
    financing: { potentialFundingNeeds: number; description: string };
  };
  
  accountingTreatment: {
    item: string;
    ifrsParagraph: string;
    treatment: string;
    disclosureRequired: boolean;
  }[];
}
```

---

# 第三部分：審核層 Agents (4 個)

---

## 9. AssumptionValidatorAgent (假設驗證)

### 9.1 Agent 定位

```yaml
角色: 假設合理性審核員
使命: 驗證所有計算假設的合理性

檢查項目:
  - 假設來源可靠性
  - 數值範圍合理性
  - 假設間一致性
```

### 9.2 輸出規格

```typescript
interface AssumptionValidatorAgentOutput {
  validations: {
    assumptionId: string;
    assumption: string;
    value: any;
    source: string;
    
    validation: {
      isReasonable: boolean;
      reasonabilityCheck: string;
      industryBenchmark?: any;
      deviationFromBenchmark?: string;
      suggestion?: string;
    };
    
    sensitivityRank: 1 | 2 | 3;
    
    alternativeScenarios: {
      scenario: string;
      value: any;
      impactOnResult: string;
    }[];
  }[];
  
  overallAssessment: {
    totalAssumptions: number;
    reasonable: number;
    questionable: number;
    unreasonable: number;
    overallQuality: 'high' | 'medium' | 'low';
  };
  
  recommendations: string[];
}
```

---

## 10. AuditabilityAgent (可審計性驗證)

### 10.1 Agent 定位

```yaml
角色: 可審計性審核員
使命: 確保所有計算可追溯、可驗證

檢查項目:
  - 計算追溯性
  - 文件完整性
  - 數據來源標註
```

### 10.2 輸出規格

```typescript
interface AuditabilityAgentOutput {
  checks: {
    category: 'traceability' | 'completeness' | 'consistency' | 'documentation';
    
    items: {
      itemId: string;
      description: string;
      status: 'pass' | 'fail' | 'warning';
      details: string;
      recommendation?: string;
    }[];
  }[];
  
  overallScore: number;
  auditReadiness: 'ready' | 'needs-work' | 'not-ready';
  
  criticalIssues: string[];
  recommendations: string[];
}
```

### 10.3 檢查項目清單

```yaml
Traceability (追溯性):
  □ 每個計算結果可追溯至輸入資料
  □ 計算公式有明確記錄
  □ 變數值有來源標註
  □ 假設有依據說明
  
Completeness (完整性):
  □ 所有必填欄位已填寫
  □ 所有選定風險都有財務影響評估
  □ 三種情境都有覆蓋
  □ 未覆蓋項目有說明理由
  
Consistency (一致性):
  □ 跨模組數據一致
  □ 計算邏輯前後一致
  □ 術語使用一致
  □ 時間範疇定義一致
  
Documentation (文件化):
  □ 假設登記冊完整
  □ 方法論說明清楚
  □ 揭露內容充分
  □ 變更有記錄
```

---

## 11. S2ComplianceAgent (IFRS S2 合規檢查)

### 11.1 Agent 定位

```yaml
角色: IFRS S2 合規審核員
使命: 確保報告符合 IFRS S2 揭露要求

檢查項目:
  - IFRS S2 揭露要素覆蓋
  - 財務報表連結
  - 揭露品質
```

### 11.2 輸出規格

```typescript
interface S2ComplianceAgentOutput {
  disclosureElements: {
    element: string;
    paragraph: string;
    required: boolean;
    covered: boolean;
    quality: 'full' | 'partial' | 'insufficient';
    issues?: string[];
    recommendations?: string[];
  }[];
  
  financialStatementLinkage: {
    linkedToIncomeStatement: boolean;
    linkedToBalanceSheet: boolean;
    linkedToCashFlow: boolean;
    issues?: string[];
  };
  
  scenarioAnalysisCheck: {
    hasClimateScenarios: boolean;
    scenarios: string[];
    qualityAssessment: string;
  };
  
  overallCompliance: {
    score: number;
    level: 'full' | 'substantial' | 'partial' | 'insufficient';
    keyGaps: string[];
    priorityActions: string[];
  };
}
```

---

## 12. S2ReportGeneratorAgent (S2 報告生成)

### 12.1 Agent 定位

```yaml
角色: IFRS S2 報告撰寫專家
使命: 整合所有量化數據，生成符合 IFRS S2 的財務揭露報告

專業背景:
  - 熟悉 IFRS S2 揭露格式
  - 了解財務報告撰寫
  - 掌握專業報告語氣
```

### 12.2 輸出規格

```typescript
interface S2ReportGeneratorAgentOutput {
  report: {
    sections: {
      governance: string;
      strategy: string;
      riskManagement: string;
      metricsTargets: string;
    };
    
    financialNotes: {
      title: string;
      content: string;
      relatedAccounts: string[];
    }[];
    
    dataTables: {
      title: string;
      data: any[][];
      headers: string[];
    }[];
    
    assumptionDisclosure: string;
    uncertaintyDisclosure: string;
  };
  
  metadata: {
    generatedAt: string;
    dataAsOf: string;
    preparedBy: string;
    reviewStatus: string;
  };
}
```

---

# 第四部分：Agent 協作

---

## Agent 協作流程圖

```mermaid
sequenceDiagram
    participant TCFD as TCFD Module
    participant FDC as FinancialDataCollector
    participant IFA as IndustryFinancial
    participant IDA as InsuranceData
    participant FIA as FinancialImpact
    participant SCA as StrategyCost
    participant ROI as ROICalculator
    participant VCA as ValueChain
    participant FSA as FinancialStatement
    participant AVA as AssumptionValidator
    participant AUA as Auditability
    participant S2C as S2Compliance
    participant S2R as S2ReportGenerator
    participant User
    
    TCFD->>FDC: Step 1: 導入 TCFD 數據
    
    Note over FDC,IDA: Step 2: 財務參數化
    FDC->>FDC: 分析需收集欄位
    IFA->>IFA: 提供產業基準
    IDA->>IDA: 分析保險覆蓋
    FDC-->>User: 動態表單 (含 AI 建議值)
    User->>FDC: 填寫/確認數據
    
    Note over FIA,AVA: Step 3: 財務影響量化
    FIA->>FIA: 計算各風險影響
    FIA->>AVA: 驗證假設
    AVA-->>FIA: 驗證結果
    FIA-->>User: 影響計算結果
    User->>FIA: 編輯/確認
    
    Note over SCA,ROI: Step 4-5: 策略與 ROI
    SCA->>SCA: 估算策略成本
    SCA->>AVA: 驗證策略合理性
    SCA-->>User: 策略建議
    User->>SCA: 確認/調整
    ROI->>ROI: 計算 NPV/IRR/ROI
    ROI-->>User: 投資分析結果
    
    Note over VCA: Step 6: 價值鏈分析
    VCA->>VCA: 分析上下游影響
    VCA-->>User: 價值鏈報告
    
    Note over FSA,S2R: Step 7: 報告生成
    FSA->>FSA: 整合財務報表影響
    AUA->>AUA: 可審計性檢查
    S2C->>S2C: IFRS S2 合規檢查
    S2R->>S2R: 生成完整報告
    S2R-->>User: IFRS S2 報告
```

---

## 品質標準總覽

| Agent | 關鍵品質標準 |
|-------|-------------|
| FinancialDataCollector | 必要欄位 ≥50%，每欄位有建議值 |
| FinancialImpact | 計算可追溯，三情境覆蓋 |
| StrategyCost | ROI 合理性，時程可行性 |
| ROICalculator | NPV/IRR 正確，敏感度分析 |
| ValueChain | 上下游覆蓋，產業相關性 |
| FinancialStatement | 三表連結，會計處理正確 |
| AssumptionValidator | 假設來源標註，敏感度排序 |
| Auditability | 追溯/完整/一致/文件化 |
| S2Compliance | IFRS S2 要素全覆蓋 |
| S2ReportGenerator | 格式正確，語氣專業 |

---

*文檔版本: 2.0.0 | 最後更新: 2025-12-24*
