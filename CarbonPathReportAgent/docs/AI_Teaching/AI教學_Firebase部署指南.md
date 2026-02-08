# Firebase 部署指南 - AI 教學模組

## 🚀 快速部署步驟

### 前置條件

確認您已經：
- ✅ 安裝 Firebase CLI: `npm install -g firebase-tools`
- ✅ 登入 Firebase: `firebase login`
- ✅ 初始化 Firebase 專案: `firebase init`

### 步驟 1: 部署 Firestore Security Rules

```bash
cd /Users/jon/Desktop/Antigravity開發/IFRSrepotAgent/extracted_content
firebase deploy --only firestore:rules
```

**預期輸出**:
```
✔ Deploy complete!
```

### 步驟 2: 部署 Firestore Indexes

```bash
firebase deploy --only firestore:indexes
```

**注意**: 索引建立可能需要幾分鐘時間

### 步驟 3: 驗證部署

1. 開啟 [Firebase Console](https://console.firebase.google.com/)
2. 選擇您的專案
3. 進入 **Firestore Database**
4. 檢查 **Rules** 標籤
5. 檢查 **Indexes** 標籤

---

## 📊 Firestore Collections 結構

### 1. learning_setups
儲存用戶的學習設定與背景資訊

**範例文件**:
```json
{
  "userId": "user123",
  "industry": "半導體製造",
  "companySize": "medium",
  "role": "永續經理",
  "knowledgeLevel": {
    "esg": "intermediate",
    "carbon": "beginner",
    "reporting": "intermediate"
  },
  "learningPreferences": {
    "focusAreas": ["碳盤查與碳足跡", "SBTi 科學基礎減量目標"],
    "learningGoals": ["了解基礎概念", "掌握實務操作"],
    "timeCommitment": "30min"
  },
  "companyContext": {
    "hasESGReport": true,
    "hasCarbonInventory": false,
    "hasNetZeroTarget": false,
    "mainChallenges": ["不知從何開始碳盤查", "Scope 3 數據收集困難"]
  },
  "createdAt": "2025-11-26T14:30:00Z",
  "updatedAt": "2025-11-26T14:30:00Z"
}
```

### 2. learning_curriculums
儲存 AI 生成的課綱

**範例文件**:
```json
{
  "setupId": "setup123",
  "userId": "user123",
  "title": "半導體製造業碳管理實務",
  "description": "針對半導體產業的碳盤查與減量課程",
  "totalUnits": 12,
  "estimatedHours": 6,
  "curriculum": {
    "modules": [
      {
        "moduleId": "M1",
        "moduleName": "碳盤查基礎",
        "units": [...]
      }
    ]
  },
  "createdAt": "2025-11-26T14:35:00Z"
}
```

### 3. learning_progress
追蹤用戶學習進度

**範例文件**:
```json
{
  "userId": "user123",
  "curriculumId": "curriculum123",
  "completedUnits": ["U1", "U2", "U3"],
  "currentUnitId": "U4",
  "tags": ["carbon_inventory", "scope_1"],
  "totalTimeMinutes": 90,
  "correctRate": 0.85,
  "updatedAt": "2025-11-26T15:00:00Z"
}
```

### 4. company_feedbacks
收集企業回饋

**範例文件**:
```json
{
  "userId": "user123",
  "industry": "半導體製造",
  "feedbackType": "pain_points",
  "fieldName": "carbon_inventory_challenges",
  "content": "我們公司目前面臨的碳盤查挑戰是：1. 製程氣體的排放係數不確定 2. 供應商不願意提供數據",
  "unitId": "U3",
  "questionId": "Q3_1",
  "collectedAt": "2025-11-26T14:50:00Z"
}
```

---

## 🔒 Security Rules 說明

### 核心原則
- ✅ 用戶只能存取自己的資料
- ✅ 所有操作都需要驗證 (Firebase Auth)
- ✅ 使用 `userId` 欄位進行權限控制

### Helper Functions
```javascript
function isAuthenticated() {
  return request.auth != null;
}

function isOwner(userId) {
  return request.auth.uid == userId;
}
```

### 權限設定
- **learning_setups**: 完整 CRUD (用戶自己的資料)
- **learning_curriculums**: 完整 CRUD (用戶自己的資料)
- **learning_progress**: 完整 CRUD (用戶自己的資料)
- **company_feedbacks**: 只能新增與讀取 (不可修改或刪除)

---

## 📈 Indexes 說明

### 為什麼需要 Indexes？
Firestore 對於複合查詢（多個 where 條件或 where + orderBy）需要建立索引。

### 已建立的 Indexes

1. **learning_setups**
   - `userId` (ASC) + `createdAt` (DESC)
   - 用途：查詢用戶的設定，按建立時間排序

2. **learning_curriculums**
   - `userId` (ASC) + `setupId` (ASC)
   - 用途：根據設定 ID 查詢課綱

3. **learning_progress**
   - `userId` (ASC) + `curriculumId` (ASC)
   - 用途：查詢特定課綱的進度

4. **company_feedbacks** (兩個索引)
   - `userId` (ASC) + `collectedAt` (DESC)
   - `feedbackType` (ASC) + `collectedAt` (DESC)
   - 用途：查詢用戶回饋、按類型分析回饋

---

## 🧪 測試部署

### 1. 測試 Security Rules

在 Firebase Console 的 **Rules Playground** 中測試：

```javascript
// 測試讀取自己的設定 (應該允許)
match /learning_setups/setup123
allow read: if request.auth.uid == "user123"

// 測試讀取別人的設定 (應該拒絕)
match /learning_setups/setup456
allow read: if request.auth.uid == "user123"
```

### 2. 測試資料寫入

在您的應用中測試：

```typescript
import { learningService } from './services/database/learningService';

// 測試儲存設定
const setupId = await learningService.saveLearningSetup({
  industry: '半導體製造',
  companySize: 'medium',
  role: '永續經理',
  knowledgeLevel: {
    esg: 'intermediate',
    carbon: 'beginner',
    reporting: 'intermediate'
  },
  learningPreferences: {
    focusAreas: ['碳盤查與碳足跡'],
    learningGoals: ['了解基礎概念'],
    timeCommitment: '30min'
  },
  companyContext: {
    hasESGReport: false,
    hasCarbonInventory: false,
    hasNetZeroTarget: false,
    mainChallenges: ['不知從何開始']
  }
});

console.log('Setup ID:', setupId);
```

### 3. 驗證 Indexes

在 Firebase Console 檢查索引狀態：
- ✅ **綠色勾勾**: 索引已建立完成
- 🔄 **建立中**: 等待幾分鐘
- ❌ **錯誤**: 檢查 indexes.json 格式

---

## 🔧 常見問題

### Q1: 索引建立失敗
**解決方案**:
1. 檢查 `firestore.indexes.json` 格式是否正確
2. 確認欄位名稱與實際資料一致
3. 重新部署: `firebase deploy --only firestore:indexes`

### Q2: Security Rules 拒絕存取
**解決方案**:
1. 確認用戶已登入 Firebase Auth
2. 檢查文件中的 `userId` 欄位是否正確
3. 在 Firebase Console 的 Rules Playground 測試

### Q3: 查詢速度慢
**解決方案**:
1. 檢查是否有缺少的索引
2. Firebase Console 會提示需要建立的索引
3. 將提示的索引加入 `firestore.indexes.json`

### Q4: 資料未同步
**解決方案**:
1. 檢查網路連線
2. Firestore 支援離線模式，資料會在連線後同步
3. 使用 `.onSnapshot()` 監聽即時更新

---

## 📝 部署檢查清單

部署前確認：
- [ ] Firebase CLI 已安裝並登入
- [ ] `firestore.rules` 檔案存在
- [ ] `firestore.indexes.json` 檔案存在
- [ ] `learningService.ts` 已更新為 Firebase 版本

部署後驗證：
- [ ] Security Rules 已部署
- [ ] Indexes 已建立完成
- [ ] 測試資料寫入成功
- [ ] 測試資料讀取成功
- [ ] 測試權限控制正確

---

## 🎯 與 Supabase 的差異

| 功能 | Supabase (PostgreSQL) | Firebase (Firestore) |
|------|----------------------|---------------------|
| 資料結構 | 關聯式資料表 | NoSQL 文件集合 |
| 查詢語法 | SQL | SDK 方法 |
| 外鍵 | 支援 | 不支援（使用參考） |
| 唯一約束 | 支援 | 需在應用層實作 |
| 即時更新 | Realtime Subscriptions | onSnapshot() |
| 離線支援 | 有限 | 原生支援 |
| 索引 | 自動建立 | 需手動定義 |
| Security | RLS (Row Level Security) | Security Rules |

---

**部署版本**: 1.0  
**最後更新**: 2025-11-26  
**狀態**: ✅ 準備部署
