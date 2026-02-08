# Carbon Inventory (Scope 1 & 2): Granular Process Flow Design

## 1. 設計理念 (Design Philosophy)

本文件定義了一個**「查證級 (Verification-Ready)」**的溫室氣體盤查流程。我們的目標是確保數據源頭可追溯，並通過主動的 AI 偵測來減少人為遺漏與錯誤。

---

## 2. 細膩化盤查流程 (Granular Process Flow)

### Phase 1: 邊界設定與基準 (Boundary & Baseline)

#### Step 1.1: 組織邊界判定 (Organizational Boundary)
*   **User Action**: 輸入公司股權結構圖或子公司列表。
*   **AI Agent (InventoryGuide)**:
    *   分析股權比例與控制權 (財務/營運)。
    *   **Output**: 建議採用「控制權法」或「股權比例法」，並列出應納入盤查的子公司/據點清單。
    *   *Check*: 提示用戶是否有「租賃資產」或「外包營運」，避免邊界遺漏。

#### 2. 詳細流程設計 (Detailed Process Flow) - PDCA Cycle

### Phase 1: 規劃 (Plan)
**目標**: 確立盤查邊界與基礎設定。

#### Step 1.1: 邊界設定 (Boundary Setting)
*   **System**: 提供「營運控制權法」、「財務控制權法」、「股權持分法」選項。
*   **AI Agent (BoundaryAdvisor)**: 根據用戶輸入的公司結構（如：是否有子公司、合資企業），建議最合適的邊界設定法。
    *   *Example*: "您有持股 40% 的合資工廠，建議使用股權持分法以反映實際責任。"

#### Step 1.2: 基準年設定 (Base Year)
*   **User Action**: 設定盤查基準年 (如 2023)。

---

### Phase 2: 執行 (Do)
**目標**: 識別排放源、收集數據並計算排放量。

#### Step 2.1: 排放源鑑別 (Source Identification) - 場域導向
*   **System**: 採用 **「場域 (Location) -> 類別 (Category)」** 的雙層架構。
*   **User Action**: 
    1.  建立場域 (如：台北總部、台中工廠、會議室 A)。
    2.  選擇類別 (如：固定燃燒)。
    3.  AI 推薦排放源 -> 輸入 **「自訂名稱」** (如：AC-01) 與確認。
*   **Scope 1**: 固定燃燒, 移動燃燒, 逸散排放, 製程排放.
*   **Scope 2**: 外購電力.
*   **Guidance**: 系統提供「？」小提示，說明該設備的數據來源 (如：查看銘牌、電費單)。

#### Step 2.2: 年度數據收集 (Data Collection)
*   **User Action**: 依據 **場域分組** 輸入年度總量。
*   **UI**: 清單顯示「自訂名稱」，方便用戶對照盤查清冊。
*   **AI Agent**: 提供單位換算與數據估算。

#### Step 2.3: 係數計算 (Calculation)
*   **System**: 自動匹配 EPA 係數，並允許手動編輯。
*   **Output**: 計算出 tCO2e。

---

### Phase 3: 查核 (Check)
**目標**: 確保數據品質與完整性。

#### Step 3.1: 數據品質檢核 (QA/QC)
*   **System**: 自動掃描數據缺漏與異常。
*   **AI Agent**: 執行不確定性分析，標示高風險數據。

#### Step 3.2: 內部稽核 (Internal Audit)
*   **System**: 提供稽核軌跡與變更紀錄。

---

### Phase 4: 行動 (Act)
**目標**: 產出報告與設定減量目標。

#### Step 4.1: 報告生成 (Reporting)
*   **System**: 自動生成符合 ISO 14064-1 規範的盤查報告書。

#### Step 4.2: 減量目標 (Target Setting)
*   **User Action**: 設定短中長期減量目標 (SBTi)。

---

## 3. AI Agent 架構設計 (Agent Architecture)

為了支援 PDCA 循環，我們將 AI Agents 重新劃分如下：

| PDCA Phase | Agent Name | Role & Responsibility | Wrapper Context |
| :--- | :--- | :--- | :--- |
| **Plan (規劃)** | **BoundaryAdvisor** | **邊界顧問**：分析公司股權結構，建議控制權法或股權持分法。 | `CARBON_SCOPE_1_2` |
| **Do (執行)** | **SourceIdentifier** | **排放源偵探**：基於產業類別 (Category-First) 推薦排放源。 | `CARBON_SCOPE_1_2` |
| **Do (執行)** | **FactorMatcher** | **係數匹配師**：自動從 EPA 資料庫匹配係數，並支援手動修正。 | `CARBON_SCOPE_1_2` |
| **Check (查核)** | **QualityAuditor** | **品質稽核員**：執行完整性檢核 (Completeness) 與不確定性分析。 | `CARBON_SCOPE_1_2` |
| **Act (行動)** | **ReportGenerator** | **報告撰寫員**：彙整數據與方法學，生成 ISO 14064-1 報告草稿。 | `CARBON_SCOPE_1_2` |

### 3.1 模組整合 (Module Wrapper Integration)
所有 Scope 1 & 2 的子模組皆透過 `BaseModuleWrapper` 整合，共享 `CARBON_SCOPE_1_2` 的 Context。這確保了：
1.  **數據共享**: Plan 階段設定的邊界，Do 階段可直接讀取。
2.  **AI 上下文**: AI 助理在任何階段都能掌握完整的盤查進度與數據。
3.  **一致性**: 使用統一的 UI 框架與導航體驗。
