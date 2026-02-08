# RAG 與記憶體策略分析 (RAG & Memory Strategy Analysis)

> **目的**: 回應關於 Firestore 整合計畫與現有架構的相容性，以及 RAG (Retrieval-Augmented Generation) 在使用者生成內容 (UGC) 上的應用價值。

## 1. 與現有架構的相容性分析 (Compatibility Analysis)

### Q1: 你的計劃跟我們之前的設計有衝突嗎？
**結論**: **沒有衝突，而是「實體化」與「升級」。**

*   **現狀 (Current State)**:
    *   目前的架構 (`PLATFORM_ARCHITECTURE.md`) 定義了 `ProjectMemory` 的概念，但在實作上 (`ProjectMemoryService.ts`) 僅使用了瀏覽器的 `localStorage`。
    *   這意味著資料是**暫時性**且**單機**的。一旦清除快取或更換電腦，記憶就會消失。
*   **Firestore 計畫 (Proposed Plan)**:
    *   將 `ProjectMemory` 的儲存介質從 `localStorage` 遷移到 `Firestore`。
    *   **結構不變**: 依然維持 `activities` (活動日誌) 與 `summaries` (模組摘要) 的邏輯結構。
    *   **能力升級**: 實現了跨裝置同步、多人協作與永久保存。

### Q2: 我們目前是不是己經有記憶的功能？
**結論**: **有，但僅限於「短期工作階段記憶 (Session Memory)」。**

*   **Agent 層面**: 在 `TCFDAgentService.ts` 中，我們將 `chatHistory` 傳遞給 Agent，這讓 Agent 能記得**當下對話**的前後文。
*   **應用層面**: `ProjectMemoryService` 記錄了用戶的操作軌跡 (如 "完成範疇一盤查")，但這些資料目前沒有被 Agent 深度利用。
*   **缺口 (Gap)**: Agent 目前無法主動回憶**過去的專案**或**其他模組**的詳細內容 (例如：在寫 TCFD 報告時，Agent 無法自動去查上個月做的碳盤查數據，除非我們顯式地傳入)。

---

## 2. RAG 與使用者生成內容 (RAG & User-Generated Content)

### Q3: 將用戶生成內容 (UGC) 轉化為 RAG 資料庫，這個構想有意義嗎？
**結論**: **非常有意義，這是打造「企業專屬 AI 大腦」的關鍵一步。**

#### 為什麼有意義？ (Value Proposition)
1.  **知識資產化**: 企業在填寫情境模擬、風險評估時，輸入的內容 (如：工廠具體位置、獨特的供應鏈風險、內部管理流程) 是極具價值的**私有知識 (Private Knowledge)**。
2.  **降低重複勞動**: 明年的報告書不應從零開始。Agent 應該能說：「根據您去年在 TCFD 模組的輸入，貴公司的主要風險是缺水，今年情況有變化嗎？」
3.  **跨模組協同**:
    *   當用戶在 **[模組 4]** 描述了「極端氣候導致停工風險」的情境。
    *   在做 **[模組 2]** 的 GRI 201 (氣候財務影響) 時，Agent 透過 RAG 檢索到這段描述，自動生成財務衝擊草稿。

#### 實作策略 (Implementation Strategy)

我們建議建立一個 **混合式 RAG 架構 (Hybrid RAG)**：

| 資料來源 | 儲存方式 | RAG 應用場景 |
| :--- | :--- | :--- |
| **結構化數據** (Structured) | **Firestore** | 精確查詢 (SQL-like)。<br>例：「去年的範疇一排放量是多少？」 |
| **非結構化內容** (Unstructured) | **Vector DB** (向量資料庫) | 語意搜尋 (Semantic Search)。<br>例：「我們之前是如何定義轉型風險的？」 |

#### 具體流程 (Workflow)

1.  **擷取 (Capture)**: 當用戶在 `ScenarioAgent` 或 `RiskManagementAgent` 完成一段高品質的輸入或生成內容時。
2.  **向量化 (Embed)**: 系統背景將這段文字 (Text) 轉換為向量 (Vector)。
3.  **索引 (Index)**: 存入向量資料庫 (可使用 Firebase Extension 或獨立的 Vector DB 如 Pinecone/Chroma)。
4.  **檢索 (Retrieve)**:
    *   未來的 Agent 在回答問題前，先將用戶問題向量化。
    *   在資料庫中搜尋「相似度高」的歷史紀錄。
    *   將檢索到的歷史紀錄作為 `Context` 餵給 Agent。

### 建議下一步 (Next Steps)

1.  **確認 Firestore 遷移**: 先完成基礎數據上雲 (Phase 1 & 2)。
2.  **設計 RAG 實驗**: 選擇一個高價值的場景 (例如：TCFD 情境分析) 進行試點。
    *   將用戶輸入的「情境描述」存入向量欄位。
    *   在下一年度或相關模組中，測試 Agent 能否「回憶」起這些細節。
