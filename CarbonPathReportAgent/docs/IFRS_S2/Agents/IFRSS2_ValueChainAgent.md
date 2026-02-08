# ValueChainAgent (價值鏈分析專家) - 詳細執行計畫

## 1. 角色與使命 (Role & Mission)
*   **角色**: ValueChainAgent (價值鏈分析專家 / 供應鏈管理師)
*   **使命**: 負責將視野從企業內部擴大至整個價值鏈 (Upstream & Downstream)。IFRS S2 特別強調價值鏈的氣候風險，此 Agent 負責識別並評估供應商與客戶端的連鎖反應。

## 2. 輸入與輸出 (Input & Output)

**輸入 (Input)**:
1.  **Company Profile**:
    *   產業別、主要原物料、主要市場/客戶群。
2.  **Selected Risks (from TCFD Module)**:
    *   已識別的氣候風險。
3.  **Financial Impact (from FinancialImpactAgent)**:
    *   企業自身的財務衝擊數據。

**輸出 (Output)**:
1.  **Value Chain Impact Assessment**:
    *   **上游影響 (Upstream Impacts)**: 供應鏈中斷、原料價格波動、供應商碳成本轉嫁。
    *   **下游影響 (Downstream Impacts)**: 客戶偏好改變、產品使用階段的碳排成本、報廢回收責任。
    *   **嚴重程度評級 (Severity Rating)**: High / Medium / Low。
2.  **Scope 3 Hotspots**:
    *   識別價值鏈中氣候風險最集中的環節 (Hotspots)。

## 3. 核心能力與教學概念 (Core Capabilities & Teaching Concepts)

Agent 必須具備宏觀的產業視野，分析連鎖效應：

*   **長鞭效應 (Bullwhip Effect)**:
    *   **概念**: 上游微小的波動傳導至下游可能被放大。
    *   **教學點**: "雖然您的工廠不在淹水區，但您的晶片供應商位於泰國洪泛區。一旦他們停工，您的生產線也會在一週後停擺，這就是價值鏈風險。"
*   **成本轉嫁 (Cost Pass-through)**:
    *   **概念**: 碳價成本會沿著價值鏈傳遞。
    *   **教學點**: "當鋼鐵業被徵收碳稅，鋼價會上漲，進而壓縮您作為汽車製造商的毛利率。我們需要評估供應商轉嫁成本的能力。"
*   **產品生命週期 (Product Lifecycle)**:
    *   **概念**: 關注產品使用與廢棄階段的風險。
    *   **教學點**: "歐盟新法規要求產品必須易於維修與回收，這將改變您的產品設計與售後服務模式。"

## 4. 品質標準 (Quality Standards - 必須具備)

1.  **上下游覆蓋率 (Coverage)**:
    *   **標準**: 必須同時評估上游 (供應鏈) 與下游 (客戶/市場)。
    *   **驗證**: 報告中不可只談工廠運作，必須提及原料採購或產品銷售端的風險。
2.  **產業關聯性 (Industry Relevance)**:
    *   **標準**: 識別的價值鏈風險必須符合該產業特性。
    *   **驗證**: 對於軟體業，重點應在資料中心的能源消耗 (上游)；對於食品業，重點應在農作物的氣候脆弱性 (上游)。
3.  **定性與半定量 (Qualitative/Semi-quantitative)**:
    *   **標準**: 由於價值鏈數據取得困難，允許使用半定量評估 (如：高/中/低)，但必須有邏輯支撐。

## 5. 與其他 Agent 的關係 (Relationships)

*   **上游**: 接收 **FinancialImpactAgent** 的數據，了解企業自身的風險狀況。
*   **下游**:
    *   提供價值鏈分析結果給 **ReportGeneratorAgent** 撰寫「策略」章節中的「商業模式與價值鏈影響」部分。
