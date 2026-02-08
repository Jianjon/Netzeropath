# 模組 4：IFRS S2 氣候揭露 (IFRS S2 Climate Disclosure)

> **版本**: v1.0  
> **最後更新**: 2025-12-26  
> **狀態**: 🚧 開發中  
> **參考**: Temp/IFRSS2 + CarbonPathReportAgent

---

## 📋 模組概述

**M4 IFRS S2** 是 NetZeroPath 平台的財務量化模組，將 M3 TCFD 識別的氣候風險與機會轉換為**具體財務影響數字**，符合 IFRS S2「氣候相關揭露」標準。

### 核心目標
1. **繼承 TCFD 風險**：從 M3 導入已識別的風險與機會
2. **財務量化**：計算資產層級的財務衝擊
3. **策略成本估算**：評估減緩/調適策略的成本
4. **淨影響分析**：綜合分析財務淨影響
5. **價值鏈揭露**：評估上下游影響

---

## 🔗 跨模組資料導入

### Step 0：從 M3 TCFD 導入

| 來源 | 導入資料 |
|------|----------|
| M3 TCFD | `transitionRisks`, `physicalRisks`, `opportunities` |
| M3 TCFD | `scenarios` (1.5°C / >2.7°C 模擬結果) |
| M3 TCFD | `ghgEmissions` (Scope 1/2/3) |
| M3 TCFD | `tcfdGovernance` |

| M3 TCFD | `tcfdGovernance` |

### Step 0.5：從 M3.5 TNFD 導入 (Optional / M4+)

若專案已完成 M3.5，M4 將升級為 **M4+ (Expanded Scope)**模式：

| 來源 | 導入資料 | 用途 |
|------|----------|------|
| M3.5 TNFD | `risks` (Nature Risks) | 將自然相關風險納入財務量化模型 |
| M3.5 TNFD | `impacts` | 評估生態依賴中斷對供應鏈成本的影響 |

---

## 🧙 7 步驟精靈流程

| 步驟 | 名稱 | Agent | 說明 |
|------|------|-------|------|
| 0 | TCFD 導入 | - | 從 M3 導入風險與機會 |
| 1 | 資產財務數據 | `AssetAnalysisAgent` | 設定受影響資產的財務參數 |
| 2 | 財務影響量化 | `FinancialImpactAgent` | 計算每項風險的財務衝擊 |
| 3 | 策略成本估算 | `StrategyCostAgent` | 評估應對策略的成本 |
| 4 | 淨影響分析 | `NetImpactAgent` | 綜合分析財務淨影響 |
| 5 | 價值鏈分析 | `ValueChainAgent` | 評估供應商/客戶影響 |
| 6 | 報告生成 | `S2ReportAgent` | 生成 IFRS S2 揭露報告 |

---

## 📊 數據結構

### S2Data (主要狀態)

```typescript
interface S2Data {
    // Step 0: Imported from M3 TCFD
    importedTCFD: {
        transitionRisks: ClimateRisk[];
        physicalRisks: ClimateRisk[];
        opportunities: ClimateOpportunity[];
        scenarios: { lowCarbon: ScenarioResult; highCarbon: ScenarioResult };
        ghgEmissions: GHGData;
        isImported: boolean;
    };
    
    // Step 1: Asset Financial Data
    assetFinancialData: Record<string, {
        assetName: string;
        assetType: 'facility' | 'equipment' | 'inventory';
        bookValue: number;
        annualRevenue: number;
        exposedRiskIds: string[];
    }>;
    
    // Step 2: Financial Impact
    financialImpacts: Record<string, {
        riskId: string;
        impactType: 'revenue' | 'cost' | 'asset_value';
        annualImpact: number;
        cumulativeImpact: number;
        timeHorizon: 'short' | 'medium' | 'long';
        scenarioType: 'lowCarbon' | 'highCarbon';
    }>;
    
    // Step 3: Strategy Costs
    strategyCosts: Record<string, {
        riskId: string;
        strategyType: 'mitigation' | 'adaptation';
        strategyName: string;
        upfrontCost: number;
        annualCost: number;
        paybackYears: number;
    }[]>;
    
    // Step 4: Net Impact
    netImpacts: {
        scenarioType: string;
        totalRiskImpact: number;
        totalStrategyCost: number;
        netImpact: number;
        npv: number;
    }[];
    
    // Step 5: Value Chain
    valueChainAnalysis: {
        upstream: { supplier: string; impact: string; financialRelevance: string }[];
        downstream: { customer: string; impact: string; financialRelevance: string }[];
    };
    
    // Step 6: Report
    generatedReport: string;
    
    // Gap Tracking
    unknownItems: UnknownItem[];
}
```

---

## 🎨 UI 元件架構

```
src/modules/ifrs-s2-wizard/
├── S2Wizard.tsx                # 主精靈容器
├── context/
│   └── S2Context.tsx           # M4 專屬狀態管理
└── steps/
    ├── Step0_ImportTCFD.tsx    # 從 M3 導入
    ├── Step1_AssetData.tsx     # 資產財務數據
    ├── Step2_FinancialImpact.tsx # 財務影響量化
    ├── Step3_StrategyCost.tsx  # 策略成本估算
    ├── Step4_NetImpact.tsx     # 淨影響分析
    ├── Step5_ValueChain.tsx    # 價值鏈分析
    └── Step6_Report.tsx        # 報告生成
```

---

## 💰 財務量化公式

### 財務影響計算
```
Annual Impact = Asset Value × Risk Probability × Impact Severity × Scenario Factor
```

### 淨現值 (NPV)
```
NPV = Σ (Cash Flow / (1 + r)^t) - Strategy Cost
```

---

## ✅ 驗證清單

- [ ] Step 0 正確導入 M3 TCFD 資料
- [ ] 資產財務數據輸入完整
- [ ] 財務影響計算正確
- [ ] 策略成本估算合理
- [ ] 淨影響分析準確
- [ ] 價值鏈分析完整
- [ ] IFRS S2 報告格式正確

---

## 🔁 Step I/O & Agent Interaction Matrix (A2UI Design)

本模組遵循 **"Zero Input, Maximum Selection"** (零輸入，最大化選擇) 設計哲學。

| 步驟 (Step) | UI Component | 負責 Agent | Input Context (Context) | AI Output & Options (Draft) | 使用者互動 (Action) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. TCFD 導入** | `ImporterCard` | - | M3 TCFD 風險與情境 | **導入數據摘要**<br/>- 高優先級風險清單<br/>- 情境模擬結果預覽 | **確認風險範圍** |
| **2. 資產財務數據** | `AssetFinancialTable` | `FinancialDataCollectorAgent` | **財務現狀輸入**<br/>- 營收 (Revenue)<br/>- EBITDA<br/>- CAPEX 預算 | **財力分析報告**<br/>- 可承受風險上限<br/>- 投資預算建議 | **確認財務現狀** |
| **3. 財務影響量化** | `ImpactCalculator` | `FinancialImpactAgent` | 風險機率、資產價值 | **多情境衝擊模擬**<br/>- 悲觀情境 (High Carbon Price)<br/>- 樂觀情境 (Low Carbon Price)<br/>- 營收/資產減損預估 | **查看不同情境** |
| **4. 策略成本估算** | `CostBenefitAnalysis` | `StrategyCostAgent` | 緩解策略方案、CAPEX 預算 | **決策輔助 (Decision Support)**<br/>- 策略 ROI 比較<br/>- 預算排擠效應提示<br/>- 淨現值 (NPV) 分析 | **選擇最佳策略組合** |
| **5. 機會評價** | `OpportunityValuation` | `ClimateOppValuationAgent` | 氣候機會清單 | **機會價值評估**<br/>- 潛在綠色營收<br/>- 成本節省效益 | **確認機會價值** |
| **6. 碳權與轉型計畫** | `TransitionPlanBuilder` | `CarbonCreditAgent` | 剩餘排放量、減碳目標 | **抵換計畫建議**<br/>- 碳權購買需求量<br/>- 轉型資金需求預估 | **確認計畫參數** |
| **7. 價值鏈分析** | `ValueChainMap` | `ValueChainAgent` | 供應商清單、Scope 3 數據 | **上下游財務影響**<br/>- 供應鏈中斷成本<br/>- 客戶需求轉型風險 | **確認價值鏈衝擊** |
| **8. 報告生成** | `ReportPreview` | `S2ReportGeneratorAgent` | S2 財務量化數據 | **IFRS S2 完整報告**<br/>- 財務影響專章<br/>- 氣候韌性聲明 | **發布報告** |
