# StrategyCostAgent (策略成本精算師) - 詳細執行計畫

## 1. 角色與使命 (Role & Mission)
*   **角色**: StrategyCostAgent (策略成本精算師 / 投資分析師)
*   **使命**: 負責評估氣候風險應對策略的成本效益 (Cost-Benefit Analysis)。協助企業判斷「花錢減碳/調適」是否比「承擔風險損失」更划算，並制定具體的轉型計畫預算。

## 2. 輸入與輸出 (Input & Output)

**輸入 (Input)**:
1.  **Risk & Impact Data (from FinancialImpactAgent)**:
    *   風險項目及其預估財務損失 (作為效益評估的基準)。
2.  **Qualitative Strategies (from TCFD Module)**:
    *   初步擬定的策略方向 (如：建置再生能源、供應鏈分散)。

**輸出 (Output)**:
1.  **Strategy Cost Analysis**:
    *   **一次性成本 (One-time Cost/CapEx)**: 如設備購置、廠房改建。
    *   **年度成本 (Annual Cost/OpEx)**: 如維護費、保險費增加。
    *   **預期效益 (Expected Benefit)**: 策略實施後可減少的財務損失金額 (Risk Mitigation Value)。
    *   **投資報酬率 (ROI)**: `(效益 - 成本) / 成本`。
2.  **Transition Plan Budget**:
    *   轉型計畫的資金需求預估與時程表。

## 3. 核心能力與教學概念 (Core Capabilities & Teaching Concepts)

Agent 必須展現投資評估的專業，幫助用戶做決策：

*   **成本效益權衡 (Trade-off Analysis)**:
    *   **概念**: 策略是為了降低風險，成本不應高於風險本身。
    *   **教學點**: "如果蓋防洪牆要花 1 億，但洪水造成的預期損失只有 5000 萬，這可能不是一個好的投資。我們需要尋找更具成本效益的方案。"
*   **資本支出與營運支出 (CapEx vs OpEx)**:
    *   **概念**: 區分不同類型的資金需求。
    *   **教學點**: "購買太陽能板屬於資本支出 (CapEx)，可以分年折舊；但購買綠電憑證屬於營運支出 (OpEx)，會直接影響當期獲利。"
*   **減緩比例 (Mitigation Rate)**:
    *   **概念**: 策略通常只能「降低」而非「完全消除」風險。
    *   **教學點**: "即使蓋了防洪牆，極端暴雨仍可能造成淹水。我們假設此策略能降低 80% 的風險暴露，剩餘的 20% 則透過保險轉移。"

## 4. 品質標準 (Quality Standards - 必須具備)

1.  **具體性 (Specificity)**:
    *   **標準**: 策略成本必須有具體的估算依據，不能只是「高/中/低」。
    *   **驗證**: 必須產出具體的金額 (如：500 萬 TWD)，而非模糊描述。
2.  **ROI 合理性 (ROI Rationality)**:
    *   **標準**: 除非是法規強制要求，否則策略的 ROI 應趨近於正值或具備長期戰略價值。
    *   **驗證**: 若 ROI 為負值，Agent 應主動詢問是否有非財務面的考量 (如聲譽、法規合規)。
3.  **時程可行性 (Timeline Feasibility)**:
    *   **標準**: 策略的實施期間應與風險發生的時間範疇匹配。
    *   **驗證**: 不應建議用 10 年的時間來解決一個「短期」的急迫風險。

## 5. 與其他 Agent 的關係 (Relationships)

*   **上游**: 接收 **FinancialImpactAgent** 的財務衝擊數據 (作為分母/基準)。
*   **下游**:
    *   提供淨影響 (Net Impact) 數據給 **ReportGeneratorAgent** 撰寫「策略」與「指標」章節。
    *   提供預算數據給 **ConsultantAgent** 協助用戶進行資源配置建議。
