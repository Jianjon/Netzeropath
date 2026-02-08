# AI 教學模組 - 實作狀態報告

> 當前實作進度與待開發功能清單

**版本**：v2.0 (改進版設計)  
**檢查日期**：2025-11-26  
**狀態**：🔄 部分實作

---

## 📊 實作進度總覽

### 整體進度

```
總功能：15 個主要功能
已實作：9 個 (60%)
未實作：6 個 (40%)
```

**進度條：**
```
██████████████████░░░░░░░░░░ 60%
```

---

## ✅ 已實作功能

### 1. 基礎 Multi-Agent 架構 ✅

**實作檔案：**
- `services/agents/BaseAgent.ts` ✅
- `services/agents/AgentOrchestrator.ts` ✅
- `services/agents/CurriculumArchitect.ts` ✅
- `services/agents/ContentProductionTeam.ts` ✅
- `services/agents/AssessmentSpecialist.ts` ✅

**功能狀態：**
- ✅ 4 個 Agent 類別已建立
- ✅ Agent 協作流程已實現
- ✅ 基本的學習單元生成
- ✅ 答題分析與標籤更新

**限制：**
- ⚠️ 使用簡單的課程模板，非動態生成
- ⚠️ 沒有 RAG 整合
- ⚠️ 內容深度不足（約 500-1000 字）

---

### 2. 基礎學習介面 ✅

**實作檔案：**
- `components/AIConsultant/AILearningInterface.tsx` ✅
- `components/AIConsultant/MermaidDiagram.tsx` ✅

**功能狀態：**
- ✅ Markdown 內容渲染
- ✅ Mermaid 圖表支援
- ✅ 情境式問答 UI
- ✅ 答題提交與下一單元載入

**限制：**
- ❌ 沒有側邊欄課綱
- ❌ 沒有進度追蹤
- ❌ 沒有學習儀表板
- ❌ 沒有企業回饋收集欄位

---

### 3. 基礎類型定義 ✅

**實作檔案：**
- `components/AIConsultant/types.ts` ✅
- `services/agents/types.ts` ✅

**功能狀態：**
- ✅ `UserProfile` 類型
- ✅ `LearningUnit` 類型
- ✅ `QuestionOption` 類型
- ✅ `LearningContext` 類型

**限制：**
- ❌ 缺少 `LearningSetup` 類型（學習設定）
- ❌ 缺少 `LearningCurriculum` 類型（完整課綱）
- ❌ 缺少 `CompanyFeedback` 類型（企業回饋）
- ❌ 缺少 `LearningProgress` 類型（進度追蹤）

---

### 4. Gemini API 整合 ✅

**實作檔案：**
- `components/AIConsultant/services/geminiService.ts` ✅

**功能狀態：**
- ✅ Gemini API 呼叫
- ✅ JSON 解析
- ✅ 錯誤處理

---

### 5. 課程模板系統 ✅

**實作檔案：**
- `components/AIConsultant/services/courseTemplates.ts` ✅

**功能狀態：**
- ✅ 預定義課程模板
- ✅ 多個課程主題

**限制：**
- ⚠️ 靜態模板，非動態生成
- ⚠️ 內容深度不足
- ⚠️ 缺少實務工具與案例

---

## ❌ 未實作功能

### 階段 0：學習設定（已實作）

#### 1. 背景調查問卷 ✅

**實作檔案：**
- `components/AIConsultant/LearningSetupWizard.tsx` ✅
- `services/LearningSetupService.ts` ✅

**功能狀態：**
- ✅ 4 步驟問卷 UI
- ✅ 從 Project Nexus 自動帶入資料 (Mocked)
- ✅ 手動選擇背景選項
- ✅ 資料儲存至 Firebase

**資料結構：**
```typescript
interface LearningSetup {
    industry: string;
    companySize: 'small' | 'medium' | 'large';
    role: string;
    knowledgeLevel: {
        esg: 'beginner' | 'intermediate' | 'advanced';
        carbon: 'beginner' | 'intermediate' | 'advanced';
        reporting: 'beginner' | 'intermediate' | 'advanced';
    };
    learningPreferences: {
        focusAreas: string[];
        learningGoals: string[];
        timeCommitment: '15min' | '30min' | '60min';
    };
    companyContext: {
        hasESGReport: boolean;
        hasCarbonInventory: boolean;
        hasNetZeroTarget: boolean;
        mainChallenges: string[];
    };
}
```

**預估工作量**：3-4 天

---

#### 2. 完整課綱生成 ✅

**實作檔案：**
- `services/agents/CurriculumArchitect.ts` ✅
- `components/AIConsultant/CurriculumView.tsx` ✅

**功能狀態：**
- ✅ 根據用戶背景生成 10-15 單元課綱
- ✅ 模組化課綱結構
- ✅ 難度分級

#### 3. 課綱展示與確認 UI ✅

**實作檔案：**
- `components/AIConsultant/CurriculumView.tsx` ✅

**功能狀態：**
- ✅ 完整課綱展示
- ✅ 模組折疊/展開
- ✅ 開始學習按鈕

---

### 階段 1：RAG 知識庫（完全未實作）

#### 4. RAG Service ❌

**需要實作：**
- [ ] `services/RAGService.ts`
- [ ] 向量資料庫整合（Firestore Vector Search 或 Pinecone）
- [ ] 文件檢索功能
- [ ] Metadata 過濾
- [ ] 相關性排序

**核心方法：**
```typescript
class RAGService {
    async retrieve(
        query: string,
        tags?: string[],
        industry?: string,
        topK: number = 5
    ): Promise<Document[]>;
    
    async embedQuery(query: string): Promise<number[]>;
}
```

**預估工作量**：5-7 天

---

#### 5. 知識庫文件處理 ❌

**需要實作：**
- [ ] PDF 文件提取（PyPDF2, pdfplumber）
- [ ] 文字分段（Chunking）
- [ ] 向量化（OpenAI Embeddings / Google Embeddings）
- [ ] 存入向量資料庫
- [ ] Metadata 設計與標註

**預估工作量**：7-10 天

---

#### 6. ContentProductionTeam RAG 整合 ❌

**需要實作：**
- [ ] 修改 `ContentProductionTeam.produceUnit()` 加入 RAG 檢索
- [ ] 根據主題檢索相關文件
- [ ] 將文件內容整合到 Prompt
- [ ] 生成深度內容（3,000-7,000 字）

**預估工作量**：2-3 天

---

### 階段 2：企業回饋收集（已實作）

#### 7. 企業回饋欄位 ✅

**實作檔案：**
- `components/AIConsultant/AILearningInterface.tsx` ✅

**功能狀態：**
- ✅ UI 顯示企業回饋輸入框
- ✅ 回饋資料收集

#### 8. 企業回饋儲存 ✅

**實作檔案：**
- `services/FeedbackService.ts` ✅

**功能狀態：**
- ✅ Firebase `company_feedbacks` 集合
- ✅ 回饋儲存邏輯

---

### 階段 3：進度追蹤（部分實作）

#### 9. 側邊欄課綱 ✅

**實作檔案：**
- `components/AIConsultant/CurriculumSidebar.tsx` ✅

**功能狀態：**
- ✅ 完整課綱顯示
- ✅ 當前單元高亮
- ✅ 完成狀態標記
- ✅ 進度條
- ✅ 單元點擊跳轉

---

#### 10. 學習儀表板 ❌

**需要實作：**
- [ ] `LearningDashboard.tsx` 組件
- [ ] 整體進度顯示
- [ ] 學習統計（時間、正確率）
- [ ] 已掌握主題標籤
- [ ] 下一步建議

**預估工作量**：2 天

---

#### 11. 進度資料庫 ❌

**需要實作：**
- [ ] Firestore `learning_progress` 集合
- [ ] 進度自動儲存
- [ ] 跨裝置同步

**預估工作量**：1 天

---

### 階段 4：資料庫設計（完全未實作）

#### 12. Firestore Schema ❌

**需要實作：**
- [ ] `learning_setups` 集合
- [ ] `learning_curriculums` 集合
- [ ] `learning_progress` 集合
- [ ] `company_feedbacks` 集合
- [ ] Security Rules 設定

**NoSQL Schema (Firestore):**
```javascript
// learning_setups/{userId}
{
    industry: "半導體",
    companySize: "large",
    role: "manager",
    knowledgeLevel: { ... },
    learningPreferences: { ... },
    companyContext: { ... },
    createdAt: Timestamp
}

// learning_curriculums/{curriculumId}
{
    userId: "user_123",
    setupId: "setup_123",
    modules: [ ... ],
    createdAt: Timestamp
}

// learning_progress/{userId}
{
    curriculumId: "curr_123",
    completedUnits: ["unit_1", "unit_2"],
    currentUnitId: "unit_3",
    tags: ["tag1", "tag2"],
    stats: {
        totalTimeMinutes: 120,
        correctRate: 0.85
    },
    updatedAt: Timestamp
}

// company_feedbacks/{feedbackId}
{
    userId: "user_123",
    type: "pain_points",
    content: "...",
    context: {
        unitId: "unit_5",
        questionId: "q_2"
    },
    collectedAt: Timestamp
}
```

**預估工作量**：1-2 天

---

### 階段 5：內容深度提升（部分實作）

#### 13. 深度課程內容 ⚠️

**目前狀態：**
- ✅ 有基礎課程模板
- ❌ 內容深度不足（約 500-1000 字）
- ❌ 缺少實務工具
- ❌ 缺少案例研究
- ❌ 缺少實作練習

**需要改進：**
- [ ] 將每個單元擴展到 3,000-7,000 字
- [ ] 加入實務操作步驟
- [ ] 提供 Excel 工具模板
- [ ] 加入真實案例
- [ ] 設計實作練習題

**預估工作量**：每個課程 10-15 天

---

#### 14. 課程主題擴充 ❌

**目前狀態：**
- ✅ 有基礎課程模板（約 5-6 個主題）
- ❌ 缺少完整的 150+ 主題課程

**需要開發：**
根據 `AI教學_課程主題清單.md`，需要開發：
- [ ] 碳盤查完整課程（24 單元，18 小時）
- [ ] SBTi 課程（16 單元，12 小時）
- [ ] TCFD 課程（20 單元，15 小時）
- [ ] ISO 14064 課程（14 單元，10 小時）
- [ ] ISO 50001 課程（16 單元，12 小時）
- [ ] ESG 報告課程（18 單元，14 小時）
- [ ] 其他 ISO 與 ESG 主題課程

**預估工作量**：每個課程 10-15 天，總計 3-6 個月

---

### 階段 6：進階功能（完全未實作）

#### 15. 學習報告生成 ❌

**需要實作：**
- [ ] 學習完成報告
- [ ] 已掌握技能清單
- [ ] 學習統計圖表
- [ ] 證書生成（選配）

**預估工作量**：3-4 天

---

## 📅 實施優先級與時程規劃

### Phase 1：核心功能（4-6 週）

**優先級：高**

1. **學習設定問卷**（1 週）
   - 背景調查問卷 UI
   - 資料結構設計
   - 從 Project Nexus 整合

2. **完整課綱生成**（1 週）
   - CurriculumArchitect 改進
   - 課綱展示 UI
   - 資料庫 Schema

3. **側邊欄課綱**（1 週）
   - CurriculumSidebar 組件
   - 進度追蹤
   - 響應式設計

4. **企業回饋收集**（1 週）
   - 回饋欄位 UI
   - 資料庫設計
   - 儲存邏輯

### Phase 2：RAG 知識庫（6-8 週）⏸️ **已暫停**

**決策**: RAG 向量資料庫是通用基礎設施，可服務多個模組（AI 教學、合法合規、問答機器人）。暫停實作，待學習完成 PDF → Firestore 向量資料庫流程後再進行。

**學習計畫**: 參考 [`RAG_學習與實作規劃.md`](file:///Users/jon/Desktop/Antigravity開發/IFRSrepotAgent/RAG_學習與實作規劃.md)

**優先級**: 高（但需要先學習）

**預計時程**: 2-3 週（學習 + 實作）

**技術選型**: Firestore + Vertex AI Embeddings (推薦)

---

### Phase 2 替代方案：內容深度提升（持續進行）

在 RAG 完成前，可以先進行：

1. **手動建立深度課程內容**
   - 參考 `AI教學_課程設計指南.md` 的單元模板
   - 撰寫 1-2 個深度單元（5,000+ 字）
   - 加入實務工具與案例

2. **優化現有 AI 生成內容**
   - 改進 ContentProductionTeam 的 Prompt
   - 加入更詳細的產業知識
   - 提供更多範例與模板

3. **建立案例庫**
   - 收集真實企業案例
   - 整理最佳實踐
   - 建立常見問題庫


### Phase 3：深度課程開發（3-6 個月）

**優先級：中**

1. **碳盤查課程**（3 週）
   - 24 單元，18 小時
   - 深度內容（5,000+ 字/單元）

2. **SBTi 課程**（2 週）
   - 16 單元，12 小時

3. **TCFD 課程**（2.5 週）
   - 20 單元，15 小時

4. **其他課程**（持續開發）
   - ISO 14064, 50001
   - ESG 報告
   - 產業特定課程

### Phase 4：進階功能（2-3 週）

**優先級：低**

1. **學習儀表板**（1 週）
2. **學習報告生成**（1 週）
3. **UI/UX 優化**（1 週）

---

## 🎯 立即可開始的工作

### 最小可行產品（MVP）範圍

**目標**：2 個月內完成基礎功能

**包含：**
1. ✅ 學習設定問卷（4 步驟）
2. ✅ 完整課綱生成（10-15 單元）
3. ✅ 側邊欄課綱與進度追蹤
4. ✅ 企業回饋收集
5. ✅ 1 個深度課程（碳盤查，24 單元）
6. ✅ 基礎 RAG 整合（50 個主題）

**不包含：**
- ❌ 完整 150+ 主題課程
- ❌ 學習報告生成
- ❌ 證書系統
- ❌ 協作學習功能

---

## 📊 資源需求評估

### 開發人力

**最小團隊配置：**
- **前端工程師**：1 人（UI 組件、整合）
- **後端工程師**：1 人（RAG、資料庫）
- **內容創作者**：1-2 人（課程內容、案例）
- **專案經理**：0.5 人（協調、品質控制）

### 技術資源

**必要服務：**
- ✅ Google Gemini API（已有）
- ✅ Firebase (Firestore, Auth)（已有）
- ❌ 向量資料庫（Firestore Vector Search 或 Pinecone）
- ❌ OpenAI Embeddings API（或 Google Embeddings）

**預估成本：**
- 向量資料庫：$50-200/月
- Embeddings API：$100-300/月
- 總計：$150-500/月

---

## 🚀 建議行動

### 短期（1-2 週）

1. **確認優先級**
   - 決定是否先做 MVP
   - 確認資源配置

2. **開始 Phase 1**
   - 學習設定問卷
   - 完整課綱生成

3. **RAG 技術選型**
   - 選擇向量資料庫
   - 測試 Embeddings API

### 中期（2-3 個月）

1. **完成 Phase 1 & 2**
   - 核心功能上線
   - RAG 知識庫建立

2. **開發第一個深度課程**
   - 碳盤查完整課程
   - 測試與優化

### 長期（3-6 個月）

1. **擴充課程內容**
   - 開發 6 個主要課程
   - 持續優化內容品質

2. **進階功能開發**
   - 學習報告
   - 證書系統
   - 協作學習

---

**文檔版本**：v1.0  
**最後更新**：2025-11-26  
**下次檢查**：開發啟動後每週更新
