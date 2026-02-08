# 1.1.4 盤查管理程序 - 實作與整合計畫 (Implementation Plan)

## 1. 系統架構 (System Architecture)

本模組將遵循 NetZeroPath 的標準模組化架構，使用 `BaseModuleWrapper` 進行封裝，並透過 `Orchestrator` 管理內部流程。

### 1.1 目錄結構
```
components/CarbonManagement/ManagementProcedures/
├── ManagementProceduresOrchestrator.tsx  # 主控台 (Entry Point)
├── types.ts                              # 型別定義
├── steps/
│   ├── ProcedureFramework.tsx            # 步驟 1: 程序架構設定
│   ├── RoleAssignment.tsx                # 步驟 2: 權責與頻率
│   ├── QualityControl.tsx                # 步驟 3: QA/QC 規範
│   └── ManualGeneration.tsx              # 步驟 4: 程序書生成
└── services/
    └── ProcedureGenerationService.ts     # 負責生成 Markdown/PDF 的邏輯
```

## 2. Wrapper 與 UI 整合策略 (Integration Strategy)

### 2.1 BaseModuleWrapper 應用
*   **Module ID**: 新增 `CARBON_MANAGEMENT_PROCEDURES` 至 `ModuleType`。
*   **Context Injection**:
    *   Wrapper 將負責注入 `initialData`，包含從 Scope 1, 2, 3 撈取的「已識別排放源」與「組織邊界設定」。
    *   這讓 AI Assistant 能回答：「目前有哪些排放源需要設定權責？」

```tsx
// 虛擬碼範例
<BaseModuleWrapper
    moduleId="CARBON_MANAGEMENT_PROCEDURES"
    moduleName="盤查管理程序"
    initialData={{
        scope1Sources: [...],
        scope2Sources: [...],
        currentStep: step
    }}
>
    <ManagementProceduresOrchestrator />
</BaseModuleWrapper>
```

### 2.2 數據流整合 (Data Flow)
1.  **智能初始化 (Smart Mount & Import)**:
    *   `Orchestrator` 呼叫 `ProjectMemoryService` 撈取 Scope 1, 2, 3 全量數據。
    *   **Scope 3 加強**: 自動解析 `methodology` 標記，區分「支出法」與「係數法」數據。
    *   **AI 預處理**: 自動執行 `Supplier Normalization` 結果的讀取，將重複供應商歸戶。
2.  **步驟流轉**:
    *   **Step 1 (Framework)**: 用戶確認邊界與基準年 (支援 AI 建議的 Hybrid Method 政策)。
    *   **Step 2 (Roles)**: 顯示 `EmissionSourceList`，支援 **Batch Assignment** (按 Category/Supplier Group 指派權責)。
    *   **Step 3 (QA/QC)**: 用戶勾選 QA/QC 規則，系統強制加入「AI 數據人工覆核」檢核點。
    *   **Step 4 (Generation)**: `ProcedureGenerationService` 彙整所有設定，並附加「詳細審計鏈 (Audit Trail)」，產出符合 ISO 14064-1 要求之程序書。

## 3. Agent 角色實作 (Agent Implementation)

雖然架構上設計了 4 個 Agent，但在前端實作階段，我們將以 **Service Functions** 或 **Rule-Based Logic** 先行實作其核心邏輯，並保留未來對接真實 LLM Agent 的接口。

*   **ProcedureArchitect**: 實作為 `getDefaultFramework()`，依據 ISO 標準回傳預設文本。
*   **RoleManager**: 實作為 `suggestRoles(sourceType)`，回傳預設的部門建議 (e.g., 電力 -> 總務)。
*   **QualityManager**: 實作為 `assessUncertainty(dataType)`，回傳高/中/低風險建議。
*   **DocGenerator**: 實作為 `generateMarkdown(data)`，進行字串替換與組裝。

## 4. 執行步驟 (Execution Steps)

1.  **定義型別 (Types)**: 建立 `types.ts` 定義資料結構。
2.  **建立服務 (Service)**: 實作 `ProcedureGenerationService` (包含 Agent 邏輯)。
3.  **建立 UI 組件 (Steps)**: 依序開發 4 個步驟的 UI。
4.  **建立 Orchestrator**: 整合所有步驟並套用 `BaseModuleWrapper`。
5.  **路由設定 (App.tsx)**: 新增 `/carbon-inventory-procedures` 路由。
