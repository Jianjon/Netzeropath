# 常見問題記錄 (Common Issues Log)

## 日期: 2025-12-03

---

## 🔥 問題 #1: ts-node-dev 環境變數快取問題

### 症狀
- 更新 `.env` 檔案後，應用程式仍然使用舊的環境變數值
- 重啟 `npm run dev` 後問題依然存在
- 獨立測試腳本可以正確讀取新的環境變數，但應用程式不行

### 根本原因
`ts-node-dev` 使用 `--respawn` 模式時，可能會快取環境變數。即使檔案改變觸發重啟，環境變數可能不會重新載入。

### 發生情境
在 NetZeroPath TCFD 專案中：
1. 更新 `.env` 中的 `GOOGLE_API_KEY`
2. 重啟伺服器 (`npm run dev`)
3. 應用程式仍然使用舊的 API Key
4. 獨立測試 (`node test-api-key.js`) 可以讀取新的 Key

### 解決方案

#### 方案 A: 暫時硬編碼（測試用）✅ **推薦用於調試**
```typescript
constructor(apiKey?: string) {
    // TEMPORARY: Hardcoded key for testing
    const hardcodedKey = 'YOUR_API_KEY_HERE';
    const validKey = hardcodedKey || apiKey || process.env.GOOGLE_API_KEY;
    // ...
}
```

**優點**: 立即生效，確認問題是環境變數載入
**缺點**: 不適合生產環境，需要記得移除

#### 方案 B: 完全停止並重啟 Node 進程
```bash
# 1. 停止所有 node 進程
pkill -f "ts-node-dev"
pkill -f "node"

# 2. 確認沒有殘留進程
ps aux | grep node

# 3. 重新啟動
npm run dev
```

**優點**: 徹底清除快取
**缺點**: 需要手動操作，較麻煩

#### 方案 C: 修改 package.json 腳本
```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only --clear src/index.ts"
  }
}
```

加入 `--clear` 標誌強制清除快取。

**優點**: 一勞永逸
**缺點**: 可能影響開發體驗（每次都完全重啟）

#### 方案 D: 使用 nodemon 替代 ts-node-dev
```json
{
  "scripts": {
    "dev": "nodemon --exec ts-node src/index.ts"
  }
}
```

**優點**: nodemon 對環境變數變更更敏感
**缺點**: 需要安裝額外依賴

### 預防措施

1. **開發時使用硬編碼測試**
   - 快速驗證 API Key 是否有效
   - 排除環境變數問題

2. **使用環境變數驗證日誌**
   ```typescript
   console.log('[Service] API Key loaded:', process.env.GOOGLE_API_KEY?.substring(0, 20) + '...');
   ```

3. **建立獨立測試腳本**
   ```javascript
   // test-env.js
   require('dotenv').config();
   console.log('Key:', process.env.GOOGLE_API_KEY);
   ```

4. **定期清理 node 進程**
   ```bash
   # 加入到開發流程
   npm run clean && npm run dev
   ```

### 相關資訊
- **影響範圍**: TypeScript 專案使用 ts-node-dev
- **發現日期**: 2025-12-03
- **專案**: NetZeroPath ESG Platform - TCFD Module
- **解決時間**: ~2 小時調試

### 學到的教訓
1. ✅ 環境變數問題很難調試，應該先用獨立腳本驗證
2. ✅ ts-node-dev 的快取行為需要注意
3. ✅ 暫時硬編碼是快速驗證問題的好方法
4. ✅ 應該在開發初期就設置好環境變數載入驗證

---

## 🔥 問題 #2: Google Gemini API Key 驗證問題

### 症狀
- API Key 在 Google AI Studio 中有效
- 獨立測試腳本可以成功調用 API
- 應用程式中持續收到 "API key expired" 錯誤

### 根本原因
**不是 API Key 本身的問題**，而是：
1. 環境變數載入問題（見問題 #1）
2. 可能使用了錯誤的模型名稱（某些模型需要特殊權限）

### 測試方法
建立獨立測試腳本驗證 API Key：

```javascript
// test-api-key.js
const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = 'YOUR_API_KEY';
const genAI = new GoogleGenerativeAI(apiKey);

async function testKey() {
  const models = [
    'gemini-2.0-flash-exp',
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-pro'
  ];
  
  for (const modelName of models) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent('Say hello');
      const response = await result.response;
      console.log(`✅ ${modelName}: SUCCESS`);
      console.log('Response:', response.text());
      break;
    } catch (error) {
      console.log(`❌ ${modelName}: ${error.message}`);
    }
  }
}

testKey();
```

### 可用的 Gemini 模型（2025-12-03）
- ✅ `gemini-2.0-flash-exp` - 最新實驗性模型
- ✅ `gemini-1.5-flash` - 標準快速模型
- ✅ `gemini-1.5-pro` - 標準進階模型  
- ✅ `gemini-pro` - 舊版模型
- ❌ `gemini-exp-1206` - 可能需要特殊權限
- ❌ `gemini-2.0-flash-thinking-exp` - 可能需要特殊權限

### 解決方案
1. 使用獨立腳本驗證 API Key 有效性
2. 確認使用的模型名稱正確
3. 檢查環境變數是否正確載入
4. 如果都正常，暫時硬編碼測試

---

## 📝 開發最佳實踐

### 1. 環境變數管理
```typescript
// ✅ 好的做法：加入驗證日誌
constructor() {
    const key = process.env.API_KEY;
    console.log('[Service] Key loaded:', key ? `${key.substring(0, 10)}...` : 'MISSING');
    if (!key) throw new Error('API Key missing');
}

// ❌ 不好的做法：靜默失敗
constructor() {
    this.key = process.env.API_KEY || 'default';
}
```

### 2. API Key 測試
```bash
# 總是先用獨立腳本測試
node test-api-key.js

# 確認後再整合到應用
npm run dev
```

### 3. 調試流程
1. **隔離問題**: 獨立測試 vs 應用測試
2. **加入日誌**: 關鍵點輸出狀態
3. **逐步排除**: 從最簡單的開始
4. **記錄問題**: 寫入此文件供未來參考

---

## 🎯 快速檢查清單

遇到 API/環境變數問題時：

- [ ] 檢查 `.env` 檔案內容是否正確
- [ ] 用獨立腳本測試環境變數載入
- [ ] 用獨立腳本測試 API Key 有效性
- [ ] 檢查應用程式日誌中的 Key 資訊
- [ ] 嘗試硬編碼 Key 測試
- [ ] 完全停止並重啟 Node 進程
- [ ] 檢查是否有多個 Node 進程在運行

---

## 📚 參考資源

- [ts-node-dev GitHub](https://github.com/wclr/ts-node-dev)
- [dotenv 文件](https://github.com/motdotla/dotenv)
- [Google Generative AI SDK](https://github.com/google/generative-ai-js)
- [Gemini API 文件](https://ai.google.dev/docs)

---

**維護者**: Antigravity AI Assistant  
**最後更新**: 2025-12-03  
**專案**: NetZeroPath ESG Platform
