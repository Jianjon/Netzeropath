# NetZeroPath ESG 報告書整合模組 (ESG Report Integration)

> **核心目標**: 整合 Carbon Management (碳管理)、TCFD (氣候揭露)、SASB (產業準則) 與 Materiality (重大性分析) 等各模組數據，一鍵生成符合金管會規範與國際標準的 ESG 永續報告書。

---

#本文檔定義 **NetZeroPath** 平台中「ESG 報告書整合 (ESG Report Integration)」模組的功能規格、流程邏輯與 Agent 協作模式。

## 1. 模組概述 (Module Overview)

### 核心價值
本模組是 NetZeroPath 平台的最終產出樞紐，旨在解決企業在編製永續報告書時面臨的「數據分散」、「標準繁雜」與「確信困難」三大痛點。它不只是一個文書編輯器，而是一個**智能化的報告編製指揮中心**。

### 核心功能
1.  **多源數據整合 (Data Integration)**: 自動從 Carbon Management (M1)、Materiality (M2)、SASB/TCFD (M3/M4) 等模組提取數據。
2.  **多準則一鍵切換 (Multi-Standard Switching)**: 同一套數據，可自動對應生成 GRI、SASB、TCFD 或 TWSE 格式的報告架構。
3.  **AI 協作編撰 (AI Collaborative Writing)**: 透過 Multi-Agent 架構，由不同專長的 AI Agent 分工完成章節撰寫、數據校對與合規檢查。
4.  **確信預備 (Assurance Readiness)**: 每一筆數據皆保留「數據履歷 (Data Lineage)」，標註來源、計算公式與佐證文件，大幅降低第三方確信成本。

---

## 2. 功能架構 (Functional Architecture)

本模組採用 **Multi-Agent 協作架構**，模擬真實世界的報告書編製團隊：

### 2.1 Agent 角色分工

| 角色 (Agent) | 職責 (Responsibility) | 對應真實職位 |
| :--- | :--- | :--- |
| **總編輯 (Editor-in-Chief)** | 負責報告書整體架構規劃、風格定調、進度控管與最終審閱。 | 永續長 / 專案經理 |
| **數據整合師 (Data Integrator)** | 負責從各模組撈取數據，進行單位換算、數據清洗與格式標準化。 | 數據分析師 |
| **內容撰稿人 (Content Writer)** | 根據數據與大綱，撰寫各章節初稿 (E/S/G/氣候)，並生成圖表。 | 各部門窗口 / 文案 |
| **合規稽核員 (Compliance Auditor)** | 檢查報告內容是否符合 GRI/SASB/TCFD 準則要求，標註缺失項目。 | 內稽人員 / 顧問 |
| **確信助理 (Assurance Assistant)** | 整理數據憑證，建立確信索引 (Assurance Index)，協助第三方查證。 | 查證員助理 |

### 2.2 運作流程 (Operation Flow)

```mermaid
graph TD
    A[啟動報告專案] --> B(總編輯: 規劃架構);
    B --> C{數據來源選擇};
    C -->|自動匯入| D[數據整合師: 提取 M1-M4 數據];
    C -->|手動填寫| E[人工輸入 / Excel 匯入];
    D & E --> F[數據中台 (Data Hub)];
    F --> G[內容撰稿人: 生成章節初稿];
    G --> H[合規稽核員: 準則對照檢查];
    H -->|發現缺失| G;
    H -->|合規通過| I[確信助理: 建立數據履歷];
    I --> J[總編輯: 最終審閱 & 排版];
    J --> K[發布 PDF / 網站];
```

---

## 3. 執行流程 (Execution Steps)

### Step 1: 專案設定與架構規劃
*   **選擇準則**: 勾選本年度報告依循的準則 (如 GRI 2021, SASB, TCFD, IFRS S1/S2)。
*   **設定邊界**: 定義報告涵蓋的組織邊界 (與碳盤查邊界一致)。
*   **AI 架構建議**: 總編輯 Agent 根據產業別與重大主題，自動生成報告書目錄大綱 (Table of Contents)。

### Step 2: 數據整合與同步
*   **模組數據引入**:
    *   **M1 碳管理**: 引入溫室氣體排放量 (Scope 1/2/3)、減量目標 (SBTi)。
    *   **M2 重大性**: 引入重大主題矩陣、利害關係人議合結果。
    *   **M3/M4 財務揭露**: 引入 SASB 指標、氣候風險財務影響數據。
*   **數據缺口偵測**: 數據整合師 Agent 比對準則要求與現有數據，列出「待補件清單」。

### Step 3: AI 輔助撰寫
*   **分章撰寫**: 內容撰稿人 Agent 針對每個章節 (如「能源管理」) 生成文字草稿，自動將數據轉化為敘述性文字 (如「本年度用電量較去年下降 5%...」)。
*   **圖表生成**: 自動將數據繪製成趨勢圖、圓餅圖或長條圖。
*   **人工修訂**: 使用者可直接在編輯器中修改 AI 生成的內容，或上傳圖片/照片。

### Step 4: 合規檢查與確信標註
*   **準則對照**: 合規稽核員 Agent 逐條檢查 GRI/SASB 條文，確認是否已揭露必要資訊 (Core/Comprehensive)。
*   **確信索引**: 確信助理 Agent 自動生成 GRI Content Index，並在每個數據點建立超連結，連回原始憑證 (如電費單影本)。

### Step 5: 預覽與發布
*   **即時預覽**: 支援 Web 版與 PDF 版即時預覽。
*   **版本管理**: 記錄每次修訂的版本，支援多人協作。
*   **多格式匯出**: 一鍵匯出高解析度 PDF、HTML 網頁版或 XBRL 格式數據。

---

## 4. 數據結構 (Data Structure)

### 4.1 報告專案 (ReportProject)
```typescript
interface ReportProject {
  id: string;
  year: number;
  standards: ('GRI' | 'SASB' | 'TCFD' | 'IFRS')[];
  status: 'draft' | 'review' | 'published';
  sections: ReportSection[];
  dataSources: DataSource[];
}
```

### 4.2 報告章節 (ReportSection)
```typescript
interface ReportSection {
  id: string;
  title: string;
  content: string; // Markdown / HTML
  assignedAgent: 'Editor' | 'Writer' | 'Auditor';
  status: 'pending' | 'drafted' | 'approved';
  linkedData: DataPoint[]; // 連結到的具體數據點
}
```

### 4.3 數據點 (DataPoint) - 確信核心
```typescript
interface DataPoint {
  id: string;
  key: string; // e.g., 'scope1_emissions'
  value: number | string;
  unit: string;
  sourceModule: string; // e.g., 'carbon-inventory'
  evidenceLink: string; // 連結到原始憑證
  auditTrail: string[]; // 修改紀錄
}
```
