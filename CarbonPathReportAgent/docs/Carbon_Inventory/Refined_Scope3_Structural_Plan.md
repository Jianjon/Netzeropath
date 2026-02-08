# Refined Scope 3 Architecture Plan (Rigorous PDCA & Granular Execution)

## 📌 核心目標 (Core Objective)

1.  **資料繼承 (Data Inheritance)**: Scope 3 模組必須直接繼承 Scope 1 & 2 已定義的「組織邊界」、「基準年」與「營運據點」資訊，確保全公司盤查的一致性。
2.  **執行細緻化 (Granular "Do" Phase)**: 複製 Scope 1 模組的成功模式，將 Scope 3 的執行流程拆解為 **「排放源拆解 (Source ID) -> 活動數據輸入 (Activity Data) -> 係數精準匹配 (Factor Selection)」** 三部曲。用戶擁有最終編輯權，AI 扮演輔助與除錯角色。

---

## 🔗 模組整合：資料繼承策略

**原則**: Scope 3 不是孤島。在進入 Scope 3 模組時，系統應自動載入 Scope 1 建立的 `ProjectContext`。

*   **組織邊界 (Organizational Boundary)**:
    *   直接沿用 Scope 1 設定的「控制權法」或「股權持分法」。
    *   *應用*: 若 Scope 1 排除某子公司，Scope 3 亦應排除（或依規納入 Cat 15 投資）。
*   **營運據點 (Facilities/Locations)**:
    *   沿用 Scope 1 建立的據點清單（如：台北總部、台中廠）。
    *   *應用*: 盤查 Cat 5 (營運廢棄物) 或 Cat 7 (員工通勤) 時，直接依據點進行分組盤查，而非全公司混在一起。
*   **基準年 (Base Year)**:
    *   統一使用 Scope 1 設定的基準年，確保 S1+S2+S3 數據可合併進行 SBTi 目標設定。

---

## 🏗️ 模組 1: Scope 3 - GHG Protocol (15 Categories)

### PDCA 深度解析

#### **Phase 1: Plan (規劃與篩選)**
*   **Agent: `CategoryScreeningAgent`**
*   **流程**:
    1.  **繼承邊界**: 讀取 Scope 1 資料。
    2.  **類別快篩**: 用戶回答問卷，AI 判定 15 類別的「相關性」。
    3.  **支出法熱點分析**: 上傳財務報表，AI 標示出「高排放熱點 (Hotspots)」，這些熱點在 "Do" 階段將被強制要求進行精細盤查。

#### **Phase 2: Do (執行與量化) - 核心重構區**
**設計哲學**: 比照 Scope 1，不能只有「類別總數」，必須有「明細清單」。

*   **Step 2.1: 排放源細緻化拆解 (Granular Source Identification)**
    *   **場景**: 以 **Cat 1 (購買商品)** 為例。
    *   **User Action**: 用戶不只輸入 "Cat 1"，而是建立具體 **「採購項目 (Line Items)」**。
        *   *Item 1*: "供應商 A - 304 不鏽鋼板"
        *   *Item 2*: "供應商 B - PET 塑膠粒"
    *   **AI Agent**: 根據公司的採購類別，自動建議常見的排放源清單供用戶勾選。

*   **Step 2.2: 活動數據輸入 (Activity Data Entry)**
    *   **場景**: 針對每個「採購項目」輸入數據。
    *   **UI 設計**: 提供專屬表單，而非通用欄位。
        *   *欄位*: [數量] [單位 (kg/ton/m3)] [數據期間] [數據品質 (供應商提供/估算)]
    *   **User Validity**: 用戶可隨時修改數據，AI 負責檢查異常值 (例如：鋼鐵採購量異常低，與營收不符)。

*   **Step 2.3: 係數智能匹配 (Interactive Factor Selection)**
    *   **場景**: 幫 "304 不鏽鋼板" 找係數。
    *   **AI Agent**:
        1.  搜尋係數庫 (IPCC, DEFRA, Ecoinvent)。
        2.  **推薦**: "建議使用 `Steel, stainless, 304, cold rolled (Ecoinvent v3.8)` - 6.1 kgCO2e/kg"。
        3.  **候選**: 同時列出 "Global Average", "China Grid" 等選項。
    *   **User Action**: 用戶確認 AI 建議，或手動搜尋/更換係數。**這是用戶介入的關鍵點。**

#### **Phase 3: Check (查核)**
*   **Agent: `Scope3Auditor`**
    *   **任務**: 檢查 "Do" 階段的每一筆明細。
    *   *Rule*: "Cat 1 的前十大採購項目是否都使用了重量數據而非支出數據？"

#### **Phase 4: Act (報告)**
*   產出明細級別的盤查清冊 (Inventory List)。

---

## 🏗️ 模組 2: Scope 3 - ISO 14064-1 (Indirect Emissions)

### PDCA 深度解析

#### **Phase 1: Plan (重大性鑑別)**
*   **流程**:
    1.  **繼承**: 匯入組織邊界。
    2.  **準則設定**: 設定「重大性門檻」。
    3.  **鑑別矩陣**: 用戶對各排放源評分，系統產出「重大排放源清單」。

#### **Phase 2: Do (執行與量化) - 核心重構區**
**重點**: 針對「重大」排放源，執行與 Scope 1 同等級的盤查。

*   **Step 2.1: 重大源清單建立 (Material Source Listing)**
    *   **邏輯**: 系統鎖定 Phase 1 鑑別出的重大項目 (如：產品使用階段及生命週期終止)。
    *   **User Action**: 針對這些項目建立詳細清冊。
        *   *Example (運輸)*: 建立 "路線 A: 台北-高雄", "路線 B: 出口美國"。

*   **Step 2.2: 數據收集 (Data Collection)**
    *   **User Action**: 輸入 [車次] x [距離] x [載重率]。
    *   **AI Agent**:
        *   **Gap Analysis**: "偵測到您有出口業務，但缺少海運/空運的航程數據，是否補齊？"

*   **Step 2.3: 係數選定 (Factor Selection)**
    *   **流程**: 類似 GHG 模組，AI 推薦係數 -> 用戶確認。
    *   **特色**: 針對 ISO，AI 會特別標註該係數的 **「不確定性 (Uncertainty)」** 區間，這是 ISO 報告的必填項。

#### **Phase 3: Check (品質保證)**
*   **Agent**: 驗證重大性鑑別結果與盤查邊界的一致性。

#### **Phase 4: Act (報告)**
*   生成 ISO 14064-1 報告，包含「排除說明」與「不確定性分析」。

---

## � 用戶體驗對照表 (User Experience Mapping)

| 步驟 | Scope 1 (現有) | **Scope 3 (新設計)** | 互動模式 |
| :--- | :--- | :--- | :--- |
| **1. 邊界** | 設定控制權法 | **自動繼承** Scope 1 設定 | 自動化 |
| **2. 識別** | 建立 "備用發電機 A" | 建立 **"供應商 A - 鋼材"** (GHG) 或 **"海運路線"** (ISO) | 用戶主導，AI 輔助 |
| **3. 數據** | 輸入耗油量 (L) | 輸入 **採購量 (kg)** 或 **延噸公里 (t-km)** | 用戶填寫 |
| **4. 係數** | AI 推薦柴油係數 -> 用戶確認 | AI 推薦 **物料/運輸係數** -> **用戶確認/修改** | **人機協作 (關鍵)** |
| **5. 檢查** | 異常值偵測 | **熱點檢查** (確保大額項目準確) | AI 主動提示 |
