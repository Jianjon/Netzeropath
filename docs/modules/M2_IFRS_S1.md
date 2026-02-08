# 模組 2：IFRS S1 一般永續揭露 (General Requirements)

> **版本**: v1.0  
> **最後更新**: 2025-12-26  
> **狀態**: 🚧 開發中  

---

## 📋 模組概述

**M2 IFRS S1** 模組專注於**一般性永續相關財務揭露**。它要求企業揭露所有可合理預期影響其現金流、融資管道或資本成本的永續相關風險與機會。

### 核心目標
1. **整合揭露**：建立各永續議題（不限氣候）的整合性揭露框架
2. **四大支柱**：遵循 TCFD 架構的 Google/Strategy/Risk/Metrics
3. **重大性評估**：評估風險與機會的財務重大性
4. **關聯性資訊**：連結財務報表與永續資訊

---

## 🔗 跨模組資料流

### Step 1：從 M0/M1 導入

| 來源 | 導入資料 | 用途 |
|------|----------|------|
| M0 | `companyName`, `governance` | 預填治理架構 |
| M1 | `materialTopics` | 作為已識別的重大永續風險/機會來源 |
| M3 | `tcfdRisks` (Optional) | 氣候風險可作為 S1 的一部分 |

---

## 🧙 8 步驟精靈流程

| 步驟 | 名稱 | Agent | 說明 |
|------|------|-------|------|
| 1 | 專案導入 | - | 確認揭露範疇，導入 M0/M1 資料 |
| 2 | 治理架構 | `S1GovernanceAgent` | 揭露董事會與管理層對永續議題的監督 |
| 3 | 風險識別 | - | (Planned) 識別氣候以外的永續風險 |
| 4 | 重大性評估 | - | (Planned) 財務重大性篩選 (Double Materiality) |
| 5 | 策略制定 | - | (Planned) 針對重大風險的應對策略與韌性分析 |
| 6 | 指標目標 | - | (Planned) 設定跨議題的關鍵績效指標與目標 |
| 7 | 風險管理 | `S1RiskManagementAgent` | 整合至企業整體風險管理 (ERM) |
| 8 | 報告生成 | - | (Planned) 生成符合 IFRS S1 準則的報告草稿 |

---

## 📊 數據結構

### S1Data

```typescript
interface S1Data {
    // Step 1: Import
    importedTopics: {
        source: 'M1' | 'M3' | 'Custom';
        topic: string;
        description: string;
    }[];

    // Step 2: Governance (Similar to TCFD but broader)
    governance: {
        boardOversight: string;
        managementRole: string;
    };

    // Step 3: Risks & Opportunities
    sustainabilityRisks: {
        id: string;
        topic: string; // e.g. "Cybersecurity"
        type: 'risk' | 'opportunity';
        description: string;
        timeHorizon: 'short' | 'medium' | 'long';
        likelihood: number;
        impact: number;
    }[];

    // Step 4: Materiality (Subset of risks)
    materialRisksIds: string[];

    // Step 5: Strategy
    strategies: {
        riskId: string;
        description: string;
        financialImpact: string; // Qualitative or Quantitative
        resilience: string;
    }[];

    // Step 6: Metrics
    metrics: {
        name: string;
        category: string;
        unit: string;
        value: string;
        target: string;
    }[];
    
    // Step 7: Risk Management
    riskManagement: {
        processes: string;
        integration: string;
    };

    // Step 8: Report
    generatedReport: string;
    
    unknownItems: UnknownItem[];
}
```

---

## ✅ 驗證清單

- [ ] Step 1 能正確讀取 M1 的 `SASBContext` (mocked import)
- [ ] Step 3 能新增非氣候的永續風險
- [ ] Step 8 報告能整合 S1 的四大支柱內容

---

## 🔁 Step I/O & Agent Interaction Matrix (A2UI Design)

本模組遵循 **"Zero Input, Maximum Selection"** (零輸入，最大化選擇) 設計哲學。

| 步驟 (Step) | UI Component | 負責 Agent | Input Context (Context) | AI Output & Options (Draft) | 使用者互動 (Action) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 專案導入** | `ImporterCard` | - | M0/M1 輸出的 Context | **導入數據摘要**<br/>- 公司背景、重大議題 | **確認導入範圍** |
| **2. 治理架構** | `GovernanceForm` | `S1GovernanceAgent` | M0 治理架構 | **IFRS S1 合規建議**<br/>- 補充 "技能與適任性" 描述<br/>- 補充 "監督頻率" | **接受/微調建議** |
| **3. 風險識別** | `RiskSelector` | `S1RiskIDAgent` | M1 重大議題清單 | **永續風險庫 (非氣候)**<br/>- 資安、人權、供應鏈風險<br/>- 發生機率/衝擊預估 | **勾選適用風險** |
| **4. 重大性評估** | `MaterialityMatrix` | `S1MaterialityAgent` | 已選風險、**財務現狀 (EBITDA/營收)** | **雙重重大性評估 (含財務衝擊)**<br/>- 財務影響估算 (Financial Impact)<br/>- 衝擊影響分數 (Impact Score) | **拖曳確認位置** |
| **5. 策略制定** | `StrategyCard` | `S1StrategyAgent` | 高優先級風險、**投資預算** | **韌性與權衡分析 (Trade-off)**<br/>- 策略選項 (緩解/適應)<br/>- 成本效益預估 (ROI)<br/>- 短期成本 vs 長期價值分析 | **選擇最佳策略組合** |
| **6. 指標與目標** | `MetricTable` | `S1MetricsAgent` | 確認策略、SASB 指標 | **KPI 建議值**<br/>- 設定基準年 (Baseline)<br/>- 建議目標 (Target) | **確認目標數值** |
| **7. 風險管理** | `ProcessFlow` | `S1RiskManagementAgent` | 公司現有 ERM | **整合流程圖**<br/>- 識別、評估、優先級流程<br/>- 報告路徑建議 | **確認流程步驟** |
| **8. 報告生成** | `ReportPreview` | `S1RefinerAgent` | 所有步驟確認數據 | **S1 完整報告**<br/>- 四大支柱結構<br/>- 確信準備度檢查 | **發布報告** |
