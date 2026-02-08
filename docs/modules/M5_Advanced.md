# 模組 5：進階報告功能 (Advanced Reporting)

> **版本**: v1.0  
> **最後更新**: 2025-12-27  
> **狀態**: 🚧 規劃中

---

## 📋 模組概述

**M5 Advanced Reporting** 是 NetZeroPath 平台的最後一哩路，專注於報告的**數位化 (Digitization)**、**確信準備 (Assurance Readiness)** 與跨標準**資料遷移 (Migration)**。

### 核心目標
1. **資料遷移**：將 TCFD/SASB 數據自動映射至 IFRS S1/S2 架構
2. **數位報導**：自動對生成報告進行 XBRL 標記 (iXBRL)
3. **合規確信**：建立完整的稽核軌跡 (Audit Trail) 與確信準備度報告

---

## 🧙 3 步驟協作流程

本模組不同於前幾個模組的線性精靈，而是作為**功能插件 (Plugins)** 存在於報告生成階段。

| 功能 | 負責 Agent | 說明 |
|------|-------|------|
| **1. 跨標準遷移** | `DataMigrationAgent` | TCFD -> IFRS S2, SASB -> IFRS S1 自動映射 |
| **2. XBRL 標記** | `XBRLTaggerAgent` | 對報告中的數值與文字塊進行 Taxonomy Tagging |
| **3. 確信檢查** | `ComplianceAgent` | 檢查數據來源、計算邏輯是否可追溯 (Traceable) |

---

## 📊 數據結構

### AdvancedData

```typescript
interface AdvancedData {
    // Migration
    migrationLog: {
        sourceStandard: 'TCFD' | 'SASB';
        targetStandard: 'IFRS S1' | 'IFRS S2';
        mappedItems: number;
        confidence: number;
    }[];
    
    // XBRL
    xbrlTags: {
        elementId: string; // e.g. ifrs-s2:GreenhouseGasEmissions
        value: string;
        contextRef: string;
        unitRef: string;
    }[];
    
    // Audit
    auditTrail: {
        stepId: string;
        action: string;
        user: string;
        timestamp: string;
        dataSnapshot: string; // Hash
    }[];
}
```

---

## 🔁 Step I/O & Agent Interaction Matrix (A2UI Design)

本模組遵循 **"Zero Input, Maximum Selection"** (零輸入，最大化選擇) 設計哲學。

| 步驟 (Step) | UI Component | 負責 Agent | Input Context (Context) | AI Output & Options (Draft) | 使用者互動 (Action) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 跨標準遷移** | `MigrationWizard` | `DataMigrationAgent` | M1/M3 報告數據 | **遷移對照表**<br/>- 來源欄位 vs 目標欄位<br/>- 內容差異提示 | **確認遷移映射** |
| **2. XBRL 標記** | `XBRLViewer` | `XBRLTaggerAgent` | 最終報告 HTML | **iXBRL 預覽**<br/>- 標記高亮顯示<br/>- 分類標準 (Taxonomy) 驗證結果 | **確認標記正確性** |
| **3. 確信檢查** | `AssurancePanel` | `ComplianceAgent` | 系統 Audit Logs | **確信準備度報告**<br/>- 資料缺口警示<br/>- 證據鏈完整性評分 | **下載確信包** |

---

## ✅ 驗證清單

- [ ] TCFD 到 IFRS S2 遷移準確率 > 90%
- [ ] SASB 到 IFRS S1 遷移準確率 > 90%
- [ ] XBRL 標記符合 IFRS Taxonomy 2024
- [ ] 確信報告包含所有修改歷程
