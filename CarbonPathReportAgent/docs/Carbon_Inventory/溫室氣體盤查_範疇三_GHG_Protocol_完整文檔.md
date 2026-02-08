# 溫室氣體盤查_範疇三_GHG_Protocol_完整文檔

> **ADK Scope 3 (GHG Protocol) Agent** - 基於 Google Gemini ADK 框架的價值鏈盤查（GHG Protocol 標準）智慧助理

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)

**版本**：v1.0.0 (Alpha)
**狀態**：🚧 開發中
**最後更新**：2025-11-29

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [盤查流程 (15 類別)](#-盤查流程-15-類別)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)

---

## 🌟 專案簡介

ADK Scope 3 (GHG Protocol) Agent 專注於依循 **GHG Protocol Corporate Value Chain (Scope 3) Standard** 進行價值鏈盤查。此標準將範疇三排放細分為 **15 個類別 (Categories)**，是目前國際供應鏈要求（如 Apple, Dell, Walmart）最常採用的框架。

本模組協助企業逐一檢視這 15 個類別，識別重大排放源，並選擇合適的計算方法（支出法、平均數據法、混合法）。

### 核心特色

- 🤖 **15 類別導航 Agent**：引導用戶遍歷上游（Cat 1-8）與下游（Cat 9-15）的所有類別，確保無遺漏。
- 📊 **SBTi 整合**：盤查結果可直接對接 **SBTi (科學基礎減量目標)** 的 Scope 3 目標設定要求。
- 💰 **支出法快篩**：利用採購支出數據 (Spend-based) 快速估算各類別排放，識別熱點。
- 🔄 **供應鏈數據交換**：支援匯入供應商提供的初級數據 (Primary Data)，提升計算精確度。

---

## 🧠 AI Agent 系統架構

本模組由以下專職 AI Agent 組成：

### 1. 類別鑑別 Agent (CategoryScreeningAgent)
- **角色**：盤查顧問
- **功能**：
  - 評估 15 個類別的相關性 (Relevance) 與重大性 (Significance)
  - 排除不適用類別（如：非製造業排除 Cat 10 加工）
  - 建立盤查邊界清單

### 2. 上游計算 Agent (UpstreamCalcAgent)
- **角色**：採購與物流分析師
- **功能**：
  - 計算 Cat 1 (商品服務)、Cat 2 (資本財)、Cat 4 (上游運輸) 等
  - 整合 ERP 採購報表與物流單據

### 3. 下游計算 Agent (DownstreamCalcAgent)
- **角色**：產品與市場分析師
- **功能**：
  - 計算 Cat 11 (產品使用)、Cat 12 (廢棄處理) 等
  - 結合產品銷售量與能耗規格進行估算

---

## 📋 盤查流程 (15 類別)

### 上游排放 (Upstream Emissions)

| 類別 | 名稱 | 描述 | 計算重點 |
|------|------|------|----------|
| **C1** | **購買之商品與服務** | 原物料、包材、委外服務 | 採購量 x 係數 (Cradle-to-Gate) |
| **C2** | **資本財** | 設備、廠房、車輛 | 資本支出 x EEIO 係數 |
| **C3** | **燃料與能源活動** | WTT (開採配送)、T&D (傳輸損失) | 燃料/電力用量 x WTT/T&D 係數 |
| **C4** | **上游運輸與配送** | 原物料進廠運輸 | 重量 x 距離 x 運輸模式係數 |
| **C5** | **營運廢棄物** | 垃圾、廢水、廢棄物 | 廢棄物重量 x 處理方式係數 |
| **C6** | **商務旅行** | 員工出差 (飛機、高鐵) | 旅程距離 x 交通工具係數 |
| **C7** | **員工通勤** | 上下班通勤 | 人數 x 距離 x 交通模式分佈 |
| **C8** | **上游租賃資產** | 承租之資產 (若未計入 S1/S2) | 租賃資產能耗 |

### 下游排放 (Downstream Emissions)

| 類別 | 名稱 | 描述 | 計算重點 |
|------|------|------|----------|
| **C9** | **下游運輸與配送** | 成品出貨運輸 | 重量 x 距離 x 運輸模式係數 |
| **C10** | **售出產品之加工** | 中間產品的後續加工 | 下游加工能耗推估 |
| **C11** | **售出產品之使用** | 產品壽命期間能耗 | 功率 x 壽命 x 銷售量 x 電網係數 |
| **C12** | **售出產品之廢棄** | 產品壽命結束處理 | 材質重量 x 回收/焚化/掩埋係數 |
| **C13** | **下游租賃資產** | 出租給他人之資產 | 承租方能耗 |
| **C14** | **加盟** | 加盟店營運 | 加盟店能耗 |
| **C15** | **投資** | 投融資對象排放 | PCAF 方法學 (金融業適用) |

---

## 📖 各步驟詳細說明

### Step 1 - 相關性篩選 (Relevance Screening)

**目標**：並非所有 15 類別都需盤查。需依據「規模」、「影響力」、「風險」等準則進行篩選。

**AI 應用**：
- **產業快篩**：輸入「軟體服務業」，AI 建議：「C1 (雲端服務採購)、C6 (差旅) 為重大類別；C4, C9, C10, C11 可排除。」

### Step 2 - 數據收集與缺口分析

**目標**：針對篩選出的重大類別收集活動數據。

**優先順序**：
1.  **供應商特定數據** (Supplier-specific)：最準確，直接向供應商索取。
2.  **混合法** (Hybrid)：結合供應商數據與平均數據。
3.  **平均數據法** (Average-data)：使用物料重量 x 行業平均係數。
4.  **支出法** (Spend-based)：使用採購金額 x EEIO 係數 (最不準確，僅供初估)。

**AI 應用**：
- **混合策略建議**：AI 建議：「針對佔採購金額 80% 的 Top 10 供應商發送問卷索取數據；其餘 20% 採用支出法估算。」

### Step 3 - 排放量計算

**目標**：執行計算並產出清冊。

**AI 應用**：
- **係數匹配**：自動對接 IPCC, DEFRA, USEEIO 等係數資料庫。
- **單位換算**：自動處理各國貨幣匯率 (支出法) 與單位 (英制/公制)。

---

## 🔧 技術實現細節

### 數據結構 (TypeScript)

```typescript
interface GHGProtocolCategory {
  id: string; // 'C1' to 'C15'
  name: string;
  isRelevant: boolean;
  justification: string; // Why included or excluded
  calculationMethod: 'spend' | 'average' | 'supplier' | 'hybrid';
  emissions: number;
}

interface Scope3Inventory {
  year: number;
  categories: GHGProtocolCategory[];
  totalEmissions: number;
}
```

### AI Prompt 範例 (類別篩選)

```text
角色：GHG Protocol 盤查專家
任務：為一家「品牌服飾公司」篩選 Scope 3 重大類別。

公司特徵：
- 設計與行銷為主，生產全數委外 (OEM)。
- 產品銷售全球，透過海運與空運配送。
- 門市為租賃。

請輸出：
1. 必盤的重大類別 (High Relevance)
2. 可能排除的類別 (Low Relevance)
3. 簡述理由 (例如：C1 包含委外代工排放，極為重要)
```
