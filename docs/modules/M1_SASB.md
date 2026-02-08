# 模組 1：SASB 產業準則 (SASB Standards)

> **版本**: v1.0  
> **最後更新**: 2025-12-26  
> **狀態**: 🚧 開發中  

---

## 📋 模組概述

**M1 SASB** 模組專注於**產業特定的永續揭露**。它繼承 M0 的產業分類，引導使用者依據 SASB 準則揭露財務重大的永續議題與指標。

### 核心目標
1. **確認產業**：繼承 M0 分類，確認適用準則
2. **重大議題**：確認該產業的重大永續議題
3. **指標揭露**：針對議題揭露會計指標 (Accounting Metrics)
4. **活動指標**：揭露活動指標 (Activity Metrics) 以標準化數據

---

## 🔗 跨模組資料流

### Step 1：從 M0 企業背景導入

| 來源 | 導入資料 | 用途 |
|------|----------|------|
| M0 | `sicsSector`, `sicsIndustry` | 決定適用的 SASB 準則 |
| M0 | `materialTopics` | 初步議題清單 |
| M0 | `companyName` | 報告標頭 |

### 輸出至 M3/M4/M2

| 輸出 | 接收模組 | 用途 |
|------|----------|------|
| 重大議題 | M2 IFRS S1 | 作為一般永續揭露的基礎 |
| 氣候議題 | M3 TCFD | 若有氣候相關議題，作為輸入 |

---

## 🧙 6 步驟精靈流程

| 步驟 | 名稱 | Agent | 說明 |
|------|------|-------|------|
| 1 | 產業確認 | - | 從 M0 導入並確認 SICS 分類 |
| 2 | 議題清單 | `TopicIdentifierAgent` | 確認產業專屬重大議題 (Base on M0 Context) |
| 3 | 議題優先級 | - | 評估議題對財務與營運的衝擊 |
| 4 | 揭露指標 | `IndustryBenchmarkAgent` | 建議指標與提供同業基準數據 |
| 5 | 活動指標 | - | 填寫標準化活動數據 (如產量、人數) |
| 6 | 報告生成 | - | (Planned) 生成 SASB 索引表與報告 |

---

## 📊 數據結構

### SASBData

```typescript
interface SASBData {
    // Step 1: Industry
    industryInfo: {
        sector: string;
        industry: string;
        code: string; // e.g. TC-SI
        description: string;
    };
    
    // Step 2 & 3: Topics
    topics: {
        id: string;
        code: string; // e.g. TC-SI-130a
        name: string;
        description: string;
        isMaterial: boolean; // User confirmed
        priority: 'high' | 'medium' | 'low';
    }[];
    
    // Step 4: Accounting Metrics
    metrics: {
        id: string;
        topicId: string;
        code: string; // e.g. TC-SI-130a.1
        description: string;
        category: 'quantitative' | 'qualitative';
        unit: string;
        value: string | number | null;
        year: number;
        isUnknown: boolean; // For Unknown Mode
    }[];
    
    // Step 5: Activity Metrics
    activityMetrics: {
        id: string;
        code: string; // e.g. TC-SI-000.A
        description: string;
        unit: string;
        value: number | null;
    }[];
    
    // Step 6: Reprot
    generatedReport: string;
    
    // Gap Tracking
    unknownItems: UnknownItem[];
}
```

---

## ✅ 驗證清單

- [ ] Step 1 能正確讀取 M0 的 `ProfileContext` (或 localStorage)
- [ ] Step 2 能顯示正確產業的 Mock 議題
- [ ] Step 4 指標填寫支援 SmartInput 與 Unknown Mode
- [ ] Step 6 報告生成包含所有填寫數據

---

## 🔁 Step I/O & Agent Interaction Matrix (A2UI Design)

本模組遵循 **"Zero Input, Maximum Selection"** (零輸入，最大化選擇) 設計哲學。Agent 負責生成高度客製化的選項與草稿，使用者僅需進行選擇與確認，極大化降低人工輸入負擔。

| 步驟 (Step) | UI Component | 負責 Agent | Input Context (Context) | AI Output & Options (Draft) | 使用者互動 (Action) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 產業確認** | `IndustryCard` | `SASBClassifier` (from M0) | M0 公司產品、營收結構 | **Top 3 推薦產業**<br/>- 產業代碼 (e.g. TC-SI)<br/>- 匹配理由<br/>- 信心分數 | **單選確認**<br/>(One-click Confirm) |
| **2. 議題清單** | `TopicSelector` | `TopicIdentifierAgent` | 產業代碼、公司營運活動 | **專屬議題清單**<br/>- 議題名稱與描述<br/>- 適用性 (High/Medium/Low)<br/>- 排除理由建議 | **勾選/取消勾選**<br/>(Check/Uncheck) |
| **3. 議題優先級** | `MaterialityMatrix` | `MaterialityAssessorAgent` | 已選議題、營收佔比 | **預填矩陣位置**<br/>- 財務重大性 (1-5)<br/>- 衝擊重大性 (1-5)<br/>- 優先級標籤 | **拖曳調整**<br/>(Drag & Drop) |
| **4. 揭露指標** | `MetricForm` | `MetricDefinerAgent` | 已選議題、會計準則 | **指標選項卡 (Cards)**<br/>- 建議指標 (Mandatory)<br/>- 選項指標 (Optional)<br/>- 單位與計算公式 | **選擇揭露項目**<br/>(Select Cards) |
| **5. 數據填寫** | `SmartInput` | `DataQualityAgent` | 歷史數據 (若有)、同業基準 | **預填建議值**<br/>- 基於同業中位數<br/>- 基於歷史趨勢<br/>- 異常值警示 | **確認或修正數值**<br/>(Confirm/Edit) |
| **6. 報告生成** | `ReportPreview` | `DisclosureWriterAgent` | 以上所有確認數據 | **完整報告草稿**<br/>- SASB 索引表<br/>- 管理層分析 (MD&A)<br/>- 合規聲明 | **段落審閱與發布**<br/>(Review & Publish) |

> **設計重點**: 每個步驟的 Output 必定成為下個步驟的 Input，形成封閉的資料迴圈 (Data Loop)，避免斷點造成使用者需手動補資料。


