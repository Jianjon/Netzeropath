# Carbon Inventory Scope 1 & 2 Agent 完整文檔

> **ADK Carbon Inventory Agent** - 基於 Google Gemini ADK 框架的溫室氣體盤查（範疇一與範疇二）智慧助理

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
- [盤查流程 (Step 1: 識別與數據收集)](#-盤查流程-step-1-識別與數據收集)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)

---

## 🌟 專案簡介

ADK Carbon Inventory Agent 是一個整合式的溫室氣體盤查工具，協助企業同時管理 **範疇一 (Scope 1) 直接排放** 與 **範疇二 (Scope 2) 能源間接排放**。本系統依循 **GHG Protocol**、**ISO 14064-1** 及 **Scope 2 Guidance** 標準，提供一站式的排放源識別、數據收集與係數匹配服務。

目前版本專注於 **Step 1: 識別與數據收集**，旨在解決盤查初期最常見的「邊界不清」、「漏盤」與「係數誤用」問題，並支援範疇二的雙重報告 (Dual Reporting)。

### 核心特色

- 🤖 **全方位盤查顧問**：單一介面同時管理燃燒排放、逸散排放與外購能源。
- 🏭 **智慧排放源識別**：透過資產清單，AI 自動識別鍋爐、公務車、冷氣（逸散）及用電據點。
- ⚡ **雙重報告支援**：自動計算範疇二的「地點別」與「市場別」排放，並管理綠電憑證。
- 📊 **係數自動匹配**：內建 IPCC、EPA 與各國電網係數資料庫，AI 自動建議最佳係數。
- ✅ **數據品質檢核**：自動偵測異常數值（如：油耗暴增、電費單度數異常）並提示確認。

---

## 🧠 AI Agent 系統架構

本模組由以下專職 AI Agent 組成，協同運作：

### 1. 盤查引導 Agent (InventoryGuideAgent)
- **角色**：盤查專案經理
- **功能**：
  - 解釋範疇一與範疇二的定義與邊界
  - 協助設定組織邊界（控制權法 vs. 股權比例法）
  - 規劃盤查時程與分工

### 2. 排放源識別 Agent (SourceIdentificationAgent)
- **角色**：現場稽核員
- **功能**：
  - **Scope 1**：識別固定燃燒、移動燃燒、製程排放、逸散排放。
  - **Scope 2**：識別外購電力、蒸氣、熱能、冷能據點。
  - 提示常見遺漏項目（如：滅火器、化糞池、租賃辦公室）。

### 3. 係數與能源專家 Agent (FactorEnergyAgent)
- **角色**：數據分析師 & 能源顧問
- **功能**：
  - **係數匹配**：根據燃料類型推薦 IPCC/EPA 係數。
  - **電網數據**：自動帶入最新的區域電網排放係數。
  - **綠電評估**：驗證綠電憑證 (REC) 有效性並計算市場別排放。

### 4. 單據辨識 Agent (BillParserAgent)
- **角色**：行政助理
- **功能**：
  - OCR 辨識油單、氣單、電費單。
  - 自動擷取日期、品項、數量與金額。

---

## 📋 盤查流程 (Step 1: 識別與數據收集)

### 流程總覽

| 步驟 | 名稱 | 主要功能 | AI 功能 | 數據填充 |
|------|------|----------|---------|----------|
| **1.1** | **邊界設定** | 確認盤查邊界 | 建議邊界設定 | 組織邊界類型 |
| **1.2** | **排放源識別** | 建立完整清冊 (S1+S2) | 掃描資產、提示遺漏 | 排放源名稱、類別 |
| **1.3** | **活動數據收集** | 輸入用量 (燃料/電力) | OCR 辨識單據、異常偵測 | 用量、單位、單據 |
| **1.4** | **係數與憑證** | 選擇係數、管理綠電 | 推薦係數、憑證檢核 | 排放係數、GWP |

---

## 📖 各步驟詳細說明

### Step 1.0 - 資料來源選擇 (Data Source Selection)

**目標**：確認盤查的專案背景與數據來源。

**功能詳情**：
- **從專案背景帶入**：連結至系統現有的專案設定 (Project Profile)，自動帶入公司名稱、產業類別與營運據點資訊。
- **手動選擇背景**：適用於未建立專案或需快速測試的情境，手動輸入基本資訊。

**AI 應用**：
- 若選擇「從專案背景帶入」，AI 將能讀取專案中已設定的產業特徵 (如：半導體業、紡織業)，提供更精準的排放源識別建議。

### Step 1.1 - 邊界設定 (Boundary Setting)

**目標**：確定哪些設施與資產需納入盤查範圍。

**功能詳情**：
- **組織邊界**：控制權法 (營運/財務) vs. 股權比例法。
- **營運邊界**：確認需盤查的範疇 (Scope 1 & 2 為必盤)。

**AI 應用**：
- 用戶輸入公司架構，AI 建議：「貴公司為控股公司，建議採財務控制權法，將所有具財務控制權的子公司納入盤查。」

### Step 1.2 - 排放源識別 (Source Identification)

**目標**：建立包含 Scope 1 與 Scope 2 的完整排放源清冊。

**涵蓋類別**：
- **Scope 1**：
  - 固定燃燒 (鍋爐、發電機)
  - 移動燃燒 (公務車、堆高機)
  - 製程排放 (水泥、石化)
  - 逸散排放 (冷媒、化糞池、滅火器)
- **Scope 2**：
  - 外購電力 (各據點電表)
  - 外購蒸氣/熱能/冷能

**AI 應用**：
- **關聯識別**：輸入「台北總部大樓」，AI 自動建議：「需盤查 1. 外購電力 (Scope 2), 2. 緊急發電機 (Scope 1 固定), 3. 中央空調冷媒 (Scope 1 逸散), 4. 公務車 (Scope 1 移動)。」

### Step 1.3 - 活動數據收集 (Data Collection)

**目標**：收集各排放源的活動數據。

**輸入介面**：
- 統一介面支援多種數據類型 (油量、電度、冷媒填充量)。
- 支援批次匯入與單據上傳。

**AI 應用**：
- **OCR 辨識**：上傳台電電費單與中油發票，AI 自動分類並擷取數據。
- **單位換算**：自動將「加侖」、「度」、「立方米」換算為標準計算單位。

### Step 1.4 - 係數與憑證管理 (Factor & Certificate)

**目標**：設定計算參數，包含排放係數與綠電憑證。

**功能詳情**：
- **Scope 1**：選用 IPCC/EPA 係數，關注 GWP 版本。
- **Scope 2**：
  - **地點別**：選用當地電網係數。
  - **市場別**：輸入綠電憑證 (REC) 或 PPA 資訊，抵扣排放量。

**AI 應用**：
- **智慧推薦**：依據排放源所在地與類型，自動推薦最合適的係數組合。
- **雙重計算**：輸入一筆用電數據，AI 自動計算出 Location-based 與 Market-based 兩個結果。

---

## 🔧 技術實現細節

### 數據結構 (TypeScript)

```typescript
type ScopeType = 'Scope1' | 'Scope2';

interface EmissionSource {
  id: string;
  name: string; // e.g., 一號鍋爐, 台北總部
  scope: ScopeType;
  category: string; // stationary, mobile, electricity, etc.
  location: string;
  description?: string;
}

interface ActivityData {
  id: string;
  sourceId: string;
  date: string; // YYYY-MM
  type: string; // Diesel, Electricity
  value: number;
  unit: string;
  evidence?: string;
}

interface CalculationResult {
  sourceId: string;
  scope1Total?: number;
  scope2Location?: number;
  scope2Market?: number;
  unit: 'tCO2e';
}
```

### AI Prompt 範例 (綜合識別)

```text
角色：資深溫室氣體盤查顧問
任務：根據用戶提供的資產描述，識別 Scope 1 與 Scope 2 排放源。

資產描述：
我們在台中工業區有一座染整廠，廠內有一台燃煤鍋爐，屋頂裝有太陽能板（自發自用），辦公室使用台電供電，並有 5 輛柴油貨車負責配送。

請輸出：
1. Scope 1 排放源列表 (含類別)
2. Scope 2 排放源列表 (含能源類型)
3. 特殊註記 (如：生質能、自發自用電力的處理方式)
```

---

## 📚 知識庫與參考文獻 (Knowledge Base & References)

本系統已整合以下碳管理相關法規、指引與作業手冊，作為 AI Agent 的知識來源 (RAG Knowledge Base)：

### 📂 產業專屬指引 (Industry Specific)
*   **🏭 製造業**: `製造業碳管理作業手冊.pdf`
*   **🏪 服務業**: `盤查作業指引_服務業.pdf`、`02 溫室氣體排放量盤查作業指引說明(服務業).pdf`
*   **🚚 運輸業**: `盤查作業指引_運輸業.pdf`、`(草-制1130238)溫室氣體－運輸鏈營運產生之溫室體排放量的量化和報告.pdf`
*   **🏥 醫療業**: `盤查作業指引_醫院.pdf`
*   **🎓 教育業**: `盤查作業指引_大專校院.pdf`

### 📜 通用標準與規範 (General Standards)
*   **CNS/ISO 標準**: `CNS14064-2_2021中文.PDF`、`ISO 14046-1(wang-xu).pdf`
*   **作業指引**: `溫室氣體查驗指引.pdf`、`溫室氣體盤查程序.pdf`、`國際連結企業碳足跡指引.pdf`
*   **範疇三**: `溫室氣體範疇3：揭露指引與參考範例-F.pdf`
*   **法規問答**: `01溫室氣體盤查登錄法規及擴大列管說明簡報.pdf`、`溫室氣體排放量盤查登錄作業問答集.pdf`
