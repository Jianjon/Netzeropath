# NetZeroPath 平台完整架構設計文檔

> **版本**: 2.1.0 | **日期**: 2025-12-29  
> **範疇**: 知識庫、UI/UX、通訊協議、狀態管理、資料持久化、輸出匯出、品質保證

---

## 文檔總覽

本文檔補充 55 Agent 規格書，完整定義平台實作所需的所有架構設計。

```
                          ┌─────────────────────────────────────────┐
                          │         NetZeroPath Platform            │
                          └─────────────────────────────────────────┘
                                            │
        ┌───────────────────────────────────┼───────────────────────────────────┐
        │                                   │                                   │
        ▼                                   ▼                                   ▼
┌───────────────────┐            ┌───────────────────┐            ┌───────────────────┐
│   Knowledge Base  │            │    55 Agents      │            │   User Interface  │
│   (知識庫層)      │◀──────────▶│    (Agent 層)     │◀──────────▶│   (UI 層)         │
└───────────────────┘            └───────────────────┘            └───────────────────┘
        │                                   │                                   │
        │                                   ▼                                   │
        │                        ┌───────────────────┐                          │
        │                        │  State Management │                          │
        │                        │    (狀態管理)     │                          │
        │                        └───────────────────┘                          │
        │                                   │                                   │
        └───────────────────────────────────┼───────────────────────────────────┘
                                            │
                                            ▼
                                 ┌───────────────────┐
                                 │  Data Persistence │
                                 │   (Dexie/IndexDB) │
                                 └───────────────────┘
```

---

# 第一部分：知識庫設計 (Knowledge Base)

## 1.1 知識庫架構

```
KnowledgeBase/
├── StaticKnowledge/          # 靜態知識 (編譯時打包)
│   ├── SASB/                 # SASB 標準
│   │   ├── sectors.json      # 11 行業分類
│   │   ├── industries.json   # 77 產業定義
│   │   └── topics/           # 各產業重大議題
│   │       └── TC-SC.json    # 半導體議題與指標
│   │
│   ├── Regulations/          # 法規資料
│   │   ├── carbonPricing.json    # 全球碳定價
│   │   ├── disclosureRequirements.json
│   │   └── regional/
│   │       ├── taiwan.json
│   │       └── eu.json
│   │
│   └── ClimateScience/       # 氣候科學
│       ├── scenarios.json    # NGFS 情境參數
│       └── projections.json  # 氣候投影
│
├── DynamicKnowledge/         # 動態知識 (向量搜尋)
│   ├── PeerDisclosures/      # 同業揭露範例
│   ├── BestPractices/        # 最佳實踐
│   └── IndustryBenchmarks/   # 產業標竿數據
│
└── UserKnowledge/            # 用戶知識 (上傳文件)
    └── Documents/            # 解析後的文件
```

## 1.2 SASB 知識結構

```typescript
// 靜態知識: SASB 產業分類
interface SASBSector {
  code: string;           // e.g., "TC"
  name: string;           // e.g., "Technology & Communications"
  nameTW: string;         // e.g., "科技與通訊"
  industries: SASBIndustry[];
}

interface SASBIndustry {
  code: string;           // e.g., "TC-SC"
  name: string;           // e.g., "Semiconductors"
  nameTW: string;         // e.g., "半導體"
  description: string;
  
  // 該產業的重大議題
  disclosureTopics: {
    dimension: 'Environment' | 'Social Capital' | 'Human Capital' | 
               'Business Model & Innovation' | 'Leadership & Governance';
    topics: SASBTopic[];
  }[];
}

interface SASBTopic {
  code: string;           // e.g., "TC-SC-110a"
  name: string;           // e.g., "Greenhouse Gas Emissions"
  nameTW: string;
  description: string;
  
  // 會計指標
  accountingMetrics: {
    code: string;         // e.g., "TC-SC-110a.1"
    name: string;
    description: string;
    unit: string;
    quantitative: boolean;
    mandatory: boolean;
  }[];
  
  // 活動指標 (Activity Metrics)
  activityMetrics?: {
    code: string;
    name: string;
    unit: string;
  }[];
}
```

## 1.3 法規知識結構

```typescript
interface RegulationEntry {
  id: string;
  name: string;
  nameTW: string;
  jurisdiction: string;
  type: 'carbon-pricing' | 'emission-standard' | 'disclosure' | 'trade-barrier';
  
  status: 'enacted' | 'proposed' | 'under-review';
  effectiveDate: string;
  lastUpdated: string;
  
  // 具體內容
  provisions: {
    key: string;
    description: string;
    applicableEntities: string[];
  }[];
  
  // 產業適用性
  industryRelevance: {
    sasbCode: string;
    relevanceLevel: 'high' | 'medium' | 'low';
    reason: string;
  }[];
  
  // 影響評估
  financialImpact: {
    type: 'cost' | 'revenue' | 'asset';
    mechanism: string;
    estimatedMagnitude?: string;
  }[];
  
  source: string;
  sourceUrl?: string;
}
```

## 1.4 產業標竿知識結構

```typescript
interface IndustryBenchmark {
  sasbIndustry: string;
  metricCode: string;
  metricName: string;
  
  statistics: {
    year: number;
    sampleSize: number;
    geography: 'global' | 'asia' | 'taiwan';
    
    values: {
      mean: number;
      median: number;
      p25: number;
      p75: number;
      min: number;
      max: number;
    };
    unit: string;
  }[];
  
  trend: {
    direction: 'improving' | 'stable' | 'declining';
    yearOverYear: number;
  };
  
  sources: string[];
}
```

## 1.5 向量搜尋設計

```typescript
// 使用 Gemini Embedding + Dexie
interface VectorKnowledgeChunk {
  id: string;
  content: string;
  embedding: number[];    // 768 維 (text-embedding-004)
  
  metadata: {
    source: 'peer-disclosure' | 'best-practice' | 'regulation' | 'guidance';
    industry?: string;
    topic?: string;
    company?: string;
    year?: number;
    quality?: 'excellent' | 'good' | 'adequate';
  };
  
  createdAt: string;
  updatedAt: string;
}

// 向量搜尋服務
class VectorSearchService {
  async embed(text: string): Promise<number[]>;
  async search(query: string, filters?: SearchFilters): Promise<SearchResult[]>;
  async addChunk(chunk: VectorKnowledgeChunk): Promise<void>;
}

interface SearchFilters {
  source?: string[];
  industry?: string[];
  minQuality?: string;
  yearRange?: { from: number; to: number };
  limit?: number;
}

interface SearchResult {
  chunk: VectorKnowledgeChunk;
  score: number;          // 餘弦相似度
  highlights?: string[];
}
```

---

# 第二部分：UI/UX 組件規格

## 2.1 頁面結構

```
┌─────────────────────────────────────────────────────────────────────┐
│  Header: Logo | Module Navigation | User Profile | Settings         │
├─────────────────────────────────────────────────────────────────────┤
│                                                           │         │
│  ┌─────────────────────────────────────────────────────┐ │         │
│  │                                                     │ │   AI    │
│  │                   Main Content                      │ │Assistant│
│  │                                                     │ │ Sidebar │
│  │  - Step Progress                                    │ │         │
│  │  - Form Fields                                      │ │  - Chat │
│  │  - AI Suggestions                                   │ │  - Tips │
│  │  - Data Tables                                      │ │  - Help │
│  │                                                     │ │         │
│  └─────────────────────────────────────────────────────┘ │         │
│                                                           │         │
├─────────────────────────────────────────────────────────────────────┤
│  Footer: Progress Bar | Save Status | Next/Previous                │
└─────────────────────────────────────────────────────────────────────┘
```

## 2.2 核心 UI 組件

### 2.2.1 StepProgress (步驟進度)

```typescript
interface StepProgressProps {
  currentModule: 'M0' | 'M1' | 'M2' | 'M3' | 'M4';
  currentStep: number;
  totalSteps: number;
  steps: {
    id: string;
    label: string;
    status: 'completed' | 'current' | 'pending' | 'skipped';
    hasAIContent: boolean;
  }[];
  onStepClick: (stepId: string) => void;
}
```

### 2.2.2 AIGeneratedCard (AI 生成卡片)

```typescript
interface AIGeneratedCardProps {
  id: string;
  type: 'risk' | 'opportunity' | 'strategy' | 'metric' | 'disclosure';
  
  // 顯示內容
  content: {
    title: string;
    description: string;
    tags?: string[];
    metadata?: Record<string, string>;
  };
  
  // AI 信心分數
  confidence: {
    score: number;
    level: 'high' | 'medium' | 'low';
  };
  
  // 用戶互動狀態
  userAction: 'selected' | 'rejected' | 'edited' | 'pending';
  
  // 操作回調
  onSelect: () => void;
  onReject: () => void;
  onEdit: (newContent: any) => void;
  onViewDetails: () => void;
}
```

### 2.2.3 DynamicForm (動態表單)

```typescript
interface DynamicFormProps {
  schema: FormSchema;
  initialValues: Record<string, any>;
  aiSuggestions?: Record<string, AISuggestion>;
  onSubmit: (values: Record<string, any>) => void;
  onAISuggestionAccept: (field: string) => void;
}

interface FormSchema {
  fields: FormField[];
  sections?: FormSection[];
  validationRules?: ValidationRule[];
}

interface FormField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'textarea' | 'date' | 'currency';
  required: boolean;
  unit?: string;
  placeholder?: string;
  helpText?: string;
  options?: { value: string; label: string }[];
  
  // AI 建議
  aiSuggestion?: {
    value: any;
    source: string;
    confidence: number;
  };
}

interface AISuggestion {
  value: any;
  source: string;
  confidence: number;
  reasoning?: string;
}
```

### 2.2.4 MaterialityMatrix (重大性矩陣)

```typescript
interface MaterialityMatrixProps {
  topics: {
    id: string;
    name: string;
    financialMateriality: number;   // 1-5, X 軸
    impactMateriality: number;      // 1-5, Y 軸
    priority: 'high' | 'medium' | 'low';
  }[];
  
  onTopicClick: (id: string) => void;
  onTopicDrag: (id: string, newPosition: { x: number; y: number }) => void;
  
  axisLabels?: {
    xAxis: string;
    yAxis: string;
  };
}
```

### 2.2.5 RiskLibrary (風險庫)

```typescript
interface RiskLibraryProps {
  risks: {
    id: string;
    category: string;
    subcategory: string;
    title: string;
    description: string;
    timeframe: 'short' | 'medium' | 'long';
    priority: number;
    selected: boolean;
    aiGenerated: boolean;
  }[];
  
  // 篩選
  filters: {
    categories: string[];
    timeframes: string[];
    showAIOnly: boolean;
  };
  
  // 操作
  onSelect: (id: string) => void;
  onDeselect: (id: string) => void;
  onAddCustom: (risk: NewRisk) => void;
  onEdit: (id: string, updates: Partial<Risk>) => void;
}
```

### 2.2.6 FinancialImpactTable (財務影響表)

```typescript
interface FinancialImpactTableProps {
  impacts: {
    riskId: string;
    riskTitle: string;
    
    periods: {
      period: 'current' | 'short' | 'medium' | 'long';
      baseline: number;
      optimistic: number;
      pessimistic: number;
    }[];
    
    statementImpact: {
      incomeStatement: string[];
      balanceSheet: string[];
      cashFlow: string[];
    };
    
    calculationLogic?: string;
  }[];
  
  aggregation: {
    totalBaseline: number;
    totalOptimistic: number;
    totalPessimistic: number;
  };
  
  onCellEdit: (riskId: string, period: string, scenario: string, value: number) => void;
  onViewCalculation: (riskId: string) => void;
}
```

### 2.2.7 AIAssistantSidebar (AI 助理側邊欄)

```typescript
interface AIAssistantSidebarProps {
  isOpen: boolean;
  
  // 對話
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  
  // 上下文感知
  currentContext: {
    module: string;
    step: string;
    focusedField?: string;
  };
  
  // 主動建議
  proactiveSuggestions: {
    type: 'tip' | 'warning' | 'insight';
    message: string;
    action?: {
      label: string;
      onClick: () => void;
    };
  }[];
  
  // 幫助內容
  helpContent: {
    conceptExplanations: { term: string; definition: string }[];
    stepGuidance: string;
    faqs: { q: string; a: string }[];
  };
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  
  // 特殊內容
  attachments?: {
    type: 'suggestion' | 'data-table' | 'chart';
    content: any;
  }[];
}
```

## 2.3 互動設計原則

```yaml
AI 建議呈現:
  - 以卡片形式呈現，標示 "AI 建議" 標籤
  - 顯示信心分數 (高/中/低)
  - 提供一鍵採用、編輯、拒絕按鈕
  - 編輯保留 AI 原始值作為參考

用戶選擇:
  - 多選項以勾選框呈現
  - 單選項以卡片選擇呈現
  - 選中項目置頂並高亮
  - 支援拖放排序

表單填寫:
  - AI 建議值預填，但標示為 "建議值"
  - 用戶修改後清除 "建議值" 標籤
  - 回復 AI 建議功能
  - 即時驗證與提示

進度保存:
  - 自動儲存 (5 秒防抖)
  - 手動儲存按鈕
  - 儲存狀態指示 (已儲存/儲存中/未儲存)
  - 離開頁面前確認
```

---

# 第三部分：A2UI 通訊協議

## 3.1 訊息類型

```typescript
// Agent → UI 訊息
type A2UIMessage = 
  | StreamingContentMessage     // 串流內容
  | ProgressUpdateMessage       // 進度更新
  | SuggestionMessage           // AI 建議
  | ValidationMessage           // 驗證結果
  | ErrorMessage                // 錯誤
  | CompletionMessage;          // 完成

interface StreamingContentMessage {
  type: 'streaming';
  agentId: string;
  contentType: 'text' | 'json' | 'html';
  
  // 串流控制
  streamId: string;
  chunk: string;
  isComplete: boolean;
  
  // 元數據
  metadata?: {
    totalExpectedChunks?: number;
    currentChunk?: number;
  };
}

interface ProgressUpdateMessage {
  type: 'progress';
  agentId: string;
  
  progress: {
    stage: string;           // e.g., "識別風險中..."
    percentage: number;      // 0-100
    estimatedRemaining?: number;  // 秒
  };
  
  // 中間結果
  partialResults?: any;
}

interface SuggestionMessage {
  type: 'suggestion';
  agentId: string;
  
  suggestions: {
    id: string;
    targetField: string;
    suggestedValue: any;
    confidence: number;
    reasoning?: string;
    source?: string;
  }[];
  
  requiresUserAction: boolean;
}

interface ValidationMessage {
  type: 'validation';
  agentId: string;
  
  validations: {
    field: string;
    valid: boolean;
    message?: string;
    severity: 'error' | 'warning' | 'info';
    suggestion?: any;
  }[];
}

interface ErrorMessage {
  type: 'error';
  agentId: string;
  
  error: {
    code: string;
    message: string;
    details?: any;
    recoverable: boolean;
    suggestedAction?: string;
  };
}

interface CompletionMessage {
  type: 'completion';
  agentId: string;
  
  result: {
    success: boolean;
    data: any;
    summary?: string;
  };
  
  nextAction?: {
    type: 'navigate' | 'prompt' | 'none';
    target?: string;
    message?: string;
  };
}
```

## 3.2 UI → Agent 訊息

```typescript
// UI → Agent 訊息
type UI2AMessage =
  | UserInputMessage
  | UserSelectionMessage
  | UserEditMessage
  | RequestMessage
  | CancelMessage;

interface UserInputMessage {
  type: 'input';
  targetAgent: string;
  
  input: {
    fieldId: string;
    value: any;
    action: 'submit' | 'change' | 'blur';
  };
}

interface UserSelectionMessage {
  type: 'selection';
  targetAgent: string;
  
  selection: {
    itemId: string;
    action: 'select' | 'deselect' | 'edit';
    editedContent?: any;
  };
}

interface RequestMessage {
  type: 'request';
  targetAgent: string;
  
  request: {
    action: string;         // e.g., "generate", "validate", "explain"
    parameters?: any;
  };
}

interface CancelMessage {
  type: 'cancel';
  targetAgent: string;
  streamId?: string;
}
```

## 3.3 通訊流程

```mermaid
sequenceDiagram
    participant UI as User Interface
    participant Orch as Orchestrator
    participant Agent as Target Agent
    participant Gemini as Gemini API
    
    UI->>Orch: RequestMessage (生成風險)
    Orch->>Agent: A2A Message
    
    Agent->>UI: ProgressUpdate (識別中... 10%)
    Agent->>Gemini: API Call
    
    loop Streaming Response
        Gemini-->>Agent: Chunk
        Agent->>UI: StreamingContent (chunk)
    end
    
    Agent->>UI: ProgressUpdate (完成 100%)
    Agent->>UI: SuggestionMessage (10 個風險建議)
    Agent-->>Orch: A2A Response
    
    UI->>Orch: UserSelection (選擇 5 個風險)
    Orch->>Agent: Update Selection
    Agent->>UI: CompletionMessage
```

---

# 第四部分：狀態管理設計

## 4.1 狀態層級

```typescript
// 全域狀態
interface GlobalState {
  // 用戶會話
  session: {
    isLoggedIn: boolean;
    userId?: string;
    language: 'zh-TW' | 'en';
  };
  
  // 主題設定
  theme: 'light' | 'dark' | 'system';
  
  // AI 助理
  aiAssistant: {
    isOpen: boolean;
    messages: ChatMessage[];
  };
}

// 專案狀態
interface ProjectState {
  // 專案識別
  project: {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
  
  // 模組進度
  moduleProgress: {
    [moduleId: string]: {
      status: 'not-started' | 'in-progress' | 'completed';
      currentStep: number;
      completedSteps: string[];
      completion: number;       // 0-100
    };
  };
  
  // 跨模組共享資料
  sharedContext: {
    companyProfile?: CompanyProfile;
    sasbClassification?: SASBClassification;
    materialTopics?: MaterialTopic[];
    // ... 其他 Handover Data
  };
}

// 模組狀態 (以 M3 TCFD 為例)
interface TCFDModuleState {
  // 當前步驟
  currentStep: number;
  
  // 各步驟資料
  steps: {
    governance: GovernanceData;
    riskIdentification: RiskIdentificationData;
    riskAssessment: RiskAssessmentData;
    scenarioAnalysis: ScenarioAnalysisData;
    strategy: StrategyData;
    metricsTargets: MetricsTargetsData;
    report: ReportData;
  };
  
  // UI 狀態
  ui: {
    activePanel: string;
    selectedRisks: string[];
    expandedSections: string[];
    unsavedChanges: boolean;
  };
  
  // AI 狀態
  ai: {
    generationInProgress: boolean;
    pendingSuggestions: Suggestion[];
    acceptedSuggestions: string[];
  };
}
```

## 4.2 狀態管理架構

```typescript
// 使用 Zustand 進行狀態管理
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 全域 Store
const useGlobalStore = create<GlobalState>()(
  persist(
    (set) => ({
      session: { isLoggedIn: false },
      theme: 'system',
      aiAssistant: { isOpen: false, messages: [] },
      
      // Actions
      setTheme: (theme) => set({ theme }),
      toggleAIAssistant: () => set((s) => ({ 
        aiAssistant: { ...s.aiAssistant, isOpen: !s.aiAssistant.isOpen }
      })),
    }),
    { name: 'global-storage' }
  )
);

// 專案 Store
const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      project: null,
      moduleProgress: {},
      sharedContext: {},
      
      // Actions
      updateModuleProgress: (moduleId, updates) => set((s) => ({
        moduleProgress: {
          ...s.moduleProgress,
          [moduleId]: { ...s.moduleProgress[moduleId], ...updates }
        }
      })),
      
      updateSharedContext: (updates) => set((s) => ({
        sharedContext: { ...s.sharedContext, ...updates }
      })),
    }),
    { name: 'project-storage' }
  )
);
```

## 4.3 資料同步機制

```typescript
// 自動儲存
const useAutoSave = (data: any, saveFunction: () => Promise<void>) => {
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const timeoutRef = useRef<NodeJS.Timeout>();
  
  useEffect(() => {
    setSaveStatus('unsaved');
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(async () => {
      setSaveStatus('saving');
      await saveFunction();
      setSaveStatus('saved');
    }, 3000);  // 3 秒防抖
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data]);
  
  return saveStatus;
};
```

---

# 第五部分：資料持久化 (Dexie Schema)

## 5.1 資料庫設計

```typescript
import Dexie, { Table } from 'dexie';

class NetZeroPathDB extends Dexie {
  // 核心表
  projects!: Table<Project>;
  companyProfiles!: Table<CompanyProfile>;
  
  // 知識庫
  sasbKnowledge!: Table<SASBKnowledge>;
  regulations!: Table<Regulation>;
  benchmarks!: Table<Benchmark>;
  vectorChunks!: Table<VectorChunk>;
  
  // 模組資料
  m1SasbData!: Table<M1Data>;
  m2S1Data!: Table<M2Data>;
  m3TcfdData!: Table<M3Data>;
  m4S2Data!: Table<M4Data>;
  
  // 報告
  reports!: Table<Report>;
  
  // 歷史記錄
  changeHistory!: Table<ChangeRecord>;

  constructor() {
    super('NetZeroPathDB');
    
    this.version(1).stores({
      // 專案
      projects: '++id, name, createdAt, updatedAt',
      companyProfiles: '++id, projectId, name',
      
      // 知識庫
      sasbKnowledge: 'id, sectorCode, industryCode',
      regulations: '++id, jurisdiction, type, effectiveDate',
      benchmarks: '++id, sasbIndustry, metricCode, year',
      vectorChunks: '++id, source, *metadata.industry',
      
      // 模組資料
      m1SasbData: '++id, projectId, step, updatedAt',
      m2S1Data: '++id, projectId, step, updatedAt',
      m3TcfdData: '++id, projectId, step, updatedAt',
      m4S2Data: '++id, projectId, step, updatedAt',
      
      // 報告
      reports: '++id, projectId, type, version, createdAt',
      
      // 歷史
      changeHistory: '++id, projectId, entityType, entityId, timestamp'
    });
  }
}

export const db = new NetZeroPathDB();
```

## 5.2 核心資料模型

```typescript
// 專案
interface Project {
  id?: number;
  name: string;
  description?: string;
  companyProfileId?: number;
  
  status: 'draft' | 'in-progress' | 'completed';
  
  moduleStatus: {
    [moduleId: string]: {
      status: 'not-started' | 'in-progress' | 'completed';
      completion: number;
    };
  };
  
  createdAt: string;
  updatedAt: string;
}

// 公司輪廓
interface CompanyProfile {
  id?: number;
  projectId: number;
  
  identity: {
    name: string;
    stockCode?: string;
    legalEntity?: string;
  };
  
  sasbClassification: {
    sectorCode: string;
    industryCode: string;
    confirmed: boolean;
  };
  
  scale: {
    employees: number;
    revenue: { value: number; currency: string; year: number };
  };
  
  locations: {
    headquarters: { country: string; city: string };
    facilities: any[];
  };
  
  sustainability: {
    certifications: string[];
    commitments: string[];
    existingReports: any[];
  };
  
  createdAt: string;
  updatedAt: string;
}

// TCFD 模組資料
interface M3TcfdData {
  id?: number;
  projectId: number;
  step: number;
  
  data: {
    governance?: GovernanceData;
    risks?: RiskData[];
    riskAssessments?: RiskAssessment[];
    scenarioAnalyses?: ScenarioAnalysis[];
    strategies?: Strategy[];
    metrics?: Metric[];
  };
  
  aiSuggestions: {
    [stepKey: string]: {
      suggestions: any[];
      selectedIds: string[];
    };
  };
  
  updatedAt: string;
}

// 變更記錄
interface ChangeRecord {
  id?: number;
  projectId: number;
  
  entityType: 'companyProfile' | 'm1' | 'm2' | 'm3' | 'm4' | 'report';
  entityId: number;
  
  change: {
    field: string;
    oldValue: any;
    newValue: any;
    source: 'user' | 'ai-accepted' | 'auto-calculated';
  };
  
  timestamp: string;
  userId?: string;
}
```

## 5.3 資料操作服務

```typescript
class DataService {
  // 專案操作
  async createProject(name: string): Promise<number>;
  async getProject(id: number): Promise<Project>;
  async updateProject(id: number, updates: Partial<Project>): Promise<void>;
  async deleteProject(id: number): Promise<void>;
  async listProjects(): Promise<Project[]>;
  
  // 模組資料
  async getModuleData<T>(projectId: number, module: string, step: number): Promise<T>;
  async saveModuleData<T>(projectId: number, module: string, step: number, data: T): Promise<void>;
  
  // 知識庫
  async getSASBIndustry(code: string): Promise<SASBIndustry>;
  async searchRegulations(filters: RegulationFilters): Promise<Regulation[]>;
  async getBenchmarks(industryCode: string, metricCodes: string[]): Promise<Benchmark[]>;
  
  // 向量搜尋
  async vectorSearch(query: string, filters?: SearchFilters): Promise<SearchResult[]>;
  
  // 匯出
  async exportProject(projectId: number, format: 'json' | 'xlsx'): Promise<Blob>;
  async importProject(file: File): Promise<number>;
}

export const dataService = new DataService();
```

---

# 第六部分：輸出與匯出規格

## 6.1 報告模板

```typescript
interface ReportTemplate {
  id: string;
  name: string;
  standard: 'IFRS-S1' | 'IFRS-S2' | 'TCFD' | 'TNFD' | 'SASB' | 'GRI';
  
  structure: {
    sections: ReportSection[];
    appendices?: ReportAppendix[];
  };
  
  styling: {
    theme: 'corporate' | 'simple' | 'detailed';
    colors: {
      primary: string;
      secondary: string;
      accent: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
  };
}

interface ReportSection {
  id: string;
  title: string;
  titleTW: string;
  
  content: {
    type: 'text' | 'table' | 'chart' | 'mixed';
    dataSource: string;       // e.g., "m3.governance"
    template: string;         // Markdown/HTML 模板
  };
  
  required: boolean;
  order: number;
}
```

## 6.2 匯出格式

```typescript
// PDF 報告
interface PDFExportOptions {
  template: string;           // 模板 ID
  includeCharts: boolean;
  includeAppendices: boolean;
  language: 'zh-TW' | 'en';
  
  styling: {
    pageSize: 'A4' | 'Letter';
    orientation: 'portrait' | 'landscape';
    margins: { top: number; right: number; bottom: number; left: number };
  };
  
  coverPage: {
    companyName: string;
    reportTitle: string;
    reportingPeriod: string;
    preparedDate: string;
  };
}

// Excel 數據匯出
interface ExcelExportOptions {
  sheets: {
    name: string;
    dataSource: string;
    columns: {
      field: string;
      header: string;
      width?: number;
      format?: 'text' | 'number' | 'currency' | 'percentage' | 'date';
    }[];
  }[];
  
  includeFormulas: boolean;
  includePivotTables: boolean;
}

// JSON 匯出 (完整資料)
interface JSONExportOptions {
  includeMetadata: boolean;
  includeAISuggestions: boolean;
  includeHistory: boolean;
  prettyPrint: boolean;
}
```

## 6.3 圖表規格

```typescript
interface ChartConfig {
  type: 'bar' | 'line' | 'pie' | 'scatter' | 'heatmap' | 'sankey';
  
  data: {
    source: string;
    labels: string;
    datasets: {
      field: string;
      label: string;
      color?: string;
    }[];
  };
  
  options: {
    title?: string;
    legend: boolean;
    tooltips: boolean;
    responsive: boolean;
  };
}

// 預定義圖表類型
type PredefinedChart = 
  | 'materiality-matrix'        // 重大性矩陣
  | 'risk-heatmap'              // 風險熱點圖
  | 'ghg-trend'                 // GHG 排放趨勢
  | 'financial-impact-waterfall' // 財務影響瀑布圖
  | 'scenario-comparison'       // 情境比較
  | 'target-progress';          // 目標達成進度
```

---

# 第七部分：品質保證策略

## 7.1 測試架構

```
tests/
├── unit/                     # 單元測試
│   ├── agents/               # Agent 邏輯測試
│   ├── services/             # 服務測試
│   └── utils/                # 工具函數測試
│
├── integration/              # 整合測試
│   ├── modules/              # 模組間協作
│   └── api/                  # API 整合
│
├── e2e/                      # 端到端測試
│   ├── flows/                # 完整流程
│   └── ui/                   # UI 測試
│
└── prompts/                  # Prompt 品質測試
    ├── consistency/          # 輸出一致性
    └── quality/              # 輸出品質
```

## 7.2 Agent 測試策略

```typescript
// Agent 測試案例結構
interface AgentTestCase {
  id: string;
  agentId: string;
  name: string;
  description: string;
  
  // 測試輸入
  input: any;
  
  // 預期輸出
  expectedOutput: {
    // 結構驗證
    schemaValid: boolean;
    
    // 必要欄位
    requiredFields: string[];
    
    // 數值範圍
    valueRanges?: {
      field: string;
      min?: number;
      max?: number;
    }[];
    
    // 邏輯驗證
    logicChecks?: {
      condition: string;
      expected: boolean;
    }[];
  };
  
  // 品質評估
  qualityMetrics?: {
    completeness: number;     // 0-100
    consistency: number;      // 0-100
    relevance: number;        // 0-100
  };
}

// Agent 測試執行器
class AgentTestRunner {
  async runTest(testCase: AgentTestCase): Promise<TestResult>;
  async runSuite(agentId: string): Promise<SuiteResult>;
  async generateReport(): Promise<TestReport>;
}
```

## 7.3 Prompt 品質評估

```typescript
interface PromptEvaluation {
  promptId: string;
  agentId: string;
  
  // 多次執行結果
  runs: {
    runId: string;
    input: any;
    output: any;
    latency: number;
    tokenCount: { input: number; output: number };
  }[];
  
  // 品質指標
  metrics: {
    // 輸出一致性 (相同輸入，輸出相似度)
    consistency: number;
    
    // 結構符合度
    schemaCompliance: number;
    
    // 覆蓋完整度 (必要欄位都有值)
    coverage: number;
    
    // 專業性 (是否符合預期語氣/內容)
    professionalism: number;
    
    // 具體性 (避免泛泛描述)
    specificity: number;
  };
  
  // 問題識別
  issues: {
    type: 'inconsistency' | 'missing-field' | 'invalid-value' | 'generic-content';
    severity: 'high' | 'medium' | 'low';
    description: string;
    examples: string[];
  }[];
  
  // 改進建議
  recommendations: string[];
}
```

## 7.4 E2E 測試案例

```typescript
// 完整流程測試
const e2eTestCases = [
  {
    id: 'full-flow-semiconductor',
    name: '半導體公司完整流程',
    description: '從公司輪廓到 IFRS S2 報告',
    
    steps: [
      { module: 'M0', action: 'create-profile', input: semiProfile },
      { module: 'M0', action: 'select-industry', input: { code: 'TC-SC' } },
      { module: 'M1', action: 'confirm-topics', input: { selected: [...] } },
      { module: 'M2', action: 'complete-s1', input: { ... } },
      { module: 'M3', action: 'identify-risks', input: { ... } },
      { module: 'M3', action: 'scenario-analysis', input: { ... } },
      { module: 'M4', action: 'quantify-impact', input: { ... } },
      { module: 'M4', action: 'generate-report', input: { ... } },
    ],
    
    assertions: [
      { step: 'M0', check: 'profile-complete', expected: true },
      { step: 'M3', check: 'risks-count', min: 10 },
      { step: 'M4', check: 'report-valid', expected: true },
    ],
    
    timeout: 300000,  // 5 分鐘
  },
];
```

## 7.5 持續整合

```yaml
# .github/workflows/test.yml
name: Test Suite

on: [push, pull_request]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npm run test:unit
      
  integration-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npm run test:integration
      
  prompt-quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npm run test:prompts
      - uses: actions/upload-artifact@v3
        with:
          name: prompt-quality-report
          path: reports/prompt-quality.html
```

---

# 附錄：文檔索引

| 領域 | 主要文檔 | 位置 |
|------|----------|------|
| Agent 規格 | M0_M1_AGENTS_COMPLETE.md | docs/agents/ |
| Agent 規格 | M2_S1_AGENTS_COMPLETE.md | docs/agents/ |
| Agent 規格 | TCFD_AGENTS_COMPLETE.md | docs/agents/ |
| Agent 規格 | S2_AGENTS_COMPLETE.md | docs/agents/ |
| 跨模組整合 | CROSS_MODULE_INTEGRATION.md | docs/agents/ |
| 平台架構 | PLATFORM_ARCHITECTURE.md (本文) | docs/ |

---

*文檔版本: 2.0.0 | 最後更新: 2025-12-24*

---

# 第五部分：Agent 服務與整合架構 (New)

## 5.1 Agent Context 架構

為確保所有前端組件 (UI) 能統一存取後端 Agent 實例，我們採用 React Context 模式進行依賴注入 (Dependency Injection)。

```typescript
// src/contexts/AgentContext.tsx

interface AgentContextValue {
    // M0 Agents
    topicSuggester: TopicSuggesterAgent;
    profileWriter: ProfileWriterAgent;
    
    // M1 Agents
    industryBenchmark: IndustryBenchmarkAgent;
    topicIdentifier: TopicIdentifierAgent;
    
    // M2 Agents
    s1Governance: S1GovernanceAgent;
    s1RiskManagement: S1RiskManagementAgent;
    
    // M3 Agents
    // ...
    
    // M4 Agents
    financialImpact: FinancialImpactAgent;
    
    isReady: boolean;
}
```

## 5.2 Mock Mode 引擎

為支援無 API Key 環境開發與測試，`GeminiService` 內建 Mock Mode 引擎。

- **觸發條件**: 初始化時未提供 API Key 或明確呼叫 `setMockMode(true)`。
- **運作機制**: 攔截 `generate()` 與 `generateJSON()` 請求。
- **回應邏輯**: 基於 Prompt 關鍵字 (Keyword Matching) 回傳預定義的 JSON 結構。
- **延遲模擬**: 自動加入 1.5s - 2.0s 延遲以模擬真實 AI 推論體驗。

```typescript
// src/services/GeminiService.ts (Mock Logic)

private getMockResponse(prompt: string): string {
    if (prompt.includes('SASB') && prompt.includes('重大議題')) {
        return JSON.stringify(mockSASBTopics); // 預定義資料
    }
    // ... 其他規則
}
```

## 5.3 UI-Agent 接線模式 (Wiring Pattern)

所有 Wizard 步驟組件應遵循以下模式呼叫 Agent：

1. **引入 Context**: `const { specificAgent } = useAgents();`
2. **觸發生成**: 在事件處理器 (如 `handleAIGenerate`) 中呼叫 Agent 方法。
3. **映射資料**: 將 Agent 回傳的結構化資料 (Backend Types) 轉換為 UI 需要的格式 (Context Types)。
4. **更新狀態**: 呼叫 `useModule` 或特定 Context 的更新方法 (e.g., `updateGovernance`)。

```tsx
// Example: Step2_Governance.tsx

const { s1Governance } = useAgents();

const handleAIGenerate = async () => {
    setIsGenerating(true);
    try {
        // 1. Call Agent
        const result = await s1Governance.draftDisclosure({ ... });
        
        // 2. Map Data
        const uiData = mapToUI(result);
        
        // 3. Update State
        updateGovernance(uiData);
        
        // 4. Notify User
        addAssistantMessage("已生成草稿...");
    } finally {
        setIsGenerating(false);
    }
};
```
