# 模組 4: IFRS S2 氣候財務揭露 - 完整需求規格

> **版本**: 1.0.0 | **日期**: 2025-12-24

---

## 模組概述

### 目的
將 TCFD 定性分析轉化為符合 IFRS S2 標準的財務量化揭露，提供可審計的財務數據。

### 依賴
- 模組 0: 公司輪廓 (必要)
- 模組 3: TCFD 數據 (必要)

### 產出
- IFRS S2 財務量化報告
- 財務影響數據 (分期/分情境)
- 策略成本效益分析
- 價值鏈影響分析
- 財務報表整合建議

---

## 報告產出規格

### IFRS S2 報告結構

```
IFRS S2 氣候相關財務揭露報告
│
├── 1. 摘要
│   ├── 氣候風險財務影響總覽
│   └── 關鍵發現
│
├── 2. 財務影響量化
│   ├── 2.1 風險影響評估
│   │   ├── 當期影響 (Current Year)
│   │   ├── 短期影響 (1-3 年)
│   │   ├── 中期影響 (3-10 年)
│   │   └── 長期影響 (10-30 年)
│   ├── 2.2 情境分析
│   │   ├── 樂觀情境
│   │   ├── 基準情境
│   │   └── 悲觀情境
│   └── 2.3 受影響資產估價
│
├── 3. 策略成本效益分析
│   ├── 3.1 策略投資成本
│   │   ├── 一次性成本
│   │   └── 年度營運成本
│   ├── 3.2 減緩效益評估
│   └── 3.3 ROI 分析
│
├── 4. 淨影響計算
│   ├── 4.1 策略前影響
│   ├── 4.2 策略後影響
│   └── 4.3 避免損失金額
│
├── 5. 價值鏈影響
│   ├── 5.1 上游影響
│   │   ├── 供應鏈中斷風險
│   │   ├── 原料成本波動
│   │   └── 集中度風險
│   └── 5.2 下游影響
│       ├── 市場需求變化
│       ├── 產品競爭力
│       └── 配送成本
│
├── 6. 財務報表整合
│   ├── 6.1 資產負債表影響
│   ├── 6.2 損益表影響
│   └── 6.3 現金流量表影響
│
└── 7. 假設說明與不確定性分析
    ├── 7.1 關鍵假設
    ├── 7.2 不確定性來源
    └── 7.3 敏感度分析
```

---

## 流程設計 (7 Steps)

### 流程總覽

```mermaid
graph LR
    S1[Step 1<br/>導入 TCFD] --> S2[Step 2<br/>資產財務數據]
    S2 --> S3[Step 3<br/>財務影響量化]
    S3 --> S4[Step 4<br/>策略成本估算]
    S4 --> S5[Step 5<br/>淨影響計算]
    S5 --> S6[Step 6<br/>價值鏈分析]
    S6 --> S7[Step 7<br/>報告生成]
```

---

### Step 1: 導入 TCFD 數據

#### 目的
從 TCFD 模組導入風險資料與資產映射

#### 輸入

**自動導入 (從 TCFD 模組)：**
| 欄位 | 說明 |
|------|------|
| profile | 公司輪廓 |
| significantItems | 高優先級風險/機會 |
| riskAssetMappings | 風險-資產對應 |
| strategies | 應對策略 |

**用戶選擇：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| selectedRisks | multi-select | 選擇要進行財務量化的風險 |

#### 輸出
```typescript
{
  tcfdImport: {
    profile: CompanyProfile;
    significantItems: SignificantItem[];
    riskAssetMappings: RiskAssetMapping[];
    strategies: Strategy[];
    importTimestamp: Date;
  };
  selectedRisksForQuantification: string[];  // risk IDs
}
```

#### A2UI 訊息
| 類型 | 內容 |
|------|------|
| `progress` | 「正在導入 TCFD 數據...」 |
| `complete` | 「已導入 X 項風險、Y 個資產映射」 |

---

### Step 2: 資產財務數據收集

#### 目的
收集受影響資產的具體財務數據

#### 輸入

**AI 分析輸入：**
- 資產名稱、類型
- 受影響風險清單
- 產業別

**AI 生成的動態表單欄位：**
| 欄位類型 | 範例 | 優先級 |
|----------|------|--------|
| 每日營收 | 工廠每日平均營收 | High |
| 資產價值 | 設備帳面價值 | High |
| 保險覆蓋 | 財產險額度 | Medium |
| 替代成本 | 設備重置成本 | Medium |
| 營運成本 | 年度營運費用 | Low |

**用戶輸入：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| dynamicData | Record<string, number> | 依 AI 生成欄位填入 |

#### 輸出
```typescript
{
  assetFinancialData: {
    [assetName: string]: {
      assetName: string;
      assetType: 'Facility' | 'Product' | 'Supplier';
      requirements: FinancialDataField[];
      rationale: string;
      dynamicData: Record<string, number>;
    };
  };
}

interface FinancialDataField {
  key: string;
  label: string;
  unit: string;
  description: string;
  suggestion: number;
  priority: 'High' | 'Medium' | 'Low';
}
```

#### AI 功能
- **需求分析**: 根據資產類型與風險，分析需要收集的財務欄位
- **建議值**: 每個欄位提供 AI 建議的合理數值
- **一鍵套用**: 用戶可一鍵套用所有 AI 建議值

---

### Step 3: 財務影響量化

#### 目的
計算每個風險的具體財務衝擊

#### 輸入
- 選定的風險清單
- 資產財務數據 (Step 2)

#### AI 計算輸出

**分期影響：**
| 期間 | 年份 | 說明 |
|------|------|------|
| 當期 | 今年 | 立即發生的影響 |
| 短期 | 1-3 年 | 短期累積影響 |
| 中期 | 3-10 年 | 中期年度影響 |
| 長期 | 10-30 年 | 長期年度影響 |

**情境影響：**
| 情境 | 說明 |
|------|------|
| 樂觀 | 最佳情況 |
| 基準 | 最可能情況 |
| 悲觀 | 最壞情況 |

#### 輸出
```typescript
{
  financialImpacts: {
    [riskId: string]: {
      impact: {
        current: number;
        short: number;
        medium: number;
        long: number;
      };
      scenarios: {
        optimistic: number;
        baseline: number;
        pessimistic: number;
      };
      assumptions: string[];
      calculationLogic: {
        formula: string;
        variables: {
          name: string;
          value: number;
          source: string;
        }[];
        notes?: string;
      };
      rationale: string;
    };
  };
}
```

#### AI 功能
- **影響計算**: 根據彙總的資產數據計算財務衝擊
- **計算透明化**: 顯示計算公式、變數與假設
- **互動式驗證**: 用戶修改後，AI 驗證合理性

---

### Step 4: 策略成本估算

#### 目的
估算應對策略的投入成本與減緩效益

#### 輸入

**AI 策略建議：**
| 欄位 | 說明 |
|------|------|
| strategyType | 策略類型 |
| strategyName | 策略名稱 |
| oneTimeCost | 一次性成本 (萬元) |
| annualCost | 年度成本 (萬元) |
| implementationPeriod | 實施期間 (月) |
| expectedBenefit | 預期效益描述 |

**用戶設定：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| mitigationPercentage | slider (0-100) | 減緩比例 |
| benefitDescription | text | 效益說明 |

#### 策略類型
| 類型 | 說明 |
|------|------|
| Relocation | 遷移至低風險區域 |
| SupplierChange | 更換供應商 |
| NewProduct | 開發新產品 |
| Insurance | 購買保險 |
| Equipment | 設備升級 |
| Training | 員工培訓 |
| BackupPower | 備用電力系統 |
| Other | 其他 |

#### 輸出
```typescript
{
  strategyCosts: {
    [riskId: string]: StrategyCost[];
  };
}

interface StrategyCost {
  id: string;
  strategyType: string;
  strategyName: string;
  oneTimeCost: number;
  annualCost: number;
  implementationPeriod: number;
  expectedBenefit: string;
  mitigationPercentage: number;
  aiValidation?: {
    isValid: boolean;
    feedback: string;
  };
}
```

#### AI 功能
- **策略建議**: 針對每個風險建議 2-3 種策略
- **成本估算**: 估算一次性與年度成本
- **驗證**: 驗證策略成本與減緩效果的合理性

---

### Step 5: 淨影響計算

#### 目的
計算策略實施前後的淨財務影響

#### 計算邏輯

```
淨影響 = 原始影響 × (1 - 減緩比例)
避免損失 = 原始影響 - 淨影響
ROI = (避免損失 - 策略總成本) / 策略總成本 × 100%
```

#### 輸入
- 財務影響數據 (Step 3)
- 策略成本數據 (Step 4)

#### 輸出
```typescript
{
  netImpacts: NetImpactCalculation[];
}

interface NetImpactCalculation {
  riskId: string;
  riskText: string;
  originalImpact: {
    current: number;
    short: number;
    medium: number;
    long: number;
    baseline: number;  // 情境基準
  };
  strategyCost: {
    totalOneTime: number;
    totalAnnual: number;
    totalMitigationPercentage: number;
  };
  netImpact: {
    current: number;
    short: number;
    medium: number;
    long: number;
    baseline: number;
  };
  avoidedLoss: number;
  roi: number;
}
```

---

### Step 6: 價值鏈影響分析

#### 目的
分析上游與下游價值鏈的氣候風險影響

#### 輸入
- 選定的風險清單
- 產業別

#### AI 分析輸出

**上游影響：**
| 階段 | 影響類型 | 範例 |
|------|----------|------|
| 原料供應 | 供應中斷 | 缺水導致農產品短缺 |
| 運輸 | 成本增加 | 極端天氣增加運輸成本 |
| 供應商 | 集中度風險 | 關鍵供應商位於高風險區 |

**下游影響：**
| 階段 | 影響類型 | 範例 |
|------|----------|------|
| 市場需求 | 需求變化 | 消費者偏好低碳產品 |
| 配送 | 成本影響 | 配送路線受氣候影響 |
| 客戶 | 競爭力 | 產品碳足跡影響銷售 |

#### 輸出
```typescript
{
  valueChainAnalysis: {
    upstreamImpacts: ValueChainImpact[];
    downstreamImpacts: ValueChainImpact[];
    recommendations: string[];
  };
}

interface ValueChainImpact {
  stage: string;
  impact: string;
  severity: 'High' | 'Medium' | 'Low';
  financialEstimate?: number;
}
```

#### AI 功能
- **價值鏈分析**: 識別上下游影響
- **嚴重程度評估**: 評估各階段影響程度
- **建議**: 提供風險管理建議

---

### Step 7: IFRS S2 報告生成

#### 目的
生成符合 IFRS S2 準則的財務揭露報告

#### 輸入
- Step 1-6 所有數據

#### 報告章節
1. 摘要
2. 財務影響量化
3. 策略成本效益分析
4. 淨影響計算
5. 價值鏈影響
6. 財務報表整合
7. 假設與不確定性

#### 財務報表整合

**資產負債表影響：**
| 項目 | 影響類型 |
|------|----------|
| 固定資產 | 減損準備增加 |
| 存貨 | 滯銷風險 |
| 負債 | 環境修復負債 |

**損益表影響：**
| 項目 | 影響類型 |
|------|----------|
| 營收 | 碳關稅影響 |
| 成本 | 碳成本增加 |
| 減損損失 | 資產減損 |

**現金流量表影響：**
| 項目 | 影響類型 |
|------|----------|
| 營運活動 | 營運成本變化 |
| 投資活動 | 低碳設備投資 |
| 融資活動 | 綠色融資機會 |

#### 輸出
```typescript
{
  report: {
    summary: string;
    financialImpacts: string;
    strategyCostBenefit: string;
    netImpacts: string;
    valueChain: string;
    financialStatements: string;
    assumptions: string;
  };
  format: 'html' | 'markdown';
}
```

#### AI 功能
- **報告整合**: 整合所有量化數據
- **財報建議**: 建議財務報表揭露方式
- **假設說明**: 列出關鍵假設與不確定性

---

## Agent 設計

### Agent 清單 (5 個)

| Agent | 職責 | 應用步驟 |
|-------|------|----------|
| ConsultantAgent | 全程引導 | 全程 |
| FinancialImpactAgent | 財務需求分析、影響計算 | Step 2, 3 |
| StrategyCostAgent | 策略成本估算 | Step 4 |
| ValueChainAgent | 價值鏈影響分析 | Step 6 |
| ReportGeneratorAgent | 報告生成 | Step 7 |

---

## 驗收條件

### 功能驗收
- [ ] 7 步驟流程完整可執行
- [ ] 動態表單正確生成
- [ ] 財務計算透明且可追溯
- [ ] ROI 計算準確
- [ ] 報告符合 IFRS S2 格式

### 資料驗收
- [ ] 計算公式可審計
- [ ] 假設可編輯與調整
- [ ] 報告可匯出 (HTML/PDF)

---

*文檔版本: 1.0.0 | 最後更新: 2025-12-24*
