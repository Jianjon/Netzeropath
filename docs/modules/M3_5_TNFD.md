# 模組 3.5：TNFD 自然相關財務揭露 (TNFD Nature-related Financial Disclosures)

> **版本**: v2.0 (Data-Driven Logic)
> **最後更新**: 2025-12-29
> **設計哲學**: 以終為始 (Outcome-Driven) — 從 IFRS S2 所需數據與 TCFD 可用數據回推流程。

---

## 📋 模組設計邏輯

本模組不單純遵循 LEAP 框架，而是基於**「數據流 (Data Flow)」**設計，確保：
1.  **承接 TCFD (M3)**：最大化利用已識別的氣候實體風險。
2.  **供給 IFRS S2 (M4)**：產出可供財務量化的自然風險數據。
3.  **報告完整度**：最終產出符合 TNFD 4 大支柱的完整報告。

---

## 🔄 跨模組數據生態系

### 輸入流 (Input Stream)
我們不重複收集數據，而是從現有模組「萃取」：

| 來源 | 數據點 | TNFD 轉化邏輯 |
|------|--------|---------------|
| **M0 企業簡介** | 營運據點座標 (Lat/Long) | **Location Interface**：直接用於疊圖分析生態敏感區。 |
| **M0 產業類別** | SASB 行業代碼 | **Sector Baseline**：決定高衝擊產業 (Priority Sector) 的預設依賴清單。 |
| **M3 TCFD** | 實體風險 (Physical Risks) | **Nature Drivers**：氣候變遷 (如乾旱) 直接視為自然驅動因子。 |
| **M3 TCFD** | 轉型風險 (Transition Risks) | **Regulation Alignment**：碳稅與生物多樣性稅往往並行，共用政策情境。 |
| **M3 TCFD** | 治理架構 (Governance) | **Integrated Governance**：整合氣候與自然相關的治理結構。 |

### 輸出流 (Output Stream)
TNFD 的產出必須能「餵給」下一個模組：

| 產出數據 | 目標模組 | 用途 |
|----------|----------|------|
| **自然相關財務風險** | **M4 (IFRS S2)** | 作為 M4+ 的額外風險參數，計算資產減損與營收影響。 |
| **生態依賴脆弱度** | **M4 (IFRS S2)** | 評估供應鏈中斷的潛在成本 (例如：缺水導致停工天數)。 |
| **TNFD 完整報告** | **最終報告書** | 獨立章節或整合至永續報告書。 |

---

## 🧙 8 步驟實務流程 (TCFD Alignment)

我們將 LEAP 方法學 (Locate, Evaluate, Assess, Prepare) 整合至 TCFD 的 8 步驟框架中，以實現一致的使用者體驗：

| 步驟 | 實務名稱 | LEAP / TCFD 對應 | 核心任務 |
|------|----------|-----------|----------|
| 0 | **專案導入** | **Import** | 匯入 M0/M1 公司背景與產業資料 (Sector Baseline) |
| 1 | **治理架構** | **Governance** | 定義董事會與管理層對自然相關風險的監督與職責 |
| 2 | **定位與評價** (L+E) | **Locate & Evaluate** | 識別生態敏感區 (Locate) 並評估依賴與衝擊 (Evaluate) |
| 3 | **重大性評估** (A) | **Assess (Materiality)** | 評估風險與機會的重大性 (Impact & Financial Materiality) |
| 4 | **情境分析** | **Scenario Analysis** | 模擬不同自然情境 (如：Nature Positive vs BAU) 下的韌性 |
| 5 | **指標與目標** | **Metrics & Targets** | 設定核心指標 (Core Metrics) 與以科學為基礎的目標 (SBTN) |
| 6 | **策略與準備** (P) | **Strategy & Prepare** | 制定 AR3T 策略 (Avoid, Reduce, Restore, Regenerate) |
| 7 | **報告生成** | **Report** | 產出符合 TNFD 4 大支柱 (Governance, Strategy, Risk, Metrics) 的報告 |

---

## 🔁 Step I/O 詳細設計

### Step 0: 專案導入 (Import)
*   **Input**: M0 Profile, M1 Industry info.
*   **Process**: 自動帶入公司基本資料與產業特性。
*   **Output**: `ImportedProfile`.

### Step 1: 治理架構 (Governance)
*   **Input**: TCFD Governance data (optional).
*   **Process**: 定義與自然相關的治理政策 (如：原住民權利、人權政策)。
*   **Output**: `TNFDGovernance`.

### Step 2: 定位與評價 (Locate & Evaluate)
*   **Input**: M0 據點, ENCORE 數據.
*   **Process**: 
    1.  **Locate**: 疊圖分析敏感區 (KBA, 保護區)。
    2.  **Evaluate**: 分析依賴 (Dependencies) 與衝擊 (Impacts)。
    3.  **Nexus**: 分析氣候風險與自然的關聯。
*   **Output**: `NatureLocation[]`, `ImpactDependency[]`, `NexusAnalysis[]`.

### Step 3: 重大性評估 (Assess)
*   **Input**: Step 2 的依賴與衝擊.
*   **Process**: 評估風險與機會的規模、發生機率與重大性等級。
*   **Output**: `NatureRisk[]` (含 Materiality Score).

### Step 4: 情境分析 (Scenario Analysis)
*   **Input**: 重大風險.
*   **Process**: 分析在 "Nature Positive" (自然正向) 與 "Business as Usual" (一切照舊) 情境下的影響。
*   **Output**: `NatureScenario[]`.

### Step 5: 指標與目標 (Metrics & Targets)
*   **Input**: 重大議題.
*   **Process**: 選擇 TNFD 核心指標 (Core Global Metrics) 並設定目標 (SBTN alignment).
*   **Output**: `NatureMetric[]`.

### Step 6: 策略與準備 (Strategy & Prepare)
*   **Input**: 重大風險與指標 gap.
*   **Process**: 制定 AR3T 策略 (避免、減少、恢復、再生) 與資源配置。
*   **Output**: `NatureStrategy[]`.

### Step 7: 報告生成 (Report)
*   **Input**: 所有步驟數據.
*   **Process**: 生成 TNFD 揭露報告 (Markdown/PDF).
*   **Output**: `TNFDReport`.

---

## 🎨 UI 元件架構更新

```
src/modules/tnfd-wizard/
├── steps/
│   ├── Step0_ImportData.tsx        # [NEW] M0/M1 導入
│   ├── Step1_Governance.tsx        # [NEW] 治理架構
│   ├── Step2_LocateEvaluate.tsx    # [Refactor] 整合 Locate, Nexus, Evaluate
│   ├── Step3_Assess.tsx            # [Refactor] 原 FinancialRisk, 轉為 Materiality Assess
│   ├── Step4_Scenario.tsx          # [NEW] 情境分析
│   ├── Step5_MetricsTargets.tsx    # [Split] 原 StrategyTargets 拆分
│   ├── Step6_StrategyPrepare.tsx   # [Split] 原 StrategyTargets 拆分
│   └── Step7_Report.tsx            # [Refactor] 報告生成
```
