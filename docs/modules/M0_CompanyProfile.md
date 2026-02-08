# 模組 0：企業背景 (Company Profile)

> **版本**: v1.0  
> **最後更新**: 2025-12-26  
> **狀態**: 🚧 開發中

---

## 📋 模組概述

**M0 企業背景** 是 NetZeroPath 平台的基礎模組，負責收集企業的核心資訊，作為後續所有模組 (M1-M4) 的資料來源。

### 核心目標
1. **建立企業輪廓**：收集產業、規模、營運地區等基本資料
2. **識別重大議題**：透過 AI 分析產業特性，識別相關的永續議題
3. **奠定數據基礎**：為 SASB、S1、TCFD、S2 模組提供上下文

---

## 🧙 8 步驟精靈流程

| 步驟 | 名稱 | Agent | 說明 |
|------|------|-------|------|
| 1 | 公司基本資料 | - | 名稱、GICS 產業、營運地區、營收規模 |
| 2 | SASB 產業分類 | `SASBClassifierAgent` | AI 建議產業分類，用戶確認 |
| 3 | 重大議題識別 | `TopicSuggesterAgent` | AI 識別產業相關的重大議題 |
| 4 | 資料來源 | `DocumentParserAgent` | 上傳公司文件，AI 提取關鍵資訊 |
| 5 | 組織架構 | - | 治理架構、關鍵角色 |
| 6 | 公司輪廓初稿 | `ProfileWriterAgent` | AI 生成公司輪廓草稿 |
| 7 | 輪廓精煉 | `ProfileRefinerAgent` | 用戶編輯，AI 精煉內容 |
| 8 | 審閱與確認 | - | 盲點摘要、匯出至其他模組 |

---

## 🤖 AI Agent 說明

### SASBClassifierAgent
- **角色**: 產業分類專家
- **輸入**: 公司名稱、業務描述
- **輸出**: SASB 77 產業中的分類建議 (可多選)
- **檔案**: [`src/agents/m0/SASBClassifierAgent.ts`](file:///Users/jon/Desktop/NetZeroPath/src/agents/m0/SASBClassifierAgent.ts)

### TopicSuggesterAgent
- **角色**: 重大議題分析師
- **輸入**: SASB 產業分類、公司背景
- **輸出**: 產業相關的重大永續議題清單
- **檔案**: [`src/agents/m0/TopicSuggesterAgent.ts`](file:///Users/jon/Desktop/NetZeroPath/src/agents/m0/TopicSuggesterAgent.ts)

### DocumentParserAgent
- **角色**: 文件解析專家
- **輸入**: 上傳的 PDF/文件
- **輸出**: 提取的關鍵資訊 (營收、員工數、主要產品)
- **檔案**: [`src/agents/m0/DocumentParserAgent.ts`](file:///Users/jon/Desktop/NetZeroPath/src/agents/m0/DocumentParserAgent.ts)

### ProfileWriterAgent
- **角色**: 公司輪廓撰寫者
- **輸入**: 步驟 1-5 收集的所有資料
- **輸出**: 結構化的公司輪廓草稿
- **檔案**: [`src/agents/m0/ProfileWriterAgent.ts`](file:///Users/jon/Desktop/NetZeroPath/src/agents/m0/ProfileWriterAgent.ts)

### ProfileRefinerAgent
- **角色**: 輪廓精煉編輯
- **輸入**: 用戶編輯過的輪廓 + 原始草稿
- **輸出**: AI 潤飾後的最終版本
- **檔案**: [`src/agents/m0/ProfileRefinerAgent.ts`](file:///Users/jon/Desktop/NetZeroPath/src/agents/m0/ProfileRefinerAgent.ts)

---

## 🎨 UI 元件

### ProfileWizard
主要精靈容器，整合 `BaseModuleWrapper` 和 8 個步驟元件。

```
src/modules/company-profile/
├── ProfileWizard.tsx          # 主精靈容器
├── context/
│   └── ProfileContext.tsx     # M0 專屬狀態管理
└── steps/
    ├── Step0_BasicInfo.tsx    # 公司基本資料
    ├── Step1_SASBClass.tsx    # SASB 產業分類
    ├── Step2_Topics.tsx       # 重大議題識別
    ├── Step3_DataSources.tsx  # 資料來源
    ├── Step4_OrgStructure.tsx # 組織架構
    ├── Step5_ProfileDraft.tsx # 公司輪廓初稿
    ├── Step6_Refinement.tsx   # 輪廓精煉
    └── Step7_Review.tsx       # 審閱與確認
```

---

## 📊 數據結構

### CompanyProfile (輸出)

```typescript
interface CompanyProfile {
    // 基本資料
    companyName: string;
    industry: string;          // GICS 產業
    region: string[];          // 營運地區
    revenueScale: string;      // 營收規模
    
    // SASB 分類
    sasbSectors: string[];     // SASB 產業別
    sasbIndustries: string[];  // SASB 子產業
    
    // 重大議題
    materialTopics: {
        topic: string;
        relevance: 'high' | 'medium' | 'low';
        source: 'ai' | 'user';
    }[];
    
    // 組織架構
    governance: {
        boardOversight: string;
        sustainabilityRole: string;
    };
    
    // 生成的輪廓
    profileSummary: string;
    
    // 盲點追蹤
    unknownItems: UnknownItem[];
}
```

---

## 🔗 跨模組整合

### 輸出至其他模組

| 目標模組 | 使用的資料 |
|----------|-----------|
| M1 SASB | `sasbSectors`, `sasbIndustries`, `materialTopics` |
| M2 S1 | `governance`, `profileSummary`, `materialTopics` |
| M3 TCFD | `industry`, `region`, `governance` |
| M4 S2 | 繼承 M3 TCFD 的輸出 |

---

## 💡 Unknown Mode 設計

### 觸發條件
當用戶點擊任一欄位的「我不確定」按鈕時，系統會：

1. **記錄盲點**: 將欄位加入 `unknownItems` 陣列
2. **觸發 AI 解釋**: 顯示 `UnknownModeCard`，說明此資料的重要性
3. **不自動填充**: 系統 **不會** 代替用戶猜測答案

### 盲點摘要 (步驟 8)
在最後一步，`GapSummaryPanel` 會顯示所有標記為「不確定」的項目，並提供：
- 按步驟分組的盲點清單
- 每個盲點的建議行動
- 匯出盲點清單功能

---

## ✅ 驗證清單

- [ ] 步驟 1-8 完整填寫測試
- [ ] SASB 分類 AI 建議正確
- [ ] 重大議題識別準確
- [ ] 文件上傳解析功能
- [ ] 公司輪廓生成品質
- [ ] Unknown Mode 觸發與記錄
- [ ] 盲點摘要顯示完整
- [ ] 跨模組資料傳遞

---

## 🔁 Step I/O & Agent Interaction Matrix (A2UI Design)

本模組遵循 **"Zero Input, Maximum Selection"** (零輸入，最大化選擇) 設計哲學。

| 步驟 (Step) | UI Component | 負責 Agent | Input Context (Context) | AI Output & Options (Draft) | 使用者互動 (Action) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 公司基本資料** | `SmartInput` | - | 用戶手動輸入 | (無，此為初始步驟) | **輸入/確認** |
| **2. SASB 產業分類** | `IndustryCard` | `SASBClassifierAgent` | 公司名稱、業務描述 | **Top 3 推薦產業**<br/>- 代碼與描述<br/>- 匹配信心分數 | **單選確認** |
| **3. 重大議題識別** | `TopicSelector` | `TopicSuggesterAgent` | 產業代碼、公司背景 | **建議重大議題清單**<br/>- 基於產業慣例<br/>- 標註優先級 | **勾選/取消** |
| **4. 資料來源由** | `DragDropZone` | `DocumentParserAgent` | 上傳 PDF/財報 | **解析結果摘要**<br/>- 提取關鍵 Fact<br/>- 來源頁碼標註 | **確認解析正確性** |
| **5. 組織架構** | `OrgChartForm` | - | 治理範本 (Context) | **預填常見架構**<br/>- 董事會功能委員會<br/>- 永續長職責 | **拖曳/編輯** |
| **6. 公司輪廓初稿** | `ProfilePreview` | `ProfileWriterAgent` | Steps 1-5 所有資料 | **完整輪廓草稿**<br/>- Markdown 格式<br/>- 結構化段落 | **閱讀/批註** |
| **7. 輪廓精煉** | `SmartEditor` | `ProfileRefinerAgent` | 用戶批註、原始草稿 | **優化後版本**<br/>- 語氣調整<br/>- 補充細節 | **接受/拒絕修改** |
| **8. 審閱與確認** | `GapSummary` | `CompletenessChecker` | 最終輪廓數據 | **盲點報告**<br/>- 缺漏資訊提醒<br/>- 跨模組匯出預覽 | **最終確認** |
