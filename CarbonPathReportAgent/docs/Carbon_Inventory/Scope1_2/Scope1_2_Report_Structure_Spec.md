# Carbon Inventory (Scope 1 & 2): ISO 14064-1 Report Specification

## 1. 報告目標 (Report Objective)

本文件定義了 **《溫室氣體盤查報告書 (GHG Inventory Report)》** 的完整規格。此報告書的結構與內容設計完全符合 **ISO 14064-1:2018** 標準，旨在滿足第三方查證 (Verification) 的嚴格要求。

---

## 2. 報告目錄結構 (Table of Contents)

### 第一章：總述 (General Information)
*   **1.1 報告目的與範疇**: 說明報告的使用目的（如：法規合規、供應鏈要求、自主揭露）。
*   **1.2 報告期間與頻率**: 定義盤查的時間區間（如：2024/01/01 - 2024/12/31）。
*   **1.3 盤查邊界設定**: 
    *   組織邊界：控制權法 vs 股權比例法。
    *   營運邊界：納入的範疇 (Scope 1, Scope 2) 與類別。
    *   排除說明：列出未納入盤查的據點或設施及其理由。
*   **1.4 盤查基準年**: 說明基準年的選擇理由，以及基準年重算 (Recalculation) 的政策與門檻。
*   **1.5 自我檢核 (Self-Check)**: 針對盤查流程的合規性進行內部自我聲明 (依據製造業碳管理作業手冊建議)。

### 第二章：盤查結果 (Inventory Results)
*   **2.1 溫室氣體排放總量 (Total Emissions)**
    *   **匯總表**: 
        *   Scope 1 總排放量 (tCO2e)
        *   Scope 2 總排放量 (Location-based) (tCO2e)
        *   Scope 2 總排放量 (Market-based) (tCO2e)
        *   總排放量 (Scope 1 + Scope 2 Location-based)
    *   **圖表**: 排放佔比圓餅圖、歷年排放趨勢圖。
*   **2.2 各類別排放詳情 (Emissions by Category)**
    *   **類別 1 (直接排放)**:
        *   固定燃燒 (Stationary Combustion)
        *   移動燃燒 (Mobile Combustion)
        *   製程排放 (Process Emissions)
        *   逸散排放 (Fugitive Emissions)
    *   **類別 2 (能源間接排放)**:
        *   外購電力
        *   外購蒸氣/熱能/冷能
*   **2.3 七大溫室氣體分析 (Gas Breakdown)**
    *   分別列出 CO2, CH4, N2O, HFCs, PFCs, SF6, NF3 的排放量 (tCO2e 與原始重量)。
*   **2.4 生質能排放 (Biogenic Emissions)**: 若有生質燃料燃燒，需單獨列示，不計入 Scopes 總量。

### 第三章：量化方法學 (Quantification Methodology)
*   **3.1 排放係數來源**: 詳細列出每個排放源使用的係數來源（如：IPCC AR6, 能源局 112 年電力係數, EPA 2023），包含出版年份與 GWP 版本。
*   **3.2 量化公式**: 說明計算邏輯（如：活動數據 × 排放係數 × GWP）。
*   **3.3 不確定性評估 (Uncertainty Assessment)**: 
    *   針對活動數據與排放係數進行質化 (Qualitative) 或量化 (Quantitative) 的不確定性評級 (如：高/中/低)。

### 第四章：數據品質管理 (Data Quality Management)
*   **4.1 數據流與控制程序**: 描述數據收集、傳遞、彙整的流程與檢核機制。
*   **4.2 資訊管理系統**: 說明使用的盤查工具或系統。
*   **4.3 文件保存**: 說明相關單據與紀錄的保存年限與方式。

### 第五章：查證聲明 (Verification Statement)
*   **5.1 內部查證**: 內部稽核員的查核結果。
*   **5.2 第三方查證 (若有)**: 預留欄位放置 SGS/BSI 等機構的查證聲明書。

### 附錄 (Appendices)
*   **A. 排放源清冊詳表**: 包含所有排放源的詳細計算過程。
*   **B. 排放係數表**: 完整的係數參照表。
*   **C. 單位換算表**: 各種能源單位的熱值與換算係數。

---

## 3. 系統輸出範例 (System Output Example)

### 3.1 排放源清冊 (Inventory List)
| ID | 排放源名稱 | 類別 | 原始數據 | 單位 | 排放係數 | 係數來源 | 排放量 (tCO2e) | 佐證文件 |
|----|------------|------|----------|------|----------|----------|----------------|----------|
| S1-01 | 一號鍋爐 | 固定燃燒 | 12,500 | L (柴油) | 2.606 | EPA 2023 | 32.575 | 發票.pdf |
| S2-01 | 台北總部 | 外購電力 | 45,000 | kWh | 0.495 | 能源局 112 | 22.275 | 電費單.pdf |

### 3.2 不確定性評估 (Uncertainty)
> **AI 分析**: 
> *   **活動數據**: 來自購油發票與台電電費單，準確度高 (Low Uncertainty)。
> *   **排放係數**: 柴油使用 IPCC 預設值 (Medium Uncertainty)，電力使用能源局公告係數 (Low Uncertainty)。
> *   **綜合評級**: **Level A (低風險)**。
