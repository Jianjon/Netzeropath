# AI 教學模組 完整文檔

> **AI Learning Module** - 基於 Google Gemini 與 RAG 的個人化 ESG 永續知識學習系統

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini-2.0--flash--exp-orange)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**版本**：v2.0.0 (改進版)  
**狀態**：🔄 開發中 (Development)  
**最後更新**：2025-11-26

---

## 📑 目錄

- [專案簡介](#-專案簡介)
- [核心特色](#核心特色)
- [改進重點](#-改進重點)
- [AI Agent 系統架構](#-ai-agent-系統架構)
- [完整學習流程](#-完整學習流程)
- [功能詳細說明](#-功能詳細說明)
- [課程主題清單](#-課程主題清單)
- [技術實現細節](#-技術實現細節)
- [RAG 知識庫設計](#-rag-知識庫設計)
- [快速開始](#-快速開始)
- [測試指南](#-測試指南)
- [部署檢查清單](#-部署檢查清單)
- [常見問題](#-常見問題)

---

## 🌟 專案簡介

AI 教學模組是一個創新的個人化學習系統，為 ESG 與永續領域的從業人員提供客製化的知識學習路徑。本系統採用 **多 Agent 協作架構 (Multi-Agent Architecture)** 結合 **RAG (Retrieval-Augmented Generation)** 技術，由 4 位專職 AI 教學團隊協同運作，提供動態、情境式、自適應的學習體驗。

### 核心特色

- 🎯 **課綱先行**：先生成完整學習地圖，讓用戶了解整體進度
- 📋 **背景調查**：透過選項式問卷了解用戶背景、需求與知識程度
- 📚 **RAG 知識庫**：基於 150+ 個 ISO 與 ESG 主題的專業文件
- 🎓 **客製化教學**：根據用戶期望、背景、需求動態調整課程
- 💬 **企業回饋收集**：透過學習過程收集真實企業資訊，用於平台改進
- 📝 **Notion 風格內容**：使用 emoji、粗體、清晰標題的結構化 Markdown
- 📊 **Mermaid 視覺化**：自動生成流程圖、概念圖
- 🤔 **情境式問答**：貼近實務的情境題，而非死記硬背
- 🤖 **4 大專職 AI Agent**：課程架構師、內容製作團隊、評量專家、教學指揮官
- 🔄 **自適應路徑**：根據答題表現動態調整下一單元
- 🏷️ **能力標籤系統**：追蹤已掌握的主題與弱點

### 設計理念

**傳統線上課程的問題：**
- 靜態課程內容，無法適應不同產業
- 單向知識灌輸，缺乏互動
- 死記硬背的測驗題，脫離實務
- 無法根據學習進度調整難度
- 不了解用戶的真實需求與挑戰

**AI 教學模組的解決方案：**
```
背景調查問卷（了解用戶）
    ↓
完整課綱生成（課綱先行）
    ↓
RAG 檢索專業文件
    ↓
動態內容生成（ContentProductionTeam）
    ↓
情境式問答 + 企業回饋收集
    ↓
答題分析與標籤更新（AssessmentSpecialist）
    ↓
自適應調整下一單元（CurriculumArchitect）
    ↓
持續優化學習路徑
```

---

## 🆕 改進重點

### v2.0 改進目標

1. **階段 0：學習設定（新增）**
   - 透過選項式問卷了解用戶背景與需求
   - 可從 Project Nexus 自動帶入，也可手動選擇
   - 評估知識程度、設定學習偏好
   - 收集企業現況作為回饋

2. **課綱先行（改進）**
   - 先生成完整學習地圖（10-15 個單元）
   - 讓用戶了解整體學習進度
   - 顯示當前進度位置
   - 支援課綱修改

3. **RAG 知識庫（新增）**
   - 基於 150+ 個專業主題的 PDF 文件
   - 涵蓋 ISO 標準、ESG 框架、產業指引
   - 提供更準確、更專業的教學內容

4. **企業回饋收集（新增）**
   - 透過情境題收集用戶企業的真實情況
   - 分類收集：痛點、現行做法、公司狀態
   - 用於改進平台其他模組

5. **進度追蹤（新增）**
   - 學習儀表板顯示整體進度
   - 學習統計（時間、正確率）
   - 已掌握主題標籤
   - 下一步建議

---

## 🧠 AI Agent 系統架構

本系統由以下 4 位專職 AI Agent 組成，模擬真實的教學團隊：

### 1. 教學指揮官 (AgentOrchestrator)
- **角色**：教學流程總協調者
- **功能**：
  - **協調所有 Agent**：管理 CurriculumArchitect、ContentProductionTeam、AssessmentSpecialist 的協作
  - **管理學習上下文**：維護完整的學習歷史、已完成單元、能力標籤
  - **啟動學習旅程**：`startJourney()` 初始化第一個學習單元
  - **處理答題提交**：`submitAnswer()` 分析答案並規劃下一單元
  - **即時問答路由**：`askQuestion()` 將用戶問題轉發給 ContentProductionTeam
- **應用階段**：全程陪伴，跨所有學習單元

**核心方法：**
```typescript
class AgentOrchestrator {
    private curriculumArchitect: CurriculumArchitect;
    private contentProductionTeam: ContentProductionTeam;
    private assessmentSpecialist: AssessmentSpecialist;
    private learningContext: LearningContext;

    // 啟動學習旅程
    async startJourney(): Promise<LearningUnit> {
        // 1. CurriculumArchitect 規劃第一單元
        const plan = await this.curriculumArchitect.planNextUnit(this.learningContext);
        // 2. ContentProductionTeam 生成教學內容（含 RAG 檢索）
        const unit = await this.contentProductionTeam.produceUnit(plan, this.learningContext);
        // 3. 更新學習上下文
        this.learningContext.completedUnits.push(unit.id);
        return unit;
    }

    // 提交答案並獲取下一單元
    async submitAnswer(
        unitId: string,
        unitTitle: string,
        answer: UserAnswer
    ): Promise<LearningUnit> {
        // 1. AssessmentSpecialist 分析答案
        const analysis = await this.assessmentSpecialist.analyzeAnswer(
            answer,
            this.learningContext
        );
        // 2. 更新能力標籤
        this.learningContext.tags = analysis.updatedTags;
        // 3. 儲存企業回饋
        if (answer.companyFeedback) {
            await this.saveCompanyFeedback(answer.companyFeedback);
        }
        // 4. CurriculumArchitect 規劃下一單元
        const plan = await this.curriculumArchitect.planNextUnit(this.learningContext);
        // 5. ContentProductionTeam 生成新內容
        const nextUnit = await this.contentProductionTeam.produceUnit(plan, this.learningContext);
        return nextUnit;
    }

    // 即時問答
    async askQuestion(userMessage: string): Promise<string> {
        return await this.contentProductionTeam.answerQuestion(
            userMessage,
            this.learningContext
        );
    }
}
```

---

### 2. 課程架構師 (CurriculumArchitect)
- **角色**：學習路徑規劃專家
- **功能**：
  - **生成完整課綱**：根據用戶背景生成 10-15 個單元的學習地圖（新增）
  - **分析用戶背景**：產業、職位、知識程度
  - **規劃學習單元**：動態規劃下一單元的主題
  - **識別弱點**：從答題表現識別需要補強的領域
  - **調整難度**：根據掌握程度調整難度
- **應用階段**：學習設定完成後、每次規劃新單元時

**新增核心方法：**
```typescript
class CurriculumArchitect extends BaseAgent {
    // 新增：生成完整課綱
    async generateFullCurriculum(
        setup: LearningSetup
    ): Promise<LearningCurriculum> {
        const prompt = `
你是一位 ESG 永續領域的資深課程架構師。

**用戶背景：**
- 產業：${setup.industry}
- 公司規模：${setup.companySize}
- 職位：${setup.role}
- 知識程度：ESG ${setup.knowledgeLevel.esg}, 碳管理 ${setup.knowledgeLevel.carbon}

**學習偏好：**
- 重點領域：${setup.learningPreferences.focusAreas.join(', ')}
- 學習目標：${setup.learningPreferences.learningGoals.join(', ')}
- 每次時間：${setup.learningPreferences.timeCommitment}

**企業現況：**
- 已發布 ESG 報告：${setup.companyContext.hasESGReport ? '是' : '否'}
- 已完成碳盤查：${setup.companyContext.hasCarbonInventory ? '是' : '否'}
- 主要挑戰：${setup.companyContext.mainChallenges.join(', ')}

**任務：**
生成一個完整的學習課綱（10-15 個單元），包含：
1. 單元標題與學習目標
2. 預估學習時間
3. 難度級別
4. 單元間的依賴關係

**課綱設計原則：**
- 從基礎到進階，循序漸進
- 針對用戶的重點領域加強
- 考慮用戶的知識程度，避免過於簡單或困難
- 結合用戶企業的實際挑戰設計案例

**輸出格式（JSON）：**
{
    "title": "課程名稱",
    "description": "課程簡介",
    "totalUnits": 12,
    "estimatedHours": 6,
    "modules": [
        {
            "moduleId": "M1",
            "moduleName": "模組名稱",
            "units": [
                {
                    "unitId": "U1",
                    "title": "單元標題",
                    "learningObjectives": ["目標1", "目標2"],
                    "difficulty": "beginner|intermediate|advanced",
                    "estimatedMinutes": 30,
                    "prerequisites": [],
                    "tags": ["標籤1", "標籤2"]
                }
            ]
        }
    ]
}
        `;

        const result = await this.getModel().generateContent(prompt);
        const text = result.response.text();
        return JSON.parse(this.extractJSON(text));
    }

    // 原有：規劃下一單元
    async planNextUnit(context: LearningContext): Promise<NextStepPlan> {
        // ... 原有邏輯
    }
}
```

---

### 3. 內容製作團隊 (ContentProductionTeam)
- **角色**：教學內容創作專家
- **功能**：
  - **RAG 檢索**：從知識庫檢索相關專業文件（新增）
  - **生成 Notion 風格內容**：結構化 Markdown，使用 emoji、粗體
  - **生成 Mermaid 圖表**：自動創建流程圖、概念圖
  - **設計情境式問題**：貼近實務的情境題
  - **企業回饋收集**：在問題中嵌入回饋收集欄位（新增）
  - **即時助教服務**：回答用戶的學習問題
- **應用階段**：每次生成新單元內容時、用戶提問時

**改進核心方法：**
```typescript
class ContentProductionTeam extends BaseAgent {
    private ragService: RAGService;  // 新增

    async produceUnit(
        plan: NextStepPlan,
        context: LearningContext
    ): Promise<LearningUnit> {
        // 1. RAG 檢索相關文件（新增）
        const relevantDocs = await this.ragService.retrieve(
            plan.topic,
            plan.tags,
            context.userProfile.industry
        );

        const prompt = `
你是一位 ESG 永續領域的資深內容創作者。

**課程規劃：**
- 主題：${plan.topic}
- 學習目標：${plan.learningObjectives.join(', ')}
- 難度：${plan.difficulty}

**用戶背景：**
- 產業：${context.userProfile.industry}
- 已掌握：${context.tags.join(', ')}

**參考文件（RAG 檢索結果）：**
${relevantDocs.map(doc => `- ${doc.content}`).join('\n')}

**任務：**
1. 基於參考文件生成 Notion 風格的 Markdown 教學內容
2. 包含 Mermaid 圖表
3. 設計一個情境式問題（含企業回饋收集）

**情境題要求：**
- 貼近 ${context.userProfile.industry} 產業的實務情境
- 在問題中嵌入企業回饋收集欄位
- 收集用戶企業的真實情況（痛點、現行做法等）

**輸出格式（JSON）：**
{
    "id": "unit_唯一ID",
    "title": "單元標題",
    "content": {
        "markdown": "完整的 Markdown 內容"
    },
    "question": {
        "questionText": "情境題題目",
        "type": "single|multiple",
        "options": [...],
        "feedbackCollection": {
            "enabled": true,
            "purpose": "pain_points|current_practice|company_status",
            "prompt": "請分享貴公司的具體情況（選填）：",
            "fieldName": "欄位名稱"
        }
    }
}
        `;

        const result = await this.getModel().generateContent(prompt);
        const text = result.response.text();
        return JSON.parse(this.extractJSON(text));
    }

    async answerQuestion(
        userMessage: string,
        context: LearningContext
    ): Promise<string> {
        // RAG 檢索相關文件
        const relevantDocs = await this.ragService.retrieve(userMessage);
        
        const prompt = `
基於以下參考文件回答用戶問題：

**參考文件：**
${relevantDocs.map(doc => doc.content).join('\n\n')}

**用戶問題：**
${userMessage}

**回答（Notion 風格 Markdown）：**
        `;

        const result = await this.getModel().generateContent(prompt);
        return result.response.text();
    }
}
```

---

### 4. 評量專家 (AssessmentSpecialist)
- **角色**：學習成效評估專家
- **功能**：
  - **分析答題表現**：評估用戶對概念的理解程度
  - **更新能力標籤**：根據答案更新已掌握的主題 (Tags)
  - **識別弱點**：找出需要補強的領域
  - **提供反饋**：生成個人化的學習建議
- **應用階段**：每次用戶提交答案時

**核心方法：**
```typescript
class AssessmentSpecialist extends BaseAgent {
    async analyzeAnswer(
        answer: UserAnswer,
        context: LearningContext
    ): Promise<AnswerAnalysis> {
        const prompt = `
你是一位 ESG 永續領域的資深評量專家。

**用戶答案：**
- 題目：${answer.questionText}
- 選擇：${answer.selectedOptions.join(', ')}
- 補充說明：${answer.userNote || '無'}
- 企業回饋：${answer.companyFeedback || '無'}

**當前能力標籤：**
${context.tags.join(', ') || '尚無'}

**任務：**
1. 評估用戶對此概念的理解程度
2. 更新能力標籤（Tags）
3. 識別需要補強的領域

**輸出格式（JSON）：**
{
    "understanding": "excellent|good|fair|poor",
    "updatedTags": ["新增或保留的標籤"],
    "weaknesses": ["需要補強的領域"],
    "feedback": "給用戶的個人化反饋"
}
        `;

        const result = await this.getModel().generateContent(prompt);
        const text = result.response.text();
        return JSON.parse(this.extractJSON(text));
    }
}
```

---

## 📋 完整學習流程

### 流程總覽

```mermaid
graph TD
    A[用戶登入] --> B{選擇資料來源}
    B -->|從專案| C[自動帶入背景]
    B -->|手動| D[選擇背景]
    C --> E[確認背景資訊]
    D --> E
    E --> F[設定知識程度]
    F --> G[選擇學習偏好]
    G --> H[企業現況調查]
    H --> I[CurriculumArchitect 生成完整課綱]
    I --> J[展示學習地圖]
    J --> K{用戶確認}
    K -->|修改| I
    K -->|確認| L[開始第一單元]
    L --> M[RAG 檢索相關文件]
    M --> N[ContentProductionTeam 生成內容]
    N --> O[用戶學習]
    O --> P[回答情境題 + 填寫企業回饋]
    P --> Q[AssessmentSpecialist 分析]
    Q --> R[更新進度與標籤]
    R --> S[儲存企業回饋]
    S --> T{是否完成所有單元?}
    T -->|否| L
    T -->|是| U[生成學習報告]
```

### 階段說明

**階段 0: 學習設定（新增）**
1. 用戶選擇資料來源（從專案 / 手動選擇）
2. 確認/選擇背景資訊（產業、公司規模、職位）
3. 評估知識程度（ESG、碳管理、報告編製）
4. 設定學習偏好（重點領域、學習目標、時間）
5. 企業現況調查（永續作為、主要挑戰）

**階段 1: 課綱生成（改進）**
1. `CurriculumArchitect.generateFullCurriculum()` 生成完整課綱
2. 展示學習地圖（10-15 個單元，分模組顯示）
3. 用戶確認或修改課綱
4. 開始第一單元

**階段 2: 動態內容生成（改進）**
1. RAG 檢索相關專業文件
2. 生成 Notion 風格 Markdown 教材
3. 自動生成 Mermaid 圖表
4. 設計情境式問題（含企業回饋收集）

**階段 3: 互動式學習**
1. 用戶閱讀 Notion 風格內容
2. 用戶觀看 Mermaid 視覺化圖表
3. 用戶回答情境題
4. 用戶填寫企業回饋（選填）

**階段 4: 答題分析與回饋儲存（改進）**
1. `AssessmentSpecialist` 分析答案
2. 評估理解程度
3. 更新能力標籤（Tags）
4. 儲存企業回饋到資料庫

**階段 5: 自適應路徑調整**
1. `CurriculumArchitect` 根據答題表現規劃下一單元
2. 若答對：進入下一主題
3. 若答錯：規劃相關主題補強
4. 調整難度與重點領域

**階段 6: 進度追蹤（新增）**
1. 更新學習儀表板
2. 顯示整體進度百分比
3. 更新學習統計
4. 提供下一步建議

---

## 📖 功能詳細說明

### 階段 0：學習設定（新增）

#### 0.1 背景調查問卷

**資料來源選擇 UI：**
```
┌─────────────────────────────────────────┐
│  🎓 開始您的 ESG 學習旅程               │
├─────────────────────────────────────────┤
│                                         │
│  請選擇背景資料來源：                   │
│                                         │
│  ○ 從專案背景帶入                       │
│     （使用 Project Nexus 的公司資料）   │
│                                         │
│  ○ 手動選擇背景                         │
│     （個人學習或探索）                  │
│                                         │
│         [下一步 →]                      │
└─────────────────────────────────────────┘
```

**背景資訊確認 UI：**
```
┌─────────────────────────────────────────┐
│  📊 您的背景資訊                        │
├─────────────────────────────────────────┤
│                                         │
│  產業：[半導體製造 ▼]                  │
│  公司規模：○ 小型  ● 中型  ○ 大型     │
│  職位：[永續經理 ▼]                    │
│                                         │
│  ─────────────────────────────          │
│                                         │
│  您的 ESG 知識程度：                    │
│  ESG 基礎：    ●●●○○ 中級              │
│  碳管理：      ●●○○○ 初級              │
│  報告編製：    ●○○○○ 入門              │
│                                         │
│         [上一步]  [下一步 →]            │
└─────────────────────────────────────────┘
```

**學習偏好設定 UI：**
```
┌─────────────────────────────────────────┐
│  🎯 學習偏好設定                        │
├─────────────────────────────────────────┤
│                                         │
│  您最想學習的領域：（可多選）           │
│  ☑ 碳盤查與碳足跡                       │
│  ☑ SBTi 科學基礎減量目標                │
│  ☐ TCFD 氣候揭露                        │
│  ☐ IFRS S2 財務量化                     │
│  ☐ ESG 報告編製                         │
│                                         │
│  學習目標：（可多選）                   │
│  ☑ 了解基礎概念                         │
│  ☑ 掌握實務操作                         │
│  ☐ 準備認證考試                         │
│                                         │
│  每次學習時間：                         │
│  ○ 15 分鐘  ● 30 分鐘  ○ 60 分鐘      │
│                                         │
│         [上一步]  [下一步 →]            │
└─────────────────────────────────────────┘
```

**企業現況調查 UI：**
```
┌─────────────────────────────────────────┐
│  🏢 企業現況調查                        │
├─────────────────────────────────────────┤
│                                         │
│  這些資訊將幫助我們提供更貼近您企業     │
│  實際情況的教學內容。                   │
│                                         │
│  貴公司目前的永續作為：（可多選）       │
│  ☑ 已發布 ESG 報告                      │
│  ☐ 已完成碳盤查                         │
│  ☐ 已設定淨零目標                       │
│  ☐ 尚未開始                             │
│                                         │
│  目前面臨的主要挑戰：（可多選）         │
│  ☑ 不知從何開始                         │
│  ☑ 缺乏專業人才                         │
│  ☐ 數據收集困難                         │
│  ☐ 成本考量                             │
│                                         │
│  💡 這些資訊僅用於課程規劃，不會外洩   │
│                                         │
│         [上一步]  [生成課綱 →]          │
└─────────────────────────────────────────┘
```

#### 0.2 資料結構

```typescript
interface LearningSetup {
    // 基本背景
    industry: string;
    companySize: 'small' | 'medium' | 'large';
    role: string;
    
    // 知識程度
    knowledgeLevel: {
        esg: 'beginner' | 'intermediate' | 'advanced';
        carbon: 'beginner' | 'intermediate' | 'advanced';
        reporting: 'beginner' | 'intermediate' | 'advanced';
    };
    
    // 學習偏好
    learningPreferences: {
        focusAreas: string[];
        learningGoals: string[];
        timeCommitment: '15min' | '30min' | '60min';
    };
    
    // 企業現況
    companyContext: {
        hasESGReport: boolean;
        hasCarbonInventory: boolean;
        hasNetZeroTarget: boolean;
        mainChallenges: string[];
    };
}
```

---

### 階段 1：課綱生成（改進）

#### 1.1 完整學習地圖

**課綱展示 UI：**
```
┌─────────────────────────────────────────────────────────┐
│  📚 您的專屬學習課綱                                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  課程：半導體產業的碳管理實務                           │
│  總單元：12 個  |  預估時間：6 小時                     │
│                                                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                         │
│  📖 模組一：碳盤查基礎（4 單元）                        │
│  ├─ ✓ U1. 溫室氣體盤查概論              [30 min] 入門  │
│  ├─ → U2. 範疇一、二、三的劃分          [30 min] 入門  │
│  ├─ ○ U3. 半導體產業的排放特性          [45 min] 中級  │
│  └─ ○ U4. 碳盤查實務演練                [60 min] 中級  │
│                                                         │
│  📖 模組二：SBTi 科學基礎減量（3 單元）                 │
│  ├─ ○ U5. SBTi 目標設定方法             [30 min] 中級  │
│  ├─ ○ U6. 1.5°C 路徑與減量計算          [45 min] 進階  │
│  └─ ○ U7. 半導體業的減量策略            [45 min] 進階  │
│                                                         │
│  📖 模組三：TCFD 氣候揭露（3 單元）                     │
│  ├─ ○ U8. TCFD 四大支柱                 [30 min] 入門  │
│  ├─ ○ U9. 情境分析實務                  [60 min] 進階  │
│  └─ ○ U10. 半導體業的氣候風險           [45 min] 進階  │
│                                                         │
│  📖 模組四：實務應用（2 單元）                          │
│  ├─ ○ U11. 供應鏈減碳管理               [45 min] 進階  │
│  └─ ○ U12. 永續報告編製                 [60 min] 進階  │
│                                                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                         │
│  圖例：✓ 已完成  → 進行中  ○ 未開始                   │
│                                                         │
│  當前進度：1/12 (8%)  ████░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│         [修改課綱]  [開始學習 →]                        │
└─────────────────────────────────────────────────────────┘
```

---

### 階段 2：企業回饋收集（新增）

#### 2.1 嵌入式回饋機制

**問題結構（改進）：**
```typescript
interface EnhancedQuestion {
    id: string;
    questionText: string;
    type: 'single' | 'multiple';
    options: QuestionOption[];
    
    // 新增：企業回饋收集
    feedbackCollection?: {
        enabled: true;
        purpose: 'pain_points' | 'current_practice' | 'company_status';
        prompt: string;
        fieldName: string;
    };
}
```

**範例：**
```typescript
{
    questionText: "貴公司目前在進行碳盤查時，最大的挑戰是什麼？",
    type: "multiple",
    options: [
        {
            value: "A",
            label: "缺乏專業人才",
            explanation: "這是許多企業面臨的共同挑戰...",
            isCorrect: true
        },
        {
            value: "B",
            label: "數據收集困難",
            explanation: "特別是 Scope 3 的數據...",
            isCorrect: true
        }
    ],
    feedbackCollection: {
        enabled: true,
        purpose: 'pain_points',
        prompt: "請分享貴公司的具體情況（選填）：",
        fieldName: "carbon_inventory_challenges"
    }
}
```

#### 2.2 企業回饋儲存

```typescript
interface CompanyFeedback {
    userId: string;
    companyId?: string;
    industry: string;
    collectedAt: Date;
    
    painPoints: {
        carbon_inventory_challenges?: string;
        sbti_target_difficulties?: string;
        // ...
    };
    
    currentPractices: {
        carbon_reduction_strategies?: string;
        // ...
    };
    
    companyStatus: {
        esg_maturity_level?: string;
        // ...
    };
}
```

---

### 階段 3：進度追蹤（新增）

**學習儀表板 UI：**
```
┌─────────────────────────────────────────────────────────┐
│  📊 學習進度儀表板                                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  整體進度：3/12 單元完成 (25%)                          │
│  ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                         │
│  📈 學習統計                                            │
│  • 已學習時間：1.5 小時                                 │
│  • 平均單元時間：30 分鐘                                │
│  • 答題正確率：85%                                      │
│                                                         │
│  🏷️ 已掌握主題                                         │
│  #碳盤查 #範疇一二三 #溫室氣體                          │
│                                                         │
│  🎯 下一步建議                                          │
│  繼續學習「U4. 碳盤查實務演練」                         │
│                                                         │
│         [查看課綱]  [繼續學習 →]                        │
└─────────────────────────────────────────────────────────┘
```

---

## 📚 課程主題清單

### 主題分類總覽

本系統涵蓋 **9 大類別，150+ 個專業主題**，作為 RAG 知識庫的基礎：

#### 🌍 類別一：ESG 基礎與框架（15 個主題）
- **ESG 概論**：ESG-101 ~ ESG-105
- **永續報告框架**：ESG-201 ~ ESG-206（GRI、SASB、TCFD、IFRS S1/S2、CDP）
- **ESG 評級與認證**：ESG-301 ~ ESG-305

#### 🏭 類別二：環境管理（30 個主題）
- **氣候變遷與碳管理**：ENV-101 ~ ENV-108
- **科學基礎減量目標**：ENV-201 ~ ENV-205（SBTi）
- **能源管理**：ENV-301 ~ ENV-305（RE100）
- **循環經濟與資源管理**：ENV-401 ~ ENV-405
- **生物多樣性與自然資本**：ENV-501 ~ ENV-503（TNFD）

#### 👥 類別三：社會責任（12 個主題）
- **勞工權益與人權**：SOC-101 ~ SOC-105
- **供應鏈管理**：SOC-201 ~ SOC-204
- **社區關係與社會影響**：SOC-301 ~ SOC-303

#### 🏛️ 類別四：公司治理（9 個主題）
- **公司治理架構**：GOV-101 ~ GOV-104
- **商業倫理與合規**：GOV-201 ~ GOV-204
- **風險管理**：GOV-301 ~ GOV-303

#### 📋 類別五：ISO 管理系統標準（20 個主題）
- **品質管理**：ISO-101 ~ ISO-103（ISO 9001）
- **環境管理**：ISO-201 ~ ISO-205（ISO 14001, 14064, 14067, 14046）
- **職業健康安全**：ISO-301 ~ ISO-303（ISO 45001）
- **能源管理**：ISO-401 ~ ISO-403（ISO 50001）
- **資訊安全**：ISO-501 ~ ISO-503（ISO 27001）
- **其他重要標準**：ISO-601 ~ ISO-604（ISO 26000, 37001, 20400）

#### 📊 類別六：永續報告編製（9 個主題）
- **報告規劃與準備**：RPT-101 ~ RPT-104
- **報告內容撰寫**：RPT-201 ~ RPT-204
- **報告查證與發布**：RPT-301 ~ RPT-303

#### 🏢 類別七：產業特定主題（18 個主題）
- **半導體產業**：IND-101 ~ IND-105
- **電子製造業**：IND-201 ~ IND-204（RBA）
- **金融業**：IND-301 ~ IND-303
- **製造業**：IND-401 ~ IND-403

#### 🌐 類別八：國際法規與倡議（9 個主題）
- **歐盟法規**：REG-101 ~ REG-104（CSRD、Taxonomy、CBAM）
- **台灣法規**：REG-201 ~ REG-204
- **國際倡議**：REG-301 ~ REG-303（UN SDGs、Paris Agreement）

#### 💼 類別九：實務應用與案例（9 個主題）
- **永續策略規劃**：PRA-101 ~ PRA-103
- **利害關係人溝通**：PRA-201 ~ PRA-204
- **產業案例研究**：PRA-301 ~ PRA-303

### 課程模組建議

#### 入門課程（Beginner）
**模組 1：ESG 基礎認知**（2 小時）
- ESG-101, ESG-102, ESG-103

**模組 2：碳管理入門**（3 小時）
- ENV-101, ENV-102, ENV-104

**模組 3：ISO 14001 基礎**（2 小時）
- ISO-201, ISO-202

#### 中級課程（Intermediate）
**模組 4：碳盤查實務**（4 小時）
- ENV-103, ENV-105, ISO-202

**模組 5：SBTi 目標設定**（3 小時）
- ENV-201, ENV-202, ENV-203

**模組 6：永續報告編製**（4 小時）
- RPT-101, RPT-102, RPT-201

#### 進階課程（Advanced）
**模組 7：TCFD 氣候揭露**（5 小時）
- ESG-203, ENV-106, RPT-202

**模組 8：IFRS S2 財務量化**（4 小時）
- ESG-204, RPT-204

**模組 9：產業特定應用**（4 小時）
- IND-101 ~ IND-105, PRA-301

---

## 🔧 技術實現細節

### 1. 主組件架構

```typescript
// AILearningInterface.tsx

export const AILearningInterface: React.FC<{
    userProfile: UserProfile;
    apiKey: string;
}> = ({ userProfile, apiKey }) => {
    // 學習設定狀態（新增）
    const [setupComplete, setSetupComplete] = useState(false);
    const [learningSetup, setLearningSetup] = useState<LearningSetup | null>(null);
    const [curriculum, setCurriculum] = useState<LearningCurriculum | null>(null);

    // 初始化 AgentOrchestrator
    const [orchestrator] = useState(() => 
        new AgentOrchestrator(apiKey, userProfile)
    );

    // 當前學習單元
    const [currentUnit, setCurrentUnit] = useState<LearningUnit | null>(null);

    // 用戶選擇的答案
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

    // 企業回饋（新增）
    const [companyFeedback, setCompanyFeedback] = useState('');

    // 階段 0：完成學習設定
    const handleSetupComplete = async (setup: LearningSetup) => {
        setLearningSetup(setup);
        
        // 生成完整課綱
        const fullCurriculum = await orchestrator.curriculumArchitect
            .generateFullCurriculum(setup);
        setCurriculum(fullCurriculum);
        setSetupComplete(true);
    };

    // 階段 1：開始學習
    const startLearning = async () => {
        const unit = await orchestrator.startJourney();
        setCurrentUnit(unit);
    };

    // 提交答案（改進）
    const handleSubmit = async () => {
        const answer = {
            questionId: currentUnit.question.id,
            questionText: currentUnit.question.questionText,
            selectedOptions,
            userNote: '',
            companyFeedback: companyFeedback || undefined  // 新增
        };

        const nextUnit = await orchestrator.submitAnswer(
            currentUnit.id,
            currentUnit.title,
            answer
        );

        setCurrentUnit(nextUnit);
        setSelectedOptions([]);
        setCompanyFeedback('');  // 重置
    };

    // 渲染學習設定 UI
    if (!setupComplete) {
        return <LearningSetupWizard onComplete={handleSetupComplete} />;
    }

    // 渲染課綱確認 UI
    if (curriculum && !currentUnit) {
        return <CurriculumView 
            curriculum={curriculum} 
            onStart={startLearning} 
        />;
    }

    // 渲染學習單元 UI
    return <UnitView 
        unit={currentUnit} 
        onSubmit={handleSubmit}
        // ...
    />;
};
```

### 3.3 資料儲存層 (Data Layer)
*   **技術選型**: Firebase Firestore
*   **功能**:
    *   儲存用戶學習進度 (Learning Progress)
    *   儲存企業回饋數據 (Feedback Data)
    *   儲存生成的客製化課綱 (Curriculum)
    *   向量資料庫 (Vector Store): 支援 RAG 檢索 (規劃中: Firestore Vector Search 或 Pinecone)

---

## 4. 資料庫設計 (Schema Design)

本系統採用 **NoSQL (Firestore)** 設計，以適應靈活的 JSON 結構與快速迭代需求。

### 4.1 學習設定 (learning_setups)
儲存用戶的初始設定與背景資訊。

```javascript
// Collection: learning_setups
// Document ID: {userId}
{
  "industry": "半導體製造",
  "companySize": "medium",
  "role": "永續經理",
  "knowledgeLevel": {
    "esg": "intermediate",
    "carbon": "beginner",
    "reporting": "advanced"
  },
  "learningPreferences": {
    "focusAreas": ["carbon_inventory", "tcfd"],
    "timeCommitment": "30min"
  },
  "companyContext": {
    "hasESGReport": true,
    "mainChallenges": ["scope3_data"]
  },
  "updatedAt": Timestamp
}
```

### 4.2 學習課綱 (learning_curriculums)
儲存 AI 為用戶生成的專屬課綱。

```javascript
// Collection: learning_curriculums
// Document ID: {curriculumId} (auto-generated)
{
  "userId": "user_123",
  "setupId": "user_123", // Reference to setup
  "title": "半導體業永續經理進階課程",
  "modules": [
    {
      "moduleId": "m1",
      "title": "碳盤查實務",
      "units": [
        { "unitId": "u1", "title": "範疇一排放源識別", ... }
      ]
    }
  ],
  "createdAt": Timestamp
}
```

### 4.3 學習進度 (learning_progress)
追蹤用戶的學習狀態與成效。

```javascript
// Collection: learning_progress
// Document ID: {userId}
{
  "curriculumId": "curr_abc123",
  "completedUnits": ["u1", "u2"],
  "currentUnitId": "u3",
  "tags": ["has_iso14064", "needs_scope3_help"], // AI 分析出的標籤
  "stats": {
    "totalTimeMinutes": 45,
    "unitsCompleted": 2
  },
  "lastActiveAt": Timestamp
}
```

### 4.4 企業回饋 (company_feedbacks)
收集用戶在學習過程中提供的企業資訊。

```javascript
// Collection: company_feedbacks
// Document ID: {feedbackId} (auto-generated)
{
  "userId": "user_123",
  "type": "pain_points", // or 'current_practice'
  "content": "我們在收集海外廠區的電費單時遇到困難...",
  "context": {
    "unitId": "u3",
    "questionId": "q_scope3_data"
  },
  "collectedAt": Timestamp
}
```

---

## 🗄️ RAG 知識庫設計

### 1. 文件結構

```
knowledge_base/
├── 01_ESG_Fundamentals/
│   ├── ESG-101_ESG定義與重要性.pdf
│   ├── ESG-102_ESG發展歷史.pdf
│   └── ...
├── 02_Environmental/
│   ├── ENV-101_氣候變遷基礎.pdf
│   ├── ENV-102_GHG盤查.pdf
│   ├── ENV-201_SBTi指南.pdf
│   └── ...
├── 03_Social/
├── 04_Governance/
├── 05_ISO_Standards/
│   ├── ISO-201_ISO14001標準.pdf
│   ├── ISO-202_ISO14064標準.pdf
│   ├── ISO-401_ISO50001標準.pdf
│   └── ...
├── 06_Reporting/
├── 07_Industry_Specific/
│   ├── IND-101_半導體碳排放.pdf
│   └── ...
├── 08_Regulations/
└── 09_Case_Studies/
```

### 2. 文件處理流程

```
PDF 文件
    ↓
文字提取（PyPDF2, pdfplumber）
    ↓
分段處理（Chunking, 500-1000 tokens）
    ↓
向量化（OpenAI Embeddings / Google Embeddings）
    ↓
存入向量資料庫（Supabase Vector / Pinecone）
```

### 3. Metadata 設計

```typescript
interface DocumentMetadata {
    topic_id: string;      // "ENV-102"
    topic_name: string;    // "溫室氣體盤查"
    category: string;      // "Environmental"
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    industry?: string;     // 產業特定主題
    source: string;        // 文件來源
    version: string;       // 版本
    language: 'zh-TW' | 'en';
}
```

### 4. RAG Service 實現

```typescript
class RAGService {
    private vectorDB: VectorDatabase;

    async retrieve(
        query: string,
        tags?: string[],
        industry?: string,
        topK: number = 5
    ): Promise<Document[]> {
        // 1. 向量化查詢
        const queryEmbedding = await this.embedQuery(query);

        // 2. 向量檢索
        const results = await this.vectorDB.search({
            embedding: queryEmbedding,
            topK,
            filter: {
                tags,
                industry
            }
        });

        // 3. 返回文件
        return results.map(r => ({
            content: r.text,
            metadata: r.metadata,
            score: r.score
        }));
    }

    private async embedQuery(query: string): Promise<number[]> {
        // 使用 OpenAI 或 Google Embeddings
        const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: query
        });
        return response.data[0].embedding;
    }
}
```

### 5. 文件優先級

**高優先級（必備）：**
1. ✅ ISO 標準官方文件（ISO 14001, 14064, 50001 等）
2. ✅ GRI、SASB、TCFD 官方指引
3. ✅ 碳盤查與 SBTi 官方手冊
4. ✅ 台灣永續報告書編製準則
5. ✅ 產業特定指引（半導體、電子業）

**中優先級（重要）：**
1. ✅ IFRS S1/S2 準則文件
2. ✅ CDP 問卷指引
3. ✅ RBA 行為準則
4. ✅ EU CSRD、Taxonomy 文件

**低優先級（補充）：**
1. ✅ 學術研究論文
2. ✅ 產業白皮書
3. ✅ 顧問公司報告

---

## 🚀 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- Google Gemini API Key
- Supabase 帳號（用於資料儲存）
- 向量資料庫（Supabase Vector 或 Pinecone）

### 環境配置

```bash
# .env.local
VITE_GOOGLE_API_KEY=your_api_key_here
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_VECTOR_DB_URL=your_vector_db_url  # 新增
```

### 使用流程

```bash
# 1. 準備 RAG 知識庫
# 2. 處理 PDF 文件並向量化
# 3. 用戶登入並選擇「AI 教學」
# 4. 完成學習設定問卷
# 5. 確認課綱
# 6. 開始學習
```

---

## 🛠️ 技術棧

- **前端框架**：React 18 + TypeScript 5
- **建置工具**：Vite
- **AI 模型**：Google Gemini 2.0 Flash Exp
- **Markdown 渲染**：react-markdown
- **圖表渲染**：mermaid
- **向量資料庫**：Supabase Vector / Pinecone
- **文件處理**：PyPDF2, pdfplumber, LangChain
- **樣式**：Tailwind CSS

---

## 🧪 測試指南

### 功能測試清單

#### 學習設定測試（新增）
- [ ] 測試資料來源選擇
- [ ] 測試從專案背景帶入
- [ ] 測試手動選擇背景
- [ ] 測試知識程度評估
- [ ] 測試學習偏好設定
- [ ] 測試企業現況調查

#### 課綱生成測試（新增）
- [ ] 驗證課綱生成
- [ ] 檢查模組與單元結構
- [ ] 驗證難度分級
- [ ] 測試課綱修改功能

#### RAG 檢索測試（新增）
- [ ] 測試文件檢索準確度
- [ ] 驗證 Metadata 過濾
- [ ] 測試產業特定檢索

#### 企業回饋測試（新增）
- [ ] 測試回饋欄位顯示
- [ ] 驗證回饋儲存
- [ ] 檢查回饋分類

#### 進度追蹤測試（新增）
- [ ] 驗證進度計算
- [ ] 測試學習統計
- [ ] 檢查標籤更新

---

## 🚀 部署檢查清單

### Phase 1: 核心功能（1-2 週）
- [ ] 學習設定問卷 UI
- [ ] 完整課綱生成邏輯
- [ ] 課綱展示 UI
- [ ] 資料庫 Schema 設計

### Phase 2: 進階功能（2-3 週）
- [ ] RAG 知識庫建立
- [ ] 企業回饋收集機制
- [ ] 進度追蹤儀表板
- [ ] 課綱修改功能

### Phase 3: 優化（1 週）
- [ ] UI/UX 優化
- [ ] 效能優化
- [ ] 測試與除錯

---

## 📞 常見問題

### Q: 如何開始學習？
**A**: 
1. 點擊「AI 教學」按鈕
2. 選擇資料來源（從專案 / 手動）
3. 完成背景調查問卷
4. 確認生成的課綱
5. 開始學習第一個單元

### Q: 課綱可以修改嗎？
**A**: 
- 是的！在課綱展示頁面點擊「修改課綱」
- 可以調整單元順序、難度、時間
- 修改後重新生成

### Q: 企業回饋會如何使用？
**A**: 
- 用於改進平台其他模組（TCFD、IFRS S2 等）
- 提供更貼近實務的功能
- 所有回饋都會保密處理

### Q: RAG 知識庫包含哪些內容？
**A**: 
- 150+ 個專業主題
- ISO 標準官方文件
- GRI、SASB、TCFD 指引
- 產業特定指引
- 案例研究

### Q: 學習進度會保存嗎？
**A**: 
- 是的！所有進度都會自動保存到 Supabase
- 可隨時中斷並繼續學習
- 支援跨裝置同步

---

## 📚 相關文檔

### 項目文檔
- **本文檔**：AI 教學模組完整文檔（整合版）
- **TCFD_完整文檔.md**：TCFD 模組完整文檔
- **IFRSS2_完整文檔.md**：IFRS S2 模組完整文檔
- **PLATFORM_ARCHITECTURE.md**：平台整體架構文檔

### 代碼位置
- **主組件**：`/extracted_content/components/AIConsultant/AILearningInterface.tsx`
- **Agent 服務**：
  - `/extracted_content/services/agents/AgentOrchestrator.ts`
  - `/extracted_content/services/agents/CurriculumArchitect.ts`
  - `/extracted_content/services/agents/ContentProductionTeam.ts`
  - `/extracted_content/services/agents/AssessmentSpecialist.ts`
- **RAG 服務**：`/extracted_content/services/RAGService.ts`（待建立）

---

## 🎯 未來改進建議

### 短期（1-2 週）
1. 實現學習設定問卷
2. 實現完整課綱生成
3. 建立 RAG 知識庫

### 中期（2-3 個月）
1. 實現企業回饋收集
2. 實現進度追蹤儀表板
3. 添加學習報告生成
4. 支援課綱匯出

### 長期（3-6 個月）
1. 多語言支持（英文、簡體中文）
2. 協作學習功能
3. 企業培訓管理系統
4. AI 學習偏好優化
5. 完課證書與徽章系統

---

## 📞 支持與維護

### 聯繫方式
如有問題，請查看代碼註釋或聯繫開發團隊。

---

**文檔版本**：v2.0.0 (整合版)  
**最後更新**：2025-11-26  
**維護者**：AI Learning 開發團隊

Made with ❤️ by the AI Learning Team
