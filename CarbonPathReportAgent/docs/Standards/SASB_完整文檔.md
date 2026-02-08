# 模組 M3.1: SASB 產業準則 (SASB Standards)

> **核心目標**: 依據 SASB (Sustainability Accounting Standards Board) 的 SICS 產業分類，精準識別對企業財務有重大影響的永續議題與指標，並作為 IFRS S1 揭露的基礎。

---

## 1. 模組概覽 (Overview)

SASB 準則的核心價值在於「財務重大性 (Financial Materiality)」，即關注那些會影響企業財務狀況、經營成果與現金流量的 ESG 議題。本模組協助企業從全球 77 個產業標準中，找到適用的一組或多組標準，並進行合規揭露。

### 適用標準
*   **SASB Standards**: 2018 年發布，現由 ISSB (International Sustainability Standards Board) 維護。
*   **IFRS S1**: 要求企業在識別永續風險與機會時，必須參考 SASB 準則。

### 為什麼需要 SASB？
*   **投資人溝通**: 全球主流投資機構 (如 BlackRock, Vanguard) 高度認可的標準。
*   **聚焦重點**: 不同於 GRI 的廣泛揭露，SASB 僅關注對該產業最具財務影響力的少數關鍵議題 (平均每產業 6 個議題，13 個指標)。
*   **可比性**: 提供標準化的量化指標，便於同業比較。

---

## 2. 核心概念與架構

### 2.1 SICS 產業分類 (Sustainable Industry Classification System)
SASB 將經濟活動分為 **11 大部門 (Sectors)** 與 **77 個產業 (Industries)**。
*   **原則**: 依據「資源使用模式」與「永續風險特徵」進行分類，而非傳統的營收來源。
*   **多重屬性**: 一家企業可能涉及多個 SICS 產業 (例如：一家科技公司可能同時適用 "Software & IT Services" 與 "Hardware")。

### 2.2 指標體系
*   **揭露主題 (Disclosure Topics)**: 產業特定的重大議題 (e.g., 資料安全、水資源管理)。
*   **會計指標 (Accounting Metrics)**:
    *   **量化指標 (Quantitative)**: 具體數據 (e.g., 遭駭客入侵次數)。
    *   **討論與分析 (Discussion and Analysis)**: 定性說明 (e.g., 管理資安風險的策略)。
*   **活動指標 (Activity Metrics)**: 用於標準化數據的營運規模指標 (e.g., 產量、員工人數)，以便計算強度。

---

## 3. Agent 協作架構

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **SASBClassifier (產業分析師)** | 產業定位 | 分析企業業務描述 (Business Description)，推薦最適用的 SICS 產業代碼。 |
| **MaterialityAgent (重大性顧問)** | 議題篩選 | 根據選定產業，列出該產業的重大揭露主題與指標。 |
| **DataCollector (數據蒐集員)** | 指標計算 | 引導用戶輸入或自動計算 SASB 指定的會計指標與活動指標。 |
| **Benchmarker (標竿分析師)** | 同業比較 | 比較同產業標竿企業的 SASB 揭露數據 (需外部資料庫支持)。 |

---

## 4. 執行流程 (Step-by-Step)

### Step 1: 資料來源與 SICS 產業分類 (Data Source & Industry Classification)
1.  **資料來源選擇**:
    *   **從專案帶入**: 直接讀取專案設定中的 SASB 行業分類 (Sector/Industry)。
    *   **手動設定**: 用戶自行選擇或輸入。
2.  **輸入**: 公司業務描述、主要產品線、營收結構。
3.  **AI 分析**: `SASBClassifier` 比對 SICS 定義，推薦 1-3 個適用產業。
4.  **確認**: 用戶確認主要產業 (Primary Industry) 與次要產業 (Secondary Industry)。

### Step 2: 揭露主題識別 (Topic Identification)
1.  **自動載入**: 系統根據選定產業，自動載入對應的 SASB 揭露主題。
2.  **適用性確認**: 用戶檢視每個主題的適用性 (Comply or Explain)。若某主題不適用，需說明理由（如：無相關業務）。

### Step 3: 會計指標計算 (Accounting Metrics)
針對每個揭露主題，計算對應的指標。
*   **範例 (半導體產業)**:
    *   *TC-SC-110a.1*: (1) 總能源消耗量, (2) 來自電網電力的百分比, (3) 再生能源百分比。
    *   *TC-SC-330a.1*: 招募與管理高技能員工的相關風險描述。
*   **數據來源**: 部分數據可從「模組 1 碳管理」或「模組 2 ESG 報告」自動帶入。

### Step 4: 活動指標收集 (Activity Metrics)
收集標準化所需的營運數據。
*   **範例**: 生產量、員工人數、廠房面積。
*   **用途**: 作為分母，計算強度指標 (Intensity Metrics)。

### Step 5: 報告生成 (Report Generation)
*   產出 **SASB 內容索引表 (Content Index)**。
*   產出 **SASB 數據表** (包含 3 年歷史數據對照)。
*   整合至 IFRS S1 報告中。

---

## 5. 數據結構 (Data Model)

### 5.1 SASB Metric (指標定義)
```typescript
interface SASBMetric {
  code: string; // e.g., "HC-DY-230a.1"
  industryId: string; // e.g., "HC-DY" (Medical Equipment & Supplies)
  topic: string; // e.g., "Product Safety"
  description: string;
  category: 'Quantitative' | 'Discussion and Analysis';
  unitOfMeasure?: string; // e.g., "Number", "Gigajoules (GJ)"
  dataType: 'Integer' | 'Percentage' | 'Text';
}
```

### 5.2 Disclosure Data (揭露數據)
```typescript
interface DisclosureData {
  metricCode: string;
  year: number;
  value: string | number;
  isOmitted: boolean; // 是否省略
  omissionReason?: 'Not Applicable' | 'Confidential' | 'Data Unavailable';
  verificationStatus: 'Self-Declared' | 'Third-Party Assured';
}
```

---

## 6. UI 設計建議

### 6.1 產業選擇器 (Industry Selector)
*   **搜尋功能**: 支援關鍵字搜尋 (e.g., "Solar", "Bank")。
*   **推薦卡片**: AI 根據公司資料自動推薦的產業卡片，顯示匹配度 (Confidence Score)。

### 6.2 指標輸入表 (Metric Input Table)
*   **分組顯示**: 按揭露主題 (Topic) 分組顯示指標。
*   **智慧填寫**: 若指標與 GRI 重疊 (如能源消耗)，自動帶入 GRI 數據並標示來源。
*   **歷史趨勢**: 在輸入框旁顯示前兩年數據，方便檢視趨勢。

---

## 7. 報告書章節範例

### 產業分類說明
本公司主要業務為半導體製造，依據 SASB SICS 分類屬於 **"Semiconductors" (TC-SC)** 產業。

### 永續揭露主題與會計指標
| 主題 | 指標代碼 | 指標描述 | 2023 數據 | 2024 數據 | 單位 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 溫室氣體排放 | TC-SC-110a.1 | 範疇一全球總排放量 | 15,000 | 14,200 | tCO2e |
| 水資源管理 | TC-SC-140a.1 | (1) 取水總量 | 500,000 | 480,000 | m3 |
| | | (2) 高水壓力地區取水佔比 | 20% | 18% | % |

### 活動指標
| 指標代碼 | 指標描述 | 2023 數據 | 2024 數據 | 單位 |
| :--- | :--- | :--- | :--- | :--- |
| TC-SC-000.A | 總產量 | 1,000,000 | 1,200,000 | 片 (Wafer) |
