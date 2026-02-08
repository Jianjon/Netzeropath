---
description: 建議減排目標
---

# 減排目標建議工具

此 workflow 執行 `suggest_emission_target` 工具，基於科學基礎目標倡議（SBTi）方法論建議減排目標。

## 使用時機

- 完成排放量盤查或估算後
- 需要設定符合科學基礎的減排目標
- 準備 TCFD 指標與目標章節

## 執行步驟

// turbo
1. 執行減排目標建議工具
   - 工具名稱：`suggest_emission_target`
   - 輸入參數：
     - `metrics`: 排放量數據（Scope 1/2/3）
     - `baselineYear`: 基準年（預設：2024）
     - `targetYear`: 目標年（預設：2030）
     - `pathway`: 氣候路徑（'1.5C' 或 '2C'，預設：'1.5C'）
   - 輸出：科學基礎減排目標

## SBTi 方法論

### 1.5°C 路徑（推薦）
- **年均減排率**：4.2%
- **2030 年減排幅度**：約 42%（相較基準年）
- **符合**：將全球升溫控制在 1.5°C 的科學路徑

### 2°C 路徑
- **年均減排率**：2.5%
- **2030 年減排幅度**：約 25%（相較基準年）
- **符合**：將全球升溫控制在 2°C 的科學路徑

## 預期結果

```json
{
  "metrics": {
    "scope1": 16500,
    "scope2": 49500,
    "scope3": 16500,
    "targets": [
      {
        "description": "Scope 1+2 排放量減少 42%（相較 2024 年基準）",
        "targetYear": 2030,
        "reductionPercentage": 42,
        "baseline": 66000,
        "baselineYear": 2024,
        "pathway": "1.5C",
        "targetEmissions": 38280,
        "alignedWith": "SBTi (Science Based Targets initiative)"
      }
    ]
  },
  "message": "已根據 SBTi 1.5C 路徑產生減排目標：\n\n📊 基準年 (2024): 66,000 tCO2e\n🎯 目標年 (2030): 38,280 tCO2e\n📉 減排幅度: 42%\n📈 年均減排率: 4.2%\n\n此目標符合將全球升溫控制在 1.5C 的科學路徑。"
}
```

## 目標設定最佳實踐

### 1. 選擇適當的路徑
- **1.5°C 路徑**：更具雄心，符合巴黎協定最嚴格目標
- **2°C 路徑**：較為寬鬆，但仍符合科學基礎

### 2. 設定範圍
- **必須包含**：Scope 1 + Scope 2
- **建議包含**：Scope 3（如佔總排放量 40% 以上）

### 3. 時間框架
- **短期目標**：5-10 年（如 2030）
- **長期目標**：2050 淨零排放

### 4. 目標類型
- **絕對目標**：減少絕對排放量（推薦）
- **強度目標**：減少單位營收/產出的排放量

## 使用範例

### 範例 1：1.5°C 路徑（推薦）
```javascript
await onToolCall('suggest_emission_target', {
  metrics: { scope1: 16500, scope2: 49500 },
  baselineYear: 2024,
  targetYear: 2030,
  pathway: '1.5C'
});
// 結果：42% 減排目標
```

### 範例 2：2°C 路徑
```javascript
await onToolCall('suggest_emission_target', {
  metrics: { scope1: 16500, scope2: 49500 },
  baselineYear: 2024,
  targetYear: 2030,
  pathway: '2C'
});
// 結果：25% 減排目標
```

### 範例 3：長期淨零目標
```javascript
await onToolCall('suggest_emission_target', {
  metrics: { scope1: 16500, scope2: 49500 },
  baselineYear: 2024,
  targetYear: 2050,
  pathway: '1.5C'
});
// 結果：100% 減排目標（淨零）
```

## TCFD 披露要求

根據 TCFD 建議，組織應描述：
- ✅ 減排目標的具體內容
- ✅ 目標適用的時間範圍
- ✅ 衡量進度情況的基準年份
- ✅ 評估目標進展情況的重要績效指標
- ✅ 目標是否符合科學基礎（如 SBTi）

## 注意事項

- SBTi 目標應每 5 年重新評估一次
- 建議同時設定短期（2030）和長期（2050）目標
- 目標設定後應定期追蹤進度並公開披露
- 可搭配 `link_target_to_compensation` 工具將目標與薪酬掛鉤
