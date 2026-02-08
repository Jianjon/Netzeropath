# NetZeroPath UX Design Guidelines (NetZeroPath 使用者體驗設計規範)

本文件定義了 NetZeroPath OS 的標準互動模式。所有模組（TCFD, IFRS, GRI, Carbon Inventory）必須嚴格遵循此規範，確保用戶感受到一致、簡潔且具備「教練引導」的操作體驗。

---

## 1. Single Source of Truth (唯一真實位置)

**目的**: 避免用戶迷路，確保資料修改的入口唯一。

*   **雙模態設計 (Dual Modes)**:
    1.  **表單模式 (Input Mode)**: 進行資料輸入與編輯的 Wizard 介面。
    2.  **報告預覽模式 (Output Mode)**: 生成的報告預覽。
*   **直覺跳轉 (Direct Jump)**:
    *   用戶在「報告預覽」點擊任意段落 -> 系統直接跳轉回對應的「表單模式」位置並聚焦 (Focus)。
    *   *概念*: 類似 Notion 或 Google Docs 的體驗，「點哪裡，編哪裡」。

---

## 2. The "Power of 3" Actions (簡潔操作三原則)

用戶在系統中的所有動作，強制收斂為三種，降低學習成本。

1.  **Accept (接受)**: 同意 AI 的建議或計算結果。
2.  **Edit (修改)**: 微調 AI 的內容（文字、數據、權重）。
3.  **Add (新增)**: AI 沒想到的，用戶自定義補充。

*   **應用場景**: 風險清單、KPI 設定、策略規劃、矩陣調整、碳排數據...全部通用。
*   **效益**: 用戶永遠知道下一步該做什麼，不會卡住。

---

## 3. Wizard Flow (標準導航)

將複雜流程簡化為線性引導，底部固定僅保留三個按鈕。

### 3.1 Action Bar (底部固定)
*   **< Back (上一步)**: 返回上一頁。
*   **Save Draft (暫存)**: 手動觸發儲存（雖然有自動儲存，但給用戶安全感）。
*   **Next > (下一步)**: 
    *   代表「確認當前頁面無誤，往下一個 Agent 流程前進」。
    *   點擊時觸發欄位驗證 (Validation)。

### 3.2 Auto-Save (自動儲存)
*   **機制**: 隱形運作，不需要用戶操心。
    *   停頓 2 秒 -> 自動儲存。
    *   切換頁面 -> 自動儲存。
*   **回饋**: 僅在發生錯誤時（如網路斷線）才打斷用戶。

---

## 4. Universal Suggestion Card (通用建議卡片)

**規範**: 系統中每一個 AI 的輸出（無論是風險、策略、KPI 或圖表解讀），一律使用同一種卡片格式。避免 UI 分裂。

### Card Structure (卡片結構)
1.  **Title**: 標題（可直接點擊編輯）。
2.  **Tags / Levels**: 標籤（如 High Risk, Scope 1）。
3.  **Description**: 詳細描述（預設折疊，點擊展開）。
4.  **AI Reasoning**: 建議理由（e.g., "基於貴公司半導體產業特性..."）。
5.  **Actions**:
    *   ✅ **Accept**
    *   ✏️ **Edit**
    *   🗑️ **Delete**

---

## 5. No Blank Canvas (拒絕空白畫布)

**這是 NetZeroPath 最重要的 UX 原則：減少恐懼。**

*   **規範**: 每一張表單、每一個欄位，絕對不允許「空白」。
*   **必備元素**:
    1.  **Default Value (預設值)**: 系統預填的最合理數值。
    2.  **Example (範例)**: 灰字顯示的參考寫法 (Placeholder)。
    3.  **AI Suggestion (建議選項)**: 側邊或下拉選單提供的 AI 推薦內容。

## 6. Micro-Interactions & Component Specs (微互動與元件規格)

細節決定成敗。以下定義按鈕、圖示與回饋機制的具體行為。

### 6.1 Button Hierarchy (按鈕層級)
*   **Primary (實心色塊)**: 引導用戶往前的唯一路徑。
    *   *例子*: `Next >`, `Accept`, `Generate Report`.
    *   *狀態*: Hover 時變亮 10%，Click 時變暗 10%，Loading 時顯示 Spinner。
*   **Secondary (線框按鈕)**: 輔助功能或替代路徑。
    *   *例子*: `Save Draft`, `Edit`, `Add Custom`.
*   **Tertiary (純文字)**: 導航或破壞性操作。
    *   *例子*: `< Back`, `Cancel`, `Delete` (Hover 時變紅).

### 6.2 Iconography System (圖示系統)
*   **Action Icons (操作類)**:
    *   ✏️ **Edit**: 鉛筆 (Pencil).
    *   🗑️ **Delete**: 垃圾桶 (Trash Can) - *Hover 時顯示紅色背景*.
    *   ➕ **Add**: 加號 (Plus) - *通常搭配虛線框*.
    *   ✅ **Accept**: 勾選圓 (Check Circle) - *綠色*.
    *   ❌ **Reject**: 叉叉圓 (X Circle) - *灰色或紅色*.
    *   🔽 **Expand**: 向下箭頭 (Chevron Down) - *用於折疊卡片*.
*   **Status Icons (狀態類)**:
    *   🔴 **High / Error**: 紅色實心圓.
    *   🟡 **Medium / Warning**: 黃色實心圓.
    *   🟢 **Low / Success**: 綠色實心圓.
    *   🔵 **AI Insight**: 藍色閃爍點 (Pulse).

### 6.3 Feedback Mechanisms (回饋機制)
*   **Toast Notification (吐司訊息)**:
    *   *位置*: 頂部中央懸浮 (Top Center).
    *   *用途*: "Auto-saved", "Successfully Added".
    *   *行為*: 出現 3 秒後自動消失，不打斷用戶操作。
*   **Skeleton Loading (骨架屏)**:
    *   *用途*: AI 生成內容時的佔位符。
    *   *禁止*: 絕對不使用全白畫面或單純的 Loading Spinner。
*   **Tooltip (提示框)**:
    *   *觸發*: Hover 在 `?` 圖示或被截斷的文字上。

### 6.4 Smart Inputs (智慧輸入框)
*   **Auto-Complete**: 用戶輸入時，下拉選單即時顯示 AI 猜測的內容。
*   **Auto-Resize**: 文字輸入框 (Textarea) 隨內容高度自動長高，避免 Scrollbar。
*   **Ghost Suggestion**: 當欄位空白時，以淺灰色顯示 AI 建議值，點擊 `Tab` 鍵直接套用。

---

## 7. Generative UI Patterns (生成式介面模式)

**v3.2 新增**: 介面不再是靜態容器，而是 AI 思維的動態畫布。

### 7.1 Dynamic Matrix (動態矩陣)
*   **用途**: 風險評估、重大性分析。
*   **行為**:
    *   **Live Rendering**: 根據後端回傳的 `likelihood` 與 `impact` 數值，即時繪製 SVG 點位。
    *   **Interactive Thresholds**: 用戶拖拉閾值滑桿 (Sliders) 時，矩陣上的分區顏色即時變化，高風險項目自動篩選。

### 7.2 Scenario Cards (情境卡片)
*   **用途**: TCFD 情境分析 (1.5°C vs >2.7°C)。
*   **行為**:
    *   **Comparative Layout**: 並排顯示不同情境的卡片，方便對比。
    *   **Visual Impact**: 使用顏色編碼 (紅/綠/黃) 區分財務衝擊的嚴重程度。
    *   **Flip/Expand**: 點擊卡片翻轉或展開，顯示詳細的假設條件與計算邏輯。

### 7.3 Smart Tables (智慧表格)
*   **用途**: KPI 列表、風險清單。
*   **行為**:
    *   **Inline Editing**: 點擊單元格直接編輯。
    *   **AI-Filled Columns**: 標記為 ✨ 的欄位由 AI 自動生成，但允許用戶覆寫。
    *   **Contextual Actions**: 每行末尾提供針對該項目的 AI 操作 (e.g., "Generate Strategy for this Risk")。

**"Design for Trust, Guide with Intelligence."**
