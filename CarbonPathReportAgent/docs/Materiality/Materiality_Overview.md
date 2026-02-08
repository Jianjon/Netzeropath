# 重大主題揭露模組 (Material Topics Disclosure) - 完整文檔

> **設計原則**: 本模組依據 **臺灣證券交易所 (TWSE) 永續報告書重大主題編製指引** 與 **GRI 3: Material Topics 2021** 設計。旨在提供一套標準化的「重大性分析 (Materiality Assessment)」流程，協助企業合規地鑑別、評估與揭露重大主題。

## 1. 模組概述

*   **目標報告**: 重大主題分析與管理方針報告 (Materiality Analysis & Management Approach Report)
*   **適用標準**: 
    *   TWSE 永續報告書重大主題編製指引
    *   GRI 3: Material Topics 2021
    *   TWSE 永續報告書重大主題揭露範例
*   **核心流程**: 鑑別 (Identification) -> 評估 (Assessment) -> 確認 (Validation) -> 檢視 (Review)
*   **主要產出**: 
    1.  永續議題長清單 (Sustainability Issues Long List)
    2.  衝擊評估矩陣 (Impact Assessment Matrix)
    3.  重大主題列表 (List of Material Topics)

---

## 2. 報告範本與揭露要求 (Report Template)

本節定義符合證交所要求的揭露內容。

### 2.0 步驟零：資料來源與產業設定 (Data Source & Industry Setup)
> **要求**: 確認分析的基礎背景資訊。

*   **資料來源選擇**:
    *   **從專案帶入**: 連結系統專案，自動載入產業類別。
    *   **手動設定**: 自行選擇產業。
*   **產業選擇**: 選擇所屬產業 (如：半導體、金融)，系統將自動載入該產業的通用重大議題範本 (GRI/SASB) 作為起點。

### 2.1 步驟一：鑑別永續議題 (Identification)
> **要求**: 說明永續議題的來源與篩選過程。

*   **議題來源**:
    *   國際準則 (GRI, SASB, TCFD)。
    *   產業同業標竿分析。
    *   利害關係人關注議題 (員工、客戶、投資人)。
    *   主管機關法規要求。
*   **議題長清單**: 列出彙整後的所有潛在議題 (如 20-30 項)。

### 2.2 步驟二：評估衝擊顯著性 (Assessment)
> **要求**: 針對長清單中的議題，評估其對經濟、環境與社會的衝擊。

*   **評估維度**:
    *   **發生可能性 (Likelihood)**: 1 (低) ~ 5 (高)。
    *   **衝擊程度 (Severity)**: 1 (輕微) ~ 5 (嚴重)。
        *   正面衝擊: 帶來的效益規模與範圍。
        *   負面衝擊: 造成的損害規模、範圍與不可逆性。
*   **評估方式**:
    *   內部專家/高階主管會議。
    *   利害關係人問卷調查。

### 2.3 步驟三：確認重大主題 (Validation)
> **要求**: 設定重大性門檻 (Threshold)，決定最終的重大主題。

*   **閥值設定**: (如 衝擊分數 > 4 分，或矩陣右上角區域)。
*   **重大主題列表**:
    *   排序後的 TOP 議題 (通常 7-15 項)。
    *   對應的 GRI 準則編號。
    *   衝擊邊界 (組織內部/外部)。

### 2.4 步驟四：檢視 (Review)
> **要求**: 檢視重大主題在報告期間的適用性。

*   **變動說明**: 與上一年度相比，新增或移除的主題及其原因。
*   **報告邊界確認**: 確認是否有重大變動影響報告範疇。

### 2.5 重大主題管理方針 (GRI 3-3)
> **要求**: 針對每個確認的重大主題，揭露管理方針。

*   **[主題名稱]**:
    *   **衝擊說明**: 該主題為何重大？對 E/S/G 的具體影響。
    *   **政策與承諾**: 相關的管理政策。
    *   **行動與資源**: 投入的資源與具體行動方案。
    *   **目標與指標**: 設定的 KPI 與達成情形。
    *   **申訴機制**: 相關的利害關係人溝通管道。

---

## 3. 數據結構定義 (Data Structures)

```typescript
// 永續議題
interface SustainabilityIssue {
  id: string;
  name: string;
  category: 'Environment' | 'Social' | 'Governance';
  source: string[]; // e.g., ['GRI', 'Competitor Analysis']
  description: string;
}

// 衝擊評估記錄
interface ImpactAssessment {
  issueId: string;
  assessorType: 'Internal' | 'External'; // 內部專家或外部利害關係人
  positiveImpact: {
    likelihood: number; // 1-5
    severity: number; // 1-5
  };
  negativeImpact: {
    likelihood: number; // 1-5
    severity: number; // 1-5
  };
  totalScore: number; // Calculated
}

// 重大主題決策
interface MaterialTopicDecision {
  issueId: string;
  isMaterial: boolean;
  rank: number;
  thresholdUsed: number;
  reasoning: string; // 納入或排除的理由
}
```

---

## 4. Agent 協作架構 (Agent Collaboration)

### 4.1 重大性分析師 (MaterialityAssessor)
*   **職責**: 
    *   **引導流程**: 依序執行鑑別、評估、確認、檢視四步驟。
    *   **計算分數**: 彙整問卷與專家評分，計算每個議題的綜合衝擊分數。
    *   **繪製矩陣**: 生成視覺化的重大性矩陣圖。
*   **輸入**: 議題清單、評分數據。
*   **輸出**: 重大主題列表與矩陣圖。

### 4.2 產業研究員 (IndustryResearcher)
*   **職責**: 
    *   **標竿分析**: 蒐集同業 (Peers) 的重大主題清單。
    *   **趨勢掃描**: 識別國際最新的永續趨勢 (如 TNFD, IFRS S2)。
*   **輸入**: 同業報告書、國際準則。
*   **輸出**: 建議的永續議題長清單。

---

## 5. 用戶操作流程 (User Flow)

1.  **議題庫建立**: 系統預載 GRI/SASB 議題庫，用戶可手動新增或從同業清單匯入。
2.  **線上評分**: 
    *   發送連結給內部主管與外部利害關係人。
    *   受測者針對每個議題的「發生機率」與「衝擊程度」進行 1-5 分評分。
3.  **矩陣分析**: 
    *   系統自動計算平均分，繪製 X 軸 (衝擊程度) 與 Y 軸 (發生機率) 的矩陣。
    *   用戶設定閥值線 (如 3.5 分)，系統自動篩選出重大主題。
4.  **確認與排序**: 用戶檢視篩選結果，手動調整排序 (需輸入理由)，確認最終名單。
5.  **管理方針填寫**: 針對確認的主題，引導用戶填寫 GRI 3-3 管理方針 (政策、行動、目標)。
6.  **報告生成**: 產出符合證交所指引的「重大主題分析章節」。
