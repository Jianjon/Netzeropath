# Carbon Inventory (Scope 3 - GHG Protocol): Report Structure Specification

## 1. 報告目標 (Report Objective)

本規範定義了 ADK Scope 3 模組生成的報告結構。
核心目標是產出符合 **GHG Protocol Corporate Value Chain (Scope 3) Standard** 之要求，並具備 **查證就緒 (Search-Ready / Verification-Ready)** 品質的完整報告文件。
報告內容須展現與 Scope 1 & 2 的一致性，並詳細揭露數據來源、假設與不確定性。

---

## 2. 文件結構 (Document Structure)

報告應包含以下七大章節：

1.  **執行摘要 (Executive Summary)**
2.  **盤查邊界與基準 (Boundaries & Baseline)**
3.  **方法學與流程 (Methodology & Process)**
4.  **盤查結果詳析 (Inventory Analysis)**
5.  **詳細計算說明書與審計鏈 (Detailed Audit Trail)**
6.  **數據品質與不確定性 (Data Quality & Uncertainty)**
7.  **減量目標 (SBTi Targets)**
8.  **附錄 (Appendices)**

---

## 3. 詳細內容規範 (Detailed Content Spec)

### Ch 1. 執行摘要 (Executive Summary)
*   **1.1 總排放量**: Scope 1, 2, 3 總表與圓餅圖。
*   **1.2 Scope 3 概況**: 15 類別的排放佔比熱點圖 (Hotspot Map)。
*   **1.3 主要發現**: 前三大排放源 (e.g., Cat 1 Purchasing, Cat 11 Use of Sold Products)。

### Ch 2. 盤查邊界與基準 (Boundaries & Baseline)
*   **2.1 組織邊界 (Organizational Boundary)**
    *   *Spec*: 明確說明繼承自 Scope 1 的邊界設定 (控制權法/股權持分法)。
    *   *Content*: 子公司/關係企業納入與排除清單。
*   **2.2 基準年 (Base Year)**
    *   *Spec*: 定義基準年 (如 2023) 及其選擇理由。
*   **2.3 報告期間 (Reporting Period)**
    *   *Spec*: 起訖日期 (如 2023-01-01 至 2023-12-31)。

### Ch 3. 方法學與流程 (Methodology & Process)
*   **3.1 鑑別與篩選 (Identification & Screening)**
    *   *Spec*: 展示 15 類別的篩選矩陣 (Relevance Matrix)。
    *   *Table Column*: [類別] [是否相關] [相關性準則] [排除理由]。
*   **3.2 計算方法 (Calculation Methods)**
    *   *Spec*: 說明針對不同優先級類別所採用的方法 (Hybrid, Average-data, Spend-based)。
    *   *Rationale*: 解釋為何某些類別使用支出法 (非重大)，而某些使用活動數據法 (重大)。
*   **3.3 係數來源 (Emission Factors Source)**
    *   *Spec*: 列出引用的資料庫版本 (IPCC AR6, Ecoinvent 3.8, DEFRA 2023)。

### Ch 4. 盤查結果詳析 (Inventory Analysis)
*   **4.1 總表 (Summary Table)**
    *   15 類別排放量 (tCO2e) 與佔比 (%)。
*   **4.2 上游排放 (Upstream Emissions)**
    *   *Detail*: 針對 Cat 1~8 的細項分析。
    *   *Granularity*: 對於 Cat 1，需展開至主要原物料類別。
*   **4.3 下游排放 (Downstream Emissions)**
    *   *Detail*: 針對 Cat 9~15 的細項分析。
    
### Ch 5. 詳細計算說明書與審計鏈 (Detailed Audit Trail)
*   **5.1 計算過程揭露**: 針對每筆數據列出完整公式 (e.g., Activity x Factor = Emissions)。
*   **5.2 係數來源追溯**: 明確列出係數來源庫 (e.g., EPA 2023, IPCC AR6)。
*   **5.3 AI 介入標記**: 標示由 AI 自動補值 (Imputation) 或正規化 (Normalization) 的數據，供查證員特別關注。

### Ch 6. 數據品質與不確定性 (Data Quality & Uncertainty)
*   **5.1 數據源分佈 (Data Source Distribution)**
    *   *Chart*: Primary Data vs Secondary Data vs Spend-based Data 的比例。
*   **5.2 完整性檢核 (Completeness Check)**
    *   *Spec*: 說明是否達成 100% 重大類別盤查。
*   **5.3 不確定性分析 (Uncertainty Analysis)**
    *   *Spec*: 針對主要排放源的定性或定量不確定性評估 (+/- %)。

### Ch 7. 減量目標 (SBTi Targets)
*   **6.1 Scope 3 目標與承諾**
    *   *Condition*: 若 Scope 3 > 40% 總排放，列出擬定的減量目標。
    *   *Format*: "到 2030 年，針對 Cat 1 與 Cat 11 減少 25% 絕對排放量 (基準年 2023)。"

### Ch 8. 附錄 (Appendices)
*   詳細採購係數對照表。
*   參考文獻。

---

## 4. 格式要求 (Formatting)

*   **數值格式**: tCO2e (公噸二氧化碳當量)，保留小數點後兩位。
*   **GWP 版本**: 預設使用 IPCC AR6 (可調整)。
*   **標示**: 估算值需標註 "Estimated"，實測值標註 "Measured"。
