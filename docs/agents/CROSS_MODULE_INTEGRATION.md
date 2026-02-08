# 跨模組整合規格書 - 資料流與 Agent 協作總覽

> **版本**: 2.0.0 | **日期**: 2025-12-24  
> **設計原則**: 模組間無縫協作、資料一致性、全流程可追溯

---

## 一、全平台 Agent 架構總覽

### 1.1 Agent 數量統計

| 模組 | 研究層 | 生成層 | 審核層 | 輔助 | 合計 |
|------|--------|--------|--------|------|------|
| **M0 公司輪廓** | 2 | 3 | 3 | - | 8 |
| **M1 SASB** | 2 | 4 | 3 | 1 | 10 |
| **M2 IFRS S1** | 1 | 5 | 2 | 1 | 9 |
| **M3 TCFD** | 3 | 7 | 4 | - | 14 |
| **M4 IFRS S2** | 3 | 5 | 4 | - | 12 |
| **全域** | - | 2 | - | - | 2 |
| **合計** | 11 | 26 | 16 | 2 | **55** |

### 1.2 全域 Agents

```typescript
// OrchestratorAgent - 總指揮
interface OrchestratorAgent {
  role: 'orchestration';
  responsibilities: [
    '協調所有 Agent 執行',
    '管理跨模組 Context 傳遞',
    '控制工作流進度',
    '處理錯誤與重試'
  ];
}

// AssistantAgent - 全域 AI 助理
interface AssistantAgent {
  role: 'user-support';
  responsibilities: [
    '對話問答',
    '主動洞察與建議',
    '文字操作 (生成/編輯/潤飾)',
    '概念解說與教學'
  ];
}
```

---

## 二、模組間資料流

### 2.1 完整資料流程圖

```mermaid
graph LR
    subgraph "M0 公司輪廓"
        M0[公司輪廓<br/>8 Agents]
    end
    
    subgraph "M1 SASB"
        M1[SASB 永續議題<br/>10 Agents]
    end
    
    subgraph "M2 IFRS S1"
        M2[IFRS S1 一般要求<br/>9 Agents]
    end
    
    subgraph "M3 TCFD"
        M3[TCFD 氣候揭露<br/>14 Agents]
    end
    
    subgraph "M4 IFRS S2"
        M4[IFRS S2 氣候財務<br/>12 Agents]
    end
    
    M0 -->|CompanyProfile| M1
    M1 -->|MaterialTopics<br/>Metrics| M2
    M2 -->|S1Materiality<br/>GovernanceBase| M3
    M3 -->|QualitativeRisks<br/>Scenarios| M4
    
    M0 -.->|Locations| M3
    M1 -.->|Benchmarks| M4
```

### 2.2 Handover Data 規格

#### M0 → M1 Handover

```typescript
interface M0ToM1HandoverData {
  // === 公司識別 ===
  companyIdentity: {
    name: string;
    stockCode?: string;
    legalEntity: string;
  };
  
  // === SASB 分類 ===
  sasbClassification: {
    sectorCode: string;        // e.g., "TC"
    sectorName: string;        // e.g., "Technology & Communications"
    industryCode: string;      // e.g., "TC-SC"
    industryName: string;      // e.g., "Semiconductors"
    confidence: number;        // 0-100
  };
  
  // === 營運規模 ===
  operationalScale: {
    employees: number;
    revenue: {
      value: number;
      currency: 'TWD' | 'USD' | 'EUR';
      year: number;
    };
    facilities: number;
    operatingCountries: number;
  };
  
  // === 地理佈局 ===
  geographicFootprint: {
    headquarters: {
      country: string;
      city: string;
    };
    majorFacilities: {
      name: string;
      type: 'manufacturing' | 'office' | 'r&d' | 'warehouse';
      country: string;
      city: string;
      coordinates?: { lat: number; lng: number };
    }[];
    operatingCountries: string[];
    supplyChainCountries: string[];
  };
  
  // === ESG 現況 ===
  sustainabilityBaseline: {
    certifications: string[];      // e.g., ["ISO 14001", "ISO 45001"]
    commitments: string[];         // e.g., ["RE100", "SBTi"]
    existingReports: {
      type: string;
      year: number;
      url?: string;
    }[];
  };
  
  // === 初步議題清單 ===
  suggestedTopics: {
    code: string;                  // SASB 議題代碼
    name: string;
    relevance: 'mandatory' | 'highly-relevant' | 'relevant';
  }[];
}
```

#### M1 → M2 Handover

```typescript
interface M1ToM2HandoverData {
  // === 確認的 SASB 分類 ===
  confirmedSASBClassification: {
    sectorCode: string;
    industryCode: string;
  };
  
  // === 重大議題清單 ===
  materialTopics: {
    code: string;
    name: string;
    priority: 'high' | 'medium' | 'low';
    financialMateriality: number;     // 1-5
    impactMateriality: number;        // 1-5
    combinedScore: number;
  }[];
  
  // === 已揭露指標 ===
  disclosedMetrics: {
    topicCode: string;
    metricCode: string;
    metricName: string;
    value: number | string;
    unit: string;
    year: number;
    benchmark?: {
      industryAverage: number;
      quartile: string;
    };
  }[];
  
  // === 揭露品質評估 ===
  disclosureQuality: {
    completeness: number;             // 0-100
    accuracy: number;                 // 0-100
    complianceLevel: 'full' | 'substantial' | 'partial';
  };
  
  // === 治理資訊 (初步) ===
  governanceInfo: {
    esgCommittee?: string;
    oversightFrequency?: string;
    managementInvolvement?: string;
  };
}
```

#### M2 → M3 Handover

```typescript
interface M2ToM3HandoverData {
  // === IFRS S1 重大性評估 ===
  s1MaterialityAssessment: {
    code: string;
    name: string;
    s1Material: boolean;
    enterpriseValueImpact: {
      direction: 'positive' | 'negative' | 'neutral';
      magnitude: 'significant' | 'moderate' | 'minor';
      timeframe: 'short' | 'medium' | 'long';
    };
  }[];
  
  // === 通用治理揭露 ===
  governanceDisclosure: {
    boardOversight: {
      body: string;
      responsibilities: string[];
      frequency: string;
    };
    managementRole: {
      title: string;
      responsibilities: string[];
    };
  };
  
  // === 通用策略揭露 ===
  strategyDisclosure: {
    businessModelDescription: string;
    valueChainPosition: string;
    strategicPriorities: string[];
  };
  
  // === 通用風險管理揭露 ===
  riskManagementDisclosure: {
    identificationProcess: string;
    managementProcess: string;
    ermIntegration: string;
  };
  
  // === 揭露品質標準 ===
  disclosureQualityStandards: {
    requiredLevel: 'high' | 'medium';
    currentCompliance: number;
  };
}
```

#### M3 → M4 Handover

```typescript
interface M3ToM4HandoverData {
  // === 識別的風險與機會 ===
  identifiedRisksAndOpportunities: {
    id: string;
    type: 'transition-risk' | 'physical-risk' | 'opportunity';
    category: string;
    description: string;
    priority: number;              // 1-25 (5×5)
    valueChainStage: 'upstream' | 'direct' | 'downstream';
    timeHorizon: 'short' | 'medium' | 'long';
    affectedAssets: string[];
    
    // 定性財務影響 (來自 ScenarioAgent)
    qualitativeFinancialImpact: {
      affectedStatements: string[];
      magnitude: 'severe' | 'significant' | 'moderate' | 'minor';
      mechanism: string;
    };
  }[];
  
  // === 情境分析結果 ===
  scenarioAnalyses: {
    riskId: string;
    scenarios: {
      scenarioName: string;          // "1.5°C", "2°C", ">3°C"
      operationalImpact: string;
      financialTransmission: {
        revenue: string;
        cost: string;
        asset: string;
      };
      strategicResponse: string[];
    }[];
  }[];
  
  // === 策略與措施 ===
  strategiesAndMeasures: {
    riskId: string;
    strategies: {
      type: string;
      description: string;
      timeHorizon: string;
      investmentLevel: 'high' | 'medium' | 'low';
    }[];
  }[];
  
  // === 資產清單 ===
  assetInventory: {
    assetId: string;
    assetName: string;
    assetType: 'Facility' | 'ProductLine' | 'Supplier' | 'Equipment';
    location: {
      country: string;
      city: string;
    };
    mappedRisks: string[];
    basicFinancials: {
      bookValue?: number;
      annualRevenue?: number;
    };
  }[];
  
  // === 指標與目標 ===
  metricsAndTargets: {
    ghgScope1: number;
    ghgScope2: number;
    ghgScope3?: number;
    targets: {
      type: string;
      target: string;
      targetYear: number;
      baselineYear: number;
      baselineValue: number;
    }[];
  };
  
  // === 治理結構 (氣候專屬) ===
  climateGovernance: {
    boardOversight: string;
    managementRole: string;
    reportingFrequency: string;
    remunerationLinkage: boolean;
  };
}
```

---

## 三、跨模組一致性規則

### 3.1 數據一致性

| 數據項目 | 定義模組 | 引用模組 | 一致性規則 |
|----------|----------|----------|------------|
| 公司名稱 | M0 | M1-M4 | 必須完全一致 |
| SASB 產業 | M0 (初步) → M1 (確認) | M2-M4 | 一經確認不可變更 |
| 員工人數 | M0 | M1, M4 | 允許 ±5% 差異 |
| 年營收 | M0 | M1, M4 | 必須一致 (來源: 財報) |
| 重大議題 | M1 | M2-M4 | 優先序可調整，內容不變 |
| GHG 排放 | M1/M4 | M3 | 必須一致 |

### 3.2 術語一致性

```yaml
時間範疇定義:
  short: "0-2 年" 或 "短期"
  medium: "2-5 年" 或 "中期"
  long: "5-10+ 年" 或 "長期"

風險類別:
  transition-risk: "轉型風險"
  physical-risk: "實體風險"
  opportunity: "機會"

重大性分級:
  high: "高" 或 "重大"
  medium: "中" 或 "中等"
  low: "低" 或 "輕微"
```

### 3.3 格式一致性

```yaml
數值格式:
  金額: 使用千分位逗號 (e.g., 1,234,567)
  百分比: 保留一位小數 (e.g., 45.2%)
  GHG: 保留整數 (e.g., 12,345 tCO2e)

日期格式:
  報告年度: YYYY
  具體日期: YYYY-MM-DD
  期間: YYYY-YYYY
```

---

## 四、Orchestrator 協調邏輯

### 4.1 模組執行順序

```typescript
interface ModuleExecutionPlan {
  stages: {
    stage: number;
    modules: string[];
    parallel: boolean;
    dependencies: string[];
  }[];
}

const executionPlan: ModuleExecutionPlan = {
  stages: [
    {
      stage: 1,
      modules: ['M0'],
      parallel: false,
      dependencies: []
    },
    {
      stage: 2,
      modules: ['M1'],
      parallel: false,
      dependencies: ['M0']
    },
    {
      stage: 3,
      modules: ['M2'],
      parallel: false,
      dependencies: ['M1']
    },
    {
      stage: 4,
      modules: ['M3'],
      parallel: false,
      dependencies: ['M2']
    },
    {
      stage: 5,
      modules: ['M4'],
      parallel: false,
      dependencies: ['M3']
    }
  ]
};
```

### 4.2 Context 傳遞機制

```typescript
interface OrchestratorContext {
  // 全域 Context
  global: {
    companyName: string;
    fiscalYear: number;
    currency: string;
    language: 'zh-TW' | 'en';
  };
  
  // 模組完成狀態
  moduleStatus: {
    [moduleId: string]: {
      completed: boolean;
      completedAt?: string;
      dataVersion: number;
    };
  };
  
  // Handover 資料
  handoverData: {
    m0ToM1?: M0ToM1HandoverData;
    m1ToM2?: M1ToM2HandoverData;
    m2ToM3?: M2ToM3HandoverData;
    m3ToM4?: M3ToM4HandoverData;
  };
  
  // 用戶選擇記錄
  userSelections: {
    moduleId: string;
    stepId: string;
    selection: any;
    timestamp: string;
  }[];
}
```

### 4.3 錯誤處理

```typescript
interface OrchestratorErrorHandling {
  errorTypes: {
    // 資料缺失
    dataMissing: {
      action: 'prompt-user' | 'use-default' | 'skip';
      fallback?: any;
    };
    
    // AI 生成失敗
    aiGenerationFailed: {
      action: 'retry' | 'fallback' | 'manual';
      maxRetries: number;
    };
    
    // 跨模組一致性錯誤
    consistencyError: {
      action: 'alert-user' | 'auto-correct' | 'block';
      severity: 'critical' | 'warning' | 'info';
    };
  };
}
```

---

## 五、Agent 間通訊協議 (A2A)

### 5.1 訊息格式

```typescript
interface A2AMessage {
  // 訊息識別
  id: string;
  timestamp: string;
  
  // 來源與目標
  from: {
    moduleId: string;
    agentId: string;
  };
  to: {
    moduleId: string;
    agentId: string;
  };
  
  // 訊息類型
  type: 'request' | 'response' | 'notification' | 'error';
  
  // 訊息內容
  payload: {
    action: string;
    data: any;
    context?: any;
  };
  
  // 追溯資訊
  trace: {
    correlationId: string;
    parentMessageId?: string;
  };
}
```

### 5.2 常見通訊模式

```yaml
Request-Response:
  description: Agent A 請求 Agent B 處理，等待回應
  example:
    - GovernanceAgent 請求 ConsultantAgent 提供風險清單
    - ConsultantAgent 回傳風險庫

Notification:
  description: Agent A 通知 Agent B 狀態變更，不等待回應
  example:
    - ProfileRefinerAgent 通知下游模組資料已更新

Chain:
  description: 資料沿流程線性傳遞
  example:
    - M0 → M1 → M2 → M3 → M4 的 Handover
```

---

## 六、品質保證機制

### 6.1 模組間驗證點

| 驗證點 | 觸發時機 | 驗證內容 | 處理方式 |
|--------|----------|----------|----------|
| M0 → M1 | M0 完成時 | 必要欄位完整性 | 缺失則阻止進入 M1 |
| M1 → M2 | M1 完成時 | 重大議題確認 | 未確認則警告 |
| M2 → M3 | M2 完成時 | 治理揭露品質 | 品質不足則建議 |
| M3 → M4 | M3 完成時 | 風險-資產映射 | 未映射則阻止量化 |

### 6.2 端到端一致性檢查

```typescript
interface E2EConsistencyCheck {
  checks: {
    // 公司資訊一致性
    companyInfoConsistent: boolean;
    
    // 數據一致性
    numericalDataConsistent: boolean;
    
    // 時間範疇一致性
    timeHorizonConsistent: boolean;
    
    // 風險-策略-指標連貫性
    riskStrategyMetricCoherent: boolean;
    
    // 報告間交叉引用完整
    crossReferenceComplete: boolean;
  };
  
  issues: {
    severity: 'critical' | 'warning' | 'info';
    location: string;
    description: string;
    recommendation: string;
  }[];
  
  overallQuality: number;
}
```

---

## 七、規格文檔索引

| 模組 | 文檔名稱 | Agent 數量 |
|------|----------|-----------|
| M0 + M1 | `M0_M1_AGENTS_COMPLETE.md` | 18 |
| M2 | `M2_S1_AGENTS_COMPLETE.md` | 9 |
| M3 | `TCFD_AGENTS_COMPLETE.md` | 14 |
| M4 | `S2_AGENTS_COMPLETE.md` | 12 |
| 整合 | `CROSS_MODULE_INTEGRATION.md` (本文) | 2 (全域) |

**總計: 55 Agents**

---

*文檔版本: 2.0.0 | 最後更新: 2025-12-24*
