# 模組 1.3: SBTi 科學基礎減量目標 完整設計文檔

> **版本**: 1.0
> **狀態**: 🚧 規劃中
> **核心哲學**: 科學導向 (Science-Based) - 確保減量目標符合巴黎協定 1.5°C 路徑。

---

## 1. 模組概述 (Overview)

本模組協助企業設定符合 **SBTi (Science Based Targets initiative)** 標準的減量目標。這不僅是國際供應鏈的要求，也是企業展現氣候野心的黃金標準。

### 核心目標
1.  **設定基準年**: 選定並驗證基準年數據 (Base Year)。
2.  **計算減量路徑**: 依據 SDA (部門脫碳法) 或 絕對減量法，計算每年需減量的噸數。
3.  **提交驗證**: 產出 SBTi 官方要求的提交表格與佐證文件。

---

## 2. 系統架構 (System Architecture)

### 2.1 Agent 團隊

| Agent 名稱 | 角色 | 職責 |
| :--- | :--- | :--- |
| **SBTiArchitect** | SBTi 顧問 | 解讀 SBTi 最新準則 (Criteria)，規劃目標設定流程。 |
| **TargetSetter** | 目標精算師 | 執行複雜的減量目標計算 (Scope 1, 2, 3)。 |
| **ScenarioSimulator** | 情境模擬師 | 模擬不同減量力度下的達標可能性與成本。 |
| **ValidationSupport** | 驗證助手 | 檢查提交文件是否符合 SBTi 驗證要求 (Validation Protocol)。 |

### 2.2 資料結構 (Data Model)

```typescript
interface SBTiTarget {
  baseYear: number;
  targetYear: number; // e.g., 2030 (Near-term), 2050 (Net-zero)
  ambitionLevel: '1.5C' | 'Well-below 2C';
  
  targets: {
    scope12: {
      method: 'Absolute' | 'SDA';
      reductionPercentage: number; // e.g., 42%
      annualReduction: number; // e.g., 4.2%
    };
    scope3: {
      method: 'Absolute' | 'Intensity' | 'Engagement';
      coverage: number; // 需覆蓋 > 67% 的 Scope 3 排放
      reductionPercentage: number;
    };
  };
}
```

---

## 3. 詳細流程設計 (Step-by-Step Process)

### 3.1 基準年檢核
*   **數據來源**: 自動載入 Module 1.1 (碳盤查) 的數據。
*   **完整性檢查**: AI 檢查基準年數據是否完整、具代表性 (無重大異常)。

### 3.2 近期目標設定 (Near-term Targets)
*   **時間**: 5-10 年 (e.g., 2030)。
*   **Scope 1 & 2**:
    *   **絕對減量法 (Absolute Contraction)**: 適用於大多數企業，每年減量 4.2% (1.5°C 路徑)。
    *   **部門脫碳法 (SDA)**: 適用於高耗能產業 (水泥、鋼鐵、發電)，依據產業活動量計算強度目標。
*   **Scope 3**:
    *   若 Scope 3 > 40% 總排放，則**必須**設定目標。
    *   **選項**: 絕對減量、物理強度、經濟強度、或 **供應商議合 (Supplier Engagement)** 目標。

### 3.3 淨零目標設定 (Net-Zero Targets) - 選填
*   **時間**: 2050 年前。
*   **要求**: 減量 90% 以上，剩餘 <10% 透過碳移除 (Neutralization) 抵銷。

### 3.4 模擬與最佳化
*   **情境模擬**: 用戶調整目標年份或野心，系統即時顯示「每年需減量多少噸」以及「預估減量成本」。
*   **Gap Analysis**: 比較「BAU (照常經營) 排放路徑」與「SBTi 目標路徑」，視覺化顯示減量缺口。

---

## 4. UI/UX 設計重點

### 4.1 減量路徑模擬器 (Reduction Pathway Simulator)
*   **互動圖表**: 折線圖顯示 BAU vs Target 路徑。
*   **拖拉調整**: 用戶可拖動目標年份滑桿，即時看到所需的年減率變化。

### 4.2 提交文件生成器
*   一鍵生成 SBTi 官方 Excel 表格 (Target Submission Form)。
*   AI 自動填寫技術欄位，用戶只需確認策略性描述。

---

## 5. 整合介面 (Integration)

*   **Input**: 依賴 Module 1.1 的盤查數據。
*   **Output**: 設定好的目標將成為 Module 1.4 (減量) 的 KPI，以及 Module 2 (ESG Report) 的策略承諾。
