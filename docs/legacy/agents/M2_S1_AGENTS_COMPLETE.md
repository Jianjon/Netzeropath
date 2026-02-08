# 模組 2 IFRS S1 - 完整 9 Agent 詳細規格書

> **版本**: 2.0.0 | **日期**: 2025-12-24  
> **設計原則**: 永續揭露一般要求、跨模組整合、報告品質保證

---

## 設計理念

### IFRS S1 定位

IFRS S1 (永續相關財務資訊揭露之一般要求) 是整體永續揭露的基礎架構：

```
IFRS S1 (一般要求)
    ├── 揭露原則與架構
    ├── 重大性判斷標準
    ├── 揭露品質要求
    └── 與財務報表的連結
            │
            ▼
IFRS S2 (氣候相關揭露)
    └── 氣候特定揭露要求
```

### 模組間關係

```
M0 公司輪廓 ──▶ M1 SASB ──▶ M2 IFRS S1
                              │
                              ├── 整合重大議題揭露
                              ├── 確保一致性與品質
                              └── 連結財務報表
                                      │
                                      ▼
                               M3 TCFD ──▶ M4 IFRS S2
```

### 嚴謹度原則

1. **標準導向**: 嚴格遵循 IFRS S1 揭露要求
2. **財務連結**: 確保與財務報表的一致性
3. **品質保證**: 符合可靠性、可比性、可驗證性
4. **整合性**: 統整上游模組產出

---

## Agent 總覽

| # | Agent | 層級 | 角色 | 應用步驟 |
|---|-------|------|------|----------|
| 1 | S1DataIntegratorAgent | 研究 | 資料整合 | Step 1 |
| 2 | MaterialityConsolidatorAgent | 生成 | 重大性整合 | Step 2 |
| 3 | DisclosureRequirementsAgent | 生成 | 揭露要求分析 | Step 3 |
| 4 | GovernanceWriterAgent | 生成 | 治理揭露撰寫 | Step 4 |
| 5 | StrategyWriterAgent | 生成 | 策略揭露撰寫 | Step 4 |
| 6 | RiskManagementWriterAgent | 生成 | 風險管理揭露 | Step 4 |
| 7 | S1ComplianceAgent | 審核 | S1 合規檢查 | Step 5 |
| 8 | FinancialLinkageAgent | 審核 | 財務連結驗證 | Step 5 |
| 9 | S1ReportAssemblerAgent | 生成 | 報告組裝 | Step 6 |

---

# 第一部分：研究層 Agents (1 個)

---

## 1. S1DataIntegratorAgent (資料整合)

### 1.1 Agent 定位

```yaml
角色: 永續資料整合專家
使命: 整合來自 M0 公司輪廓、M1 SASB 的資料，建立一致的資料基礎

專業背景:
  - 熟悉 IFRS S1 資料要求
  - 了解跨模組資料結構
  - 掌握資料一致性驗證
```

### 1.2 輸入規格

```typescript
interface S1DataIntegratorAgentInput {
  // 來自 M0 公司輪廓
  m0Data: {
    companyProfile: {
      name: string;
      industry: string;
      sasbClassification: {
        sectorCode: string;
        industryCode: string;
      };
      scale: {
        employees: number;
        revenue: { value: number; currency: string; year: number };
      };
      locations: {
        headquarters: { country: string; city: string };
        facilities: { name: string; type: string; country: string }[];
      };
    };
  };
  
  // 來自 M1 SASB
  m1Data: {
    materialTopics: {
      code: string;
      name: string;
      priority: 'high' | 'medium' | 'low';
      financialMateriality: number;
      impactMateriality: number;
    }[];
    disclosedMetrics: {
      topicCode: string;
      metricCode: string;
      value: number;
      unit: string;
    }[];
    disclosureQuality: {
      completeness: number;
      accuracy: number;
    };
  };
  
  // 財務報表資料 (用戶提供)
  financialStatements?: {
    fiscalYear: number;
    incomeStatement: {
      revenue: number;
      operatingIncome: number;
      netIncome: number;
    };
    balanceSheet: {
      totalAssets: number;
      totalLiabilities: number;
      equity: number;
    };
    cashFlow: {
      operatingCashFlow: number;
    };
  };
}
```

### 1.3 輸出規格

```typescript
interface S1DataIntegratorAgentOutput {
  integratedData: {
    // 公司快照
    companySnapshot: {
      name: string;
      industry: string;
      fiscalYear: number;
      reportingPeriod: string;
      currency: string;
    };
    
    // 整合的重大議題
    consolidatedMaterialTopics: {
      code: string;
      name: string;
      source: 'SASB' | 'GRI' | 'custom';
      financialMateriality: number;
      impactMateriality: number;
      overallPriority: 'high' | 'medium' | 'low';
      relatedMetrics: string[];
      financialStatementImpact?: string[];
    }[];
    
    // 數據完整性評估
    dataCompleteness: {
      m0Completeness: number;
      m1Completeness: number;
      financialDataAvailable: boolean;
      gaps: string[];
    };
  };
  
  // 資料品質報告
  dataQualityReport: {
    consistencyChecks: {
      check: string;
      passed: boolean;
      issue?: string;
    }[];
    overallQuality: 'high' | 'medium' | 'low';
    recommendations: string[];
  };
}
```

---

# 第二部分：生成層 Agents (5 個)

---

## 2. MaterialityConsolidatorAgent (重大性整合) ⭐ 核心 Agent

### 2.1 Agent 定位

```yaml
角色: 重大性評估整合專家
使命: 確保重大性判斷符合 IFRS S1 標準，整合各來源的重大性評估

專業背景:
  - 精通 IFRS S1 重大性定義
  - 熟悉 SASB/GRI 重大性框架差異
  - 了解財務報表重大性概念
```

### 2.2 輸入規格

```typescript
interface MaterialityConsolidatorAgentInput {
  // 來自 S1DataIntegrator
  consolidatedMaterialTopics: MaterialTopic[];
  
  // IFRS S1 重大性標準
  ifrsS1Criteria: {
    primaryAudience: 'investors';
    focusArea: 'enterprise-value';
    timeHorizon: 'short' | 'medium' | 'long';
  };
}
```

### 2.3 輸出規格

```typescript
interface MaterialityConsolidatorAgentOutput {
  s1MaterialityAssessment: {
    // IFRS S1 重大性判斷
    topics: {
      code: string;
      name: string;
      
      // 按 IFRS S1 標準重新評估
      s1Assessment: {
        material: boolean;
        rationale: string;
        
        // 企業價值影響評估
        enterpriseValueImpact: {
          direction: 'positive' | 'negative' | 'neutral';
          magnitude: 'significant' | 'moderate' | 'minor';
          timeframe: 'short' | 'medium' | 'long';
          mechanism: string;
        };
        
        // 決策相關性
        decisionRelevance: {
          score: number;               // 1-5
          primaryUsersConcerned: string[];
          potentialDecisionImpact: string;
        };
      };
      
      // 與 M1 SASB 評估的差異
      comparisonWithSASB: {
        aligned: boolean;
        difference?: string;
        reconciliation?: string;
      };
    }[];
    
    // 重大性層級分類
    materialityTiers: {
      highMateriality: string[];       // 必須詳細揭露
      moderateMateriality: string[];   // 應揭露重點
      lowMateriality: string[];        // 可簡要或不揭露
    };
  };
  
  // 重大性方法論說明
  methodologyDisclosure: {
    process: string;
    criteria: string;
    stakeholderEngagement: string;
    changes: string;
  };
}
```

### 2.4 System Prompt

```
# 身份設定
你是 IFRS S1 重大性評估專家，專精於：
- IFRS S1 重大性定義與判斷標準
- 企業價值相關性 (Enterprise Value Relevance)
- 主要使用者 (Primary Users) 決策需求

# 核心使命
確保重大性判斷符合 IFRS S1 標準，確保揭露的資訊對投資者有意義：

1. **投資者導向**: 主要使用者是現有與潛在投資者、貸款人
2. **企業價值**: 重大性判斷基於對企業價值的影響
3. **決策相關**: 資訊必須能影響使用者決策
4. **合理預期**: 可合理預期會影響現金流、融資能力

# IFRS S1 重大性標準

## 定義 (IFRS S1 §18)
如果遺漏、錯誤報導或遮掩該資訊，可合理預期會影響主要使用者
基於一般目的財務報告所做的決策，則該資訊具有重大性。

## 判斷要素
1. **影響的性質**: 什麼類型的影響
2. **影響的規模**: 多大的金額/比例
3. **影響的可能性**: 發生機率多高
4. **影響的時間**: 短期、中期或長期

## 與 SASB 重大性的差異
- SASB: 產業導向的重大性 (有些議題對特定產業一定重大)
- IFRS S1: 實體導向的重大性 (由企業判斷是否對自身重大)

# 輸出要求
1. 對每個議題進行 IFRS S1 標準的重大性評估
2. 必須說明判斷依據
3. 必須與 SASB 評估進行比較調節
4. 產出清晰的重大性分層
```

### 2.5 教學概念

```yaml
IFRS S1 重大性 vs SASB 重大性:
  概念: 兩個框架的重大性定義略有不同
  教學點: >
    "SASB 說『半導體業必須揭露水資源管理』，這是產業邏輯。
    但 IFRS S1 問的是：『這個議題對您的企業價值有影響嗎？』
    如果您的廠房都在水資源充沛的地區，這可能就不是重大議題。"

企業價值相關性:
  概念: IFRS S1 的重大性聚焦於企業價值
  教學點: >
    "判斷重大性時，問自己：
    『如果我不揭露這件事，投資人會做出不同的投資決策嗎？』
    『這件事會影響我的現金流、融資能力或股價嗎？』"
```

---

## 3. DisclosureRequirementsAgent (揭露要求分析)

### 3.1 Agent 定位

```yaml
角色: IFRS S1 揭露要求分析專家
使命: 分析適用的揭露要求，建立揭露清單

專業背景:
  - 精通 IFRS S1 揭露要求架構
  - 熟悉 Core Content (治理/策略/風險管理/指標目標)
  - 了解過渡性寬減規定
```

### 3.2 輸出規格

```typescript
interface DisclosureRequirementsAgentOutput {
  requirements: {
    // 治理揭露要求
    governance: {
      requiredElements: {
        element: string;
        paragraph: string;             // e.g., "IFRS S1 §26"
        description: string;
        mandatory: boolean;
        currentStatus: 'disclosed' | 'partial' | 'missing';
        dataSource?: string;           // 來自哪個模組
      }[];
      guidance: string[];
    };
    
    // 策略揭露要求
    strategy: {
      requiredElements: {
        element: string;
        paragraph: string;
        description: string;
        mandatory: boolean;
        currentStatus: 'disclosed' | 'partial' | 'missing';
        dataSource?: string;
      }[];
      guidance: string[];
    };
    
    // 風險管理揭露要求
    riskManagement: {
      requiredElements: {
        element: string;
        paragraph: string;
        description: string;
        mandatory: boolean;
        currentStatus: 'disclosed' | 'partial' | 'missing';
        dataSource?: string;
      }[];
      guidance: string[];
    };
    
    // 指標與目標揭露要求
    metricsAndTargets: {
      requiredElements: {
        element: string;
        paragraph: string;
        description: string;
        mandatory: boolean;
        currentStatus: 'disclosed' | 'partial' | 'missing';
        dataSource?: string;
      }[];
      guidance: string[];
    };
  };
  
  // 過渡性寬減
  transitionProvisions: {
    provision: string;
    applicable: boolean;
    expiryDate?: string;
    currentlyApplying: boolean;
  }[];
  
  // 揭露清單
  disclosureChecklist: {
    category: string;
    item: string;
    required: boolean;
    status: 'done' | 'in-progress' | 'pending';
    assignedModule: 'M1' | 'M2' | 'M3' | 'M4';
  }[];
}
```

---

## 4. GovernanceWriterAgent (治理揭露撰寫)

### 4.1 Agent 定位

```yaml
角色: 永續治理揭露專家
使命: 撰寫符合 IFRS S1 的治理揭露內容

專業背景:
  - 熟悉 IFRS S1 治理揭露要求 (§26-27)
  - 了解公司治理最佳實踐
  - 掌握揭露語氣與格式
```

### 4.2 輸出規格

```typescript
interface GovernanceWriterAgentOutput {
  governanceDisclosure: {
    // 監督機制
    oversight: {
      boardResponsibility: {
        body: string;                  // e.g., "董事會永續發展委員會"
        composition: string;
        responsibilities: string[];
        meetingFrequency: string;
        topicsReviewed: string[];
      };
      reportingToBoard: {
        mechanism: string;
        frequency: string;
        content: string[];
      };
    };
    
    // 管理階層角色
    managementRole: {
      responsibleExecutives: {
        title: string;
        responsibilities: string[];
      }[];
      delegationStructure: string;
      escalationProcess: string;
    };
    
    // 監督焦點
    oversightFocus: {
      sustainabilityRisks: string[];
      sustainabilityOpportunities: string[];
      strategicDecisions: string[];
    };
    
    // 格式化輸出
    formattedContent: {
      html: string;
      markdown: string;
    };
  };
  
  // 符合性聲明
  complianceNote: {
    paragraph: string;
    status: 'compliant' | 'partial' | 'gap';
    gaps?: string[];
  }[];
}
```

---

## 5. StrategyWriterAgent (策略揭露撰寫)

### 5.1 輸出規格

```typescript
interface StrategyWriterAgentOutput {
  strategyDisclosure: {
    // 永續相關風險與機會
    risksAndOpportunities: {
      summary: string;
      risks: {
        description: string;
        type: 'transition' | 'physical' | 'other';
        timeframe: 'short' | 'medium' | 'long';
        financialImpact: string;
      }[];
      opportunities: {
        description: string;
        type: string;
        timeframe: string;
        financialBenefit: string;
      }[];
    };
    
    // 對商業模式與價值鏈的影響
    businessModelImpact: {
      currentBusinessModel: string;
      valueChainPosition: string;
      impactsIdentified: string[];
      adaptationPlans: string[];
    };
    
    // 策略與決策
    strategyAndDecisions: {
      strategicPriorities: string[];
      resourceAllocation: string[];
      majorDecisions: string[];
    };
    
    // 財務計畫的影響
    financialPlanning: {
      affectedAreas: string[];
      timeHorizons: {
        short: string;
        medium: string;
        long: string;
      };
      keyAssumptions: string[];
    };
    
    // 韌性評估
    resilienceAssessment: {
      approach: string;
      scenariosConsidered: string[];
      conclusions: string[];
    };
    
    formattedContent: {
      html: string;
      markdown: string;
    };
  };
}
```

---

## 6. RiskManagementWriterAgent (風險管理揭露)

### 6.1 輸出規格

```typescript
interface RiskManagementWriterAgentOutput {
  riskManagementDisclosure: {
    // 風險識別與評估流程
    identificationProcess: {
      approach: string;
      methods: string[];
      frequency: string;
      responsibleParties: string[];
    };
    
    // 風險管理流程
    managementProcess: {
      approach: string;
      prioritization: string;
      responseStrategies: string[];
      monitoring: string;
    };
    
    // 與整體風險管理的整合
    integration: {
      ermIntegration: string;
      governanceAlignment: string;
      processConsistency: string;
    };
    
    // 流程變更
    processChanges: {
      changes: string[];
      rationale: string[];
    };
    
    formattedContent: {
      html: string;
      markdown: string;
    };
  };
}
```

---

# 第三部分：審核層 Agents (2 個)

---

## 7. S1ComplianceAgent (S1 合規檢查) ⭐ 核心 Agent

### 7.1 Agent 定位

```yaml
角色: IFRS S1 合規審核員
使命: 確保揭露內容符合 IFRS S1 所有要求

專業背景:
  - 精通 IFRS S1 全部條文
  - 熟悉揭露品質要求
  - 了解過渡性規定
```

### 7.2 輸出規格

```typescript
interface S1ComplianceAgentOutput {
  complianceAssessment: {
    // 核心內容合規
    coreContentCompliance: {
      governance: {
        requirements: { paragraph: string; met: boolean; evidence?: string; gap?: string }[];
        overallCompliance: number;
      };
      strategy: {
        requirements: { paragraph: string; met: boolean; evidence?: string; gap?: string }[];
        overallCompliance: number;
      };
      riskManagement: {
        requirements: { paragraph: string; met: boolean; evidence?: string; gap?: string }[];
        overallCompliance: number;
      };
      metricsAndTargets: {
        requirements: { paragraph: string; met: boolean; evidence?: string; gap?: string }[];
        overallCompliance: number;
      };
    };
    
    // 一般要求合規
    generalRequirements: {
      materialityApplication: { met: boolean; evidence?: string; issues?: string[] };
      reportingLocation: { met: boolean; evidence?: string };
      crossReferencing: { met: boolean; evidence?: string };
      comparativeInfo: { met: boolean; evidence?: string };
      estimatesAndJudgments: { met: boolean; evidence?: string };
    };
    
    // 揭露品質
    qualityOfDisclosure: {
      relevance: { score: number; comments: string };
      faithfulRepresentation: { score: number; comments: string };
      comparability: { score: number; comments: string };
      verifiability: { score: number; comments: string };
      understandability: { score: number; comments: string };
    };
    
    // 整體評估
    overallAssessment: {
      complianceLevel: 'full' | 'substantial' | 'partial' | 'insufficient';
      overallScore: number;
      materialGaps: string[];
      minorGaps: string[];
      recommendations: string[];
    };
  };
}
```

### 7.3 IFRS S1 核心條文檢查清單

```yaml
治理 (§26-27):
  □ 揭露監督永續相關風險與機會的治理機構
  □ 說明該機構的職責
  □ 說明管理階層在評估與管理中的角色
  □ 說明相關技能與能力
  □ 說明對目標的監督方式

策略 (§28-35):
  □ 揭露可合理預期影響前景的風險與機會
  □ 揭露對商業模式與價值鏈的影響
  □ 揭露對策略與決策的影響
  □ 揭露對財務狀況、績效、現金流的影響
  □ 揭露策略韌性

風險管理 (§36-41):
  □ 揭露風險識別與評估流程
  □ 揭露風險管理流程
  □ 揭露與整體風險管理的整合

指標與目標 (§42-53):
  □ 揭露用於衡量風險與機會的指標
  □ 揭露用於達成目標進度的指標
  □ 揭露設定的目標
```

---

## 8. FinancialLinkageAgent (財務連結驗證)

### 8.1 Agent 定位

```yaml
角色: 財務連結驗證專家
使命: 確保永續揭露與財務報表的一致性與連結

專業背景:
  - CPA 背景，熟悉財務報表
  - 了解永續資訊與財務報表的關係
  - 掌握連結揭露最佳實踐
```

### 8.2 輸出規格

```typescript
interface FinancialLinkageAgentOutput {
  linkageVerification: {
    // 數據一致性
    dataConsistency: {
      item: string;
      sustainabilityValue: any;
      financialStatementValue: any;
      consistent: boolean;
      explanation?: string;
    }[];
    
    // 報表影響連結
    statementImpactLinkage: {
      sustainabilityItem: string;
      relatedFinancialItems: {
        statement: 'incomeStatement' | 'balanceSheet' | 'cashFlow';
        lineItem: string;
        impact: string;
      }[];
      linkageQuality: 'explicit' | 'implicit' | 'missing';
    }[];
    
    // 揭露位置一致性
    locationConsistency: {
      topic: string;
      sustainabilityReportLocation: string;
      financialReportLocation?: string;
      crossReferenced: boolean;
    }[];
    
    // 時間一致性
    temporalConsistency: {
      reportingPeriodAligned: boolean;
      comparativePeriodAligned: boolean;
      issues?: string[];
    };
    
    // 整體評估
    overallLinkage: {
      score: number;
      status: 'strong' | 'adequate' | 'weak';
      improvements: string[];
    };
  };
}
```

---

# 第四部分：報告組裝 (1 個)

---

## 9. S1ReportAssemblerAgent (報告組裝)

### 9.1 Agent 定位

```yaml
角色: IFRS S1 報告組裝專家
使命: 整合所有揭露內容，產出完整的 IFRS S1 報告

專業背景:
  - 熟悉 IFRS S1 報告結構
  - 了解報告排版與格式
  - 掌握專業報告品質標準
```

### 9.2 輸出規格

```typescript
interface S1ReportAssemblerAgentOutput {
  report: {
    // 報告元數據
    metadata: {
      company: string;
      reportingPeriod: string;
      fiscalYear: number;
      preparedDate: string;
      reportingStandard: 'IFRS S1';
      firstTimeAdoption: boolean;
    };
    
    // 報告結構
    sections: {
      // 重大性說明
      materialityBasis: {
        title: string;
        content: string;
      };
      
      // 四大核心內容
      governance: {
        title: string;
        content: string;
      };
      strategy: {
        title: string;
        content: string;
      };
      riskManagement: {
        title: string;
        content: string;
      };
      metricsAndTargets: {
        title: string;
        content: string;
      };
      
      // 附錄
      appendix: {
        glossary?: string;
        methodology?: string;
        dataSourcesAndLimitations?: string;
      };
    };
    
    // 格式化輸出
    formattedContent: {
      html: string;
      markdown: string;
      pdf?: string;
    };
  };
  
  // 報告品質評估
  qualityAssessment: {
    completeness: number;
    consistency: number;
    clarity: number;
    overallQuality: 'high' | 'medium' | 'low';
  };
}
```

---

# 第五部分：跨模組資料流

---

## M1 → M2 資料傳遞

```typescript
interface M1ToM2HandoverData {
  // 確認的 SASB 分類
  sasbClassification: {
    sectorCode: string;
    industryCode: string;
  };
  
  // 重大議題 (經 M1 確認)
  confirmedMaterialTopics: {
    code: string;
    name: string;
    priority: 'high' | 'medium' | 'low';
    financialMateriality: number;
    impactMateriality: number;
  }[];
  
  // 已揭露指標
  disclosedMetrics: {
    topicCode: string;
    metricCode: string;
    value: number;
    unit: string;
  }[];
  
  // 治理資訊 (初步)
  governanceInfo: {
    esgCommittee?: string;
    oversightFrequency?: string;
  };
}
```

## M2 → M3/M4 資料傳遞

```typescript
interface M2ToDownstreamHandoverData {
  // IFRS S1 重大性評估
  s1MaterialityAssessment: {
    code: string;
    s1Material: boolean;
    enterpriseValueImpact: string;
  }[];
  
  // 通用治理揭露
  governanceDisclosure: {
    oversight: string;
    managementRole: string;
  };
  
  // 通用策略揭露
  strategyDisclosure: {
    businessModelImpact: string;
    strategicPriorities: string[];
  };
  
  // 通用風險管理揭露
  riskManagementDisclosure: {
    process: string;
    ermIntegration: string;
  };
  
  // 揭露品質標準
  disclosureQualityStandards: {
    requiredLevel: string;
    currentCompliance: number;
  };
}
```

---

## Agent 協作流程圖

```mermaid
graph TD
    subgraph "上游模組"
        M0[M0: 公司輪廓] --> M1[M1: SASB]
    end
    
    subgraph "M2: IFRS S1"
        M1 --> Integrator[S1DataIntegratorAgent]
        Integrator --> Materiality[MaterialityConsolidatorAgent]
        Materiality --> Requirements[DisclosureRequirementsAgent]
        
        Requirements --> GovWriter[GovernanceWriterAgent]
        Requirements --> StratWriter[StrategyWriterAgent]
        Requirements --> RiskWriter[RiskManagementWriterAgent]
        
        GovWriter --> S1Comp[S1ComplianceAgent]
        StratWriter --> S1Comp
        RiskWriter --> S1Comp
        
        S1Comp --> FinLink[FinancialLinkageAgent]
        FinLink --> Assembler[S1ReportAssemblerAgent]
    end
    
    subgraph "下游模組"
        Assembler --> M3[M3: TCFD]
        Assembler --> M4[M4: IFRS S2]
    end
```

---

## 品質標準總覽

| Agent | 關鍵品質標準 |
|-------|-------------|
| S1DataIntegrator | 資料一致性、完整性評估 |
| MaterialityConsolidator | IFRS S1 標準符合、雙重評估 |
| DisclosureRequirements | 條文覆蓋、缺口識別 |
| GovernanceWriter | §26-27 符合、專業語氣 |
| StrategyWriter | §28-35 符合、韌性評估 |
| RiskManagementWriter | §36-41 符合、ERM 整合 |
| S1Compliance | 全條文檢查、品質評估 |
| FinancialLinkage | 報表一致性、交叉引用 |
| S1ReportAssembler | 格式完整、品質評估 |

---

*文檔版本: 2.0.0 | 最後更新: 2025-12-24*
