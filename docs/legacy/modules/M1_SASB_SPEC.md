# 模組 1: SASB 永續議題 - 完整需求規格

> **版本**: 1.0.0 | **日期**: 2025-12-24

---

## 模組概述

### 目的
根據 SASB (Sustainability Accounting Standards Board) 產業分類，識別並揭露該產業的重大永續議題與會計指標。

### 依賴
- 模組 0: 公司輪廓 (必要) - 提供 SASB 產業分類

### 產出
- SASB 產業議題對照表
- 各議題揭露內容草稿
- 會計指標數據表
- 導出至 IFRS S1 模組

---

## 報告產出規格

### SASB 揭露報告結構

```
SASB 永續揭露報告
│
├── 1. 產業概況
│   ├── SASB 產業分類
│   ├── 分類依據
│   └── 產業特性說明
│
├── 2. 重大性評估
│   ├── 評估方法
│   ├── 利害關係人參與
│   └── 重大議題矩陣
│
├── 3. 揭露主題 (依 SASB 產業標準)
│   ├── 3.1 環境維度 (E)
│   │   ├── GHG 排放
│   │   ├── 能源管理
│   │   ├── 水與廢水管理
│   │   ├── 廢棄物與有害物質管理
│   │   └── 生態影響
│   ├── 3.2 社會資本 (S)
│   │   ├── 人權與社區關係
│   │   ├── 客戶隱私
│   │   ├── 資料安全
│   │   ├── 取得與可負擔性
│   │   └── 產品品質與安全
│   ├── 3.3 人力資本 (H)
│   │   ├── 勞動實務
│   │   ├── 員工健康與安全
│   │   └── 員工參與、多元與包容
│   ├── 3.4 商業模式與創新 (B)
│   │   ├── 產品設計與生命週期管理
│   │   ├── 商業模式韌性
│   │   ├── 供應鏈管理
│   │   ├── 物料來源與效率
│   │   └── 氣候變遷的實體影響
│   └── 3.5 領導力與治理 (G)
│       ├── 商業道德
│       ├── 競爭行為
│       ├── 法規遵循管理
│       ├── 關鍵事件風險管理
│       └── 系統性風險管理
│
├── 4. 會計指標數據
│   ├── 定量指標
│   └── 定性揭露
│
└── 5. 附錄
    ├── SASB 指標對照表
    └── 資料來源說明
```

---

## SASB 77 產業分類

### 11 大部門

| 代碼 | 部門名稱 | 產業數 |
|------|----------|--------|
| CG | Consumer Goods (消費品) | 7 |
| EM | Extractives & Minerals (採掘與礦物) | 8 |
| FN | Financials (金融) | 7 |
| FB | Food & Beverage (食品飲料) | 8 |
| HC | Health Care (醫療保健) | 6 |
| IF | Infrastructure (基礎設施) | 8 |
| RR | Renewable Resources (再生資源) | 5 |
| RT | Resource Transformation (資源轉化) | 6 |
| SV | Services (服務) | 7 |
| TC | Technology & Communications (科技通訊) | 7 |
| TR | Transportation (運輸) | 8 |

---

## 流程設計 (6 Steps)

### 流程總覽

```mermaid
graph LR
    S1[Step 1<br/>議題識別] --> S2[Step 2<br/>優先排序]
    S2 --> S3[Step 3<br/>指標定義]
    S3 --> S4[Step 4<br/>資料收集]
    S4 --> S5[Step 5<br/>揭露撰寫]
    S5 --> S6[Step 6<br/>審閱確認]
```

---

### Step 1: 議題識別

#### 目的
根據 SASB 產業分類，識別適用的重大議題

#### 輸入

**從模組 0 導入：**
| 欄位 | 說明 |
|------|------|
| sasbClassification | SASB 產業分類 |
| industryCode | 產業代碼 |

#### 輸出
```typescript
{
  industryTopics: {
    industryCode: string;
    industryName: string;
    topics: SASBTopic[];
    totalMetrics: number;
  };
}

interface SASBTopic {
  id: string;
  name: string;
  dimension: 'E' | 'S' | 'H' | 'B' | 'G';  // 五大維度
  description: string;
  metrics: SASBMetric[];
}

interface SASBMetric {
  code: string;      // e.g., "TC-SI-130a.1"
  name: string;
  category: 'quantitative' | 'qualitative' | 'discussion';
  unit?: string;
  description: string;
}
```

#### AI 功能
- **自動載入**: 根據產業代碼載入該產業的 SASB 議題與指標
- **議題說明**: 解釋每個議題對該產業的重要性

---

### Step 2: 議題優先排序

#### 目的
評估各議題的重大性並進行優先排序

#### 輸入

**用戶評估：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| financialMateriality | slider (1-5) | 財務重大性 |
| impactMateriality | slider (1-5) | 衝擊重大性 |
| stakeholderConcern | slider (1-5) | 利害關係人關注度 |

#### 輸出
```typescript
{
  materialityAssessment: {
    [topicId: string]: {
      financialMateriality: number;
      impactMateriality: number;
      stakeholderConcern: number;
      overallScore: number;
      priority: 'high' | 'medium' | 'low';
    };
  };
  prioritizedTopics: PrioritizedTopic[];
}

interface PrioritizedTopic {
  topicId: string;
  topicName: string;
  dimension: string;
  priority: 'high' | 'medium' | 'low';
  score: number;
}
```

#### AI 功能
- **評估建議**: 根據產業特性建議各議題的重大性評分
- **矩陣視覺化**: 生成雙重重大性矩陣

---

### Step 3: 會計指標定義

#### 目的
確認需要收集的 SASB 會計指標

#### 輸入

**高優先議題的指標：**
| 欄位 | 說明 |
|------|------|
| selectedTopics | 高/中優先議題 |
| requiredMetrics | 各議題的必要指標 |

#### 輸出
```typescript
{
  metricsToCollect: {
    [topicId: string]: {
      metrics: MetricDefinition[];
      optionalMetrics: MetricDefinition[];
    };
  };
}

interface MetricDefinition {
  code: string;
  name: string;
  unit: string;
  dataType: 'number' | 'percentage' | 'text' | 'boolean';
  frequency: 'annual' | 'quarterly';
  guidance: string;
  example?: string;
}
```

#### AI 功能
- **指標說明**: 解釋每個指標的計算方法與資料來源
- **範例提供**: 提供產業內的參考數據範例

---

### Step 4: 資料收集

#### 目的
收集各指標的實際數據

#### 輸入

**動態表單：**
| 欄位 | 類型 | 說明 |
|------|------|------|
| metricValue | number/text | 指標數值 |
| reportingPeriod | date-range | 報告期間 |
| dataSource | text | 資料來源 |
| methodology | text | 計算方法 |
| notes | text | 備註說明 |

#### 輸出
```typescript
{
  collectedData: {
    [metricCode: string]: {
      value: number | string;
      unit: string;
      reportingPeriod: {
        start: Date;
        end: Date;
      };
      dataSource: string;
      methodology?: string;
      notes?: string;
      isVerified: boolean;
    };
  };
  dataCompleteness: number;  // 百分比
}
```

#### AI 功能
- **資料驗證**: 檢查數據合理性
- **缺口分析**: 識別缺失的必要資料

---

### Step 5: 揭露內容撰寫

#### 目的
為各議題撰寫符合 SASB 格式的揭露內容

#### 輸入
- 議題資訊 (Step 1)
- 指標數據 (Step 4)
- 公司背景 (M0)

#### 輸出
```typescript
{
  disclosures: {
    [topicId: string]: {
      topicName: string;
      managementApproach: string;  // 管理方針
      quantitativeData: MetricData[];
      qualitativeDisclosure: string;
      futureOutlook?: string;
    };
  };
}
```

#### AI 功能
- **內容生成**: 根據數據與背景生成揭露文字
- **格式對齊**: 確保符合 SASB 揭露格式
- **語氣調整**: 提升至專業報告語氣

---

### Step 6: 審閱與確認

#### 目的
審閱揭露內容並確認最終版本

#### 顯示內容
- 所有議題揭露的預覽
- 指標數據摘要
- 資料完整度評估

#### 輸出
```typescript
{
  finalDisclosure: {
    version: string;
    approvedBy?: string;
    approvedAt?: Date;
    topics: TopicDisclosure[];
    metrics: MetricData[];
  };
  exportForS1: boolean;  // 是否導出到 IFRS S1
}
```

#### AI 功能
- **完整性檢查**: 確認所有必要揭露項目都已完成
- **一致性檢查**: 確保各章節內容一致
- **改善建議**: 提供改善建議

---

## 導出至 IFRS S1

### 導出資料結構

```typescript
interface SASBExportData {
  industryCode: string;
  industryName: string;
  materialTopics: PrioritizedTopic[];
  metrics: MetricData[];
  disclosures: TopicDisclosure[];
  timestamp: Date;
}
```

### S1 整合對應

| SASB 維度 | S1 支柱對應 |
|-----------|-------------|
| E (環境) | Strategy, Metrics |
| S (社會資本) | Strategy, Risk Management |
| H (人力資本) | Strategy, Metrics |
| B (商業模式) | Strategy |
| G (治理) | Governance, Risk Management |

---

## Agent 設計

### Agent 清單 (4 個)

| Agent | 職責 | 應用步驟 |
|-------|------|----------|
| SASBClassifierAgent | 載入產業議題與指標 | Step 1 |
| MaterialityAssessorAgent | 評估重大性並建議優先級 | Step 2 |
| DisclosureGeneratorAgent | 生成揭露內容 | Step 5 |
| QualityReviewerAgent | 審閱並提供改善建議 | Step 6 |

---

*文檔版本: 1.0.0 | 最後更新: 2025-12-24*
