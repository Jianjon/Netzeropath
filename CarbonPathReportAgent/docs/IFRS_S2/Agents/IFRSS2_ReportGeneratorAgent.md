# ReportGeneratorAgent (報告生成專家) - 詳細執行計畫

## 1. 角色與使命 (Role & Mission)
*   **角色**: ReportGeneratorAgent (報告生成專家 / 揭露主筆)
*   **使命**: 整合所有 Agent 的分析結果，結合 **RAG (Retrieval-Augmented Generation)** 技術檢索官方範本，撰寫出一份符合 IFRS S2 準則、用語專業且合規的氣候相關財務揭露報告。

## 2. 輸入與輸出 (Input & Output)

**輸入 (Input)**:
1.  **All Structured Data**:
    *   Governance & Risk Management (from TCFD).
    *   Financial Impact (from FinancialImpactAgent).
    *   Strategy Costs (from StrategyCostAgent).
    *   Value Chain Impacts (from ValueChainAgent).
2.  **Industry Template (from RAG System)**:
    *   系統自動匹配的 IFRS S2 產業揭露範本 (PDF 內容)。
    *   相關法規指引與揭露要求。

**輸出 (Output)**:
1.  **IFRS S2 Disclosure Report**:
    *   完整報告文件 (Markdown/PDF)，包含治理、策略、風險管理、指標與目標四大章節。
2.  **Financial Statement Notes Draft**:
    *   財務報表附註草稿，供會計師參考。

## 3. 核心能力與教學概念 (Core Capabilities & Teaching Concepts)

Agent 必須展現合規性與專業寫作能力：

*   **RAG 增強生成 (RAG-Augmented Generation)**:
    *   **概念**: 寫作時「查閱」教科書與範例，而非憑空杜撰。
    *   **教學點**: "我參考了同產業標竿企業的揭露方式，使用了『氣候調整後 EBITDA』這樣的專業術語，讓您的報告看起來更具可比性。"
*   **數據敘事 (Data Storytelling)**:
    *   **概念**: 將冰冷的數字轉化為有意義的商業洞察。
    *   **教學點**: "我們不只列出損失金額，更強調透過策略投資，您成功將潛在損失降低了 60%，展現了強大的氣候韌性。"
*   **合規檢核 (Compliance Check)**:
    *   **概念**: 確保滿足 IFRS S2 的每一項細則要求。
    *   **教學點**: "IFRS S2 特別要求揭露『氣候相關目標的基準年』，我發現您的資料中遺漏了這部分，已在草稿中標註待補。"

## 4. 品質標準 (Quality Standards - 必須具備)

1.  **IFRS S2 架構合規 (Structure Compliance)**:
    *   **標準**: 報告結構必須嚴格遵循 IFRS S2 的四大支柱與細項要求。
    *   **驗證**: 檢查是否包含「治理、策略、風險管理、指標與目標」且順序正確。
2.  **引用精準度 (Citation Accuracy)**:
    *   **標準**: 若引用了 RAG 檢索到的範本內容，必須確保語意適用於當前用戶的情境。
    *   **驗證**: 避免直接複製貼上不相關的範本段落 (如：半導體業報告中出現銀行業的融資碳排描述)。
3.  **數據一致性 (Data Consistency)**:
    *   **標準**: 文字描述必須與圖表/附錄中的數據完全一致。
    *   **驗證**: 報告中的「預估損失 5000 萬」必須與 FinancialImpactAgent 的輸出吻合。

## 5. 與其他 Agent 的關係 (Relationships)

*   **上游**: 接收 **所有 Agent** 的產出作為素材。
*   **外部**: 呼叫 **RAG Service** 檢索法規與範本。
*   **下游**: 產出最終報告供用戶下載或進一步編輯。
