# AI 教學模組 Phase 1 - 部署指南

## 🚀 快速部署步驟

### 1. 資料庫 Migration

首先需要在 Supabase 中執行資料庫 migration：

```bash
# 方法 1: 使用 Supabase CLI (推薦)
cd /Users/jon/Desktop/Antigravity開發/IFRSrepotAgent/extracted_content
supabase db push

# 方法 2: 手動執行 SQL
# 1. 登入 Supabase Dashboard: https://supabase.com/dashboard
# 2. 選擇您的專案
# 3. 進入 SQL Editor
# 4. 複製貼上 supabase/migrations/20250126_ai_learning_schema.sql 的內容
# 5. 執行 SQL
```

### 2. 驗證資料表建立

在 Supabase Dashboard 中確認以下資料表已建立：

- ✅ `learning_setups`
- ✅ `learning_curriculums`
- ✅ `learning_progress`
- ✅ `company_feedbacks`

### 3. 檢查 RLS 政策

確認每個資料表都啟用了 Row Level Security：

```sql
-- 在 SQL Editor 中執行
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename LIKE 'learning_%' OR tablename = 'company_feedbacks';
```

所有資料表的 `rowsecurity` 應該都是 `true`。

### 4. 測試資料庫連線

確認環境變數已設定：

```bash
# 檢查 .env.local 或 .env
cat .env.local | grep SUPABASE
```

應該要有：
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 5. 重啟開發伺服器

```bash
# 停止現有的 npm run dev (Ctrl+C)
# 重新啟動
npm run dev
```

## 🧪 功能測試

### 測試流程 1: 完整學習旅程

1. **開啟 AI 教學模組**
   - 導航到 AI Learning 頁面
   - 應該看到 LearningSetupWizard

2. **完成設定精靈**
   - 步驟 1: 選擇「手動選擇背景」
   - 步驟 2: 選擇產業、公司規模、職位、知識程度
   - 步驟 3: 選擇學習領域、目標、時間
   - 步驟 4: 勾選企業現況與挑戰
   - 點擊「生成專屬課綱」

3. **查看生成的課綱**
   - 等待 AI 生成課綱 (10-20 秒)
   - 確認課綱顯示模組與單元
   - 測試模組展開/收合
   - 點擊「開始學習」

4. **學習介面測試**
   - 確認側邊欄顯示完整課綱
   - 確認當前單元被高亮
   - 閱讀教學內容
   - 回答問題
   - 如果有回饋欄位，填寫回饋
   - 提交答案

5. **進度追蹤**
   - 確認側邊欄顯示 ✅ (已完成)
   - 確認進度條更新
   - 確認下一單元載入

### 測試流程 2: 資料庫驗證

在 Supabase Dashboard 中檢查：

1. **learning_setups 表**
   ```sql
   SELECT * FROM learning_setups ORDER BY created_at DESC LIMIT 1;
   ```
   應該看到剛才填寫的設定資料

2. **learning_curriculums 表**
   ```sql
   SELECT id, title, total_units, estimated_hours 
   FROM learning_curriculums 
   ORDER BY created_at DESC LIMIT 1;
   ```
   應該看到 AI 生成的課綱

3. **learning_progress 表**
   ```sql
   SELECT * FROM learning_progress ORDER BY updated_at DESC LIMIT 1;
   ```
   應該看到進度記錄，completed_units 陣列應該包含已完成的單元 ID

4. **company_feedbacks 表**
   ```sql
   SELECT * FROM company_feedbacks ORDER BY collected_at DESC LIMIT 5;
   ```
   如果有填寫回饋，應該看到回饋記錄

## 🐛 常見問題排查

### 問題 1: 資料庫連線失敗

**症狀**: Console 顯示 "Failed to save learning setup"

**解決方案**:
1. 檢查 Supabase URL 和 Key 是否正確
2. 確認 RLS 政策已正確設定
3. 檢查使用者是否已登入 (auth.uid() 必須存在)

### 問題 2: AI 課綱生成失敗

**症狀**: Loading 一直轉圈或顯示錯誤

**解決方案**:
1. 檢查 Google API Key 是否有效
2. 確認 API Key 有足夠的配額
3. 查看 Console 錯誤訊息
4. 檢查 CurriculumArchitect.ts 的 prompt 是否正確

### 問題 3: 側邊欄不顯示

**症狀**: 學習介面沒有側邊欄

**解決方案**:
1. 確認 curriculum 物件已正確傳遞
2. 檢查 CSS 是否正確載入
3. 查看 Console 是否有 React 錯誤

### 問題 4: 進度不更新

**症狀**: 完成單元後進度條沒有變化

**解決方案**:
1. 檢查 learning_progress 表的更新權限
2. 確認 updateProgress() 方法被正確呼叫
3. 查看 Network tab 確認 API 請求成功

## 📝 部署檢查清單

部署前確認：

- [ ] 資料庫 migration 已執行
- [ ] 所有資料表已建立
- [ ] RLS 政策已啟用
- [ ] 環境變數已設定
- [ ] 開發伺服器已重啟
- [ ] 完整學習流程測試通過
- [ ] 資料庫記錄正確儲存
- [ ] 側邊欄導航正常運作
- [ ] 進度追蹤功能正常
- [ ] 回饋收集功能正常

## 🎯 下一步

Phase 1 部署完成後，可以開始規劃：

1. **Phase 2: RAG 知識庫**
   - 選擇向量資料庫 (Supabase Vector 或 Pinecone)
   - 收集 PDF 文件
   - 實作 RAG Service

2. **Phase 3: 深度課程開發**
   - 開發第一個完整課程 (碳盤查 24 單元)
   - 建立案例庫
   - 製作 Excel 工具模板

3. **UI/UX 優化**
   - 加入 Toast 通知
   - 改善載入動畫
   - 行動裝置優化

---

**部署日期**: 2025-11-26  
**版本**: Phase 1 v1.0  
**狀態**: 準備部署
