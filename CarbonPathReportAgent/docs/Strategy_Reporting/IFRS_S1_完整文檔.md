# 模組 M3.4: IFRS S1 一般揭露 (IFRS S1 General Requirements)

> **核心目標**: 作為永續揭露的「總綱」，IFRS S1 要求企業揭露所有可合理預期影響其現金流量、融資管道或資本成本的永續相關風險與機會。本模組不重複收集基礎數據，而是**整合 SASB (產業特定) 與 GRI (多方利害關係人) 的資料**，並專注於補足「財務連結 (Financial Connectivity)」與「報告架構」的缺口。

---

## 1. 模組概覽 (Overview)

IFRS S1 (S1) 是國際永續準則理事會 (ISSB) 發布的首號準則，它不是要取代 SASB 或 GRI，而是將其整合到一個以「投資人」為核心的財務揭露框架中。

### 核心策略：數據繼承與缺口填補
本模組的運作邏輯是 **"Inherit & Augment" (繼承與增強)**：
*   **繼承 (Inherit)**: 90% 的基礎數據來自現有模組。
    *   **產業指標**: 來自 **SASB 模組 (M3.1)**。
    *   **氣候風險**: 來自 **TCFD/S2 模組 (M4)**。
    *   **治理與社會**: 來自 **ESG 報告模組 (M2)** (GRI 資料)。
*   **增強 (Augment)**: 本模組專注於處理剩下的 10% 關鍵缺口——**財務影響分析**。

---

## 2. SASB 到 IFRS S1 的自動轉換 (Transition Logic)

雖然 SASB 是 IFRS S1 的重要基礎，但 IFRS S1 的要求更為廣泛。本系統內建自動轉換邏輯：

### 2.1 產業分類映射 (Mapping)
*   **舊制 (Legacy SASB)**: 使用 SICS (Sustainable Industry Classification System) 代碼 (e.g., *TC-SC* Semiconductors)。
*   **新制 (IFRS S1)**: 系統自動將 SICS 代碼映射至 IFRS S1 的揭露要求，確保企業持續符合最新的 ISSB 指引。
*   **自動化機制**: 當 ISSB 更新 SASB 標準時，系統會自動提示用戶更新相關指標，無需重新進行產業分類。

### 2.2 資料流向 (Data Flow)
```mermaid
graph TD
    SASB[SASB 模組] -->|產業指標 & 數據| S1[IFRS S1 模組]
    GRI[ESG 報告模組] -->|治理架構 & 社會議題| S1
    TCFD[TCFD/S2 模組] -->|氣候風險 & 機會| S1
    
    subgraph "IFRS S1 核心增強功能"
        S1 --> Financial[財務連結分析]
        S1 --> Report[四大支柱報告編製]
    end
```

---

## 3. 核心缺口填補：財務連結 (Financial Connectivity)

這是 IFRS S1 最困難也最核心的部分。本模組透過 `FinancialLinkageAgent` 協助企業將永續議題轉化為財務語言。

### 3.1 財務報表影響 (Current Financial Effects)
分析永續風險對**當期**財務報表的具體影響：
*   **資產負債表 (Balance Sheet)**:
    *   資產減損 (e.g., 高碳排設備提前報廢)。
    *   負債增加 (e.g., 碳費應付帳款、環保罰款撥備)。
*   **損益表 (Income Statement)**:
    *   營收影響 (e.g., 低碳產品營收成長)。
    *   成本影響 (e.g., 能源成本上升、碳稅支出)。
*   **現金流量表 (Cash Flow)**:
    *   資本支出 (CapEx) 變化 (e.g., 購買節能設備)。

### 3.2 未來財務影響 (Anticipated Financial Effects)
分析永續風險對**短、中、長期**財務狀況的預期影響：
*   **資本配置**: 未來 3-5 年的綠色投資計畫。
*   **融資管道**: 綠色融資 (Green Finance) 的取得能力與資金成本 (Cost of Capital)。

---

## 4. Agent 協作架構

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **S1StrategyAgent (策略分析師)** | 缺口分析 | 掃描 SASB/GRI/TCFD 既有資料，識別符合 IFRS S1 要求但尚未揭露的缺口。 |
| **FinancialLinkageAgent (財務專家)** | 財務量化 | 引導用戶評估永續議題對財報三表的具體金額影響 (定性轉定量)。 |
| **S1ReportGenerator (報告編製)** | 報告生成 | 將分散的資訊整合為符合 IFRS S1「四大支柱」架構的報告書。 |
| **ValueChainMapper (價值鏈分析)** | 範疇延伸 | 協助識別報告個體以外 (上游/下游) 的重大永續風險 (S1 要求)。 |

---

## 5. 執行流程 (Step-by-Step)

### Step 1: 數據聚合 (Data Aggregation)
*   系統自動從 M1, M2, M3, M4 拉取已完成的數據。
*   **Check**: 確認 SASB 指標是否完整？GRI 重大議題是否已識別？

### Step 2: 財務連結分析 (Financial Linkage)
*   **定性分析**: 針對每個重大永續議題，描述其對財務的影響路徑 (e.g., "水資源短缺 -> 產能下降 -> 營收減少")。
*   **定量估算**: `FinancialLinkageAgent` 協助估算具體金額或比例 (e.g., "預計影響營收 2-5%")。
*   **信心水準**: 標示數據是「確切數據」還是「管理層估計」。

### Step 3: 一般規定檢核 (General Requirements Check)
*   **報告個體**: 確認永續報告邊界與財務報告邊界是否一致 (Consolidated Group)。
*   **報告頻率**: 確認是否與財報同時發布。
*   **公允表達**: 確認是否無誤導性資訊。

### Step 4: 報告生成 (Report Generation)
依據 IFRS S1 的四大支柱架構生成報告：
1.  **治理 (Governance)**: 引用 GRI 2/TCFD 的治理內容。
2.  **策略 (Strategy)**: 整合 SASB/TCFD 的風險與機會，加上財務影響分析。
3.  **風險管理 (Risk Management)**: 引用 ERM/TCFD 的流程。
4.  **指標與目標 (Metrics & Targets)**: 彙整 SASB 指標與氣候指標。

---

## 6. 數據結構 (Data Model)

### 6.1 Financial Effect (財務影響)
```typescript
interface FinancialEffect {
  topicId: string; // e.g., "Water Management"
  timeHorizon: 'Current' | 'Short-term' | 'Medium-term' | 'Long-term';
  financialStatement: 'BalanceSheet' | 'IncomeStatement' | 'CashFlow';
  category: 'Revenue' | 'Cost' | 'Asset' | 'Liability' | 'Equity';
  description: string; // 定性描述
  estimatedAmount?: {
    min: number;
    max: number;
    currency: string;
  };
  assumptions: string; // 估算假設
}
```

---

## 7. UI 設計建議

### 7.1 財務影響儀表板 (Financial Impact Dashboard)
*   **桑基圖 (Sankey Diagram)**: 視覺化呈現「永續議題 -> 財務衝擊 -> 財報科目」的流向。
*   **敏感度分析**: 調整關鍵假設 (e.g., 碳價)，即時預覽對財務的影響。

### 7.2 數據來源追溯視圖 (Source Traceability View)
*   在 IFRS S1 報告預覽模式中，滑鼠停留在任何數據上，系統會顯示該數據的來源模組 (SASB/GRI/TCFD) 與原始文件，確保可稽核性 (Auditability)。
