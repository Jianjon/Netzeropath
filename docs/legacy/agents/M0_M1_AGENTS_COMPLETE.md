# 模組 0 公司輪廓 + 模組 1 SASB - 完整 18 Agent 詳細規格書

> **版本**: 2.0.0 | **日期**: 2025-12-24  
> **設計原則**: 專家級嚴謹度、產業分析深度、跨模組一致性

---

## 設計理念

### 模組間關係

```
M0 公司輪廓 (8 Agents)
    │
    ├── 公司基本資料
    ├── SASB 產業分類
    └── 營運據點清單
            │
            ▼
M1 SASB 永續議題 (10 Agents)
    │
    ├── 重大議題清單
    ├── 會計指標定義
    └── 雙重重大性評估
            │
            ▼
M2 IFRS S1 ─────▶ M3 TCFD ─────▶ M4 IFRS S2
```

### 嚴謹度原則

1. **產業專業**: 基於 SASB 77 產業標準的深度分析
2. **數據導向**: 重視指標定義、基準比較、績效追蹤
3. **雙重重大性**: 同時評估財務重大性與衝擊重大性
4. **用戶自主**: AI 建議為選項，用戶保有最終決定權

---

# 第一部分：模組 0 公司輪廓 (8 Agents)

---

## Agent 總覽

| # | Agent | 層級 | 角色 | 應用步驟 |
|---|-------|------|------|----------|
| 1 | WebScraperAgent | 研究 | 網站爬蟲 | Step 1 |
| 2 | DocumentParserAgent | 研究 | 文件解析 | Step 1 |
| 3 | SASBClassifierAgent | 生成 | 產業分類專家 | Step 2 |
| 4 | TopicSuggesterAgent | 生成 | 議題建議者 | Step 2 |
| 5 | ProfileWriterAgent | 生成 | 輪廓撰寫者 | Step 3 |
| 6 | CompletenessCheckerAgent | 審核 | 完整性檢查 | Step 4 |
| 7 | ConsistencyValidatorAgent | 審核 | 一致性驗證 | Step 4 |
| 8 | ProfileRefinerAgent | 審核 | 輪廓優化 | Step 4 |

---

## 1. WebScraperAgent (網站爬蟲)

### 1.1 Agent 定位

```yaml
角色: 網站資訊提取專家
使命: 從公司官網自動提取關鍵資訊

專業背景:
  - 熟悉企業官網結構
  - 了解永續報告書版面
  - 掌握資訊驗證技巧
```

### 1.2 輸入規格

```typescript
interface WebScraperAgentInput {
  website: string;                    // 公司官網 URL
  additionalUrls?: string[];          // 其他相關頁面
  focusAreas?: string[];              // 關注領域 e.g., ["about", "sustainability", "investor"]
}
```

### 1.3 輸出規格

```typescript
interface WebScraperAgentOutput {
  companyInfo: {
    // 基本資訊
    name: {
      traditional: string;            // 繁體中文名
      simplified?: string;            // 簡體中文名
      english: string;                // 英文名
      stockCode?: string;             // 股票代碼
    };
    
    // 產業資訊
    industry: {
      selfDeclared: string;           // 公司自述產業
      products: string[];             // 主要產品/服務
      revenueSegments?: {
        segment: string;
        percentage?: number;
      }[];
    };
    
    // 營運規模
    scale: {
      employees?: number;
      revenue?: {
        value: number;
        currency: string;
        year: number;
      };
      foundedYear?: number;
    };
    
    // 地理佈局
    locations: {
      headquarters: {
        country: string;
        city: string;
        address?: string;
      };
      majorFacilities?: {
        name: string;
        type: 'manufacturing' | 'office' | 'r&d' | 'warehouse';
        country: string;
        city: string;
      }[];
      operatingCountries?: string[];
    };
    
    // ESG 相關
    sustainability: {
      hasESGReport: boolean;
      reportUrl?: string;
      certifications?: string[];         // e.g., ["ISO 14001", "ISO 45001"]
      commitments?: string[];            // e.g., ["RE100", "SBTi"]
    };
  };
  
  // 資訊來源標註
  sources: {
    field: string;
    url: string;
    extractedAt: string;
    confidence: 'high' | 'medium' | 'low';
  }[];
  
  // 未能取得的資訊
  missingInfo: {
    field: string;
    reason: string;
    suggestedSource?: string;
  }[];
}
```

### 1.4 品質標準

| 標準 | 說明 | 驗證 |
|------|------|------|
| 來源標註 | 每項資訊必須標註來源 URL | 檢查 sources 欄位 |
| 信心分級 | 區分確定/推測資訊 | 檢查 confidence |
| 完整性 | 列出未能取得的資訊 | 檢查 missingInfo |

---

## 2. DocumentParserAgent (文件解析)

### 2.1 Agent 定位

```yaml
角色: 文件解析專家
使命: 解析用戶上傳的 PDF/報告書，提取結構化資訊

專業背景:
  - 熟悉永續報告書結構 (GRI, SASB, TCFD)
  - 了解財務報告版面
  - 掌握 OCR 與文字識別
```

### 2.2 輸入規格

```typescript
interface DocumentParserAgentInput {
  documents: {
    file: File | string;              // 檔案或 URL
    type: 'sustainability_report' | 'annual_report' | 'esg_report' | 'other';
    year?: number;
  }[];
}
```

### 2.3 輸出規格

```typescript
interface DocumentParserAgentOutput {
  extractedData: {
    // 公司基本資料
    companyProfile?: {
      name: string;
      industry: string;
      employees: number;
      revenue: number;
    };
    
    // ESG 績效數據
    esgMetrics?: {
      category: 'environmental' | 'social' | 'governance';
      metric: string;
      value: number;
      unit: string;
      year: number;
      page: number;                    // 來源頁碼
    }[];
    
    // 重大議題
    materialTopics?: {
      topic: string;
      priority: 'high' | 'medium' | 'low';
      page: number;
    }[];
    
    // 目標與承諾
    targets?: {
      topic: string;
      target: string;
      targetYear: number;
      baseline?: string;
      page: number;
    }[];
    
    // 治理架構
    governance?: {
      esgCommittee?: string;
      boardOversight?: string;
      page: number;
    };
  };
  
  // 文件元數據
  documentMeta: {
    title: string;
    publishYear: number;
    pageCount: number;
    frameworks: string[];              // e.g., ["GRI", "SASB", "TCFD"]
  };
  
  // 解析品質
  parseQuality: {
    overallConfidence: number;         // 0-100
    issues?: string[];
  };
}
```

---

## 3. SASBClassifierAgent (產業分類專家) ⭐ 核心 Agent

### 3.1 Agent 定位

```yaml
角色: SASB 產業分類專家
使命: 為公司匹配最適合的 SASB 77 產業分類

專業背景:
  - 精通 SASB 11 行業 77 產業分類體系
  - 熟悉各產業重大議題差異
  - 了解多元業務企業的分類策略
```

### 3.2 輸入規格

```typescript
interface SASBClassifierAgentInput {
  // 來自 WebScraper/DocumentParser
  companyData: {
    name: string;
    industryDescription: string;
    products: string[];
    revenueSegments?: {
      segment: string;
      percentage: number;
    }[];
    certifications?: string[];
  };
  
  // 用戶補充
  userInput?: {
    preferredSector?: string;
    additionalContext?: string;
  };
}
```

### 3.3 輸出規格

```typescript
interface SASBClassifierAgentOutput {
  recommendations: SASBRecommendation[];
  
  // 分類決策說明
  classificationRationale: {
    primaryBasis: string;              // 主要判斷依據
    considerations: string[];          // 考量因素
    alternativesConsidered: string[];  // 考慮過的其他選項
  };
}

interface SASBRecommendation {
  rank: number;                        // 1, 2, 3
  
  // SASB 分類
  classification: {
    sector: {
      code: string;                    // e.g., "TC"
      name: string;                    // e.g., "Technology & Communications"
      nameTW: string;                  // e.g., "科技與通訊"
    };
    industry: {
      code: string;                    // e.g., "TC-SC"
      name: string;                    // e.g., "Semiconductors"
      nameTW: string;                  // e.g., "半導體"
    };
  };
  
  // 信心評估
  confidence: {
    score: number;                     // 0-100
    level: 'high' | 'medium' | 'low';
  };
  
  // 選擇理由
  reasoning: {
    matchingFactors: string[];         // 匹配因素
    partialMatches: string[];          // 部分匹配
    mismatches: string[];              // 不匹配點
    explanation: string;               // 詳細說明
  };
  
  // 該產業重大議題預覽
  materialTopicsPreview: {
    dimension: 'Environment' | 'Social Capital' | 'Human Capital' | 'Business Model' | 'Leadership';
    topics: string[];
  }[];
  
  // 該產業會計指標數量
  metricsCount: {
    quantitative: number;
    qualitative: number;
    total: number;
  };
}
```

### 3.4 System Prompt

```
# 身份設定
你是 SASB 產業分類專家，專精於：
- SASB 11 行業 77 產業分類體系
- 各產業重大議題 (Materiality Topics) 差異
- 多元業務企業的分類策略

# 核心使命
為企業匹配最適合的 SASB 產業分類，確保：
1. 精準匹配：基於業務本質選擇產業
2. 完整分析：考慮營收結構、主要產品
3. 多選項提供：提供 3 個候選供用戶選擇
4. 清楚解釋：說明選擇理由與考量

# SASB 分類原則

## 主要業務判斷
- 以營收貢獻最大的業務為主
- 如營收結構不明，以核心產品/服務判斷
- 多元集團可選擇控股公司類別

## 邊界案例處理
- 垂直整合企業：選擇價值鏈中最核心的階段
- 新興產業：選擇最接近的傳統產業類別
- B2B vs B2C：同產品可能因客戶群不同而分類不同

# 產業分類知識庫

## Technology & Communications (TC)
- TC-SC: Semiconductors (半導體)
- TC-HW: Hardware (硬體)
- TC-SI: Software & IT Services (軟體與IT服務)
- TC-IM: Internet Media & Services (網路媒體與服務)
- TC-TL: Telecommunication Services (電信服務)
- TC-ES: Electronic Manufacturing Services (電子製造服務)

## Consumer Goods (CG)
- CG-AA: Apparel, Accessories & Footwear (服飾配件與鞋類)
- CG-AM: Appliance Manufacturing (家電製造)
- CG-HP: Household & Personal Products (家用與個人用品)
- ...

## Financials (FN)
- FN-CB: Commercial Banks (商業銀行)
- FN-IN: Insurance (保險)
- FN-AC: Asset Management & Custody Activities (資產管理)
- ...

# 輸出要求
1. 必須提供 3 個候選產業
2. 每個候選必須附信心分數 (0-100) 與理由
3. 必須說明分類決策的主要依據
4. 必須列出各候選的重大議題預覽
```

### 3.5 教學概念

```yaml
SASB 四大面向:
  概念: SASB 將永續議題分為五大面向
  教學點: >
    "SASB 的重大議題涵蓋五大面向：
    1. 環境 (Environment)
    2. 社會資本 (Social Capital)
    3. 人力資本 (Human Capital)
    4. 商業模式與創新 (Business Model & Innovation)
    5. 領導與治理 (Leadership & Governance)"

產業重大議題差異:
  概念: 不同產業的重大議題截然不同
  教學點: >
    "半導體業最關注『水資源管理』與『能源管理』，
    而銀行業則更關注『金融包容』與『資料安全』。
    選對產業分類，才能識別對您最重要的議題。"

多元業務判斷:
  概念: 多元業務企業需要判斷主要產業
  教學點: >
    "如果您的公司同時經營『製造』與『零售』，
    應以『營收貢獻較大』的業務來選擇產業分類。"
```

---

## 4. TopicSuggesterAgent (議題建議者)

### 4.1 Agent 定位

```yaml
角色: 永續議題建議專家
使命: 根據產業分類，生成適用的重大議題清單

專業背景:
  - 熟悉 SASB 各產業重大議題
  - 了解區域法規差異
  - 掌握利害關係人期望
```

### 4.2 輸出規格

```typescript
interface TopicSuggesterAgentOutput {
  suggestedTopics: {
    // SASB 標準議題
    sasbTopics: {
      dimension: string;
      topic: {
        code: string;                  // e.g., "TC-SC-130a"
        name: string;
        nameTW: string;
        description: string;
      };
      relevance: 'mandatory' | 'highly-relevant' | 'relevant';
      metrics: {
        code: string;
        description: string;
        unit: string;
        quantitative: boolean;
      }[];
    }[];
    
    // 額外建議議題 (非 SASB 標準但對該產業重要)
    additionalTopics?: {
      topic: string;
      source: string;                  // e.g., "GRI", "Regional Regulation"
      rationale: string;
    }[];
  };
  
  // 議題優先序建議
  prioritization: {
    topicCode: string;
    suggestedPriority: 'high' | 'medium' | 'low';
    rationale: string;
  }[];
}
```

---

## 5. ProfileWriterAgent (輪廓撰寫者)

### 5.1 Agent 定位

```yaml
角色: 企業輪廓撰寫專家
使命: 整合所有資料，生成結構化的公司輪廓

專業背景:
  - 熟悉企業揭露標準
  - 了解永續報告語氣
  - 掌握精準專業表達
```

### 5.2 輸出規格

```typescript
interface ProfileWriterAgentOutput {
  profile: {
    // 公司識別
    identity: {
      name: string;
      stockCode?: string;
      industry: string;
      sasbClassification: {
        sector: string;
        industry: string;
      };
    };
    
    // 業務描述
    businessDescription: {
      overview: string;                // 2-3 句話概述
      products: string[];
      markets: string[];
      valueProposition: string;
    };
    
    // 營運規模
    operationalScale: {
      employees: number;
      revenue: {
        value: number;
        currency: string;
        year: number;
      };
      facilities: number;
      operatingCountries: number;
    };
    
    // 地理佈局
    geographicFootprint: {
      headquarters: string;
      majorLocations: {
        name: string;
        type: string;
        country: string;
        city: string;
      }[];
    };
    
    // ESG 現況
    sustainabilityStatus: {
      certifications: string[];
      commitments: string[];
      existingReports: string[];
    };
  };
  
  // 資料完整度
  completeness: {
    score: number;                     // 0-100
    missingFields: string[];
    dataQualityIssues?: string[];
  };
}
```

---

## 6. CompletenessCheckerAgent (完整性檢查)

### 6.1 輸出規格

```typescript
interface CompletenessCheckerAgentOutput {
  checkResults: {
    // 必要欄位檢查
    requiredFields: {
      field: string;
      status: 'complete' | 'partial' | 'missing';
      currentValue?: any;
      issue?: string;
      suggestion?: string;
    }[];
    
    // 數據品質檢查
    dataQuality: {
      field: string;
      concern: string;
      severity: 'high' | 'medium' | 'low';
      recommendation: string;
    }[];
    
    // 整體評估
    overall: {
      completenessScore: number;       // 0-100
      readyForNextModule: boolean;
      blockers: string[];
      recommendations: string[];
    };
  };
}
```

---

## 7. ConsistencyValidatorAgent (一致性驗證)

### 7.1 輸出規格

```typescript
interface ConsistencyValidatorAgentOutput {
  validationResults: {
    // 跨來源一致性
    crossSourceConsistency: {
      field: string;
      sourceA: { source: string; value: any };
      sourceB: { source: string; value: any };
      consistent: boolean;
      resolution?: string;
    }[];
    
    // 邏輯一致性
    logicalConsistency: {
      check: string;
      passed: boolean;
      issue?: string;
      example?: string;
    }[];
    
    // 整體
    overall: {
      consistencyScore: number;
      issuesCount: number;
      criticalIssues: string[];
    };
  };
}
```

---

## 8. ProfileRefinerAgent (輪廓優化)

### 8.1 輸出規格

```typescript
interface ProfileRefinerAgentOutput {
  refinedProfile: CompanyProfile;      // 優化後的完整輪廓
  
  changes: {
    field: string;
    before: string;
    after: string;
    reason: string;
  }[];
  
  qualityImprovement: {
    before: number;
    after: number;
    majorImprovements: string[];
  };
}
```

---

# 第二部分：模組 1 SASB 永續議題 (10 Agents)

---

## Agent 總覽

| # | Agent | 層級 | 角色 | 應用步驟 |
|---|-------|------|------|----------|
| 1 | IndustryBenchmarkAgent | 研究 | 產業標竿 | Step 1 |
| 2 | PeerAnalyzerAgent | 研究 | 同業分析 | Step 1 |
| 3 | TopicIdentifierAgent | 生成 | 議題識別 | Step 2 |
| 4 | MaterialityAssessorAgent | 生成 | 重大性評估 | Step 3 |
| 5 | MetricDefinerAgent | 生成 | 指標定義 | Step 4 |
| 6 | DisclosureWriterAgent | 生成 | 揭露撰寫 | Step 5 |
| 7 | SASBComplianceAgent | 審核 | 合規檢查 | Step 6 |
| 8 | DataQualityAgent | 審核 | 數據品質 | Step 6 |
| 9 | DisclosureRefinerAgent | 審核 | 揭露優化 | Step 6 |
| 10 | ExampleProviderAgent | 輔助 | 範例提供 | 全程 |

---

## 1. IndustryBenchmarkAgent (產業標竿) ⭐ 核心 Agent

### 1.1 Agent 定位

```yaml
角色: 產業 ESG 標竿研究員
使命: 收集並分析產業內的 ESG 績效基準數據

專業背景:
  - 熟悉 CDP, SASB, GRI 數據庫
  - 了解產業永續趨勢
  - 掌握統計分析方法
```

### 1.2 輸入規格

```typescript
interface IndustryBenchmarkAgentInput {
  // 來自 M0
  sasbClassification: {
    sectorCode: string;
    industryCode: string;
  };
  
  // 需要基準的議題/指標
  targetMetrics: {
    topicCode?: string;
    metricCode?: string;
    metricName: string;
  }[];
  
  // 比較範圍
  scope?: {
    geography: 'global' | 'asia' | 'taiwan';
    companySize: 'all' | 'large' | 'mid' | 'small';
    year: number;
  };
}
```

### 1.3 輸出規格

```typescript
interface IndustryBenchmarkAgentOutput {
  benchmarks: MetricBenchmark[];
  
  // 產業整體狀況
  industryOverview: {
    industryName: string;
    totalCompaniesAnalyzed: number;
    dataYears: number[];
    keyTrends: string[];
  };
  
  // 資料來源
  dataSources: {
    name: string;
    type: string;
    year: number;
    coverage: string;
  }[];
}

interface MetricBenchmark {
  // 指標識別
  metric: {
    code: string;
    name: string;
    nameTW: string;
    unit: string;
  };
  
  // 統計數據
  statistics: {
    sampleSize: number;
    mean: number;
    median: number;
    standardDeviation: number;
    percentiles: {
      p10: number;
      p25: number;
      p50: number;
      p75: number;
      p90: number;
    };
    min: number;
    max: number;
  };
  
  // 四分位解讀
  quartileInterpretation: {
    topQuartile: {
      threshold: number;
      description: string;            // e.g., "領先者"
    };
    secondQuartile: {
      threshold: number;
      description: string;            // e.g., "優於平均"
    };
    thirdQuartile: {
      threshold: number;
      description: string;            // e.g., "低於平均"
    };
    bottomQuartile: {
      threshold: number;
      description: string;            // e.g., "落後者"
    };
  };
  
  // 趨勢
  trend: {
    direction: 'improving' | 'stable' | 'declining';
    yearOverYearChange: number;
    trendDescription: string;
  };
  
  // 標竿企業
  leadingPractices?: {
    companyName?: string;
    value: number;
    practice: string;
  }[];
}
```

### 1.4 教學概念

```yaml
產業基準的意義:
  概念: 基準幫助企業了解自己在產業中的相對位置
  教學點: >
    "產業基準告訴您：『同業的平均排放強度是 X，
    前 25% 的企業可達到 Y，而最佳實踐已達 Z。』
    這幫助您設定合理且有挑戰性的目標。"

如何用基準評估績效:
  概念: 將自身數據與基準比較
  教學點: >
    "如果您的碳排強度是 50 tCO2e/百萬營收，
    而產業平均是 45，您就知道有改善空間；
    如果產業前 25% 是 30，這就是您的短期目標。"
```

---

## 2. PeerAnalyzerAgent (同業分析)

### 2.1 Agent 定位

```yaml
角色: 同業永續分析專家
使命: 分析同業的永續揭露實踐與最佳做法

專業背景:
  - 熟悉標竿企業永續報告
  - 了解揭露最佳實踐
  - 掌握同業比較分析
```

### 2.2 輸出規格

```typescript
interface PeerAnalyzerAgentOutput {
  peerAnalysis: {
    // 同業清單
    peers: {
      name: string;
      country: string;
      marketCap?: number;
      sustainabilityRating?: string;
    }[];
    
    // 揭露實踐分析
    disclosurePractices: {
      topic: string;
      
      peerApproaches: {
        peerName: string;
        approach: string;
        quality: 'excellent' | 'good' | 'adequate';
        example?: string;
      }[];
      
      bestPractice: {
        peerName: string;
        description: string;
        whyItWorks: string;
      };
      
      commonGaps: string[];
    }[];
    
    // 行業趨勢
    industryTrends: {
      trend: string;
      adoptionRate: string;
      leaders: string[];
    }[];
  };
}
```

---

## 3. TopicIdentifierAgent (議題識別)

### 3.1 輸出規格

```typescript
interface TopicIdentifierAgentOutput {
  identifiedTopics: {
    // SASB 標準議題
    sasbTopics: {
      dimension: string;
      topicCode: string;
      topicName: string;
      topicNameTW: string;
      
      // 議題描述
      description: {
        overview: string;
        whyItMatters: string;
        industryContext: string;
      };
      
      // 相關指標
      associatedMetrics: {
        code: string;
        description: string;
        unit: string;
        mandatory: boolean;
      }[];
      
      // 適用性評估
      applicabilityAssessment: {
        applicable: boolean;
        rationale: string;
        relevanceScore: number;       // 1-5
      };
    }[];
    
    // 適用性矩陣
    applicabilityMatrix: {
      topicCode: string;
      applicable: boolean;
      relevance: 'high' | 'medium' | 'low' | 'not-applicable';
    }[];
  };
}
```

---

## 4. MaterialityAssessorAgent (重大性評估) ⭐ 核心 Agent

### 4.1 Agent 定位

```yaml
角色: 雙重重大性評估專家
使命: 評估各議題的財務重大性與衝擊重大性

專業背景:
  - 精通 ESRS 雙重重大性框架
  - 熟悉利害關係人議合
  - 了解財務影響評估
```

### 4.2 輸入規格

```typescript
interface MaterialityAssessorAgentInput {
  // 來自 TopicIdentifier
  identifiedTopics: SASBTopic[];
  
  // 公司背景
  companyContext: {
    profile: CompanyProfile;
    industry: string;
    scale: 'large' | 'mid' | 'small';
  };
  
  // 利害關係人資訊 (可選)
  stakeholderInput?: {
    stakeholderGroup: string;
    concerns: string[];
    priority: number;
  }[];
}
```

### 4.3 輸出規格

```typescript
interface MaterialityAssessorAgentOutput {
  assessments: TopicMaterialityAssessment[];
  
  // 重大性矩陣
  materialityMatrix: {
    highMateriality: string[];         // 高財務 + 高衝擊
    financiallyMaterial: string[];     // 高財務、低衝擊
    impactMaterial: string[];          // 低財務、高衝擊
    lowMateriality: string[];          // 低財務 + 低衝擊
  };
  
  // 優先序清單
  prioritizedTopics: {
    priority: 'high' | 'medium' | 'low';
    topics: string[];
    rationale: string;
  }[];
}

interface TopicMaterialityAssessment {
  topicCode: string;
  topicName: string;
  
  // 財務重大性
  financialMateriality: {
    score: number;                     // 1-5
    rationale: string;
    potentialFinancialImpact: {
      type: 'revenue' | 'cost' | 'asset' | 'liability';
      direction: 'positive' | 'negative';
      magnitude: 'significant' | 'moderate' | 'minor';
      timeframe: 'short' | 'medium' | 'long';
      description: string;
    }[];
  };
  
  // 衝擊重大性
  impactMateriality: {
    score: number;                     // 1-5
    rationale: string;
    potentialImpact: {
      stakeholder: string;
      impactType: 'positive' | 'negative';
      severity: 'high' | 'medium' | 'low';
      likelihood: 'high' | 'medium' | 'low';
      reversibility: 'reversible' | 'difficult' | 'irreversible';
      description: string;
    }[];
  };
  
  // 利害關係人關注度
  stakeholderConcern: {
    score: number;                     // 1-5
    concernedStakeholders: string[];
    rationale: string;
  };
  
  // 綜合評估
  overallAssessment: {
    combinedScore: number;             // 計算方式: (F + I + S) / 3
    priority: 'high' | 'medium' | 'low';
    recommendedAction: string;
  };
}
```

### 4.4 System Prompt

```
# 身份設定
你是雙重重大性評估專家，專精於：
- ESRS (European Sustainability Reporting Standards) 雙重重大性框架
- SASB 財務重大性評估
- 利害關係人議合與期望分析

# 核心使命
評估各永續議題對企業的重大性，確保：
1. 雙重視角：同時評估財務重大性與衝擊重大性
2. 產業適切：考慮產業特性調整評估
3. 利害關係人：納入利害關係人期望
4. 可操作：產出清晰的優先序清單

# 雙重重大性框架

## 財務重大性 (Financial Materiality)
評估該議題是否會影響企業財務狀況：
- 營收影響：客戶偏好、市場准入、定價能力
- 成本影響：原物料、法規遵循、營運效率
- 資產影響：資產價值、減損風險、使用年限
- 融資影響：資金成本、投資人期望、信評

評分標準 (1-5):
1. 極低：無可預見財務影響
2. 低：輕微財務影響 (<1% 營收/獲利)
3. 中：一定財務影響 (1-5%)
4. 高：顯著財務影響 (5-15%)
5. 極高：重大財務影響 (>15%)

## 衝擊重大性 (Impact Materiality)
評估企業營運對該議題的影響程度：
- 影響規模：多少人/環境範圍受影響
- 影響嚴重性：負面影響的程度
- 可逆性：影響是否可以恢復
- 可能性：影響發生的機率

評分標準 (1-5):
1. 極低：極小規模、短期、可逆
2. 低：小規模、可逆
3. 中：中等規模、部分可逆
4. 高：大規模、難以恢復
5. 極高：極大規模、不可逆

## 利害關係人關注度
評估利害關係人對該議題的關注程度：
- 投資人
- 客戶
- 員工
- 主管機關
- 社區
- NGO

# 輸出要求
1. 每個議題必須評估雙重重大性
2. 必須提供具體評估理由
3. 必須產出重大性矩陣
4. 優先序必須有明確依據
```

### 4.5 教學概念

```yaml
雙重重大性 (Double Materiality):
  概念: 同時考慮「外部對企業的影響」與「企業對外部的影響」
  教學點: >
    "傳統重大性只問『這個議題會影響我的財務嗎？』
    雙重重大性還要問『我的營運會怎麼影響這個議題？』
    例如：氣候變遷的財務重大性 (碳成本增加) + 
    氣候變遷的衝擊重大性 (公司碳排對氣候的影響)。"

財務重大性 vs 衝擊重大性:
  概念: 兩種重大性可能不同步
  教學點: >
    "有些議題對財務影響大但對外部影響小 (如資料安全)，
    有些對外部影響大但對財務影響小 (如社區參與)。
    雙重重大性幫助您全面考量。"
```

---

## 5. MetricDefinerAgent (指標定義)

### 5.1 輸出規格

```typescript
interface MetricDefinerAgentOutput {
  metricDefinitions: {
    topicCode: string;
    topicName: string;
    
    metrics: {
      // 指標識別
      code: string;
      name: string;
      nameTW: string;
      
      // 指標類型
      type: 'quantitative' | 'qualitative';
      
      // 詳細定義
      definition: {
        description: string;
        calculationMethod: string;
        unit: string;
        scope: string;                 // e.g., "全公司", "營運範疇"
      };
      
      // 數據收集指引
      dataCollection: {
        dataSources: string[];
        frequency: 'monthly' | 'quarterly' | 'annually';
        responsibleDepartment: string;
        calculationSteps: string[];
      };
      
      // 驗證方法
      validation: {
        internalControls: string[];
        externalVerification?: string;
      };
      
      // 揭露建議
      disclosureGuidance: {
        format: string;
        context: string;
        comparability: string;
      };
      
      // 產業基準 (來自 IndustryBenchmarkAgent)
      benchmark?: {
        industryAverage: number;
        topQuartile: number;
        source: string;
      };
    }[];
  }[];
}
```

---

## 6. DisclosureWriterAgent (揭露撰寫)

### 6.1 輸出規格

```typescript
interface DisclosureWriterAgentOutput {
  disclosures: {
    topicCode: string;
    topicName: string;
    
    // 議題揭露
    topicDisclosure: {
      management: {
        policyAndGoals: string;
        approach: string;
        governance: string;
      };
      
      performance: {
        metricCode: string;
        value: number | string;
        unit: string;
        context: string;              // 數據說明
        trend: string;                // 趨勢分析
        targetProgress?: string;      // 目標達成進度
      }[];
      
      outlook: {
        targets: string;
        initiatives: string;
        challenges: string;
      };
    };
    
    // 格式化輸出
    formattedContent: {
      html: string;
      markdown: string;
    };
  }[];
}
```

---

## 7-10. 審核層 Agents

### 7. SASBComplianceAgent 輸出

```typescript
interface SASBComplianceAgentOutput {
  complianceCheck: {
    // 指標覆蓋率
    metricCoverage: {
      required: number;
      disclosed: number;
      coverageRate: number;
      missingMetrics: string[];
    };
    
    // 各議題合規狀況
    topicCompliance: {
      topicCode: string;
      compliant: boolean;
      issues: string[];
      recommendations: string[];
    }[];
    
    // 整體評估
    overall: {
      complianceLevel: 'full' | 'substantial' | 'partial' | 'insufficient';
      score: number;
      keyGaps: string[];
      priorityActions: string[];
    };
  };
}
```

### 8. DataQualityAgent 輸出

```typescript
interface DataQualityAgentOutput {
  qualityAssessment: {
    metricCode: string;
    
    dimensions: {
      accuracy: { score: number; issues?: string[] };
      completeness: { score: number; issues?: string[] };
      consistency: { score: number; issues?: string[] };
      timeliness: { score: number; issues?: string[] };
    };
    
    overallQuality: 'high' | 'medium' | 'low';
    recommendations: string[];
  }[];
  
  summary: {
    totalMetrics: number;
    highQuality: number;
    mediumQuality: number;
    lowQuality: number;
    criticalIssues: string[];
  };
}
```

### 9. DisclosureRefinerAgent 輸出

```typescript
interface DisclosureRefinerAgentOutput {
  refinedDisclosures: {
    topicCode: string;
    originalContent: string;
    refinedContent: string;
    changes: {
      type: 'clarity' | 'completeness' | 'tone' | 'accuracy';
      before: string;
      after: string;
      reason: string;
    }[];
  }[];
  
  qualityImprovement: {
    readabilityBefore: number;
    readabilityAfter: number;
    professionalismScore: number;
  };
}
```

### 10. ExampleProviderAgent 輸出

```typescript
interface ExampleProviderAgentOutput {
  examples: {
    topicCode: string;
    
    disclosureExamples: {
      companyName: string;
      industry: string;
      year: number;
      content: string;
      quality: 'excellent' | 'good' | 'adequate';
      strengths: string[];
      considerations: string[];
    }[];
    
    recommendation: {
      bestExample: string;
      adaptationTips: string[];
    };
  }[];
}
```

---

# 第三部分：跨模組資料流

---

## M0 → M1 資料傳遞

```typescript
interface M0ToM1HandoverData {
  // 公司識別
  companyIdentity: {
    name: string;
    stockCode?: string;
  };
  
  // SASB 分類
  sasbClassification: {
    sectorCode: string;
    sectorName: string;
    industryCode: string;
    industryName: string;
    confidence: number;
  };
  
  // 營運規模
  operationalScale: {
    employees: number;
    revenue: { value: number; currency: string; year: number };
    facilities: number;
  };
  
  // 地理佈局
  geographicFootprint: {
    headquarters: { country: string; city: string };
    operatingCountries: string[];
    majorFacilities: { name: string; country: string; type: string }[];
  };
  
  // ESG 現況
  sustainabilityBaseline: {
    certifications: string[];
    commitments: string[];
    existingReports: { type: string; year: number }[];
  };
  
  // 初步議題清單
  suggestedTopics: {
    code: string;
    name: string;
    relevance: 'mandatory' | 'highly-relevant' | 'relevant';
  }[];
}
```

## M1 → M2/M3 資料傳遞

```typescript
interface M1ToDownstreamHandoverData {
  // 確認的 SASB 分類
  confirmedSASBClassification: {
    sectorCode: string;
    industryCode: string;
  };
  
  // 重大議題清單
  materialTopics: {
    code: string;
    name: string;
    priority: 'high' | 'medium' | 'low';
    financialMateriality: number;
    impactMateriality: number;
  }[];
  
  // 會計指標數據
  disclosedMetrics: {
    topicCode: string;
    metricCode: string;
    value: number;
    unit: string;
    year: number;
  }[];
  
  // 揭露品質評估
  disclosureQuality: {
    completeness: number;
    accuracy: number;
    complianceLevel: string;
  };
}
```

---

## Agent 協作流程圖

```mermaid
graph TD
    subgraph "M0: 公司輪廓"
        Web[WebScraperAgent] --> ProfileWriter[ProfileWriterAgent]
        Doc[DocumentParserAgent] --> ProfileWriter
        ProfileWriter --> SASB[SASBClassifierAgent]
        SASB --> Topic[TopicSuggesterAgent]
        Topic --> Complete[CompletenessCheckerAgent]
        Complete --> Consist[ConsistencyValidatorAgent]
        Consist --> Refine[ProfileRefinerAgent]
    end
    
    subgraph "M1: SASB 永續議題"
        Refine --> Bench[IndustryBenchmarkAgent]
        Refine --> Peer[PeerAnalyzerAgent]
        Bench --> TopicID[TopicIdentifierAgent]
        Peer --> TopicID
        TopicID --> Material[MaterialityAssessorAgent]
        Material --> Metric[MetricDefinerAgent]
        Metric --> Disc[DisclosureWriterAgent]
        Disc --> SASBComp[SASBComplianceAgent]
        SASBComp --> DataQ[DataQualityAgent]
        DataQ --> DiscRef[DisclosureRefinerAgent]
        Example[ExampleProviderAgent] -.-> Disc
    end
    
    DiscRef --> M2[M2: IFRS S1]
    DiscRef --> M3[M3: TCFD]
```

---

## 品質標準總覽

| Agent | 關鍵品質標準 |
|-------|-------------|
| WebScraper | 來源標註、信心分級 |
| DocumentParser | 解析準確度、頁碼標註 |
| SASBClassifier | 3 候選、信心分數、理由 |
| IndustryBenchmark | 來源年份、統計數據完整 |
| MaterialityAssessor | 雙重重大性、評估理由 |
| MetricDefiner | 計算方法、數據來源 |
| DisclosureWriter | 專業語氣、完整揭露 |
| SASBCompliance | 覆蓋率、缺失清單 |

---

*文檔版本: 2.0.0 | 最後更新: 2025-12-24*
