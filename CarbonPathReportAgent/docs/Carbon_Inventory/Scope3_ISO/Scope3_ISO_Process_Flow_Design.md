# Carbon Inventory (Scope 3 - ISO 14064-1): Granular Process Flow Design

## 1. 設計理念 (Design Philosophy)

本文件定義了一個符合 **ISO 14064-1:2018** 標準的「查證級」盤查流程。
核心機制包括：
1.  **重大性評估 (Significance Assessment)**: 系統化篩選重大間接排放。
2.  **GHG 協作 (Interoperability)**: 支援從 GHG Protocol 15 類別匯入數據，經評估後聚焦於重大項目。
3.  **整合報告**: 最終報告強制包含 Scope 1 & 2 數據。

---

## 2. 詳細流程設計 (Granular Process Flow)

### Phase 1: Plan (重大性鑑別規劃)
**目標**: 建立評估準則，篩選出必須量化的重大排放源。

#### Step 1.1: 資料繼承與邊界 (Data Inheritance)
*   **Input**: Scope 1 `ProjectContext`.
*   **System Action**: 自動鎖定 Scope 1 設定 (邊界、據點、基準年)。
    *   **Industry Mapping**: 根據專案 SASB 產業，自動載入相關的重大性評估預設準則。

#### Step 1.2: GHG 數據導入 (Import from GHG Protocol) - *Interoperability*
*   **Condition**: 若用戶已完成 GHG Protocol 盤查 (15類別)。
*   **System Action (InteroperabilityAgent)**:
    *   **Mapping**: 將 GHG 15 類別映射至 ISO 14064-1 Categories 3-6。
    *   **Pre-fill**: 自動填入各類別的排放規模 (Scale) 數據，作為評分依據。
    *   *Prompt*: "已從 GHG 模組匯入數據。Cat 1 (採購) 排放量佔比高達 60%，系統建議在重大性評估中給予 '規模: 5分'。"

#### Step 1.3: 重大性準則設定 (Significance Criteria Setting)
*   **AI Agent (SignificanceEvaluator)**:
    *   引導用戶設定評估準則 (規模、影響力、風險、利害關係人) 與權重。

#### Step 1.4: 鑑別評估矩陣 (Significance Assessment Matrix)
*   **User Action**: 對各類別進行評分。
*   **Constraint**: 評分為「重大」的項目，也必須在 GHG 模組中被標記為 Relevant。

---

### Phase 2: Do (執行與量化) - **核心重構區**
**目標**: 針對 **Significant Sources**，執行精確量化。

#### Step 2.1: 重大源清單展開 (Material Source Listing)
*   **Rule**: 對於重大項目，不能只有總數，必須有明細。
*   **User Action**: 建立詳細清冊 (如：針對 "重大" 的運輸類別，列出具體物流路線)。
    *   **AI Suggestion**: 系統依產業與重大性類別，提供活動來源範本 (Presets)。

#### Step 2.2: 活動數據收集與係數選定
*   **User Action**: 輸入活動數據。
*   **AI Agent (QuantificationAgent)**:
    *   **Smart Mapping**: 支援 "自然語言輸入"，自動匹配量化方法。
    *   **Normalization**: 自動清洗供應商名稱。
    *   **Factor Matching**: 推薦係數。
    *   **Data Imputation**: 對缺失數據進行 AI 補值 (標記為 Estimated)。
    *   **Uncertainty Tagging**: 針對選用的係數，自動標註其 **不確定性等級 (Low/Medium/High)**。這是 ISO 查證重點。

---

### Phase 3: Check (查核與驗證)
**目標**: 確保評估程序合規，排除理由充分。

#### Step 3.1: 準則一致性檢查 (Criteria Consistency Check)
*   **Agent (VerificationReadyAuditor)**:
    *   掃描評估矩陣，確認評分邏輯一致性。

#### Step 3.2: 排除理由驗證 (Justification Validation)
*   **Agent**:
    *   檢查「非重大」項目是否有充分的排除理由 (Justification)。

---

### Phase 4: Act (整合報告與揭露)
**目標**: 產出 ISO 14064-1 合規報告，包含範疇一二結果。

#### Step 4.1: 報告生成 (Report Generation)
*   **System**: 彙整 Scope 1, 2, 3 數據。
*   **Content**:
    *   **Scope 1 & 2 Summary**: 引用自 `ProjectContext`。
    *   **Scope 3 Significance**: 完整揭露重大性評估程序與結果。
    *   **Detailed Audit Trail**: 包含每個重大排放源的詳細計算過程、係數來源與 AI 補值紀錄 (ISO 查證證據)。
    *   **Exclusions**: 排除清單與理由。
