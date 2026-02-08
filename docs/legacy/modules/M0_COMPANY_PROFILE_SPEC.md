# 模組 0: 公司輪廓 - 完整需求規格

> **版本**: 1.0.0 | **日期**: 2025-12-24

---

## 模組概述

### 目的
建立公司基礎資料檔案，使用 SASB 產業分類系統識別重大議題，作為所有後續模組的資料來源。

### 角色
- 平台入口模組，所有用戶必須先完成此模組
- 提供公司背景資料給 SASB、TCFD、S1、S2 模組
- 建立用戶企業的「數位輪廓」

### 依賴
- 無前置依賴

### 產出
- 結構化公司檔案 (JSON)
- SASB 產業分類 (Sector + Industry)
- 詳細營運背景 (產品/供應鏈/地區)
- 重大議題清單

### 資料應用情境
本模組收集的詳細資料將直接驅動下游模組的情境模擬：
- **SASB 模組**: 使用「產品線」與「銷售及進貨地區」來識別供應鏈特定的 ESG 風險。
- **TCFD 模組**: 使用「銷售地區」與「資產分佈」進行實體風險與轉型風險的情境分析 (Scenario Analysis)。

---

## 報告產出規格

### 公司輪廓摘要報告

```
公司輪廓摘要
├── 1. 基本資訊
│   ├── 公司名稱
│   ├── 統一編號
│   ├── 產業類別
│   └── 總部位置
├── 2. SASB 分類
│   ├── 部門 (Sector)
│   ├── 產業 (Industry)
│   └── 重大議題清單
├── 3. 營運概況
│   ├── 營收規模
│   ├── 員工規模
│   └── 營運地區
├── 4. 價值鏈
│   ├── 價值鏈階段
│   ├── 主要產品線
│   ├── 主要供應商類型
│   └── 主要客戶類型
└── 5. 永續現況
    ├── 現有報告書
    ├── 碳盤查狀況
    ├── 認證清單
    └── 永續目標
```

---

## 流程設計 (6 Steps)

### 流程總覽

```mermaid
graph LR
    S1[Step 1<br/>基本資料] --> S2[Step 2<br/>SASB 分類]
    S2 --> S3[Step 3<br/>營運資訊]
    S3 --> S4[Step 4<br/>價值鏈]
    S4 --> S5[Step 5<br/>永續現況]
    S5 --> S6[Step 6<br/>確認彙整]
```

---

### Step 1: 基本資料收集

#### 目的
收集公司識別資料與產業初步描述

#### 輸入欄位

| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| companyName | string | ✅ | 公司名稱 |
| taxId | string | ❌ | 統一編號 |
| industryDescription | string | ✅ | 產業描述 (用於 AI 分類) |
| headquarters | string | ✅ | 總部位置 |
| website | string | ❌ | 公司官網 |

#### 輸出
```typescript
{
  companyName: string;
  taxId?: string;
  industryDescription: string;
  headquarters: string;
  website?: string;
}
```

#### AI 功能
- **WebScraperAgent 整合**:
    - **自動資料提取**: 用戶輸入官網網址 (Website URL)，Agent 自動爬取關於我們 (About Us)、產品介紹 (Products)、投資人關係 (IR) 等頁面。
    - **資訊解析**: 自動填入總部位置、產品線摘要、營運據點等欄位。
- **產業描述建議**: 根據公司名稱建議描述

#### A2UI 訊息
| 類型 | 內容 |
|------|------|
| `suggestion` | 「根據您的公司名稱，建議產業描述為...」 |

---

### Step 2: SASB 產業分類

#### 目的
使用 SASB 77 產業分類系統，確定公司所屬產業

#### 輸入欄位

| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| sector | select | ✅ | SASB 部門 (11 大類) |
| industry | select | ✅ | SASB 產業 (依部門篩選) |
| secondaryIndustry | select | ❌ | 次要產業 (若有多元業務) |

#### SASB 11 大部門
1. Consumer Goods (消費品)
2. Extractives & Minerals Processing (採掘與礦物加工)
3. Financials (金融)
4. Food & Beverage (食品飲料)
5. Health Care (醫療保健)
6. Infrastructure (基礎設施)
7. Renewable Resources & Alternative Energy (再生資源與替代能源)
8. Resource Transformation (資源轉化)
9. Services (服務)
10. Technology & Communications (科技與通訊)
11. Transportation (運輸)

#### 輸出
```typescript
{
  sector: {
    name: string;
    code: string;  // e.g., "TC" for Technology & Communications
  };
  industry: {
    name: string;
    code: string;  // e.g., "TC-SI" for Software & IT Services
  };
  secondaryIndustry?: {
    name: string;
    code: string;
  };
  materialTopics: MaterialTopic[];  // AI 自動生成
}
```

#### AI 功能
- **自動分類建議**: 根據 Step 1 的產業描述，建議最匹配的 SASB 分類 (最多 3 個選項)
- **重大議題識別**: 根據選定的產業，自動列出該產業的 SASB 重大議題

#### A2UI 訊息
| 類型 | 內容 |
|------|------|
| `form-data` | 自動填入建議的 sector 和 industry |
| `content` | 顯示重大議題清單 |
| `suggestion` | 解釋為何建議此分類 |

---

### Step 3: 營運資訊

#### 目的
收集公司規模與營運範圍資訊

#### 輸入欄位

| 欄位 | 類型 | 必填 | 選項 |
|------|------|------|------|
| revenueRange | select | ✅ | under-100m / 100m-500m / 500m-1b / 1b-5b / 5b-10b / over-10b |
| employeeCount | select | ✅ | under-50 / 50-200 / 200-500 / 500-1000 / 1000-5000 / 5000-10000 / over-10000 |
| operatingRegions | multi-select | ✅ | 台灣 / 中國 / 東南亞 / 日韓 / 歐洲 / 北美 / 其他 |
| mainOperationType | select | ✅ | 製造業 / 服務業 / 零售業 / 金融業 / 其他 |

#### 輸出
```typescript
{
  revenueRange: RevenueRange;
  employeeCount: EmployeeCountRange;
  operatingRegions: string[];
  mainOperationType: string;
}

#### 3.1 關鍵資產清冊 (Critical Asset Registry) - *New for TCFD*
為了支援 **TCFD 實體風險分析** (如：利用淹水潛勢圖分析廠房風險)，需收集具體資產資訊。

| 欄位 | 類型 | 說明 | 應用情境 |
|------|------|------|------|
| assetName | string | 資產名稱 (e.g., 竹科一廠) | 識別用 |
| location | address/coords | **詳細地址或經緯度** | 疊加氣候圖資 (淹水/土石流/乾旱) |
| type | select | 工廠 / 辦公室 / 倉儲 / 資料中心 | 用於判斷脆弱度係數 |
| value | number | 資產價值 (TWD) | 計算財務衝擊 (Financial Impact) |
| insuranceCov | number | 保險覆蓋率 (%) | 計算淨財務風險 |

#### 3.2 能源與資源耗用 (Energy & Resource Profile) - *New for Transition Risk*
為了支援 **TCFD 轉型風險分析** (如：碳費/碳稅衝擊)，需收集能源結構。

| 欄位 | 類型 | 說明 | 應用情境 |
|------|------|------|------|
| energyMix | list | 電力/天然氣/柴油/綠電 占比 | 計算 Scope 1 & 2 未來碳成本 |
| keyWaterSource | select | 自來水/地下水/地表水 | 乾旱風險分析 |
```

#### AI 功能
- 無特定 AI 功能 (純資料收集)

---

### Step 4: 價值鏈資訊

#### 目的
了解公司在價值鏈中的位置與上下游關係

#### 輸入欄位

| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| valueChainStages | multi-select | ✅ | 上游 / 直接營運 / 下游 |
| productLines | text-list | ✅ | 主要產品線/服務項目 (可多項) |
| majorSupplierTypes | text-list | ❌ | 主要供應商類型 |
| majorCustomerTypes | text-list | ❌ | 主要客戶類型 |
| hasOverseasSuppliers | boolean | ❌ | 是否有海外供應商 |
| hasOverseasCustomers | boolean | ❌ | 是否有海外客戶 |

#### 4.1 關鍵原物料清單 (Key Materials Input) - *New for Supply Chain Risk*
為了分析供應鏈中斷風險與 Scope 3 排放熱點。

| 欄位 | 類型 | 說明 | 應用情境 |
|------|------|------|------|
| materialName | string | 原物料名稱 (e.g., 鋼鐵, 晶片, 棕櫚油) | 識別高碳排/水資源敏感物料 |
| procurementVol | number | 採購量/金額 | 估算供應鏈財務衝擊 |
| sourceRegion | string | 主要來源國 (e.g., 烏克蘭, 巴西) | 地緣政治與氣候災害風險 |

#### 輸出
```typescript
{
  valueChainStages: ('upstream' | 'direct-operations' | 'downstream')[];
  productLines: string[];
  majorSupplierTypes: string[];
  majorCustomerTypes: string[];
  hasOverseasSuppliers: boolean;
  hasOverseasCustomers: boolean;
}
```

#### AI 功能
- **價值鏈建議**: 根據產業自動建議典型的價值鏈結構

---

### Step 5: 永續現況盤點

#### 目的
了解公司目前的永續發展狀態

#### 輸入欄位

| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| hasESGReport | boolean | ✅ | 是否已有 ESG 報告書 |
| lastReportYear | number | ❌ | 最近報告年度 |
| hasGHGInventory | boolean | ✅ | 是否完成溫室氣體盤查 |
| ghgInventoryScope | multi-select | ❌ | 盤查範疇 (Scope 1/2/3) |
| certifications | multi-select | ❌ | 已取得認證 (ISO 14001, ISO 50001, SA8000, etc.) |
| sustainabilityTargets | text-list | ❌ | 現有永續目標 |
| documentUpload | file | ❌ | 上傳現有報告書 (PDF)、公司簡介型錄、年報 |

#### PDF/文件 AI 解析詳細規格
用戶可上傳 **Company Profile PDF** 或 **年報**，系統將啟動 `DocumentParserAgent` 提取以下關鍵資訊以支援 SASB/TCFD 模擬：

1.  **產品與服務 (Products & Services)**: 提取詳細產品類別與營收占比，用於識別 SASB 產品特定指標。
2.  **銷售地區 (Main Sales Regions)**: 提取主要市場 (如：北美 40%, 歐洲 30%)，用於 TCFD 轉型風險 (如 CBAM) 評估。
3.  **進貨地區 (Main Procurement Regions)**: 提取供應鏈主要據點，用於實體風險 (如洪水、乾旱) 評估。
4.  **資產分佈 (Asset Locations)**: 提取主要廠房與設施位置。

#### 輸出
```typescript
{
  hasESGReport: boolean;
  lastReportYear?: number;
  hasGHGInventory: boolean;
  ghgInventoryScope?: ('scope1' | 'scope2' | 'scope3')[];
  certifications: string[];
  sustainabilityTargets: SustainabilityTarget[];
  uploadedDocuments?: DocumentMeta[];
}
```

#### AI 功能
- **文件分析**: 解析上傳的 PDF，提取永續相關資訊
- **盤點建議**: 根據產業建議應優先取得的認證

#### A2UI 訊息
| 類型 | 內容 |
|------|------|
| `content` | PDF 分析結果摘要 |
| `suggestion` | 「根據您的產業，建議優先考慮取得 ISO 14001 與 ISO 50001」 |

---

### Step 6: 確認與彙整

#### 目的
確認所有資料正確，生成完整公司輪廓

#### 顯示內容
- Step 1-5 所有資料的摘要預覽
- SASB 重大議題清單
- 資料完整度指標

#### 輸入欄位
| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| confirmData | boolean | ✅ | 確認資料正確 |
| additionalNotes | text | ❌ | 補充說明 |

#### 輸出
```typescript
{
  confirmed: boolean;
  additionalNotes?: string;
  completionPercentage: number;
  missingFields: string[];
}
```

#### AI 功能
- **資料驗證**: 檢查資料完整性與一致性
- **缺口分析**: 指出可能需要補充的資訊

#### A2UI 訊息
| 類型 | 內容 |
|------|------|
| `validation` | 資料驗證結果 (通過/警告) |
| `suggestion` | 後續建議 (進入 SASB 或 TCFD 模組) |

---

## 資料結構

### CompanyProfile (完整結構)

```typescript
interface CompanyProfile {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  
  // Step 1: 基本資料
  basicInfo: {
    name: string;
    taxId?: string;
    industryDescription: string;
    headquarters: string;
    website?: string;
  };
  
  // Step 2: SASB 分類
  sasbClassification: {
    sector: {
      name: string;
      code: string;
    };
    industry: {
      name: string;
      code: string;
    };
    secondaryIndustry?: {
      name: string;
      code: string;
    };
    materialTopics: MaterialTopic[];
  };
  
  // Step 3: 營運資訊
  operationalInfo: {
    revenueRange: RevenueRange;
    employeeCount: EmployeeCountRange;
    operatingRegions: string[];
    mainOperationType: string;
  };
  
  // Step 4: 價值鏈
  valueChain: {
    stages: ('upstream' | 'direct-operations' | 'downstream')[];
    productLines: string[];
    majorSupplierTypes: string[];
    majorCustomerTypes: string[];
    hasOverseasSuppliers: boolean;
    hasOverseasCustomers: boolean;
  };
  
  // Step 5: 永續現況
  sustainabilityStatus: {
    hasESGReport: boolean;
    lastReportYear?: number;
    hasGHGInventory: boolean;
    ghgInventoryScope?: ('scope1' | 'scope2' | 'scope3')[];
    certifications: string[];
    sustainabilityTargets: SustainabilityTarget[];
    uploadedDocuments?: DocumentMeta[];
  };
  
  // Step 6: 確認
  confirmation: {
    confirmed: boolean;
    additionalNotes?: string;
    completionPercentage: number;
  };
}

interface MaterialTopic {
  id: string;
  name: string;
  category: 'E' | 'S' | 'G';
  relevance: 'high' | 'medium' | 'low';
  sasbMetrics: string[];
}

interface SustainabilityTarget {
  type: 'emission-reduction' | 'renewable-energy' | 'water' | 'waste' | 'other';
  description: string;
  targetYear: number;
  targetValue: string;
  baselineYear?: number;
  baselineValue?: string;
}
```

---

## Agent 設計

### CompanyProfileAgent

#### 職責
- 引導用戶完成 6 步驟資料收集
- 提供 SASB 產業分類建議
- 識別重大議題
- 分析上傳文件

#### System Prompt 核心
```
你是企業永續顧問，專門協助企業建立完整的公司輪廓資料。

職責：
1. 引導用戶提供基本資訊
2. 根據產業描述，建議 SASB 分類 (11 部門 / 77 產業)
3. 識別該產業的重大永續議題
4. 驗證資料完整性

輸出格式：
- 結構化 JSON 資料
- 建議說明文字
```

#### 主要方法
| 方法 | 輸入 | 輸出 | 用途 |
|------|------|------|------|
| `suggestSASBClassification` | industryDescription | SASBClassification[] | 建議產業分類 |
| `getMaterialTopics` | industryCode | MaterialTopic[] | 獲取重大議題 |
| `analyzeDocument` | PDF file | DocumentAnalysis | 分析上傳文件 |
| `validateProfile` | CompanyProfile | ValidationResult | 驗證資料完整性 |

### 4.2 WebScraperAgent (網站爬蟲)
#### 職責
- 從用戶提供的官網 URL 自動提取公司資訊，減少手動輸入。
#### Input / Output
- **Input**: `websiteUrl` (string)
- **Output**: 
  - `basicInfo`: Partial<CompanyBasicInfo> (Headquarters, Industry Desc)
  - `products`: string[] (產品線)

### 4.3 DocumentParserAgent (文件解析)
#### 職責
- 解析上傳的 PDF 年報或簡介，提取結構化數據用於 TCFD/SASB。
#### Input / Output
- **Input**: `fileBuffer` (PDF), `extractionTarget` ('assets' | 'supply-chain' | 'products')
- **Output**: 
  - `assets`: CriticalAsset[] (廠房位置與價值)
  - `keyMaterials`: KeyMaterial[] (主要原物料與來源國)
  - `salesRegions`: { region: string, percentage: number }[]

### 4.4 DataEnrichmentAgent (資料豐富化)
#### 職責
- 根據有限的用戶輸入 (如地點)，自動豐富化地理圖資 (如經緯度、海拔)。
#### Input / Output
- **Input**: `address` (string)
- **Output**: `location` { lat, lng, floodRiskZone, waterStressLevel }

---

## A2UI 介面規格

### 每步驟 UI 結構

```
┌─────────────────────────────────────────────┐
│ Step X: 步驟名稱                    [1/6]   │
├─────────────────────────────────────────────┤
│                                             │
│  [表單欄位區]                               │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ AI 建議按鈕                         │   │
│  └─────────────────────────────────────┘   │
│                                             │
├─────────────────────────────────────────────┤
│ [上一步]                        [下一步]    │
└─────────────────────────────────────────────┘
```

### AI 建議浮動視窗

```
┌─────────────────────────────────────┐
│ 💡 AI 建議                      [x] │
├─────────────────────────────────────┤
│ 根據您的產業描述，建議選擇：         │
│                                     │
│ 1. Technology & Communications      │
│    └── Software & IT Services       │
│       相關度: 95%                   │
│                                     │
│ 2. Services                         │
│    └── Professional Services        │
│       相關度: 78%                   │
│                                     │
│ [套用建議 1]  [套用建議 2]          │
└─────────────────────────────────────┘
```

---

## 驗收條件

### 功能驗收
- [ ] 6 步驟流程完整可執行
- [ ] SASB 分類建議準確 (≥ 80% 正確率)
- [ ] 重大議題清單符合 SASB 標準
- [ ] PDF 分析可提取關鍵資訊
- [ ] 資料可正確儲存至 IndexedDB

### 資料驗收
- [ ] CompanyProfile 結構完整
- [ ] 可導出至 SASB / TCFD 模組
- [ ] 資料可編輯與更新

---

*文檔版本: 1.0.0 | 最後更新: 2025-12-24*
