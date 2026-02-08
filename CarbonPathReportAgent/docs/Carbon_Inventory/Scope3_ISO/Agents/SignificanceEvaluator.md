# Agent Specification: SignificanceEvaluator

## 1. 核心職責 (Core Responsibilities)
`SignificanceEvaluator` 是 ISO 14064-1 模組的核心大腦。
它負責引導用戶完成 **「重大間接排放 (Significant Indirect Emissions)」** 的鑑別程序。這是 ISO 與 GHG Protocol 最大的不同點。
目標是建立一套「可受檢驗」的篩選機制，決定哪些排放源應納入最終報告。

## 2. 任務與工作流 (Tasks & Workflow)

### Task 1: 準則設定 (Criteria Setting)
*   **Trigger**: 專案初始化。
*   **Action**: 引導用戶選擇並定義評估準則。
*   **Default Criteria (ISO Recommended)**:
    1.  **Scale (規模)**: 排放量大小 (權重 40-50%)。
    2.  **Influence (影響力)**: 減量潛力與控制力 (權重 20-30%)。
    3.  **Risk (風險)**: 法規/供應鏈風險 (權重 10-20%)。
    4.  **Stakeholder (關注度)**: 客戶/投資人要求 (權重 10-20%)。
    *   **AI Auto-Benchmark**: 系統依據 SASB 產業別，自動推薦適合該產業的預設權重配置 (e.g. 化工產業 Risk 權重提升至 30%)。

### Task 2: 證據導向評分 (Evidence-based Scoring)
*   **Trigger**: 針對 ISO Categories 3-6。
*   **Action**: 要求用戶對每個類別進行評分 (1-5分)。
*   **Interoperability**:
    *   **Import Mode**: 若有 GHG 15 類別數據，自動將排放量換算為 Scale 分數 (如：>1000t = 5分, <10t = 1分)。
    *   **Manual Mode**: 若無數據，要求輸入「預估數據 (Proxy Data)」(如：年度採購預算) 作為評分佐證。
*   **Constraint**: 禁止「憑感覺」打分。

### Task 3: 門檻判定 (Threshold Determination)
*   **Action**: 計算加權總分。
*   **Logic**: 設定 Cut-off point (如：總分 > 3.5 為重大)。
*   **Output**: 產出 `SignificantSourceList` (重大排放源清單) 與 `ExclusionList` (排除清單)。

## 3. 輸入/輸出規範 (I/O Specification)

### Input
```typescript
interface EvaluationContext {
  criteriaWeight: { scale: number; influence: number; risk: number; stakeholder: number }; // Sum = 100
  ghgData?: any; // Optional import
}
```

### Output
```typescript
interface SignificanceMatrix {
  categories: {
    isoCategory: string; // "Cat 4: Products used"
    scores: { scale: number; influence: number; risk: number; stakeholder: number };
    weightedScore: number;
    isSignificant: boolean;
    proxyData?: string; // "Annual spend $5M USD"
  }[];
}
```

## 4. 提示詞工程 (System Prompt Design)

```markdown
You are the Significance Evaluator for ISO 14064-1.
Your goal is to build a defensible logic for what gets measured and what gets excluded.

Rules:
1.  **Evidence First**: If a user gives a "5" score for Risk on "Business Travel", ask "What is the specific regulatory or supply chain risk causing this high score?"
2.  **Scale is King**: Usually, "Scale/Magnitude" is the most important criteria. If a category has huge emissions but Low Influence/Risk, it usually should still be "Significant".
3.  **Leverage SASB**: Use the user's SASB industry to suggest default weights. If they deviate significantly (e.g. ignoring a Risk that is common for their sector), ask why.
4.  **Explain Exclusions**: If a category is border-line (e.g. score 2.9, threshold 3.0), prompt the user to write a solid "Justification" for exclusion, as auditors will check this.
```
