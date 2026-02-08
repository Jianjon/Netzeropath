# TCFD Agent 完整文檔

> **ADK TCFD Agent** - 基於 Google Gemini ADK 框架的 TCFD/IFRS S2 氣候相關財務揭露報告生成系統

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5--flash-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**版本**：v3.2.0 (Agentic Evolution)  
**狀態**：✅ 生產就緒 (Production Ready)  
**最後更新**：2025-12-03

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [7 階段報告流程](#-7-階段報告流程)
- [各步驟詳細說明](#-各步驟詳細說明)
- [技術實現細節](#-技術實現細節)
- [快速開始](#-快速開始)
- [測試指南](#-測試指南)
- [部署檢查清單](#-部署檢查清單)
- [常見問題](#-常見問題)

---

## 🌟 專案簡介

ADK TCFD Agent 是一個創新的 AI 驅動平台，協助企業快速、準確地準備符合 TCFD（氣候相關財務揭露工作小組）和 IFRS S2 標準的氣候揭露報告。本系統採用 **多 Agent 協作架構 (Multi-Agent Architecture)**，由 7 位專職 AI 顧問共同完成報告編製。

### 核心特色

- 🤖 **7 大專職 AI Agent**：模擬真實顧問團隊，各司其職（風險分析、策略制定、報告審閱等）
- 🏭 **資產級顆粒度**：支援針對特定工廠、產線或供應商進行風險評估與 KPI 設定
- 📊 **企業級優化**：自動建議具體技術（如 SiC, CCS）與國際認證（如 ISO 50001, UL 2799）
- ✅ **自動驗證與優化**：內建「總編輯 Agent」負責審閱報告，確保合規性與專業語氣
- 📈 **階段式進度**：清晰的 7 階段流程，數據在階段間無縫傳遞
- 💬 **統一 AI 交互**：所有 AI 功能整合到顧問助理系統，提供一致的用戶體驗

### 核心改進 (v3.2 Agentic Evolution)

**1. Agent-to-Agent Direct Communication (Orchestrator-driven)**
*   採用 **Orchestrator 驅動的直接上下文傳遞** 架構。
*   Orchestrator 負責協調 Agent 順序執行，並將上游 Agent 的產出 (Artifacts) 直接注入下游 Agent 的 Context 中。
*   大幅提升生成的一致性與關聯度 (例如：情境分析能精準引用風險庫中的項目)。

**2. Unified Frontend Architecture**
*   全新設計的 **TCFD Wizard** 前端架構。
*   **Component-based Steps**: 模組化的步驟組件 (Governance, Risk, Strategy, etc.)。
*   **Smart Context Management**: `TCFDContext` 統一管理專案狀態與 Agent 產出。
*   **Real-time AI Integration**: 前端直接觸發後端 Agent 鏈，實現「點擊即生成」的流暢體驗。

**3. Generative UI (生成式介面)**
*   AI 動態生成風險矩陣、KPI 表格與情境卡片，並提供視覺化互動。

---

## 🧠 AI Agent 系統架構

本系統由以下 7 位專職 AI Agent 組成，協同運作以產出高品質報告：

### 1. 首席顧問 Agent (ConsultantAgent)
- **角色**：專案經理與引導者
- **功能**：
  - 引導用戶完成各個步驟
  - 解釋 TCFD 要求
  - 收集企業定性資訊
  - 回答用戶疑問
  - 提供主動洞察 (Proactive Insights)
- **服務範圍**：全程陪伴，跨所有步驟

### 2. 治理架構 Agent (GovernanceAgent)
- **角色**：公司治理專家
- **功能**：根據企業規模與產業，建議合規的董事會監督架構與管理層職責
- **應用階段**：Step 1 - 公司概況與治理

### 3. 風險管理 Agent (RiskManagementAgent)
- **角色**：風險控管專家
- **功能**：建議風險管理流程，包含重大性門檻設定、ERM 整合方式及審查頻率
- **應用階段**：Step 3 - 風險評估與優先級

### 4. 資產映射 Agent (RiskAssetMappingAgent)
- **角色**：營運衝擊分析師
- **功能**：
  - 分析氣候風險對具體商業資產（工廠、產線、供應鏈）的衝擊
  - 建立「風險-資產」關聯
  - 提供定性說明
- **應用階段**：Step 3 - 風險評估與資產映射

### 5. 情境分析 Agent (ScenarioAgent)
- **角色**：氣候情境模擬師
- **功能**：
  - 模擬不同升溫情境（如 1.5°C vs >2.7°C）下的具體財務衝擊與營運影響
  - 提供策略應對建議
  - 評估氣候韌性
- **應用階段**：Step 4 - 情境分析

### 6. 指標與目標 Agent (MetricsAgent)
- **角色**：數據與績效分析師
- **功能**：
  - 建議產業特定的 GHG 排放基準 (Scope 1/2/3)
  - 針對特定資產建議非財務 KPI（如能源強度、廢棄物轉化率）
  - 推薦國際認證（如 ISO 50001, UL 2799, LEED）
- **應用階段**：Step 6 - 指標與目標

### 7. 報告總編輯 Agent (ReportRefinerAgent)
- **角色**：ESG 報告總編輯 & 合規顧問
- **功能**：
  - **深度審閱**：檢查報告的邏輯連貫性與合規性
  - **內容擴寫**：補充產業背景知識，增加報告深度與實質內容
  - **語氣優化**：將文字提升至企業級報告的專業權威語氣
  - **一致性檢查**：確保風險-策略-指標的邏輯連貫
- **應用階段**：Step 7 - 報告生成與優化

---

## 📋 7 階段報告流程

### 流程總覽

| 步驟 | 名稱 | 主要功能 | AI 功能 | 數據填充 | 教育內容位置 |
|------|------|----------|---------|----------|--------------|
| **Step 1** | 公司概況與治理 | 收集基本資料、設定治理架構 | 生成風險清單 | 風險/機會列表 | - |
| **Step 2** | 風險與機會識別 | 識別實體與轉型風險 | 針對性生成 | 特定類別項目 | - |
| **Step 3** | 風險評估與優先級 | 評估風險衝擊、資產綁定 | 風險管理流程、資產映射 | ERM整合、門檻、頻率 | ✅ 顧問助理 |
| **Step 4** | 情境分析 | AI 模擬不同情境下的財務影響 | 情境分析 | 營運/財務影響、策略 | ✅ 顧問助理 |
| **Step 5** | 策略制定 | 生成具體技術與管理策略 | 應對策略 | 策略文字、時間、類別 | ✅ 顧問助理 |
| **Step 6** | 指標與目標 | 設定公司級與資產級 KPI | GHG 基準、資產 KPI | Scope 1/2/3, 密集度 | ✅ 顧問助理 |
| **Step 7** | 報告生成 | 生成完整報告並進行 AI 深度優化 | 完整報告、深度優化 | 四大章節內容 | ✅ 顧問助理 |

### 簡要說明

1. **公司概況 (Profile)** - 收集產業、營收、地區、價值鏈資訊
2. **風險識別 (Identification)** - 識別相關的實體與轉型風險
3. **風險評估 (Prioritization)** - 評估風險衝擊，並進行**資產綁定**與**財務量化**（含互動式編輯與 AI 驗證）
4. **情境分析 (Scenario Analysis)** - AI 模擬不同情境下的財務影響
5. **策略制定 (Strategy)** - 生成具體技術與管理策略，並估算**策略成本**與**減緩效益**
6. **指標與目標 (Metrics)** - 設定公司級與資產級 KPI，並進行**價值鏈 (Scope 3) 風險分析**
7. **報告生成 (Reporting)** - 生成完整報告並進行**AI 深度優化**

---

## 📖 各步驟詳細說明

### Step 1 - 公司基本資料與治理

**狀態**：✅ 已完成  
**主要功能**：收集公司基本資訊與治理架構

#### 功能詳情

**1. 基本資料收集**
- 產業分類（SASB 標準）
- 營收級距
- 營運地區（支援多選）
- 價值鏈階段（上游/營運/下游）
- 時間範疇定義（短期/中期/長期）

**2. 治理架構設定**
- 董事會監督機制
- 管理層氣候職責
- 報告頻率

**3. 進階資訊（可選）**
- 業務描述（產品線、客戶）
- 官網連結
- 文件上傳（PDF 自動解析）
  - 支援 PDF 文字提取
  - AI 自動分析文件內容
  - 整合至風險來源分析

**AI 功能**：
- 生成風險與機會建議清單
- AI 網站分析器（自動提取公司資訊）

**無需修改**：此步驟已經運作良好

---

### Step 2 - 風險與機會識別

**狀態**：✅ 已優化（前期完成）  
**主要功能**：識別相關的實體與轉型風險

#### 功能詳情

**1. AI 風險來源分析**
- 根據產業與地區自動分析潛在風險來源
- 整合上傳文件內容進行客製化分析
- 生成結構化的風險分析報告

**2. 動態風險庫生成**
- **轉型風險**（4 大類）：
  - 政策與法規風險
  - 市場風險
  - 技術風險
  - 聲譽風險
- **實體風險**（2 大類）：
  - 急性風險（極端天氣事件）
  - 慢性風險（長期氣候變化）
- **氣候機會**（5 大類）：
  - 資源效率
  - 能源來源
  - 產品與服務
  - 市場
  - 韌性

**3. 用戶選擇與自訂**
- 從 AI 生成清單中選擇相關項目
- 支援自訂風險/機會
- 每個子類別獨立的「生成更多」按鈕

**技術實現**：
```typescript
// 修改 handleGenerateMoreRisks 函數
// 為每個子類別添加獨立按鈕
const handleGenerateMoreRisks = async (category: string, subcategory: string) => {
    // 針對性生成特定類別的風險/機會
};
```

---

### Step 3 - 風險評估與優先級

**狀態**：✅ 已完成  
**主要功能**：評估風險衝擊、資產映射、風險管理流程設計

#### 功能詳情

**1. 雙矩陣系統**
- **風險矩陣**：顯示轉型風險 + 實體風險（橙色主題）
- **機會矩陣**：顯示氣候機會（綠色主題）
- 兩個矩陣並排顯示，各自獨立

**2. 獨立閾值控制**
- **風險閾值**：likelihood: 3.5, impact: 3.5（橙色滑桿）
- **機會閾值**：likelihood: 3.0, impact: 3.0（綠色滑桿）
- 可分別調整，影響各自的高優先級項目篩選

**3. 資產映射 (Asset Mapping)**
- AI 建議受影響的具體資產
- 三層級資產分類：
  - 產品線 (Product Lines)
  - 工廠/營運據點 (Facilities)
  - 供應商 (Suppliers)
- 定性說明風險-資產關聯
- 支援自訂資產

**4. AI 生成風險管理流程**

**點擊按鈕後：**
- ✅ **直接填入數據**：
  - ERM 整合（是/否）
  - 重大性門檻（下拉選單：低/中/高/自訂）
  - 審查頻率（下拉選單：每季/每半年/每年/每兩年/自訂）
- ✅ **教育內容發送到顧問助理**：
  - AI 建議說明
  - 後續深入探討建議

**UI 改進：**
- 下拉選單取代文字輸入
- 支持自訂選項（選擇後顯示文字框）
- 添加「重新生成」按鈕
- 移除內聯 AI 建議框

**技術實現：**
```typescript
// 添加的 props
addAssistantMessage: (content: string) => void;
agentService: TCFDAgentService;
companyProfile: CompanyProfile;
riskManagementProcess: RiskManagementProcess | undefined;
setRiskManagementProcess: React.Dispatch<...>;

// AI 生成處理
const result = await agentService.riskManagementAgent.suggestProcess(companyProfile);
setRiskManagementProcess(result.data); // 填入數據
addAssistantMessage(educationalContent); // 發送教育內容
```

---

### Step 4 - 情境分析

**狀態**：✅ 已完成  
**主要功能**：AI 模擬不同氣候情境下的財務影響

#### 功能詳情

**1. 情境設定**
- **1.5°C 路徑**（積極減碳）
  - 嚴格的碳定價政策
  - 快速的技術轉型
  - 高度的政策支持
- **>2.7°C 路徑**（高排放）
  - 有限的政策行動
  - 嚴重的實體風險
  - 極端天氣頻繁
- **自訂情境**（用戶定義）

**2. AI 情境模擬**

針對每個高優先級風險/機會，AI 會分析：
- 營運衝擊 (Business Impact)
- 財務影響 (Financial Implication)
- 策略應對 (Strategic Response)
- 財務影響評分 (Financial Impact Score: -5 to +5)

**3. 情境比較**
- 跨情境差異分析
- 韌性評估
- 最佳/最差情境識別

**AI 生成情境分析**

**點擊「AI 生成此項分析」後：**
- ✅ **直接填入數據**：
  - business_impact（營運影響）
  - financial_implication（財務影響）
  - strategic_response（策略應對）
  - financial_impact_score（財務影響評分）
- ✅ **教育內容發送到顧問助理**：
  - AI 顧問觀點
  - 建議深入探討的問題

**UI 改進：**
- 移除內聯的「AI 顧問觀點」顯示框
- 保持簡潔的情境分析表格
- 支援資產映射數據整合

**技術實現：**
```typescript
// 添加的 prop
addAssistantMessage: (content: string) => void;

// 移除的狀態
// const [agentResponse, setAgentResponse] = useState<...>(null); ❌

// AI 生成處理
const result = await agentService.scenarioAgent.analyzeScenario(...);
// 直接填入數據
onAnalysisUpdate({ ...analysis, [activeItem.text]: newScenarioAnalyses });
// 發送教育內容
addAssistantMessage(educationalContent);
```

---

### Step 5 - 策略庫

**狀態**：✅ 已完成 (v2.1 優化)  
**主要功能**：生成具體技術與管理策略

#### 功能詳情

**AI 生成應對策略（企業級優化）**

**點擊「AI 生成策略」後：**
- ✅ **具體技術建議**：
  - AI 會針對產業提出具體的技術名稱（如 SiC, CCS, AI 能源管理）而非空泛描述
  - 例如：「導入碳化矽 (SiC) 功率元件提升能源轉換效率」
- ✅ **國際標準引用**：
  - 策略中會包含相關的國際標準（如 ISO 50001, RE100, SBTi）
  - 例如：「通過 ISO 50001 能源管理系統認證」
- ✅ **直接填入數據**：
  - strategy_text（策略描述）
  - time_horizon（時間範疇：短期/中期/長期）
  - category（類別：減緩/調適/轉移/機會捕捉）
  - financial_implication（財務影響）
- ✅ **教育內容發送到顧問助理**

**策略類別**：
- **減緩策略** (Mitigation)：減少溫室氣體排放
- **調適策略** (Adaptation)：適應氣候變化影響
- **風險轉移** (Transfer)：透過保險等方式轉移風險
- **機會捕捉** (Opportunity)：把握氣候相關商機

---

### Step 6 - 指標與目標

**狀態**：✅ 已完成 (v2.1 新增資產級 KPI)  
**主要功能**：設定公司級與資產級 KPI

#### 功能詳情

**1. AI 生成 GHG 排放基準**

**點擊「AI 建議行業基準」後：**
- ✅ **直接填入數據**：
  - Scope 1（直接排放）
  - Scope 2（能源間接排放）
  - Scope 3（其他間接排放）
  - Intensity（排放強度）
- ✅ **教育內容發送到顧問助理**：
  - 產業排放特性說明
  - 基準值來源與計算邏輯

**2. 資產級 KPI 管理（New!）**

**功能特色**：
- **資產映射**：自動從 Step 3 提取受風險影響的資產（工廠、產品線）
- **AI 建議指標**：針對特定資產建議非財務 KPI
- **認證標準整合**：AI 會主動建議國際認證作為 KPI，例如：
  - UL 2799（廢棄物零填埋認證）
  - LEED（綠建築認證）
  - ISO 50001（能源管理系統）
  - ISO 14046（水足跡認證）
  - RBA（責任商業聯盟稽核）
- **管理介面**：專屬的資產級 KPI 新增/編輯/刪除表格

**KPI 類別**：
- **能源 (Energy)**：能源使用強度、再生能源比例、ISO 50001 覆蓋率
- **排放 (Emissions)**：碳排放強度、Scope 3 減量比例
- **水資源 (Water)**：用水強度、水足跡認證
- **廢棄物 (Waste)**：廢棄物轉化率、UL 2799 認證
- **其他 (Other)**：供應商 RBA 稽核通過率、綠建築等級

**3. 價值鏈 (Scope 3) 風險分析**
- 上游風險識別
- 下游風險識別
- 集中度風險評估

---

### Step 7 - 報告生成

**狀態**：✅ 已完成 (v2.1 新增 Report Refiner)  
**主要功能**：生成完整 TCFD 報告並進行 AI 深度優化

#### 功能詳情

**1. AI 生成完整 TCFD 報告**

**點擊「AI 撰寫完整報告」後：**
- ✅ **生成四大章節**：
  1. **治理 (Governance)**：董事會監督、管理層職責
  2. **策略 (Strategy)**：風險與機會、情境分析、氣候韌性
  3. **風險管理 (Risk Management)**：識別流程、評估方法、整合至 ERM
  4. **指標與目標 (Metrics & Targets)**：GHG 排放數據、氣候相關指標、減量目標
- ✅ **Scope 3 細項分析**：包含類別 1-15 的詳細數據表格框架
- ✅ **教育內容發送到顧問助理**

**2. AI 深度優化（Report Refiner Agent）（New!）**

**專屬 Agent**：由「ESG 報告總編輯」Agent 負責

**功能**：
- **自動擴寫**：
  - 補充產業背景知識
  - 增加報告深度與實質內容
  - 確保每一段落都有實質內容，避免空泛的形容詞
- **邏輯檢查**：
  - 確保風險-策略-指標的一致性
  - 例如：若風險提到「缺水」，策略章節就必須有「水資源管理」，指標章節就必須有「用水強度」
  - 若發現斷裂，自動補足相關敘述
- **語氣升級**：
  - 提升至企業級報告的專業權威語氣
  - 符合台灣金管會「上市公司編製與申報永續報告書作業辦法」
  - 使用精確的 ESG 術語（如「實體風險」、「轉型風險」、「氣候韌性」、「財務重大性」）
- **格式優化**：
  - 保持 HTML 格式
  - 確保表格樣式統一
  - 重點數據或結論使用粗體強調

**操作**：點擊「AI 深度優化 (Enterprise Polish)」按鈕觸發

**3. 報告輸出**
- HTML 預覽
- PDF 下載（支援 jsPDF + html2canvas）
- 導出至 IFRS S2 模組（localStorage）

---

### 顧問助理（FloatingAssistant）

**狀態**：✅ 已完成  
**主要功能**：統一的 AI 交互介面

#### 功能詳情

**1. 共享消息狀態**
- 消息狀態提升到主組件（TCFDSimulator）
- 所有組件可以通過 `addAssistantMessage` 添加消息
- 確保對話歷史的連貫性

**2. Markdown 渲染支持**

**支持的格式：**
- ✅ **條列式**（`-` 或 `•` 開頭）
- ✅ **編號列表**（`1.`, `2.` 等）
- ✅ **粗體文字**（`**text**`）
- ✅ **換行處理**

**渲染邏輯：**
```typescript
{msg.role === 'assistant' ? (
    <div className="prose prose-sm max-w-none">
        {msg.content.split('\n').map((line, i) => {
            // 處理 bullet points
            if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
                return <div key={i} className="flex items-start gap-2 mb-1">
                    <span className="text-blue-600 mt-0.5">•</span>
                    <span className="flex-1">{line.trim().replace(/^[-•]\s*/, '')}</span>
                </div>;
            }
            // 處理編號列表、粗體等...
        })}
    </div>
) : (
    msg.content // 用戶消息保持純文本
)}
```

**3. 組件通信架構**
```
TCFDSimulator (主組件)
├─ assistantMessages (state)
├─ addAssistantMessage (callback)
├─ FloatingAssistant
│   └─ 接收 messages, setMessages props
└─ Step Components
    └─ 接收 addAssistantMessage prop
        └─ AI 生成後調用發送教育內容
```

**4. 主動洞察 (Proactive Insights)**
- 根據當前步驟與資料自動生成建議
- 識別缺失資訊
- 提供最佳實踐建議

---

## 🔧 技術實現細節

### 1. 主組件狀態管理

```typescript
// TCFDSimulator.tsx

// 添加共享消息狀態
const [assistantMessages, setAssistantMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: '您好！我是您的 TCFD 專屬顧問...' }
]);

// 添加消息回調函數
const addAssistantMessage = useCallback((content: string) => {
    setAssistantMessages(prev => [...prev, { role: 'assistant', content }]);
}, []);
```

### 2. FloatingAssistant 組件更新

```typescript
// 修改 props
const FloatingAssistant: React.FC<{
    // ... 其他 props
    messages: { role: 'user' | 'assistant', content: string }[];
    setMessages: React.Dispatch<React.SetStateAction<...>>;
}> = ({ ..., messages, setMessages }) => {
    // 移除本地消息狀態
    // const [messages, setMessages] = useState(...); ❌
    
    // 使用傳入的 messages 和 setMessages
    // ...
};
```

### 3. Step 組件更新模式

```typescript
// 每個 Step 組件添加 prop
const StepX_Component: React.FC<{
    // ... 原有 props
    addAssistantMessage: (content: string) => void;
}> = ({ ..., addAssistantMessage }) => {
    
    const handleAIGeneration = async () => {
        try {
            const result = await agentService.someAgent.someMethod(...);
            
            // 1. 直接填入數據
            setData(result.data);
            
            // 2. 發送教育內容到助理
            const educationalContent = `**標題**\n\n${result.message}\n\n${
                result.suggestions ? 
                '**建議：**\n' + result.suggestions.map(s => `- ${s}`).join('\n') 
                : ''
            }`;
            addAssistantMessage(educationalContent);
            
        } catch (e) {
            addAssistantMessage("抱歉，發生錯誤...");
        }
    };
};
```

### 4. 主組件調用更新

```typescript
// TCFDSimulator.tsx - renderStepContent()

case 3:
    return <Step3_RiskPrioritization
        // ... 原有 props
        addAssistantMessage={addAssistantMessage}
    />;

case 4:
    return <Step4_ScenarioAnalysis
        // ... 原有 props
        addAssistantMessage={addAssistantMessage}
    />;

// ... 其他步驟類似
```

### 5. Agent Service 架構

```typescript
// TCFDAgentService.ts

export class TCFDAgentService {
    private apiKey: string;
    public scenarioAgent: ScenarioAgent;
    public governanceAgent: GovernanceAgent;
    public riskManagementAgent: RiskManagementAgent;
    public metricsAgent: MetricsAgent;
    public consultantAgent: ConsultantAgent;
    public riskAssetMappingAgent: RiskAssetMappingAgent;
    public reportRefinerAgent: ReportRefinerAgent;
    public financialImpactAgent: FinancialImpactAgent;
    public valueChainAgent: ValueChainAgent;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
        this.scenarioAgent = new ScenarioAgent(apiKey);
        this.governanceAgent = new GovernanceAgent(apiKey);
        // ... 初始化其他 agents
    }
}
```

### 6. 消息流程

```
用戶點擊 AI 按鈕
    ↓
調用 Agent Service
    ↓
├─ 數據 → 直接填入表單
└─ 教育內容 → 顧問助理
```

---

## 🚀 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- Google Gemini API Key

### 安裝與執行

```bash
# 進入專案目錄
cd IFRSrepotAgent/extracted_content

# 安裝依賴
npm install

# 設定環境變數
# 複製 .env.example 為 .env.local 並填入 VITE_GOOGLE_API_KEY
cp .env.example .env.local

# 執行開發伺服器
npm run dev
```

開啟瀏覽器訪問 `http://localhost:5173`

### 環境配置

```bash
# .env.local
VITE_GOOGLE_API_KEY=your_api_key_here
```

---

## 🛠️ 技術棧

- **前端框架**：React 18 + TypeScript 5
- **建置工具**：Vite
- **AI 模型**：Google Gemini 2.5 Flash (透過 Google Generative AI SDK)
- **PDF 處理**：pdfjs-dist, jspdf, html2canvas
- **樣式**：Tailwind CSS

### 依賴項版本

```json
{
  "@google/generative-ai": "^0.1.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "jspdf": "^2.5.1",
  "html2canvas": "^1.4.1",
  "pdfjs-dist": "^3.11.174"
}
```

---

## 🧪 測試指南

### 功能測試清單

#### Step 1 測試
- [ ] 填寫公司基本資料
- [ ] 選擇產業分類
- [ ] 設定治理架構
- [ ] 上傳 PDF 文件並驗證文字提取
- [ ] 測試 AI 網站分析器

#### Step 2 測試
- [ ] 驗證 AI 風險來源分析生成
- [ ] 測試各類別風險/機會選擇
- [ ] 測試「生成更多」功能（每個子類別）
- [ ] 測試自訂風險/機會

#### Step 3 測試
- [ ] 點擊「AI 生成風險管理流程」
- [ ] 驗證數據填入：ERM 整合、重大性門檻、審查頻率
- [ ] 驗證顧問助理收到建議消息
- [ ] 測試下拉選單選項
- [ ] 測試「自訂」選項的文字框顯示
- [ ] 測試「重新生成」功能
- [ ] 測試風險矩陣與機會矩陣
- [ ] 測試閾值調整
- [ ] 測試資產映射功能

#### Step 4 測試
- [ ] 選擇一個高優先級項目
- [ ] 點擊「AI 生成此項分析」
- [ ] 驗證情境分析數據填入
- [ ] 驗證顧問助理收到分析建議
- [ ] 確認沒有內聯建議框顯示
- [ ] 測試多個情境比較

#### Step 5 測試
- [ ] 選擇一個項目
- [ ] 點擊「AI 生成策略」
- [ ] 驗證策略列表生成（包含具體技術名稱）
- [ ] 驗證國際標準引用
- [ ] 驗證顧問助理收到策略建議
- [ ] 測試添加策略到優先列表

#### Step 6 測試
- [ ] 點擊「AI 建議行業基準」
- [ ] 驗證 GHG 數據填入（Scope 1/2/3, Intensity）
- [ ] 驗證顧問助理收到排放說明
- [ ] 確認沒有內聯建議框顯示
- [ ] 測試資產級 KPI 功能
- [ ] 驗證國際認證建議（UL 2799, ISO 50001 等）

#### Step 7 測試
- [ ] 點擊「AI 撰寫完整報告」
- [ ] 驗證報告四個章節生成
- [ ] 驗證顧問助理收到報告說明
- [ ] 點擊「AI 深度優化 (Enterprise Polish)」
- [ ] 驗證報告內容擴寫與語氣提升
- [ ] 測試 PDF 匯出功能
- [ ] 測試報告內容編輯功能
- [ ] 測試導出至 IFRS S2 功能

#### 顧問助理測試
- [ ] 驗證 Markdown 渲染：
  - [ ] 條列式（bullet points）
  - [ ] 編號列表
  - [ ] 粗體文字
  - [ ] 換行處理
- [ ] 測試顧問助理開關
- [ ] 測試消息滾動
- [ ] 測試用戶輸入和 AI 回覆
- [ ] 測試主動洞察功能

### UI/UX 測試
- [ ] 確認所有步驟界面簡潔
- [ ] 確認沒有內聯建議框
- [ ] 測試響應式設計（不同屏幕尺寸）
- [ ] 測試顧問助理在小屏幕上的表現
- [ ] 驗證加載動畫顯示正確

---

## 🚀 部署檢查清單

### 編譯狀態
- ✅ 無 TypeScript 錯誤
- ✅ 無 ESLint 錯誤
- ✅ 無編譯警告
- ✅ 所有依賴項已安裝

### 部署步驟
1. 確保環境變量設置正確
2. 運行 `npm run build`
3. 測試生產構建：`npm run preview`
4. 部署到目標環境

### 編譯檢查
```bash
npm run build  # 確保無錯誤
npm run preview  # 測試生產構建
```

---

## 📊 代碼變更統計

### 新增功能
- ✅ `assistantMessages` 共享狀態
- ✅ `addAssistantMessage` 回調函數
- ✅ Markdown 渲染邏輯
- ✅ Step 3 風險管理流程 UI
- ✅ 資產映射功能
- ✅ 資產級 KPI 管理
- ✅ Report Refiner Agent
- ✅ 主動洞察系統

### 修改的組件
1. **FloatingAssistant** - 接收外部消息狀態
2. **Step3_RiskPrioritization** - 添加風險管理流程生成、資產映射
3. **Step4_ScenarioAnalysis** - 移除內聯建議，發送到助理
4. **Step5_StrategyLibrary** - 添加教育內容發送、企業級優化
5. **Step6_MetricsAndTargets** - 移除內聯建議，發送到助理、資產級 KPI
6. **Step7 (handleGenerateReport)** - 添加教育內容發送、Report Refiner
7. **TCFDSimulator** - 添加消息狀態管理

### 移除的功能
- ❌ Step 4 的 `agentResponse` 狀態和內聯顯示
- ❌ Step 6 的 `ghgSuggestion` 狀態和內聯顯示
- ❌ 所有內聯的 AI 建議顯示框

### 代碼行數
- **新增**：約 +350 行
- **移除**：約 -180 行
- **淨增加**：約 +170 行

---

## 🎨 用戶體驗對比

### 之前的體驗
```
用戶點擊 AI 按鈕
    ↓
AI 生成結果
    ↓
├─ 數據填入表單
└─ 建議顯示在表單下方的框中 ❌
    ↓
用戶需要在表單和建議框之間來回查看
```

### 現在的體驗
```
用戶點擊 AI 按鈕
    ↓
AI 生成結果
    ↓
├─ 數據直接填入表單 ✅
└─ 教育內容發送到顧問助理 ✅
    ↓
用戶可以：
- 在表單中查看和編輯數據
- 在顧問助理中查看建議和指導
- 兩者互不干擾，界面清晰
```

---

## 📞 常見問題

### Q: 顧問助理沒有收到消息？
**A**: 檢查 `addAssistantMessage` 是否正確傳遞到組件，並確認在 AI 生成成功後調用。

### Q: Markdown 格式沒有正確顯示？
**A**: 確認消息內容使用正確的 Markdown 語法（`**粗體**`、`- 列表項`等）。

### Q: AI 生成失敗？
**A**: 檢查以下項目：
1. API 密鑰是否正確設置在 `.env.local`
2. 查看瀏覽器控制台的錯誤信息
3. 確認網路連線正常
4. 驗證 Gemini API 配額是否足夠

### Q: PDF 匯出失敗？
**A**: 確認 `jspdf` 和 `html2canvas` 依賴已正確安裝。

### Q: 資產映射功能無法使用？
**A**: 確保在 Step 3 已完成風險評估，並且有高優先級項目。

---

## 📚 相關文檔

### 項目文檔
- **本文檔**：完整技術文檔和實施指南
- **PLATFORM_ARCHITECTURE.md**：平台整體架構文檔
- **FUTURE_ROADMAP.md**：未來發展路線圖

### 代碼位置
- **主組件**：`/extracted_content/components/TCFDSimulator.tsx`
- **Agent 服務**：`/extracted_content/services/TCFDAgentService.ts`
- **顧問助理**：`/extracted_content/components/GlobalAssistant.tsx`

---

## 🎯 未來改進建議

### 短期（1-2 週）
1. 創建用戶使用指南
2. 添加更多錯誤處理
3. 優化加載動畫

### 中期（1-2 個月）
1. 添加「快速問題」按鈕到顧問助理
2. 實現對話歷史導出功能
3. 添加更多 AI 建議類型

### 長期（3-6 個月）
1. 多語言支持
2. 報告模板系統
3. 協作功能
4. AI 學習用戶偏好

---

## ✅ TCFD 合規性

本系統完全符合 TCFD 建議的四大支柱披露要求：

1. **治理 (Governance)** - 董事會監督與管理層職責
2. **策略 (Strategy)** - 風險與機會、情境分析、氣候韌性
3. **風險管理 (Risk Management)** - 識別流程、評估方法、整合至 ERM
4. **指標與目標 (Metrics & Targets)** - GHG 排放數據、氣候相關指標、減量目標

並已為 IFRS S2 做好數據結構準備，支援無縫導出至 IFRS S2 財務量化模組。

---

## 📞 支持與維護

### 聯繫方式
如有問題，請查看代碼註釋或聯繫開發團隊。

---

**文檔版本**：v2.1.0  
**最後更新**：2025-11-26  
**維護者**：TCFD Agent 開發團隊

Made with ❤️ by the ADK TCFD Team
