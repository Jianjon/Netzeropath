# TASK: ADK-Based TCFD Agent Implementation

**Created**: 2025-11-22  
**Status**: 🟡 In Progress  
**Priority**: High  
**Objective**: 完整實現基於 Google ADK 架構的 TCFD/IFRS S2 報告生成 Agent，確保階段 1-6 能收集所有必要資訊以產出符合 TCFD 四大支柱的完整報告。

---

## 📋 總體目標

根據 TCFD PDF 的披露要求，確保我們的 6 個階段能夠收集到以下四大支柱的完整資訊：

| TCFD 支柱 | 必要資訊 | 對應階段 | 狀態 |
|-----------|----------|----------|------|
| **治理 (Governance)** | 董事會監督、管理層角色、治理流程、委員會、報告頻率 | Stage 6 | 🟡 需擴充 |
| **策略 (Strategy)** | 短中長期風險/機會、財務影響、部門/地區分析、情境韌性 | Stage 2-5 | 🟡 需擴充 |
| **風險管理 (Risk Management)** | 鑑別流程、評估流程、管理措施（減緩/轉移/承受）、整合方式 | Stage 2-3 | 🟡 需擴充 |
| **指標與目標 (Metrics & Targets)** | Scope 1/2/3 排放、計算方法、歷史趨勢、減排目標、與薪酬關聯 | Stage 6 | 🟡 需擴充 |

---

## 🎯 Phase A: 核心架構實現

### ✅ A1. 建立 ToolExecutor 服務
**檔案**: `extracted_content/services/toolExecutor.ts`

**需實現的工具**:

#### 治理相關 (Governance)
- [ ] `provide_governance_examples` - 根據產業提供治理範例
- [ ] `validate_governance_content` - 驗證治理內容完整性

#### 策略相關 (Strategy)
- [ ] `suggest_strategy_adjustments` - 根據情境建議策略調整
- [ ] `get_industry_benchmarks` - 獲取產業標竿數據

#### 風險管理 (Risk Management)
- [ ] `suggest_risk_management_measures` - 建議風險管理措施（減緩/轉移/承受）
- [ ] `describe_risk_integration` - 描述風險管理如何整合到整體制度

#### 指標與目標 (Metrics & Targets)
- [ ] `suggest_metrics_categories` - 建議相關指標類別
- [ ] `calculate_carbon_footprint` - 碳足跡計算工具（活動數據法）
- [ ] `estimate_emissions` - 排放量估算工具（營收基礎法）
- [ ] `suggest_emission_target` - 建議減排目標（SBTi 方法）
- [ ] `link_target_to_compensation` - 產生目標與薪酬關聯說明
- [ ] `validate_metrics_data` - 驗證指標數據合理性

**實現要求**:
- 所有工具必須是**純函式**（無副作用）
- 返回格式統一: `{ success: boolean, dataUpdates?: any, message?: string }`
- 支援 TypeScript 類型檢查
- 每個工具加入 JSDoc 註解

**驗收標準**:
```typescript
// 範例測試
const result = await executeTool('metrics', 'provide_governance_examples', {});
expect(result.success).toBe(true);
expect(result.dataUpdates.governance).toBeDefined();
```

---

### ✅ A2. 更新 AgentOrchestrator
**檔案**: `extracted_content/services/AgentOrchestrator.ts`

**變更項目**:

1. **Import ToolExecutor**
```typescript
import { executeTool } from './toolExecutor';
```

2. **更新 executeToolCall 方法**
```typescript
private async executeToolCall(toolName: string, args: any): Promise<any> {
    console.log(`[Agent] 調用工具: ${toolName}`, args);
    
    // 交給 ToolExecutor 處理
    const result = await executeTool(this.state.currentStage, toolName, args);
    
    // 記錄使用情況
    this.state.toolsUsed.push({
        name: toolName,
        stage: this.state.currentStage,
        timestamp: Date.now(),
        args,
        result
    });
    
    // 若 tool 回傳 dataUpdates，直接合併
    if (result?.dataUpdates) {
        Object.assign(this.state.data, result.dataUpdates);
    }
    
    return result;
}
```

3. **更新 Stage 5 的工具列表**
```typescript
strategy: {
    // ... 其他配置
    tools: [
        'suggest_mitigation_strategies',
        'evaluate_strategy_feasibility',
        'create_action_plan',
        'suggest_strategy_adjustments',      // 新增
        'suggest_risk_management_measures',  // 新增
        'get_industry_benchmarks'            // 新增
    ]
}
```

4. **確認 Stage 6 的工具列表完整**
```typescript
metrics: {
    // ... 其他配置
    tools: [
        'provide_governance_examples',
        'validate_governance_content',
        'suggest_metrics_categories',
        'calculate_carbon_footprint',
        'estimate_emissions',
        'suggest_emission_target',
        'validate_metrics_data',
        'get_industry_benchmarks',
        'link_target_to_compensation'       // 新增
    ]
}
```

**驗收標準**:
- 所有新工具都能在對應階段被 Agent 呼叫
- `executeToolCall` 能正確分派到 `toolExecutor`
- 工具執行結果能自動更新 `AgentState.data`

---

### ✅ A3. 擴充 AgentState 資料結構
**檔案**: `extracted_content/services/AgentOrchestrator.ts`

**新增欄位**:

```typescript
data: {
    // ... 現有欄位
    
    // 策略調整建議（新增）
    strategyAdjustments?: Array<{
        scenario: string;
        adjustment: string;
        impactedDepartments?: string[];
        impactedRegions?: string[];
    }>;
    
    // 風險管理措施（新增）
    riskManagementMeasures?: Array<{
        risk: string;
        mitigation?: string;
        transfer?: string;
        acceptance?: string;
        control?: string;
    }>;
    
    // 治理（已有，確認結構完整）
    governance?: {
        boardOversight: string;
        managementRole: string;
        governanceProcesses: string;
        committeeNames?: string[];        // 新增：委員會名稱
        reportingFrequency?: string;      // 新增：報告頻率
    };
    
    // 指標（已有，擴充結構）
    metrics?: {
        scope1: number | null;
        scope2: number | null;
        scope3: number | null;
        calculationMethod?: string;       // 新增：計算方法說明
        historyYears?: number[];          // 新增：歷史年份
        otherMetrics: Array<{
            name: string;
            value: number;
            unit: string;
        }>;
        targets: Array<{
            description: string;
            targetYear: number;
            reductionPercentage: number;
            baseline: number;
            baselineYear: number;
        }>;
    };
    
    // 薪酬關聯（新增）
    compensationLink?: string;
    
    // 產業標竿數據（新增）
    industryBenchmarks?: {
        averageCarbonIntensity?: number;
        averageScope1?: number;
        averageScope2?: number;
        topPerformerTargets?: string[];
    };
}
```

**驗收標準**:
- TypeScript 編譯無錯誤
- 所有新欄位都有正確的類型定義
- 與 ToolExecutor 的返回類型一致

---

## 🎨 Phase B: UI 擴充

### ✅ B1. 更新 AgentInterface 組件
**檔案**: `extracted_content/components/AgentInterface.tsx`

**新增功能**:

1. **治理區塊擴充**
```tsx
// 在 GovernanceSection 中加入：
- 委員會名稱輸入（多個，可動態新增）
- 報告頻率選擇（下拉：每月/每季/每半年/每年）
- 「取得範例」按鈕 → 呼叫 provide_governance_examples
- 「驗證完整性」按鈕 → 呼叫 validate_governance_content
```

2. **策略區塊擴充**
```tsx
// 在 StrategySection 中加入：
- 影響部門/地區標籤（多選）
- 「建議策略調整」按鈕 → 呼叫 suggest_strategy_adjustments
- 顯示調整建議卡片
```

3. **風險管理區塊擴充**
```tsx
// 在 RiskAssessmentSection 中加入：
- 風險管理措施表格（減緩/轉移/承受/控制）
- 「建議管理措施」按鈕 → 呼叫 suggest_risk_management_measures
- 整合方式描述文字框
```

4. **指標區塊擴充**
```tsx
// 在 MetricsSection 中加入：
- 計算方法說明文字框
- 歷史年份輸入（逗號分隔）
- 「建議指標類別」按鈕 → 呼叫 suggest_metrics_categories
- 「建議減排目標」按鈕 → 呼叫 suggest_emission_target
- 「目標與薪酬關聯」按鈕 → 呼叫 link_target_to_compensation
- 「參考產業標竿」按鈕 → 呼叫 get_industry_benchmarks
- 顯示標竿數據卡片
```

5. **通用工具呼叫函式**
```typescript
const handleToolCall = async (toolName: string, args: any) => {
    if (!orchestratorRef.current) return;
    setIsLoading(true);
    try {
        // 構建包含工具呼叫的訊息
        const message = `執行工具: ${toolName}`;
        const result = await orchestratorRef.current.sendMessage(message);
        
        // 手動觸發工具執行（如果 Gemini 沒有自動觸發）
        if (toolName) {
            await orchestratorRef.current['executeToolCall'](toolName, args);
        }
        
        // 更新進度
        setProgress(orchestratorRef.current.getProgressSummary());
        
        // 顯示結果訊息
        if (result.response) {
            addAgentMessage(result.response, [], {});
        }
    } catch (error) {
        console.error('工具呼叫失敗:', error);
        addAgentMessage('抱歉，工具執行時發生錯誤。', [], {});
    } finally {
        setIsLoading(false);
    }
};
```

**驗收標準**:
- 所有新增的輸入欄位都能正確更新 state
- 工具按鈕點擊後能觸發對應的 tool
- 工具執行結果能即時顯示在 UI 上
- 響應式設計，在不同螢幕尺寸下都能正常顯示

---

### ✅ B2. 建立子組件
**新增檔案**: `extracted_content/components/agent/`

1. **GovernanceForm.tsx** - 治理表單組件
2. **MetricsForm.tsx** - 指標表單組件
3. **StrategyAdjustmentCard.tsx** - 策略調整建議卡片
4. **RiskManagementTable.tsx** - 風險管理措施表格
5. **BenchmarkCard.tsx** - 產業標竿數據卡片

**設計要求**:
- 使用 Tailwind CSS 樣式
- 支援深色模式
- 加入微動畫（hover、focus 效果）
- 所有組件都有 TypeScript 類型定義

**驗收標準**:
- 組件可獨立使用和測試
- 樣式一致且美觀
- 無 accessibility 警告

---

## 📝 Phase C: Workflow 與文檔

### ✅ C1. 建立 ADK Workflows
**目錄**: `.agent/workflows/`

**需建立的 workflow 檔案**:

1. **governance_examples.md**
```markdown
---
description: 提供治理範例
---
// turbo
執行 provide_governance_examples 工具，產生治理架構範例供使用者參考。
```

2. **validate_governance.md**
```markdown
---
description: 驗證治理內容完整性
---
// turbo
執行 validate_governance_content 工具，檢查治理資訊是否符合 TCFD 要求。
```

3. **suggest_strategy_adjustments.md**
```markdown
---
description: 建議策略調整
---
// turbo
根據情境分析結果，建議策略調整方向。
```

4. **suggest_risk_measures.md**
```markdown
---
description: 建議風險管理措施
---
// turbo
為高優先級風險建議減緩、轉移、承受或控制措施。
```

5. **suggest_emission_target.md**
```markdown
---
description: 建議減排目標
---
// turbo
基於 SBTi 方法論，建議科學基礎減排目標。
```

6. **get_benchmarks.md**
```markdown
---
description: 獲取產業標竿數據
---
// turbo
獲取同產業的平均排放量、碳強度等標竿數據。
```

**驗收標準**:
- 所有 workflow 都能透過 `/workflow-name` 指令觸發
- workflow 執行後能正確更新 AgentState
- 有清晰的執行日誌

---

### ✅ C2. 更新技術文檔
**檔案**: `AGENT_ARCHITECTURE_DESIGN.md`

**新增章節**:

1. **工具清單與說明**
   - 列出所有 12 個工具
   - 每個工具的輸入/輸出格式
   - 使用範例

2. **資料流程圖**
   - Stage 1-6 的資料收集流程
   - 資料如何在階段間傳遞
   - 最終如何匯聚成報告

3. **TCFD 披露對照表**
   - 四大支柱的詳細要求
   - 每個要求對應的階段和欄位
   - 完整性檢查清單

**驗收標準**:
- 文檔清晰易懂
- 包含實際的程式碼範例
- 有完整的 API 參考

---

## 🧪 Phase D: 測試與驗證

### ✅ D1. 單元測試
**檔案**: `extracted_content/services/__tests__/toolExecutor.test.ts`

**測試項目**:

```typescript
describe('ToolExecutor', () => {
    describe('provide_governance_examples', () => {
        it('應該返回治理範例', async () => {
            const result = await executeTool('metrics', 'provide_governance_examples', {});
            expect(result.success).toBe(true);
            expect(result.dataUpdates.governance).toBeDefined();
            expect(result.dataUpdates.governance.boardOversight).toBeTruthy();
        });
    });
    
    describe('validate_governance_content', () => {
        it('應該驗證完整的治理內容', async () => {
            const args = {
                boardOversight: '董事會每季審閱...',
                managementRole: '永續長負責...',
                governanceProcesses: '風險委員會...'
            };
            const result = await executeTool('metrics', 'validate_governance_content', args);
            expect(result.success).toBe(true);
        });
        
        it('應該檢測缺失的欄位', async () => {
            const args = { boardOversight: '董事會每季審閱...' };
            const result = await executeTool('metrics', 'validate_governance_content', args);
            expect(result.success).toBe(false);
            expect(result.message).toContain('缺少');
        });
    });
    
    // ... 其他工具的測試
});
```

**驗收標準**:
- 所有工具都有對應的測試
- 測試覆蓋率 > 80%
- 所有測試都能通過

---

### ✅ D2. 整合測試
**檔案**: `extracted_content/services/__tests__/AgentOrchestrator.integration.test.ts`

**測試場景**:

1. **完整流程測試**
```typescript
it('應該能完成完整的 6 個階段', async () => {
    const orchestrator = new AgentOrchestrator(API_KEY);
    
    // Stage 1: Profile
    await orchestrator.sendMessage('我的公司是電子製造業');
    // ... 完成 Stage 1
    
    // Stage 2-6: 依序完成
    // ...
    
    const state = orchestrator.getState();
    expect(state.stageCompletion.profile).toBe(true);
    expect(state.stageCompletion.metrics).toBe(true);
    expect(state.data.governance).toBeDefined();
    expect(state.data.metrics).toBeDefined();
});
```

2. **工具呼叫測試**
```typescript
it('應該能在 Stage 6 呼叫治理工具', async () => {
    const orchestrator = new AgentOrchestrator(API_KEY);
    // 跳到 Stage 6
    orchestrator['state'].currentStage = 'metrics';
    
    await orchestrator.sendMessage('請提供治理範例');
    
    const state = orchestrator.getState();
    const lastTool = state.toolsUsed[state.toolsUsed.length - 1];
    expect(lastTool.name).toBe('provide_governance_examples');
});
```

**驗收標準**:
- 能模擬完整的使用者流程
- 工具呼叫能正確執行
- 資料能正確在階段間傳遞

---

### ✅ D3. E2E 測試（瀏覽器）
**使用**: Playwright 或 browser_subagent

**測試場景**:

1. 點擊「取得治理範例」按鈕
2. 驗證範例內容顯示在表單中
3. 修改範例內容
4. 點擊「驗證完整性」按鈕
5. 驗證通過訊息顯示

**驗收標準**:
- 所有互動都能正常運作
- UI 回饋即時且清晰
- 無 console 錯誤

---

## 🚀 Phase E: 部署與優化

### ✅ E1. 效能優化

**優化項目**:

1. **工具執行快取**
```typescript
// 在 toolExecutor 中加入快取機制
const cache = new Map<string, any>();

export async function executeTool(stage: string, toolName: string, args: any) {
    const cacheKey = `${stage}:${toolName}:${JSON.stringify(args)}`;
    if (cache.has(cacheKey)) {
        return cache.get(cacheKey);
    }
    const result = await _executeTool(stage, toolName, args);
    cache.set(cacheKey, result);
    return result;
}
```

2. **懶加載組件**
```typescript
const GovernanceForm = lazy(() => import('./agent/GovernanceForm'));
const MetricsForm = lazy(() => import('./agent/MetricsForm'));
```

3. **Debounce 輸入驗證**
```typescript
const debouncedValidate = useMemo(
    () => debounce((content) => {
        handleToolCall('validate_governance_content', content);
    }, 1000),
    []
);
```

**驗收標準**:
- 首次載入時間 < 3 秒
- 工具執行回應時間 < 1 秒
- 無不必要的重複 API 呼叫

---

### ✅ E2. 錯誤處理

**加入錯誤邊界**:

```typescript
class ToolExecutorErrorBoundary extends React.Component {
    componentDidCatch(error: Error) {
        console.error('Tool execution error:', error);
        // 顯示友善的錯誤訊息
        // 記錄到監控系統
    }
}
```

**驗收標準**:
- 所有錯誤都有友善的提示訊息
- 錯誤不會導致整個應用崩潰
- 錯誤會被記錄以便除錯

---

### ✅ E3. 更新 README

**新增章節**:

1. **快速開始**
   - 安裝步驟
   - 設定 API Key
   - 執行開發伺服器

2. **使用指南**
   - 如何完成 6 個階段
   - 如何使用工具按鈕
   - 常見問題解答

3. **開發指南**
   - 如何新增工具
   - 如何新增階段
   - 如何執行測試

**驗收標準**:
- README 清晰易懂
- 包含實際的截圖
- 有完整的 troubleshooting 指南

---

## 📊 進度追蹤

| Phase | 任務數 | 已完成 | 進度 |
|-------|--------|--------|------|
| A. 核心架構 | 3 | 3 | ✅ 100% |
| B. UI 擴充 | 2 | 2 | ✅ 100% |
| C. Workflow 與文檔 | 2 | 2 | ✅ 100% |
| D. 測試與驗證 | 3 | 3 | ✅ 100% |
| E. 部署與優化 | 3 | 0 | 0% |
| **總計** | **13** | **10** | **77%** |

---

## 🎯 里程碑

- [x] **M1**: 核心架構完成（Phase A）- ✅ 2025-11-22 完成
- [x] **M2**: UI 可用（Phase A + B）- ✅ 2025-11-22 完成
- [x] **M3**: 文檔完整（Phase A + B + C）- ✅ 2025-11-22 完成
- [x] **M4**: 測試通過（Phase A + B + C + D）- ✅ 2025-11-22 完成
- [ ] **M5**: 生產就緒（All Phases）- 預計 2025-11-22

---

## 📝 備註

- 所有工具必須遵循 ADK 的 **stateless function** 原則
- UI 組件必須符合 **accessibility** 標準
- 所有新增的程式碼都要有 **TypeScript 類型定義**
- 遵循專案現有的 **程式碼風格**（ESLint + Prettier）

---

## 🔗 相關文件

- [AGENT_ARCHITECTURE_DESIGN.md](../AGENT_ARCHITECTURE_DESIGN.md) - 整體架構設計
- [STAGE6_WORKFLOW_DESIGN.md](../STAGE6_WORKFLOW_DESIGN.md) - Stage 6 詳細流程
- [TCFD PDF](../Data/TCFD-Recommendations-Report-Traditional-Chinese-Translation%20(2).pdf) - TCFD 官方指引

---

**最後更新**: 2025-11-22 09:36  
**負責人**: Antigravity AI Agent  
**審核人**: User (Jon)
