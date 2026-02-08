# Carbon Inventory (Scope 3 - ISO 14064-1): Report Structure Specification

## 1. 報告目標 (Report Objective)

產出符合 **ISO 14064-1:2018 第 9 章 (Reporting)** 要求之溫室氣體盤查報告書。
報告重點在於完整揭露 **重大性評估流 (Significance Assessment Process)**，證明哪些間接排放源被納入、哪些被排除，以及其量化結果的不確定性。

---

## 2. 文件結構 (Document Structure)

1.  **報告資訊 (Reporting Information)**
2.  **邊界設定 (Boundaries)**
3.  **重大性評估 (Significance of Indirect Emissions)**
4.  **排放清冊 (Quantified GHG Inventory)**
5.  **詳細計算說明書與審計鏈 (Detailed Audit Trail)**
6.  **量化方法與數據 (Quantification Methodologies)**
7.  **不確定性分析 (Uncertainty)**
8.  **附錄 (Appendices)**

---

## 3. 詳細內容規範 (Detailed Content Spec)

### Ch 1. 報告資訊 (Reporting Information)
*   **1.1 報告組織**: 公司名稱、地址、聯絡人。
*   **1.2 報告期間**: 覆蓋的時間範圍。
*   **1.3 聲明**: 符合 ISO 14064-1:2018 之聲明。

### Ch 2. 邊界設定 (Boundaries)
*   **2.1 組織邊界**: 控制權法 / 股權持分法。
    *   *Constraint*: 必須與 Scope 1 一致。
*   **2.2 報告邊界**: 說明涵蓋的間接排放類別 (Category 3-6)。

### Ch 3. 重大性評估 (Significance of Indirect Emissions)
*   **3.1 評估準則 (Criteria)**
    *   *Spec*: 列出設定的準則 (如：規模、影響力、風險) 與定義。
*   **3.2 評估過程 (Process)**
    *   *Spec*: 描述評分方法與篩選門檻。
*   **3.3 評估結果 (Results)**
    *   *Table*: 每個類別的評分與最終判定 (Significant / Non-significant)。
*   **3.4 排除說明 (Exclusions)**
    *   *Important*: 針對被判定為「重大」但未量化的項目，或被判定為「非重大」排除的項目，提供合理性說明 (Justification)。

### Ch 4. 排放清冊 (Quantified GHG Inventory)
*   **4.1 總表**:
    *   Scope 1, Scope 2, Scope 3 (Significant) 總量。
*   **4.2 間接排放詳表 (Indirect Emissions Breakdown)**:
    *   Cat 3: 運輸 (Transportation)
    *   Cat 4: 採購 (Products used by organization)
    *   Cat 5: 產品使用 (Associated with use of products)
    *   Cat 6: 其他 (Other sources)
    *   *Granularity*: 需列出每個重大子類別 (如：國內運輸、國際海運)。
    
### Ch 5. 詳細計算說明書與審計鏈 (Detailed Audit Trail)
*   **5.1 逐筆計算軌跡**: 針對「重大」排放源，列出每筆資料的計算公式。
*   **5.2 AI 資料歷程**: 標記 AI 自動填補 (Imputation) 或智能匹配 (Smart Mapping) 的數據點，確保查證透明度。
*   **5.3 係數來源**: 具體引用來源。

### Ch 6. 量化方法與數據 (Quantification Methodologies)
*   **5.1 方法說明**: 說明每個類別使用的量化模型 (Activity Data x Factor)。
*   **5.2 係數來源**: 引用之 GWP 值與排放係數庫。
*   **5.3 變更說明**: 若與基準年不同，需說明方法學變更。

### Ch 7. 不確定性分析 (Uncertainty)
*   **6.1 評估方法**: 說明使用定性 (High/Med/Low) 或定量 (Monte Carlo / Error Propagation) 分析。
*   **6.2 結果揭露**: 針對整體清冊與個別重大項目揭露不確定性範圍。
    *   *Example*: "Category 4 (Purchase) - High Uncertainty due to use of spend-based data."

---

## 4. 格式與查證要求

*   **透明度 principle**: 所有假設與估算皆需揭露。
*   **完整性 principle**: 除非有正當理由，否則不得排除重大排放源。
