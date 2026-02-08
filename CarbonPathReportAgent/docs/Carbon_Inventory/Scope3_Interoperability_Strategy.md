# Carbon Inventory: Scope 3 Interoperability & Integrated Reporting Strategy

## 1. 核心策略 (Core Strategy)

本文件定義 **Scope 3 (GHG Protocol)** 與 **Scope 3 (ISO 14064-1)** 兩個模組之間的雙向資料互通邏輯，以及如何將 **Scope 1 & 2** 整合進最終報告中。

**目標**:
1.  **數據不重工**: 用戶在任一模組輸入的活動數據，應能自動轉換至另一模組。
2.  **標準互轉**: 
    *   **ISO -> GHG**: 需執行「缺口分析 (Gap Analysis)」以補齊 15 類別。
    *   **GHG -> ISO**: 需執行「重大性評估 (Significance Assessment)」以篩選報告邊界。
3.  **完整合規**: 最終產出的任一版本報告，皆需包含 Scope 1 & 2 的盤查結果。

---

## 2. 雙向互通流程 (Bi-Directional Workflow)

### 2.1 Scenario A: 從 GHG Protocol 轉換至 ISO 14064-1
*   **特性**: 從「廣泛 (15類別)」轉向「聚焦 (重大排放)」。這是較為自然的收斂過程。
*   **流程**:
    1.  **Mapping (類別映射)**: 系統自動將 GHG 15 類別映射至 ISO 的 Category 3~6。
        *   *Example*: GHG Cat 1 (Purchased Goods) -> ISO Cat 4 (Products used by organization).
        *   *Example*: GHG Cat 4 (Upstream Transport) -> ISO Cat 3 (Transportation).
    2.  **Significance Assessment (重大性評估)**: 
        *   這是 ISO 獨有的關鍵步驟。
        *   系統利用 GHG 盤查出的排放量數據，自動填入「規模 (Magnitude)」分數。
        *   用戶僅需補充「影響力」與「風險」評分，即可完成重大性判定。
    3.  **Exclusion (排除非重大)**: 系統依據評估結果，自動將「非重大」項目移至 ISO 報告的「排除說明」章節。

### 2.2 Scenario B: 從 ISO 14064-1 轉換至 GHG Protocol
*   **特性**: 從「聚焦」轉向「廣泛」。這是一個擴散過程，需要補齊缺口。
*   **流程**:
    1.  **Mapping**: 將 ISO 的重大排放源映射回 GHG 15 類別。
    2.  **Gap Analysis (缺口偵測)**:
        *   GHG Protocol 要求「完整性 (Completeness)」，原則上不能排除類別，除非說明 "Not Relevant"。
        *   系統偵測 ISO 中被判定為 "Non-Significant" 或未盤查的項目。
        *   *Prompt*: "您在 ISO 盤查中排除了 '員工通勤'，但在 GHG Protocol 中這屬於 Cat 7。請問是否要執行 '支出法快篩' 來估算其數據以符合 GHG 要求？"
    3.  **Top-up (補齊數據)**: 針對缺口，引導用戶進行簡易估算 (Spend-based)，以滿足 GHG 的完整揭露要求。

---

## 3. 類別映射表 (Mapping Table)

| GHG Protocol (15 Categories) | ISO 14064-1:2018 (Categories 3-6) | 備註 |
| :--- | :--- | :--- |
| **Cat 1: Purchased Goods & Services** | **Cat 4: Products used by organization** | |
| **Cat 2: Capital Goods** | **Cat 4: Products used by organization** | ISO 將資本財併入 Cat 4 |
| **Cat 3: Fuel & Energy Related** | **Cat 6: Other sources** (通常) | 有時歸類為 Cat 3 或 4，視解讀而定 |
| **Cat 4: Upstream Transport** | **Cat 3: Transportation** | 上游運輸 |
| **Cat 5: Waste Generated in Ops** | **Cat 4: Products used by organization** | 廢棄物處置視為服務採購 |
| **Cat 6: Business Travel** | **Cat 3: Transportation** | 人員運輸 |
| **Cat 7: Employee Commuting** | **Cat 3: Transportation** | 人員運輸 |
| **Cat 8: Upstream Leased Assets** | **Cat 6: Other sources** | |
| **Cat 9: Downstream Transport** | **Cat 3: Transportation** | 下游運輸 |
| **Cat 10: Processing of Sold Products** | **Cat 6: Other sources** | |
| **Cat 11: Use of Sold Products** | **Cat 5: Associated with use of products** | 產品使用階段 |
| **Cat 12: End-of-Life Treatment** | **Cat 6: Other sources** (或 Cat 5) | 產品生命週期終止 |
| **Cat 13: Downstream Leased Assets** | **Cat 5: Associated with use of products** | 資產租賃給他人 |
| **Cat 14: Franchises** | **Cat 6: Other sources** | |
| **Cat 15: Investments** | **Cat 6: Other sources** | |

---

## 4. 整合式報告架構 (Integrated Reporting)

無論產出哪種標準的報告，系統皆強制執行 **"Whole Corporate Inventory"** 策略。

### 4.1 報告結構的一致性
所有 Scope 3 報告的 Chapter 1 (Summary) 必須包含：
1.  **Scope 1 (直接排放)**: 引用 Scope 1 模組的最終數據。
2.  **Scope 2 (能源間接)**: 引用 Scope 2 模組的最終數據 (Market-based & Location-based)。
3.  **Scope 3 (其他間接)**: 本模組的盤查結果。

### 4.2 ISO 驗證特別規範 (ISO Verification Specifics)
針對 ISO 14064-1 報告，需特別強化以下驗證點 (Verification Points)：
1.  **重大性門檻 (Materiality Threshold)**: 必須明確寫出「選取重大排放的具體準則」。
    *   *AI Action*: 檢查報告中是否包含 "Criteria Description" 章節。
2.  **排除理由 (Justification for Exclusions)**: 
    *   *AI Action*: 掃描所有 ISO Cat 3-6 中未報告的子類別，確認是否有文字說明。
3.  **不確定性 (Uncertainty)**:
    *   *AI Action*: 檢查是否對重大排放源進行了不確定性評級。

---

## 5. Agent 協作 (Agent Collaboration)

*   **`InteroperabilityAgent` (互通官)**:
    *   負責執行上述的 Mapping 與 Gap Analysis。
    *   當用戶切換模組 (Switch Module) 時觸發。
*   **`ReportIntegrator` (報告整合官)**:
    *   負責從 Scope 1 & 2 模組抓取數據，並將其格式化為當前報告標準的格式 (如：ISO 格式的 S1/S2 會總表)。
