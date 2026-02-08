# IFRS S2 模組流程與輸入/輸出 (I/O) 設計

本文件詳細定義 IFRS S2 模組的各階段流程，以及每個步驟的輸入數據（含 TCFD 來源）與輸出產物。

## 流程圖總覽

```mermaid
graph TD
    Step0[TCFD 模組 (定性分析)] -->|匯入數據| Step1
    Step1[Step 1: 數據導入與篩選] -->|確認範圍| Step2
    Step2[Step 2: 財務參數化] -->|財務參數| Step3
    Step3[Step 3: 財務影響量化] -->|量化數據| Step4
    Step3 -->|量化數據| Step5
    Step4[Step 4: 策略成本估算] -->|成本效益| Step5
    Step5[Step 5: 淨影響與 ROI] -->|淨影響數據| Step7
    Step6[Step 6: 價值鏈分析] -->|價值鏈影響| Step7
    Step7[Step 7: 報告生成] -->|完整報告| Output[IFRS S2 財務揭露報告]
```

---

## 詳細 I/O 定義

### Step 1: 數據導入與篩選 (Data Import & Selection)

此步驟是與 TCFD 模組的接點，負責將定性分析轉化為量化分析的起點。

*   **輸入 (Input) - 來自 TCFD 模組**:
    *   **Company Profile**: 產業、營收、地區、描述。
    *   **Significant Risks/Opportunities**: 已識別的高優先級風險與機會清單。
        *   *Data Structure*: `{ id, text, category, subCategory, timeHorizon }`
    *   **Risk-Asset Mappings**: 風險與資產的關聯。
        *   *Data Structure*: `{ riskId, mapping: { facilities[], productLines[], suppliers[] } }`
    *   **Strategies**: 初步擬定的應對策略（定性描述）。
    *   **Scenarios**: 情境分析結果（定性描述）。

*   **處理 (Process)**:
    *   用戶檢視匯入的清單。
    *   勾選要進行「財務量化」的重點項目（通常是 Materiality 最高的項目）。

*   **輸出 (Output)**:
    *   **Selected Risks List**: 確定進入 IFRS S2 量化流程的風險清單。
    *   **Initial Asset List**: 需進行財務評估的資產清單。
    *   **Selected Industry Template**: 系統自動匹配的 IFRS S2 產業範本 (PDF)，將作為後續報告生成的參考基準。

---

### Step 2: 財務參數化 (Financial Parameterization)

AI 引導用戶為每個受影響的資產設定關鍵財務參數，這是量化的基礎。

*   **輸入 (Input)**:
    *   **Selected Risks List** (from Step 1)
    *   **Asset List** (from Step 1)
    *   **Company Profile** (Industry)

*   **AI 處理 (Agent: FinancialImpactAgent)**:
    *   分析資產類型與風險類型。
    *   生成「財務數據需求清單」(Required Fields)。
    *   *Prompt 邏輯*: "針對[半導體業]的[晶圓廠]，評估[缺水風險]，需要哪些財務數據？(如：日用水量、水車成本、停工日營收損失)"

*   **用戶輸入 (User Input)**:
    *   填寫 AI 建議的財務欄位數值 (如：日營收 = 5000萬, 毛利率 = 40%)。

*   **輸出 (Output)**:
    *   **Asset Financial Data**: 每個資產的關鍵財務參數。
        *   *Data Structure*: `{ assetId, parameters: { dailyRevenue: 5000, insuranceCoverage: 100... } }`

---

### Step 3: 財務影響量化 (Financial Impact Quantification)

核心運算步驟，將風險情境結合財務參數，計算具體損失金額。

*   **輸入 (Input)**:
    *   **Selected Risks** (from Step 1)
    *   **Asset Financial Data** (from Step 2)
    *   **Scenarios** (from TCFD - 用於設定樂觀/悲觀的情境參數，如停工天數)

*   **AI 處理 (Agent: FinancialImpactAgent)**:
    *   建構計算模型 (Formula Construction)。
    *   執行運算：`財務影響 = f(風險參數, 財務參數)`。
    *   生成三種情境數值 (Optimistic, Baseline, Pessimistic)。
    *   生成計算邏輯說明 (Rationale)。

*   **輸出 (Output)**:
    *   **Financial Impact Assessment**:
        *   **Current Impact**: 當期預估損失。
        *   **Projected Impact**: 短、中、長期的預估損失 (Annualized)。
        *   **Scenarios**: 三種情境的數值範圍。
        *   **Assumptions**: 計算假設。

---

### Step 4: 策略成本估算 (Strategy Cost Estimation)

將 TCFD 的定性策略轉化為具體的投資計畫。

*   **輸入 (Input)**:
    *   **Strategies** (from TCFD - 文字描述)
    *   **Financial Impact** (from Step 3 - 作為成本效益的對照基準)

*   **AI 處理 (Agent: StrategyCostAgent)**:
    *   分析策略內容。
    *   估算成本結構 (CapEx, OpEx)。
    *   預估減緩效益 (Mitigation Rate %)。

*   **用戶輸入 (User Input)**:
    *   確認或調整 AI 預估的成本與效益。

*   **輸出 (Output)**:
    *   **Strategy Cost Analysis**:
        *   **One-time Cost**: 一次性投入成本。
        *   **Annual Cost**: 年度維護成本。
        *   **Expected Benefit**: 預期可減少的財務損失金額。

---

### Step 5: 淨影響與 ROI (Net Impact & ROI)

計算策略實施後的最終財務狀況。

*   **輸入 (Input)**:
    *   **Financial Impact** (from Step 3 - 原始風險)
    *   **Strategy Cost Analysis** (from Step 4 - 減緩措施)

*   **處理 (Process - Deterministic Calculation)**:
    *   `淨影響 = 原始影響 - (原始影響 * 減緩比例) + 策略成本`
    *   `ROI = (避免的損失 - 策略成本) / 策略成本`

*   **輸出 (Output)**:
    *   **Net Financial Impact**: 策略實施後的剩餘風險價值。
    *   **ROI Analysis**: 策略的投資報酬率。

---

### Step 6: 價值鏈分析 (Value Chain Analysis)

針對 IFRS S2 特別要求的價值鏈上下游進行補充評估。

*   **輸入 (Input)**:
    *   **Company Profile** (Value Chain info)
    *   **Selected Risks**

*   **AI 處理 (Agent: ValueChainAgent)**:
    *   推論上游 (供應鏈) 與下游 (客戶/市場) 的連鎖反應。
    *   評估財務傳導路徑 (如：供應商漲價 -> 銷貨成本上升)。

*   **輸出 (Output)**:
    *   **Value Chain Impacts**: 上下游的財務影響定性描述與半定量評估 (High/Medium/Low)。

---

### Step 7: 報告生成 (Report Generation)

*   **輸入 (Input)**:
    *   Step 1 ~ Step 6 的所有產出數據。
    *   TCFD 的 Governance 與 Risk Management 內容。
    *   **Selected Industry Template** (from Step 1) - 用於 RAG 檢索，確保報告用語與結構符合產業慣例。

*   **AI 處理 (Agent: ReportGeneratorAgent)**:
    *   將結構化數據轉換為符合 IFRS S2 格式的自然語言報告。
    *   生成財務報表附註 (Financial Statement Notes) 草稿。

*   **輸出 (Output)**:
    *   **IFRS S2 Disclosure Report** (Markdown/PDF)。
