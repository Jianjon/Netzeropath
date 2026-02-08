# IFRS S1/S2 Multi-Agent Platform - 進階報告功能規格書

> **版本**: 1.0.0 | **日期**: 2025-12-26 | **狀態**: 已實作

---

## 一、概述

本文件定義平台針對企業級需求所需的三大進階報告功能模組：
1.  **Bridge Module**: 跨標準資料遷移 (Bridge)
2.  **XBRL Module**: 數位報導標記 (Digital Reporting)
3.  **Audit Module**: 確信與資料足跡 (Assurance)

這些模組旨在解決資料孤島、數位合規與審計追蹤問題。

---

## 二、Bridge Module (跨標準資料遷移)

### 2.1 設計目的
解決用戶既有資料分散在 TCFD 與 SASB 報告中的問題，自動化遷移至 IFRS S1/S2 架構，減少重複輸入並確保一致性。

### 2.2 核心組件

#### DataMigrationAgent (跨標準遷移專家)
- **角色**: IFRS 遷移指揮官
- **輸入**: 既有 TCFD 報告 (JSON)、SASB 數據 (JSON)
- **輸出**:
    - `IFRS S2 Draft`: 氣候相關揭露草稿
    - `IFRS S1 Draft`: 一般性永續揭露草稿
    - `Migration Report`: 遷移信心報告與缺口分析

### 2.3 遷移邏輯

| 源標準 | 目標標準 | 映射策略 | Mapper 組件 |
| :--- | :--- | :--- | :--- |
| **TCFD** | **IFRS S2** | 治理/策略/風險/指標 1:1 映射 | `TCFDMapper` |
| **SASB** | **IFRS S2** | 產業指標 -> S2 行業指標 | `SASBMapper` |
| **SASB** | **IFRS S1** | 5 維度 -> 4 支柱 (治理/策略/風險/指標) | `SASBToS1Mapper` |

---

## 三、XBRL Module (數位報導)

### 3.1 設計目的
滿足各國監管機構 (如台灣金管會、歐盟 ESMA) 對於 XBRL/iXBRL 數位申報的要求。

### 3.2 核心組件

#### XBRLTaggerAgent (標記專家)
- **角色**: 數位分類標準標記員
- **能力**:
    - 自動理解 IFRS S1/S2 Taxonomy 架構
    - 分析非結構化文本與結構化數據
    - 應用正確的 `elementId` (e.g., `ifrs-s2:GrossScope1Emissions`)
    - 綁定 Context (實體 ID, 期間)

### 3.3 資料結構
採用簡化的 XBRL 模型進行中間層處理：
```typescript
interface XBRLReport {
    documentParams: { standard: 'IFRS-S1' | 'IFRS-S2' };
    facts: {
        elementId: string;
        value: string | number;
        contextRef: { entityId: string; period: string };
        unit?: string;
    }[];
}
```

---

## 四、Audit Module (確信與審計)

### 4.1 設計目的
為第三方確信 (Third-Party Assurance) 做好準備，符合 **AA1000** 或 **ISAE 3000** 標準，提供完整的資料血緣 (Data Lineage)。

### 4.2 核心組件

#### AuditLogger (審計日誌服務)
- **職責**: 記錄系統內所有「具實質影響」的操作。
- **記錄內容**:
    - **Actor**: 誰做的? (User vs Agent)
    - **Action**: 做什麼? (Ingest, Calc, Generate, Approve)
    - **Evidence**: 憑證為何? (Source Doc UUID, Calc Formula)

#### ComplianceAgent (合規稽核員)
- **角色**: 內部稽核模擬
- **能力**:
    - 掃描 Audit Logs
    - 驗證每一項揭露是否具備「佐證資料」或「計算邏輯」
    - 判定 Assurance Readiness (None / Limited / Reasonable)

### 4.3 確信等級判定
- **Reasonable Assurance (合理確信)**: 所有數據皆有原始憑證或可驗證邏輯，且經過人工核決。
- **Limited Assurance (有限確信)**: 部分數據依賴推估，或缺佐證文件。
- **None**: 純 AI 生成且未經審核。

---
