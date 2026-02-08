# Carbon Management Module - Phase 1 Implementation Plan
## Scope 1 & 2 Inventory (溫室氣體盤查 - 範疇一與二)

### 1. 目標 (Goal)
建立完整的「組織型溫室氣體盤查」基礎功能，涵蓋 **範疇一 (直接排放)** 與 **範疇二 (能源間接排放)**。此模組將作為後續範疇三、碳足跡與減量管理的基礎。

### 2. 核心架構 (Core Architecture)

#### 2.1 雙軌制基礎 (Dual Track Foundation)
雖然範疇三有雙軌制 (ISO vs GHG Protocol)，但 **範疇一與二在兩者間是共通的**。因此 Phase 1 將建立共用的資料結構與介面。

#### 2.2 數據結構 (Data Schema)
我們將在 `ProjectMemory` 中擴充 `carbon` 節點：

```typescript
interface CarbonInventoryState {
  // 1. 邊界設定
  boundary: {
    method: 'operational_control' | 'financial_control' | 'equity_share';
    baseYear: string; // YYYY
    reportingPeriod: { start: string; end: string };
    facilities: string[]; // 納入盤查的據點
  };
  
  // 2. 排放源清冊 (Inventory)
  emissionSources: {
    id: string;
    name: string; // e.g., "一號鍋爐", "公務車A"
    scope: 'Scope 1' | 'Scope 2';
    category: string; // e.g., "Stationary Combustion", "Purchased Electricity"
    facilityId: string; // 歸屬據點
    description?: string;
  }[];
  
  // 3. 活動數據 (Activity Data)
  activityData: {
    id: string;
    sourceId: string;
    date: string; // YYYY-MM
    value: number;
    unit: string; // e.g., "L", "kWh"
    evidenceFile?: string; // 上傳的單據
  }[];
  
  // 4. 計算結果 (Calculated Emissions)
  emissions: {
    sourceId: string;
    co2e: number;
    emissionFactor: {
      value: number;
      source: string; // e.g., "IPCC 2021", "Taipower 2023"
    };
  }[];
}
```

### 3. UI/UX 規劃 (Wizard Steps)

我們將重用 `StepWizardTemplate`，但針對盤查流程進行客製化：

*   **Step 1: 邊界設定 (Boundary)**
    *   選擇盤查方法 (控制權法/股權法)。
    *   設定基準年。
    *   **AI 功能**: `InventoryGuideAgent` 解釋不同方法的差異，並根據公司架構建議選擇。

*   **Step 2: 排放源鑑別 (Identification)**
    *   互動式資產盤點。
    *   **AI 功能**: `SourceIdentificationAgent` 根據產業與設備清單，自動建議應盤查項目 (例如：有冷氣就有冷媒逸散)。

*   **Step 3: 活動數據收集 (Data Collection)**
    *   數據輸入表格 (月份 x 排放源)。
    *   支援 Excel 匯入。
    *   **AI 功能**: 異常數值偵測 (Anomaly Detection)，例如某月電費暴增。

*   **Step 4: 係數與計算 (Calculation)**
    *   選擇排放係數 (IPCC/能源局/EPA)。
    *   **AI 功能**: `FactorEnergyAgent` 自動匹配最適係數 (例如：自動帶入該年度台電係數)。

*   **Step 5: 報告與儀表板 (Reporting)**
    *   生成盤查清冊 (Inventory List)。
    *   視覺化排放熱點。

### 4. Agent 開發規劃

*   **InventoryGuideAgent**:
    *   *Prompt 重點*: 熟悉 ISO 14064-1:2018 條文，能解釋「重大性間接排放」與「組織邊界」定義。
*   **SourceIdentificationAgent**:
    *   *Prompt 重點*: 具備產業知識 (Domain Knowledge)，知道不同產業常見的排放源 (如：電子業的含氟氣體、紡織業的鍋爐)。
*   **EmissionCalculator**:
    *   *邏輯*: 純計算邏輯，確保單位換算 (Unit Conversion) 正確。

### 5. 執行步驟 (Action Items)

1.  **資料層**: 更新 `ProjectMemoryService`，加入 `getCarbonData` 與 `saveCarbonData` 實作。
2.  **UI 層**: 
    *   重構 `CarbonInventoryLayout` 使用 `BaseModuleWrapper`。
    *   實作 Step 1 ~ Step 5 的 UI 元件。
3.  **Agent 層**: 
    *   在 `CarbonAgentService` 中實作上述 Agent。
    *   整合 RAG (讀取剛匯入的法規文件) 來增強 Agent 的回答。

---
**Next Step**: 確認此計畫無誤後，將開始進行 **Step 1: 邊界設定** 的 UI 與邏輯開發。
