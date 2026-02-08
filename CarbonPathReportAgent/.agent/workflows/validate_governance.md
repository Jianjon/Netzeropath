---
description: 驗證治理內容完整性
---

# 治理內容驗證工具

此 workflow 執行 `validate_governance_content` 工具，檢查治理架構內容是否符合 TCFD 要求。

## 使用時機

- 完成治理架構填寫後
- 想確認內容是否符合 TCFD 披露要求
- 需要改進建議

## 執行步驟

// turbo
1. 執行驗證工具
   - 工具名稱：`validate_governance_content`
   - 輸入參數：
     - `boardOversight`: 董事會監督描述
     - `managementRole`: 管理層角色描述
     - `governanceProcesses`: 治理流程描述
   - 輸出：驗證結果與改進建議

## 驗證標準

### 必填項目
- ✅ 董事會監督描述（至少 20 字）
- ✅ 管理層角色描述（至少 20 字）
- ✅ 治理流程描述（至少 20 字）

### 建議項目
- 💡 明確說明負責氣候議題的委員會名稱
- 💡 說明董事會審閱氣候議題的頻率
- 💡 說明管理層向董事會報告的機制

## 預期結果

### 成功（所有必填項目完整）
```json
{
  "success": true,
  "message": "✅ 治理資訊完整且詳盡，完全符合 TCFD 要求！"
}
```

### 部分完整（缺少建議項目）
```json
{
  "success": true,
  "message": "✅ 治理資訊完整，符合 TCFD 基本要求。\n\n💡 改進建議：\n  • 建議明確說明負責氣候議題的委員會名稱\n  • 建議說明董事會審閱氣候議題的頻率"
}
```

### 失敗（缺少必填項目）
```json
{
  "success": false,
  "message": "❌ 缺少以下必填項目：\n  • 董事會監督描述（需至少 20 字）\n  • 管理層角色描述（需至少 20 字）"
}
```

## 使用範例

```bash
# 在 UI 中點擊「驗證完整性」按鈕
# 或在 workflow 中執行
node -e "
const { executeTool } = require('./services/toolExecutor');
const result = await executeTool('metrics', 'validate_governance_content', {
  boardOversight: '董事會每季審閱...',
  managementRole: '永續長負責...',
  governanceProcesses: '風險委員會...'
});
console.log(result.message);
"
```

## 注意事項

- 驗證通過不代表內容品質完美，僅表示符合最低要求
- 建議在提交報告前請專業人士審閱
- 可多次執行驗證，直到所有建議項目都滿足
