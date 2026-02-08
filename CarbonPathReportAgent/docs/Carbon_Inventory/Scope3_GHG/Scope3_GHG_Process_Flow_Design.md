# Carbon Inventory (Scope 3 - GHG Protocol): Granular Process Flow Design

## 1. 設計理念 (Design Philosophy)

本文件定義了一個符合 **GHG Protocol Corporate Value Chain (Scope 3) Standard** 的「查證級」盤查流程。
核心變革為引入 **PDCA 循環**、**資料繼承 (Data Inheritance)** 機制，以及支援 **ISO 14064-1 數據導入 (Import from ISO)**，確保雙模組間的互通性與資料一致性。

---

## 2. 詳細流程設計 (Granular Process Flow)

### Phase 1: Plan (規劃與邊界)
**目標**: 繼承 Scope 1 基礎資料，考慮從 ISO 模組導入數據，並確立 Scope 3 (15類別) 的盤查邊界。

#### Step 1.1: Scope 1 資料繼承 (Data Inheritance)
*   **Input**: `ProjectContext` (from Scope 1 Module)
*   **System Action**:
    *   **組織邊界**: 自動鎖定 Scope 1 設定的控制權法或股權持分法。
    *   **基準年**: 沿用 Scope 1 設定。
    *   **營運據點**: 匯入據點清單。
    *   **產業地圖 (New)**: 自動讀取專案產業 (SASB) 並映射至 5 大 AI 推薦類別 (F&B, Mfg, etc.)。

#### Step 1.2: ISO 數據導入 (Import from ISO Module) - *Interoperability*
*   **Condition**: 若用戶已完成 ISO 14064-1 盤查。
*   **System Action (InteroperabilityAgent)**:
    *   **Mapping**: 自動將 ISO Cat 3-6 的排放源映射至 GHG Protocol 15 類別。
    *   *Example*: ISO Cat 4 (產品使用) -> GHG Cat 1 (Purchasing) & Cat 2 (Capital Goods)。
    *   **Gap Analysis**: 偵測 GHG 15 類別中，尚未被 ISO 覆蓋的項目 (因 ISO 僅關注重大項目)。
*   **AI Agent**:
    *   *Prompt*: "已從 ISO 模組匯入重大排放源。偵測到 Cat 7 (員工通勤) 在 ISO 中被排除，但為了符合 GHG Protocol 完整性原則，建議補充相關數據（可使用支出法估算）。"

#### Step 1.3: 類別篩選 (Category Screening)
*   **AI Agent (CategoryScreeningAgent)**:
    *   引導用戶檢視 15 類別 (特別是上述 Gap Analysis 識別出的缺口)。
    *   **Relevance Test**: 依據產業特徵建議相關性。

#### Step 1.4: AI 資料需求快篩 (AI Data Requirement Checklist)
*   **System**: 基於產業類別，AI 自動生成「必填資料檢核表」(e.g., 餐飲業必填: 食材採購重量)。
*   **User Action**: 確認缺失項目。

#### Step 1.5: 支出法熱點分析 (Spend-based Hotspot Analysis)
*   **System**: 依據估算結果，將類別標記為 Priority, Optional 或 Not Relevant。

---

### Phase 2: Do (執行與量化) - **核心重構區**
**目標**: 針對 **Priority Categories**，建立查證級的活動數據清冊。

#### Step 2.1: 排放源拆解 (Source Decomposition)
*   **Concept**: 類別 (Category) -> 項目 (Line Item)。
*   **User Action**: 針對 Priority 類別建立具體清單。
    *   **AI Activity Generation (Feature)**: 系統依產業自動帶入推薦活動來源 (e.g. "購買商品: 牛肉")。
    *   *Note*: 若數據來自 ISO 匯入，此表單會預先填入 ISO 模組已建立的活動數據。

#### Step 2.2: 活動數據收集 (Activity Data Collection)
*   **User Action**: 輸入具體活動數據 (Quantity, Unit, Period)。
    *   **Smart Mapping (Feature 3)**: 支援 "自然語言輸入" (e.g. "Printing $5000")，AI 自動分類並填寫。
    *   **normalization (Feature 2)**: AI 自動合併同名供應商 (e.g. "Uber" + "Uber Inc.")。
*   **AI Agent**: 單位驗證與異常偵測。

#### Step 2.3: 係數智能匹配 (Smart Factor Selection)
*   **AI Agent (EmissionFactorAgent)**:
    *   從係數庫搜尋匹配係數。
    *   **AI Imputation (Feature 4)**: 若缺係數，AI 自動填入產業平均值 (標記為 Estimated)。
*   **User Action**: 確認或更換係數。

#### Step 2.4: 即時熱點分析 (Real-time Hotspot Analysis)
*   **System (Feature 5)**: 面板即時顯示 Top Emitters 與改善建議。

---

### Phase 3: Check (查核與驗證)
**目標**: 確保數據品質符合查證標準。

#### Step 3.1: 完整性查核 (Completeness Check)
*   **Agent (InventoryAuditor)**:
    *   檢查 Priority 類別是否皆使用活動數據法。
    *   檢查由 ISO 匯入的數據是否完整覆蓋 GHG 的分類定義。

#### Step 3.2: 邏輯一致性檢查 (Consistency Check)
*   **Agent**: 比對 Scope 3 與 S1/S2 數據邏輯。

---

### Phase 4: Act (報告與目標)
**目標**: 產出報告並設定減量策略。

#### Step 4.1: 清冊與報告生成 (Inventory Generation)
*   **System**: 彙整 S1, S2, S3 數據。
*   **Content**:
    *   **Scope 1 & 2 Summary**: 引用自 `ProjectContext`。
    *   **Scope 3 Inventory**: 15 類別詳細清冊。
    *   **Audit Trail (Feature 6)**: 詳細計算說明書 (公式、係數來源、AI 補值紀錄)。

#### Step 4.2: SBTi 目標建議 (Target Setting)
*   **AI Agent**: 若 S3 > 40% 總排放，建議設定 SBTi 目標。
