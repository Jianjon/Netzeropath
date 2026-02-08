# 模組化整合策略 (Module Integration Strategy)

> **目的**: 確保未來新增模組時，能「自動」繼承專案管理 (Project Nexus) 與 AI 助理 (Global Assistant) 的能力，無需重複造輪子。

## 1. 現狀分析 (Current Status)

目前我們的架構雖然有共用的 `MainLayout` 和 `GlobalAssistant`，但在「深度整合」上仍依賴手動串接：

*   **AI Context**: `MainLayout` 目前傳給 AI 的 `currentStep` 被寫死為 `0`，`contextData` 只包含 `activeView`。這意味著 AI 知道你在哪個模組，但不知道你在做什麼細節 (除非該模組自己去更新全域狀態)。
*   **記憶寫入**: 每個模組 (如 `TCFD`, `Carbon`) 都需要自己呼叫 `ProjectMemoryService.logActivity`。如果開發者忘記寫，該模組的活動就不會出現在時間軸上。

## 2. 解決方案：BaseModule 模式 (The BaseModule Pattern)

為了達成「自動化考慮」，我們建議引入一個 **高階組件 (HOC) 或 基礎封裝組件**，稱為 `BaseModuleWrapper`。

### 設計概念

所有新模組不應直接放在 `MainLayout` 中，而是應該被包裹在 `BaseModuleWrapper` 內：

```tsx
// 範例：未來的模組開發方式
<BaseModuleWrapper
    moduleId="WATER_MGMT"
    moduleName="水資源管理"
    contextProvider={() => getCurrentWaterData()} // 自動餵給 AI
>
    <WaterManagementModule />
</BaseModuleWrapper>
```

### BaseModuleWrapper 的職責

這個 Wrapper 會自動處理以下三件事：

1.  **自動註冊與狀態同步 (Auto-Registration)**:
    *   當模組掛載 (Mount) 時，自動呼叫 `ProjectMemoryService` 記錄「進入模組」的活動。
    *   更新全域 `CurrentModuleContext`，讓 `GlobalAssistant` 知道現在的主場是誰。

2.  **AI 上下文注入 (AI Context Injection)**:
    *   Wrapper 接收一個 `contextProvider` 函數。
    *   當用戶打開 AI 助理時，`GlobalAssistant` 會透過這個 Hook 自動抓取該模組當下的數據 (例如：目前的用水量填寫進度)。
    *   **結果**: AI 助理能回答：「你看起來正在填寫工廠 A 的用水量，需要我提供同業的平均值嗎？」而不需要模組開發者寫額外的 AI 串接程式碼。

3.  **RAG 自動觸發 (Auto-RAG Trigger)**:
    *   Wrapper 可以監聽模組內的 `onSave` 事件。
    *   當偵測到用戶保存了重要決策，自動呼叫 `KnowledgeBaseService.captureLearningResource()`。

## 3. 實作建議 (Implementation Plan)

### 步驟 1: 建立 `ModuleContext`
建立一個 React Context，用來存放「當前活躍模組」的詳細資訊 (不僅僅是 view name)。

### 步驟 2: 實作 `BaseModuleWrapper`
```tsx
export const BaseModuleWrapper: React.FC<BaseModuleProps> = ({ 
    moduleId, 
    children, 
    dataContext 
}) => {
    useEffect(() => {
        // 1. 自動記錄活動
        ProjectMemoryService.logActivity(companyId, {
            moduleId,
            title: `進入${moduleId}模組`,
            // ...
        });

        // 2. 更新 AI 上下文
        setGlobalAIContext({
            currentModule: moduleId,
            moduleData: dataContext
        });
    }, [moduleId]);

    return <div>{children}</div>;
};
```

### 步驟 3: 更新 `GlobalAssistant`
修改 `GlobalAssistant`，讓它從 `GlobalAIContext` 讀取資料，而不是依賴寫死的 props。

## 4. 結論

透過這個架構，未來的模組開發者只需關注業務邏輯 (如：水資源怎麼算)，而 **「專案追蹤」** 與 **「AI 輔助」** 則由 `BaseModuleWrapper` 自動完成。這就是我們確保架構一致性與自動化的關鍵。

## 5. 進階跨模組整合 (Advanced Cross-Module Integrations)

除了基礎的記憶與 AI 整合，`BaseModuleWrapper` 還能作為以下進階功能的樞紐：

### 5.1 全域參數注入 (Global Parameter Injection)
*   **痛點**: 每個模組都需要知道「現在是做哪一年的報告？」、「組織邊界包含哪些工廠？」。
*   **整合方式**: Wrapper 從 `ProjectSettingsContext` 讀取全域設定 (如 `reportingYear`, `boundary`)，並透過 Props 自動注入給子模組。
*   **效益**: 當用戶在設定頁切換年份，所有模組自動切換數據視圖，無需各別實作監聽。

### 5.2 跨模組數據依賴 (Cross-Module Data Dependency)
*   **痛點**: 當「碳盤查模組」更新了範疇一數據，「ESG 報告模組」的 GRI 305 表格應該要變更狀態 (如標記為 "Outdated")。
*   **整合方式**: 
    *   Wrapper 提供 `emitDataChange(dataType)` 方法。
    *   引入 `DependencyService`，維護數據依賴圖 (Dependency Graph)。
    *   當 A 模組發出變更，Service 自動通知依賴該數據的 B 模組 (透過 Wrapper 顯示「數據已更新，請重新整理」提示)。

### 5.3 統一行動中心 (Unified Action Center)
*   **痛點**: 待辦事項散落在各模組 (TCFD 有風險要評估、GRI 有數據要填)。
*   **整合方式**:
    *   Wrapper 提供 `registerActionItem(task)` 介面。
    *   各模組將待辦事項註冊到全域 `ActionCenter`。
    *   **效益**: 用戶可以在 Dashboard 看到「跨模組」的總待辦清單，點擊即可跳轉到對應模組的深層頁面。

### 5.4 深度連結與引用 (Deep Linking & Citation)
*   **痛點**: 在寫 TCFD 報告時，想引用碳盤查的具體數據佐證。
*   **整合方式**:
    *   Wrapper 實作標準化的 URL Scheme (如 `app://carbon/scope1/stationary_combustion`)。
    *   提供 `ReferenceSelector` UI 組件，讓用戶能跨模組搜尋並插入「動態連結」。
    *   **效益**: 報告書中的數據不再是死文字，而是活的連結，點擊可查看原始盤查紀錄。
