# Firestore 整合與數據架構規劃 (Firestore Integration & Data Architecture Plan)

> **目的**: 將目前的 LocalStorage 本地存儲遷移至 Firebase Firestore 雲端資料庫，實現跨裝置同步、多用戶協作與完整的軌跡記錄 (Audit Trail)。

## 1. 核心數據架構 (Core Data Schema)

我們將採用 **以公司為核心 (Company-Centric)** 的資料結構，確保資料隔離與權限控管。

### 1.1 頂層集合 (Top-Level Collections)

| 集合名稱 | ID 格式 | 說明 | 對應現有 Service |
| :--- | :--- | :--- | :--- |
| `users` | `{userId}` (Auth UID) | 使用者個人設定、權限與所屬公司 | `AuthContext` |
| `companies` | `{companyId}` (UUID) | 公司基本資料、ESG 檔案 (Profile) | `EnhancedCompanyProfileService` |
| `system_logs` | `{logId}` | 系統級錯誤與效能紀錄 (非用戶可見) | N/A |

### 1.2 `companies` 子集合結構 (Sub-collections)

所有與特定公司相關的數據，都應存放在該公司的 Document 下，便於管理與刪除。

```
companies/{companyId}
├── (Document Fields)        // EnhancedCompanyProfile 的內容 (名稱、產業、營收...)
│
├── activity_logs/           // [Project Memory] 用戶操作與 Agent 軌跡
│   └── {logId}
│       ├── timestamp        // 時間戳
│       ├── userId           // 操作者
│       ├── actionType       // 操作類型 (e.g., "update_inventory", "agent_chat")
│       ├── module           // 相關模組 (e.g., "carbon-mgmt")
│       └── details          // 詳細內容 (JSON)
│
├── carbon_inventory/        // [Module 1] 碳盤查數據
│   └── {year}               // 以年份為 ID (e.g., "2023")
│       ├── scope1           // 範疇一數據
│       ├── scope2           // 範疇二數據
│       └── status           // 盤查狀態
│
├── esg_reports/             // [Module 2] 報告書專案
│   └── {reportId}
│       ├── year             // 報告年度
│       ├── standard         // GRI / SASB
│       └── sections/        // 各章節內容 (Sub-collection)
│           └── {sectionId}  // e.g., "energy_management"
│               ├── content  // Markdown 內容
│               └── status   // 撰寫/審核/完成
│
└── agent_memories/          // [Agent] Agent 的長期記憶與對話歷史
    └── {agentId}            // e.g., "consultant_agent"
        └── sessions/
            └── {sessionId}
                └── messages/
```

---

## 2. 實作建議 (Implementation Strategy)

建議採用 **雙軌並行 (Dual-Track)** 的漸進式遷移策略，降低風險。

### Phase 1: 服務層封裝 (Service Layer Abstraction)
目前 `EnhancedCompanyProfileService` 直接呼叫 `localStorage`。第一步是建立一個抽象層。

1.  定義 `IDataStore` 介面 (Interface)。
2.  實作 `LocalStorageStore` (現有邏輯)。
3.  實作 `FirestoreStore` (新邏輯)。
4.  在 Service 中透過 `Config` 切換，或同時寫入兩邊 (Dual Write) 以備份數據。

### Phase 2: 軌跡記錄 (Audit Trail) 優先實作
由於 `ProjectMemoryService` 目前僅用於記錄，不影響核心業務邏輯，建議優先遷移至 Firestore。

*   **目標**: 讓 Agent 的操作 (如 "已完成範疇一計算") 能即時同步到雲端，並在 Dashboard 顯示。
*   **作法**: 修改 `ProjectMemoryService.logActivity`，增加寫入 `companies/{id}/activity_logs` 的邏輯。

### Phase 3: 核心檔案遷移 (Profile Migration)
將 `EnhancedCompanyProfile` 遷移至 Firestore。這是最關鍵的一步，需處理：
*   **資料同步**: 用戶登入後，檢查雲端是否有資料，若無則詢問是否上傳本地資料。
*   **離線支援**: 考慮使用 Firestore 的 `enableIndexedDbPersistence` 實現離線存取。

---

## 3. 安全性規則 (Security Rules)

Firestore 的安全性至關重要，需設定嚴格的規則：

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // 1. 用戶只能讀寫自己的資料
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // 2. 公司資料權限控制
    match /companies/{companyId} {
      // 讀取/寫入權限：必須是該公司的成員 (需在 users 集合中定義 role)
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.companyId == companyId;
        
      // 子集合繼承父層權限
      match /{document=**} {
        allow read, write: if request.auth != null && 
          get(/databases/$(database)/documents/users/$(request.auth.uid)).data.companyId == companyId;
      }
    }
  }
}
```

## 4. 討論議題 (For Discussion)

1.  **多租戶架構 (Multi-tenancy)**: 是否允許一個 User 屬於多個 Company？(目前架構假設一對一)。
2.  **歷史版本控制**: 報告書內容修改是否需要保留歷史版本 (Version History)？Firestore 寫入成本較高，需評估。
3.  **大檔案處理**: 佐證文件 (PDF/Excel) 應存放在 Firebase Storage，Firestore 僅存連結 (URL)。
