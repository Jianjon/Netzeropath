# CarbonPath 永續揭露平台 - 完整架構文件

> **設計理念**: 以「完成範圍報告書」為核心，透過多階段流程與專門 AI Agent 協作，協助企業完成各類永續揭露要求。

---

## 🏗️ 平台架構總覽

### 核心設計原則
1. **模組化設計**: 每個模組獨立運作，但共享公司基礎資料
2.本文檔詳細描述 **NetZeroPath** 平台的技術架構、模組劃分以及 AI Agent 的協作模式。負責引導與內容生成
3. **報告導向**: 所有模組以產出完整、合規的報告書為最終目標
4. **漸進式完成**: 模組間存在邏輯依賴關係，引導用戶循序漸進

### 使用者體驗層 (UX Layer) - Workiva Inspired
> **設計目標**: 結合 Workiva 的「清晰簡潔」與 NetZeroPath 的「深度執行力」。

1.  **三階段視圖 (The "Power of 3" View)**:
    *   在進入詳細的 7 步驟之前，先展示高層次的 3 階段循環，降低認知負擔。
    *   **通用模式**: 數據與識別 (Identify) -> 分析與策略 (Analyze) -> 報告與揭露 (Report)。

2.  **查證就緒指數 (Audit Readiness)**:
    *   量化用戶的合規準備程度，提供明確的目標感。
    *   當完成佐證文件上傳、數據源標記後，指數上升。

3.  **Agent 擬人化引導**:
    *   使用 Agent Avatar (頭像) 代表功能模組，強化「AI 團隊」的服務感。
    *   標題採用「行動 + 價值」格式 (例如：「建立排放基線」而非僅「範疇一」)。

---

## 📦 六大核心模組

### **模組 0: 專案管理 (Project Nexus)**
**目標**: 建立與管理公司的基礎資料檔案，作為所有模組的資料來源

#### 階段流程
1. **公司基本資料建立**
   - 公司名稱、產業分類 (SASB)、營收級距
   - 營運地區、員工數、組織架構
   
2. **業務資訊收集**
   - 產品線/服務項目
   - 價值鏈階段 (上游/直接營運/下游)
   - 主要供應商與客戶類型

3. **永續現況盤點**
   - 現有 ESG 報告書/認證
   - 溫室氣體盤查狀況
   - 永續目標與承諾

#### 負責 Agent
- **AIWebsiteAnalyzer**: 自動分析官網與上傳文件，提取企業資訊
- **ProfileManager**: 管理公司檔案的 CRUD 操作與版本控制

#### 輸出成果
- 結構化的公司檔案 (JSON)
- 自動填入各模組的初始資料

#### 核心數據模型 (CoreDataModel)
> **目的**: 支援 GRI/SASB/TCFD 跨準則揭露的基礎數據中台。
- **組織資訊**: 營收、資本額、總部位置 (供 GRI 2-1, 201 使用)
- **人力資源**: 員工總數 (按性別/地區/合約)、新進/離職數 (供 GRI 2-7, 401, 403, 404, 405 使用)
- **營運據點**: 廠區列表、經緯度、面積 (供 GRI 303, 304, 413 使用)
- **價值鏈**: 主要供應商與客戶名單 (供 GRI 2-6, 204, 308, 414 使用)

#### 專案記憶與時間軸 (Project Memory & Timeline) [NEW]
> **目的**: 提升跨模組資訊的可讀性與連貫性，自動記錄關鍵活動，打造「企業永續履歷」。

**1. 核心組件**:
- **ProjectMemory Service**: 
    - 集中式資料存儲，記錄所有模組的關鍵產出 (Key Outputs)。
    - 支援跨模組查詢 (e.g., TCFD 模組可查詢碳管理模組的盤查結果)。
- **Activity Log (活動日誌)**:
    - 自動記錄用戶操作與 Agent 產出 (e.g., "完成範疇一盤查", "識別 5 項氣候風險")。
    - 支援標籤系統 (Tags) 與重要性分級。
- **Project Timeline (動態時間軸)**:
    - UI 元件，以時間序呈現企業的永續旅程。
    - 整合 `lucide-react` 圖示，提供直觀的視覺反饋。
- **Module Summaries (模組摘要)**:
    - 在專案首頁 (Dashboard) 顯示各模組的即時狀態。
    - 包含：碳排總量、ESG 報告進度、TCFD 高風險項目數、AI 學習等級。

**2. 數據流向**:
```mermaid
graph LR
    A[碳管理模組] -->|Log Activity| M(Project Memory)
    B[TCFD 模組] -->|Log Activity| M
    C[ESG 報告模組] -->|Log Activity| M
    M -->|Render| D[Project Timeline]
    M -->|Render| E[Summary Cards]
```

---

### **模組 1: 碳管理 (Carbon Management)**
**前置條件**: 需先完成模組 0 的公司基本資料設定
**目標**: 完成組織型與產品型碳管理的完整循環，從盤查到中和

> **核心基礎**: 大部分進階模組 (如減量、中和) 皆需先完成「碳盤查」方可解鎖。

#### 子模組 1.1: 碳盤查 (Carbon Inventory)
**標準選擇**: ISO 14064-1:2018 或 GHG Protocol Corporate Standard

> **雙軌制設計**: 用戶需在專案開始時選擇盤查標準，兩者在範疇三的處理方式有顯著差異。

##### 子模組 1.1.1: 範疇一 & 二盤查
**適用標準**: ISO 14064-1 或 GHG Protocol (兩者差異不大，共用流程)

**階段流程**:
1. **組織邊界設定**
   - 營運控制法 / 財務控制法 / 股權比例法
   - 報告期間與基準年設定
   
2. **範疇一排放源鑑別與量化**
   - 固定燃燒源 (鍋爐、加熱爐)
   - 移動燃燒源 (公務車、堆高機)
   - 製程排放 (化學反應)
   - 逸散排放 (冷媒洩漏)
   
3. **範疇二排放源鑑別與量化**
   - 外購電力 (市場基礎法 vs 地點基礎法)
   - 外購蒸汽、熱能、冷能
   
4. **排放強度計算**
   - tCO2e / 營收
   - tCO2e / 員工數
   - tCO2e / 產量

**負責 Agent**: `InventoryAgent`, `EmissionCalculator`

**輸出成果**: 範疇一 & 二盤查報告

---

##### 子模組 1.1.2: 範疇三盤查 (ISO 14064-1 路徑) 🚧 制作中
**適用標準**: ISO 14064-1:2018

**核心特色**:
- ✅ **重大性評估**: 必須進行，可排除非重大類別
- ✅ **類別數量**: 3-6 個類別 (彈性選擇)
- ✅ **排除說明**: 需文件化排除理由

**階段流程**:
1. **重大性評估**
   - 評估方法: 影響程度 × 數據可得性
   - 評估矩陣繪製
   - 納入/排除決策
   
2. **類別篩選** (選擇 3-6 個)
   - 上游類別 (採購、資本財、能源相關)
   - 下游類別 (運輸、使用、廢棄)
   - 其他類別 (員工通勤、商務旅行)
   
3. **納入類別量化**
   - 活動數據收集
   - 排放係數選擇
   - 排放量計算
   
4. **排除類別說明**
   - 排除理由文件化
   - 未來納入計畫

**負責 Agent**: `Scope3Agent_ISO`, `MaterialityAssessor`

**輸出成果**: 範疇三盤查報告 (ISO 14064-1 格式)

---

##### 子模組 1.1.3: 範疇三盤查 (GHG Protocol 路徑) 🚧 制作中
**適用標準**: GHG Protocol Scope 3 Standard

**核心特色**:
- ✅ **15 個類別全部完成**: 不允許排除
- ✅ **詳細計算指引**: 每個類別都有專門工具
- ✅ **數據品質分級**: Tier 1/2/3

**階段流程**:
1. **15 個類別逐一量化**
   - 類別 1: 採購商品與服務
   - 類別 2: 資本財
   - 類別 3: 燃料與能源相關活動
   - 類別 4: 上游運輸與配送
   - 類別 5: 營運產生的廢棄物
   - 類別 6: 商務旅行
   - 類別 7: 員工通勤
   - 類別 8: 上游租賃資產
   - 類別 9: 下游運輸與配送
   - 類別 10: 售出產品加工
   - 類別 11: 售出產品使用
   - 類別 12: 售出產品最終處理
   - 類別 13: 下游租賃資產
   - 類別 14: 加盟
   - 類別 15: 投資
   
2. **數據品質評估**
   - Tier 1: 供應商特定數據
   - Tier 2: 次級數據 (產業平均)
   - Tier 3: 支出基礎估算
   
3. **熱點分析**
   - 識別高排放類別
   - 減量機會評估

**負責 Agent**: `Scope3Agent_GHG`, `DataQualityAssessor`

**輸出成果**: 範疇三盤查報告 (GHG Protocol 格式)

---

##### 子模組 1.1.4: 第三方查證 (僅 ISO 14064-1) 🚧 制作中
**適用標準**: ISO 14064-3:2019

**前置條件**: 必須選擇 ISO 14064-1 路徑

**階段流程**:
1. **查證準備**
   - 證據文件整理
   - 數據追溯性建立
   - 內部查核
   
2. **查證執行**
   - 查證範圍確認 (Scope 1, 2, 3)
   - 查證等級選擇 (合理保證 vs 有限保證)
   - 查證機構執行查證
   
3. **查證報告取得**
   - 查證聲明書
   - 不符合項改善
   - 查證意見回應

**負責 Agent**: `VerificationPrep`, `ComplianceChecker`

**輸出成果**: 第三方查證聲明書

**備註**: 此為所有碳管理模組的前置條件。

---

#### 子模組 1.2: 產品碳足跡 (Carbon Footprint)
**標準**: ISO 14067:2018

##### 階段流程
1. **生命週期盤查 (LCI)**
   - 原料取得階段
   - 製造生產階段
   - 配送銷售階段
   - 使用與廢棄階段 (若適用)

2. **衝擊評估 (LCIA)**
   - 碳足跡計算
   - 熱點分析

3. **減量方案規劃**
   - 減量潛力評估
   - 成本效益分析

##### 負責 Agent
- **ProductLCAAgent**: 引導生命週期評估流程
- **HotspotAnalyzer**: 識別碳排放熱點
- **ReductionPlanner**: 建議減量方案

##### 輸出成果
- ISO 14067 產品碳足跡報告書
- 碳足跡標籤申請文件

---

#### 子模組 1.c: SBTi 科學基礎減量目標

##### 階段流程
1. **基準年設定**
   - 選擇基準年 (建議近 3 年內)
   - 確認基準年排放數據完整性

2. **目標設定方法選擇**
   - 絕對減量法 (Absolute Contraction)
   - 部門脫碳法 (SDA)
   - 經濟強度法 / 實體強度法

3. **野心等級選擇**
   - 1.5°C 路徑 (Scope 1+2: 4.2%/年)
   - 遠低於 2°C 路徑
   - Net-Zero 目標 (2050)

4. **目標計算與驗證**
   - Scope 1+2 目標計算
   - Scope 3 目標計算 (若 >40% 總排放)
   - SBTi 提交文件準備

##### 負責 Agent
- **SBTiArchitect**: 引導目標設定流程
- **TargetCalculator**: 計算符合 SBTi 的減量目標
- **ValidationPrep**: 準備 SBTi 驗證文件

##### 輸出成果
- SBTi 目標承諾書
- 目標驗證提交文件
- 年度進度追蹤儀表板

---

#### 子模組 1.d: 碳減量 (ISO 14064-2) & 減碳方法學

##### 階段流程
1. **減量專案規劃**
   - 專案邊界設定
   - 基線情境設定
   - 額外性證明

2. **方法學選擇**
   - 適用方法學篩選 (CDM/VCS/Gold Standard)
   - 監測計畫設計

3. **減量量化**
   - 實際減量計算
   - 不確定性評估

4. **查證與註冊**
   - 減量查證報告
   - 碳權註冊申請

##### 負責 Agent
- **ProjectDesigner**: 設計減量專案
- **MethodologyMatcher**: 匹配適用方法學
- **CreditCalculator**: 計算可註冊碳權量

##### 輸出成果
- ISO 14064-2 減量專案報告書
- 碳權註冊文件 (PDD)

---

#### 子模組 1.e: 碳中和 (ISO 14068)

##### 階段流程
1. **碳中和承諾**
   - 宣告範疇 (組織/產品/活動)
   - 目標年設定

2. **減量優先**
   - 減量計畫執行
   - 減量績效證明

3. **剩餘排放抵換**
   - 高品質碳權選擇 (VCS/Gold Standard)
   - 碳權註銷證明

4. **碳中和宣告**
   - 第三方查證
   - 碳中和聲明書

##### 負責 Agent
- **NeutralityPlanner**: 規劃碳中和路徑
- **OffsetAdvisor**: 建議碳權抵換策略
- **DeclarationGenerator**: 生成碳中和宣告

##### 輸出成果
- ISO 14068-1 碳中和聲明書
- 碳權註銷證明文件

---

#### 子模組 1.f: 碳費申報

##### 階段流程
1. **應繳對象判定**
   - 排放量門檻確認
   - 行業別判定

2. **碳費計算**
   - 應繳排放量計算
   - 費率適用判定
   - 優惠減免評估

3. **申報文件準備**
   - 排放數據彙整
   - 佐證文件準備

4. **繳費與追蹤**
   - 繳費證明
   - 年度追蹤

##### 負責 Agent
- **CarbonFeeCalculator**: 計算應繳碳費
- **ComplianceChecker**: 檢查合規性
- **FilingAssistant**: 協助申報流程

##### 輸出成果
- 碳費申報表
- 繳費證明文件

---

#### 子模組 1.g: CBAM (碳邊境調整機制)

##### 階段流程
1. **適用性評估**
   - 產品類別判定 (鋼鐵/水泥/鋁/肥料/電力/氫)
   - 出口歐盟數量確認

2. **內含碳排放計算**
   - 直接排放 (製程)
   - 間接排放 (電力)
   - 前驅物排放

3. **CBAM 報告編製**
   - 排放數據彙整
   - 查證要求符合

4. **憑證購買規劃**
   - 應購憑證量計算
   - 成本影響評估

##### 負責 Agent
- **CBAMEligibilityChecker**: 判定適用性
- **EmbeddedEmissionCalculator**: 計算內含碳排
- **CertificatePlanner**: 規劃憑證購買

##### 輸出成果
- CBAM 季度報告
- 內含碳排放計算書

---

### **模組 2: ESG 報告書 (ESG Report)**
**目標**: 完成符合 GRI 標準的完整 ESG 永續報告書

#### 階段流程

##### 階段 1: 重大議題鑑別 (Materiality Assessment)
1. **利害關係人識別**
   - 內部利害關係人 (員工/股東/管理層)
   - 外部利害關係人 (客戶/供應商/社區/政府)

2. **議題庫建立**
   - GRI 通用準則議題
   - 產業特定議題 (SASB)
   - 新興議題 (氣候變遷/人權/循環經濟)

3. **雙重重大性評估**
   - 財務重大性 (對企業的影響)
   - 衝擊重大性 (企業對社會/環境的影響)

4. **重大議題矩陣**
   - 利害關係人問卷調查
   - 內部評估會議
   - 重大性矩陣繪製

> 詳見: [重大主題揭露_完整文檔.md](./重大主題揭露_完整文檔.md)

##### 階段 2: E (環境) 章節撰寫
1. **能源管理**
   - 能源使用統計
   - 再生能源比例
   - 能源效率提升措施
   - > 詳見: [能源管理_完整文檔.md](./能源管理_完整文檔.md)

2. **水資源管理**
   - 用水量統計
   - 水資源風險評估
   - 節水措施
   - > 詳見: [水資源管理_完整文檔.md](./水資源管理_完整文檔.md)

3. **廢棄物管理**
   - 廢棄物產生量
   - 回收再利用率
   - 循環經濟實踐
   - > 詳見: [廢棄物管理_完整文檔.md](./廢棄物管理_完整文檔.md)

4. **生物多樣性**
   - 營運據點生態影響
   - 保育措施
   - > 詳見: [生物多樣性_完整文檔.md](./生物多樣性_完整文檔.md)

##### 階段 3: S (社會) 章節撰寫
1. **幸福職場與人才發展** (GRI 401/402/403/404/405)
   - 員工結構與福利
   - 職業安全衛生
   - 教育訓練與職涯發展
   - 多元化與平等機會
   - > 詳見: [幸福職場_完整文檔.md](./幸福職場_完整文檔.md)

2. **人權保障**
   - 人權盡職調查
   - 申訴機制
   - > 詳見: [人權保障_完整文檔.md](./人權保障_完整文檔.md)

3. **社會參與**
   - 社區投資
   - 公益活動
   - > 詳見: [社區參與_完整文檔.md](./社區參與_完整文檔.md)

4. **產品責任** (新增)
   - 客戶健康與安全
   - 行銷溝通
   - > 詳見: [產品責任_完整文檔.md](./產品責任_完整文檔.md)

##### 階段 4: G (治理) 章節撰寫
1. **公司治理與誠信經營** (GRI 2/205/206)
   - 董事會組成與運作
   - 薪酬政策
   - 永續治理架構
   - 反貪腐與反競爭行為
   - > 詳見: [公司治理_完整文檔.md](./公司治理_完整文檔.md)

2. **供應鏈管理** (新增)
   - 供應商篩選
   - 供應鏈衝擊評估
   - > 詳見: [供應鏈管理_完整文檔.md](./供應鏈管理_完整文檔.md)

3. **經濟績效** (新增)
   - 直接經濟價值產生與分配
   - 稅務治理
   - > 詳見: [經濟績效與稅務_完整文檔.md](./經濟績效與稅務_完整文檔.md)

##### 階段 5: 報告書格式與績效追蹤
1. **報告書編製**
   - 組織概況與邊界
   - 永續策略聲明
   - 利害關係人議合

2. **KPI 設定與追蹤**
   - 短中長期目標設定
   - 數據收集與儀表板
   - 佐證文件管理 (ISO/憑證)

3. **第三方確信** (新增)
   - AA1000 當責性原則驗證
   - ISAE 3000 確信程序
   - 確信準備包 (Assurance Pack)
   - > 詳見: [永續績效管理_完整文檔.md](./永續績效管理_完整文檔.md)
   - > 詳見: [報告總覽與策略_完整文檔.md](./報告總覽與策略_完整文檔.md)

4. **視覺設計**
   - 封面設計
   - 圖表製作
   - 版面編排

#### 負責 Agent
- **MaterialityAgent**: 引導重大性評估流程
- **EnvironmentalAgent**: 協助環境章節內容生成
- **SocialAgent**: 協助社會章節內容生成
- **GovernanceAgent**: 協助治理章節內容生成
- **ReportDesigner**: 整合所有章節並優化格式
- **KPIArchitect**: 設計 KPI 體系與追蹤機制

#### 輸出成果
- GRI 標準 ESG 永續報告書 (PDF)
- 重大性評估報告
- KPI 追蹤儀表板
- 第三方確信報告 (若完成確信)

---

### **模組 3: SASB + IFRS S1 (永續揭露準則)**
**前置條件**: 需先完成 ESG 報告書與 SASB 產業分類
**目標**: 產出符合 IFRS S1 的永續相關財務資訊揭露

#### 階段流程

##### 階段 1: SASB 產業分類與議題對應
1. **產業分類確認**
   - 11 大部門 77 個產業分類
   - 主要產業與次要產業判定

2. **SASB 議題清單**
   - 該產業的重大永續議題
   - 揭露主題與會計指標

3. **現有資料盤點**
   - ESG 報告書資料對應
   - 缺口分析

##### 階段 2: IFRS S1 四大支柱內容準備
1. **治理 (Governance)**
   - 董事會監督機制
   - 管理階層角色

2. **策略 (Strategy)**
   - 永續相關風險與機會
   - 商業模式影響
   - 財務影響評估

3. **風險管理 (Risk Management)**
   - 永續風險識別流程
   - 風險評估與優先排序
   - 整合至企業風險管理

4. **指標與目標 (Metrics & Targets)**
   - SASB 產業指標
   - 自訂關鍵指標
   - 目標設定與進度

##### 階段 3: 財務連結分析
1. **財務報表影響**
   - 資產負債表影響
   - 損益表影響
   - 現金流量表影響

2. **財務規劃整合**
   - 資本支出計畫
   - 營運成本影響
   - 收入機會評估

##### 階段 4: 報告編製與審閱
1. **IFRS S1 報告草稿**
   - 四大支柱內容整合
   - SASB 指標表格

2. **內部審閱**
   - 財務部門審閱
   - 法務合規審查

3. **外部確信 (可選)**
   - 有限確信 / 合理確信

#### 負責 Agent
- **SASBClassifier**: 自動判定 SASB 產業分類
- **S1StrategyAgent**: 協助策略章節撰寫
- **FinancialLinkageAgent**: 分析永續議題的財務影響
- **S1ReportGenerator**: 整合生成 IFRS S1 報告

#### 輸出成果
- IFRS S1 永續相關財務資訊揭露報告
- SASB 產業指標對照表
- 財務影響分析報告

---

### **模組 4: TCFD + IFRS S2 (氣候相關財務揭露)**
**前置條件**: 獨立模組，可直接使用
**目標**: 產出符合 TCFD 與 IFRS S2 的氣候相關財務揭露報告

#### 子模組 4.a: TCFD 氣候揭露 (已完成 ✅)

##### 階段流程 (7 Steps)

**Step 1: 公司概況與治理 (Company Profile & Governance)**
1. **基本資料收集**
   - 產業分類、營收級距、營運地區
   - 價值鏈階段 (上游/營運/下游)
   - 時間範疇定義 (短/中/長期)

2. **治理架構設定**
   - 董事會監督機制
   - 管理層氣候職責
   - 報告頻率

3. **進階資訊 (可選)**
   - 業務描述 (產品線、客戶)
   - 官網連結
   - 文件上傳 (PDF 自動解析)

**Step 2: 風險與機會識別 (Risk & Opportunity Identification)**
1. **AI 風險來源分析**
   - 根據產業與地區自動分析潛在風險來源
   - 整合上傳文件內容進行客製化分析

2. **動態風險庫生成**
   - 轉型風險 (政策、市場、技術、聲譽)
   - 實體風險 (急性、慢性)
   - 氣候機會 (5 大類別)

3. **用戶選擇與自訂**
   - 從 AI 生成清單中選擇相關項目
   - 支援自訂風險/機會

**Step 3: 風險評估與資產映射 (Risk Assessment & Asset Mapping)**
1. **風險矩陣評估**
   - 可能性 (Likelihood) 評分 (1-5)
   - 衝擊程度 (Impact) 評分 (1-5)
   - 動態閾值調整

2. **資產映射 (Asset Mapping)**
   - AI 建議受影響的具體資產
   - 產品線、工廠、供應商三層級
   - 定性說明風險-資產關聯

3. **高優先級篩選**
   - 自動識別超過閾值的高風險項目
   - 鎖定閾值以進入下一階段

**Step 4: 情境分析 (Scenario Analysis)**
1. **情境設定**
   - 1.5°C 路徑 (積極減碳)
   - >2.7°C 路徑 (高排放)
   - 自訂情境

2. **AI 情境模擬**
   - 針對每個高優先級風險/機會
   - 模擬不同情境下的營運衝擊
   - 財務影響評估 (定性)
   - 策略應對建議

3. **情境比較**
   - 跨情境差異分析
   - 韌性評估

**Step 5: 策略與指標 (Strategy & Metrics)**
1. **應對策略制定**
   - 針對每個風險/機會設計策略
   - 策略類型分類 (減緩/調適/轉型)
   - 時間範疇分配
   - 財務影響估算

2. **KPI 設定**
   - 公司層級 KPI (GHG 排放、能源強度)
   - 資產層級 KPI (AI 自動建議)
   - 基準值與目標值設定
   - 國際認證建議 (ISO 50001, UL 2799 等)

**Step 6: 風險管理流程 (Risk Management Process)**
1. **流程設計**
   - 與 ERM 整合方式
   - 重大性門檻設定
   - 審查頻率

2. **價值鏈分析**
   - 上游風險識別
   - 下游風險識別
   - 集中度風險評估

**Step 7: 報告生成與優化 (Report Generation)**
1. **報告草稿生成**
   - 整合 Step 1-6 所有數據
   - 自動生成 TCFD 四大支柱內容

2. **AI 總編輯優化**
   - 邏輯連貫性檢查
   - 內容深度擴寫
   - 專業語氣提升
   - 合規性確認

3. **報告輸出**
   - HTML 預覽
   - PDF 下載
   - 導出至 IFRS S2 模組

##### 負責 Agent (7 個) - Orchestrator-driven Pipeline
*   **ConsultantAgent (首席顧問)**: 全程引導、解釋步驟、收集定性資訊
*   **GovernanceAgent (治理專家)**: 建議治理架構 (Step 1)
*   **RiskManagementAgent (風控專家)**: 設計風險管理流程 (Step 6)
*   **RiskAssetMappingAgent (資產映射師)**: 分析風險-資產關聯 (Step 3)
*   **ScenarioAgent (情境模擬師)**: 模擬氣候情境影響 (Step 4)
*   **MetricsAgent (指標數據師)**: 建議 KPI 與目標 (Step 5)
*   **ReportRefinerAgent (總編輯)**: 優化報告至企業級水準 (Step 7)

##### ✨ v3.2 架構特色
*   **Agent-to-Agent Direct Communication**: 採用 Orchestrator 驅動的直接上下文傳遞，確保上游產出 (如風險庫) 準確無誤地流入下游 (如情境分析)。
*   **Unified Frontend Architecture**: 全新 TCFD Wizard，整合狀態管理與即時 AI 生成，提供流暢的「點擊即生成」體驗。
*   **Generative UI**: 動態生成風險矩陣、KPI 表格與情境卡片。

##### 輸出成果
- TCFD 氣候相關財務揭露報告 (HTML/PDF)
- 風險矩陣與優先級清單
- 情境分析報告
- KPI 追蹤表

---

#### 子模組 4.b: IFRS S2 財務量化 (已完成 ✅)

##### 階段流程 (7 Steps)

**Step 1: 導入 TCFD 數據**
1. **數據導入**
   - 從 TCFD 模組導入已識別的高優先級風險
   - 載入資產映射關係
   - 載入公司基本資料

2. **風險選擇**
   - 選擇需要進行財務量化的風險/機會
   - 支援部分選擇或全選

**Step 2: 資產財務數據收集**
1. **AI 需求分析**
   - 針對每個受影響資產
   - AI 自動分析需要收集的財務數據欄位
   - 區分必要 (High) 與可選 (Medium/Low) 欄位

2. **動態表單生成**
   - 根據 AI 分析結果生成客製化表單
   - 提供建議值與單位
   - 一鍵套用 AI 建議值

3. **數據輸入**
   - 每日營收、資產價值、保險覆蓋等
   - 支援手動調整

**Step 3: 財務影響量化**
1. **AI 影響計算**
   - 彙總資產財務數據
   - 計算每個風險的財務衝擊
   - 分期影響 (當期/短期/中期/長期)
   - 三種情境 (樂觀/基準/悲觀)

2. **計算邏輯透明化**
   - 顯示 AI 計算公式
   - 列出關鍵假設
   - 提供詳細推理說明

3. **互動式編輯與驗證**
   - 用戶可調整假設與數值
   - AI 自動驗證調整的合理性
   - 提供即時反饋

**Step 4: 策略成本估算**
1. **AI 策略建議**
   - 針對每個風險建議應對策略
   - 估算一次性成本與年度成本
   - 實施期間與預期效益

2. **策略編輯與驗證**
   - 用戶可調整策略內容
   - AI 驗證成本效益合理性
   - 減緩效益百分比設定

**Step 5: 淨影響計算**
1. **策略前後比較**
   - 原始風險影響 (Step 3)
   - 策略減緩效果
   - 淨影響 = 原始影響 × (1 - 減緩比例)

2. **成本效益分析**
   - 策略投入成本
   - 避免損失金額
   - ROI 計算

**Step 6: 價值鏈影響分析**
1. **上游影響**
   - 供應鏈中斷風險
   - 原料成本波動
   - 集中度風險

2. **下游影響**
   - 市場需求變化
   - 產品競爭力
   - 配送成本

3. **AI 驗證與編輯**
   - 驗證影響描述合理性
   - 嚴重程度評估

**Step 7: IFRS S2 報告生成**
1. **財務報表整合**
   - 資產負債表影響
   - 損益表影響
   - 現金流量表影響

2. **報告編製**
   - 整合所有量化數據
   - 生成符合 IFRS S2 的結構化報告
   - 包含假設說明與不確定性分析

##### 負責 Agent (4 個)
- **FinancialImpactAgent (S2 財務量化專家)**: 計算財務影響 (Step 2-3)
- **StrategyCostAgent (策略成本精算師)**: 估算策略成本 (Step 4)
- **ValueChainAgent (S2 價值鏈專家)**: 分析價值鏈影響 (Step 6)
- **ReportGeneratorAgent (S2 報告生成器)**: 生成 IFRS S2 報告 (Step 7)

##### 輸出成果
- IFRS S2 氣候相關財務揭露報告
- 財務影響量化模型
- 策略成本效益分析表
- 價值鏈風險分析報告

---

### **模組 5: AI 教學 (AI Learning)** (已完成 ✅)
**目標**: 提供客製化的 ESG/永續知識學習路徑

#### 階段流程

##### 階段 1: 學習旅程啟動
1. **用戶背景分析**
   - 產業別 (從 Project Nexus 自動帶入)
   - 職位角色
   - 現有知識水平

2. **初始課程規劃**
   - `CurriculumArchitect` 根據用戶背景規劃第一單元
   - 設定學習目標與重點領域

##### 階段 2: 動態內容生成
1. **Notion 風格教學內容**
   - `ContentProductionTeam` 生成結構化 Markdown 內容
   - 使用 emoji、粗體、清晰標題
   - 引言、核心概念、關鍵要點

2. **Mermaid 圖表**
   - 自動生成流程圖、概念圖
   - 視覺化複雜概念

3. **情境式問答**
   - 每單元包含一個情境題
   - 單選或多選題型
   - 每個選項附詳細解釋

##### 階段 3: 互動式學習
1. **問題回答**
   - 用戶選擇答案
   - `AssessmentSpecialist` 分析回答
   - 更新學習標籤 (Tags)

2. **即時助教**
   - `ContentProductionTeam.answerQuestion` 提供即時解答
   - 根據學習進度客製化回答
   - Notion 風格格式

##### 階段 4: 自適應路徑
1. **動態調整**
   - `CurriculumArchitect` 根據答題表現規劃下一單元
   - 識別弱點並補強
   - 調整難度與主題

2. **學習上下文管理**
   - `AgentOrchestrator` 協調所有 Agent
   - 維護完整學習歷史
   - 追蹤已完成單元與標籤

##### 階段 5: 學習成效評估
1. **進度追蹤**
   - 完成單元數
   - 答題正確率
   - 學習時間

2. **能力標籤系統**
   - 掌握主題標記
   - 弱點識別
   - 個人化建議

#### 負責 Agent (4 個)
- **AgentOrchestrator (教學指揮官)**: 協調所有教學 Agent，管理學習上下文
- **CurriculumArchitect (課程架構師)**: 根據用戶背景與進度，動態規劃下一單元的學習主題
- **ContentProductionTeam (內容製作團隊)**: 生成 Notion 風格教學內容、Mermaid 圖表與情境題，並提供即時助教服務
- **AssessmentSpecialist (評量專家)**: 分析用戶的回答，評估理解度並更新學習標籤 (Tags)

#### 技術特色
- **Multi-Agent 協作**: 4 個 Agent 分工合作，模擬真實教學團隊
- **Context-Aware**: 所有 Agent 共享 `LearningContext`，確保教學連貫性
- **Dynamic Content**: 內容根據產業與進度動態生成，非靜態課程
- **Scenario-Based**: 使用情境題而非死記硬背，提升實務應用能力

#### 輸出成果
- 個人化學習儀表板
- 完課證書 (未來功能)
- 能力評估報告 (未來功能)

---

## 🤖 全域 Agent 架構

### GlobalConsultantAgent (全域顧問助理)
**職責**: 跨模組的對話引導、上下文管理與動態組裝

**功能**:
1.  **重大性驅動組裝 (Materiality-Driven Orchestration)**:
    *   依據 M2.17 重大主題揭露的結果，動態決定報告書章節。
    *   例如：若「水資源」非重大主題 -> 自動將 M2.2 切換為「簡要模式」。
2.  **跨模組導航**: 引導用戶在不同模組間切換 (如從 TCFD 導向 GRI 201)。

### 跨準則數據映射 (Cross-Standard Data Mapping)
> **目的**: 實現「一次輸入，多處揭露」，自動同步不同準則間的相同數據。

*   **氣候數據映射 (Climate Data Map)**:
    *   `GRI 305-1 (Scope 1)` <==> `TCFD Metrics (Scope 1)` <==> `ISO 14064-1`
    *   `GRI 201-2 (財務衝擊)` <==> `TCFD Strategy (財務影響)`
*   **人力數據映射 (Human Capital Map)**:
    *   `GRI 403-9 (工傷率)` <==> `SASB (工安指標)`
- 理解用戶當前所在模組與階段
- 提供跨模組的建議 (例如: "您的 ESG 報告已完成,建議進行 SASB 對應")
- 主動洞察 (Proactive Insights)
- 對話歷史管理

**服務範圍**: 所有 6 個模組

---

## 📊 模組間依賴關係

```mermaid
graph TD
    A[專案管理] --> B[碳管理]
    A --> C[ESG 報告書]
    B --> D[TCFD]
    C --> E[SASB + IFRS S1]
    D --> F[IFRS S2]
    A --> G[AI 教學]
    
    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#e8f5e9
    style D fill:#fce4ec
    style E fill:#f3e5f5
    style F fill:#fff9c4
    style G fill:#e0f2f1
```

### 建議完成順序
1. **專案管理** (必須最先完成)
2. **碳管理** → 為 TCFD 提供排放數據
3. **ESG 報告書** → 為 SASB 提供基礎資料
4. **TCFD** → 為 IFRS S2 提供質化分析
5. **SASB + IFRS S1** (需 ESG 完成)
6. **IFRS S2** (需 TCFD 完成)
7. **AI 教學** (隨時可用)

---

## 🎯 報告書輸出總覽

| 模組 | 主要輸出報告 | 國際標準 |
|------|------------|---------|
| 碳管理 - 盤查 | 溫室氣體盤查報告書 | ISO 14064-1 |
| 碳管理 - 足跡 | 產品碳足跡報告書 | ISO 14067 |
| 碳管理 - SBTi | SBTi 目標承諾書 | SBTi 標準 |
| 碳管理 - 減量 | 減量專案報告書 | ISO 14064-2 |
| 碳管理 - 中和 | 碳中和聲明書 | PAS 2060 / ISO 14068 |
| 碳管理 - 碳費 | 碳費申報表 | 台灣氣候法 |
| 碳管理 - CBAM | CBAM 季度報告 | EU CBAM |
| ESG 報告書 | ESG 永續報告書 | GRI 標準 |
| SASB + IFRS S1 | 永續相關財務資訊揭露 | IFRS S1 |
| TCFD + IFRS S2 | 氣候相關財務揭露 | TCFD / IFRS S2 |

---

## 📝 技術實作建議

### 資料庫架構
```
projects/
├── {projectId}/
│   ├── profile.json          (專案管理)
│   ├── carbon/
│   │   ├── inventory.json
│   │   ├── footprint.json
│   │   ├── sbti.json
│   │   └── ...
│   ├── esg/
│   │   ├── materiality.json
│   │   ├── environmental.json
│   │   └── ...
│   ├── tcfd/
│   │   ├── governance.json
│   │   ├── scenarios.json
│   │   └── ...
│   └── reports/
│       ├── esg_report.pdf
│       ├── tcfd_report.pdf
│       └── ...
```

### Agent Service 架構
```
services/
├── GlobalConsultantAgent.ts    (全域)
├── ProfileManagementService.ts (模組 0)
├── CarbonAgentService.ts       (模組 1)
├── ESGAgentService.ts          (模組 2)
├── SASBAgentService.ts         (模組 3)
├── TCFDAgentService.ts         (模組 4)
├── IFRSS2AgentService.ts       (模組 4)
└── AILearningService.ts        (模組 5)
```

---

## 🚀 開發優先順序建議

### Phase 1: 核心基礎 (已完成 ✅)
- ✅ 專案管理 (Project Nexus)
- ✅ TCFD 模組 (7 Steps 完整流程)
- ✅ IFRS S2 模組 (7 Steps 財務量化)
- ✅ AI 教學模組 (Multi-Agent 架構)
- ✅ Global Consultant Agent (跨模組對話助理)

### Phase 2: 碳管理擴充 (進行中 🔄)
- 🔄 碳盤查 (範疇一、二、三) - UI 已完成，Agent 待實作
- ⏳ 碳足跡 - 規劃中
- ⏳ SBTi - UI 已完成，Agent 待實作

### Phase 3: ESG 與合規 (待開發 ⏳)
- ⏳ ESG 報告書
- ⏳ SASB + IFRS S1

### Phase 4: 碳管理進階 (待開發 ⏳)
- ⏳ 碳減量
- ⏳ 碳中和
- ⏳ 碳費/CBAM

---

**文件版本**: v1.0  
**最後更新**: 2025-11-26  
**維護者**:# NetZeroPath 平台架構 (Platform Architecture)am
### **模組 5: AI 永續學習中心 (AI Learning Center)**
**目標**: 提供企業內部 ESG 教育訓練，並透過互動式學習累積企業專屬知識庫 (Growing RAG)

#### 核心架構: 5-Layer Growing Agentic RAG
> **設計理念**: 從靜態知識檢索進化為動態決策輔助，系統隨著用戶的使用而越來越聰明。

1.  **L1: Hybrid RAG (基礎層)**
    *   **功能**: 結合關鍵字與語意搜尋，檢索法規、標準 (GRI/SASB) 等靜態權威文件。
    *   **現狀**: ✅ 已實作 (Mock Vector Store)。

2.  **L2: Corrective RAG (過濾層)**
    *   **功能**: 透過 AI 評估檢索內容的相關性與正確性，過濾幻覺與過時資訊。
    *   **現狀**: ✅ 已整合至 ContentGenerator。

3.  **L3: Agentic RAG (核心層)**
    *   **功能**: 多代理人協作 (Orchestrator, TCFD Agent)，不僅回答問題，還能執行任務 (如生成報告)。
    *   **現狀**: ✅ 已實作 (AgentOrchestrator)。

### 🧠 AI 學習中心 (AI Learning Center)
**目標**: 建立企業專屬的永續知識庫，並透過 RAG 技術提供即時諮詢

> **架構文件**: 詳見 [RAG Implementation Guide](./docs/System_Architecture/RAG_Implementation_Guide.md)

#### 5-Layer Growing Agentic RAG 架構

1.  **L1: Hybrid RAG (基礎層) ✅ 已實作**
    *   **功能**: 結合關鍵字與語意搜尋，檢索靜態權威文件 (法規、標準)。
    *   **技術**: Firestore Vector Search (Gemini Embeddings) + 關鍵字過濾。
    *   **應用**: 回答 "TCFD 四大支柱是什麼?" 等標準問題。

2.  **L2: Corrective RAG (過濾層) ✅ 已實作**
    *   **功能**: AI 評估檢索內容的相關性與正確性，過濾幻覺。
    *   **技術**: LLM 自我反思 (Self-Reflection) 機制。

3.  **L3: Agentic RAG (核心層) ✅ 已實作**
    *   **功能**: 多代理人協作，不僅回答問題，還能執行任務。
    *   **技術**: Agent Orchestrator + Tool Use。
    *   **應用**: "幫我生成一份風險評估報告"。

4.  **L4: Growing RAG (學習層) ✅ 已完成 (v3.3)**
    *   **功能**: 記錄用戶決策過程與 AI 生成內容，形成企業專屬知識庫。
    *   **四階段實作**:
        *   **Phase 1 - 基礎 RAG 服務**: PDFProcessor, SemanticChunker, RAGService
        *   **Phase 2 - AI 內容索引**: ContentIndexer 自動將 Agent 生成內容轉為可檢索文本塊
        *   **Phase 3 - 檢索整合**: TCFDOrchestrator 整合 RAGService，Agent 自動讀取上游報告
        *   **Phase 4 - 前端視覺化**: GenerationProgress 元件，顯示三階段進度
    *   **技術**: Decision Logger + AI Content Indexing + Firestore Vector Storage。
    *   **應用**: "我們去年是如何評估缺水風險的?"。

5.  **L5: Pattern RAG (演算法級) 📅 未來規劃**
    *   **功能**: 跨企業分析決策模式，識別最佳實踐。
    *   **技術**: 跨專案向量分析 + 隱私保護學習。

#### 核心功能
*   **智能問答**: 針對 GRI/SASB/TCFD 標準的即時問答。
*   **文件解析**: 支援 PDF 上傳與語意切分 (Semantic Chunking)。
*   **AI 內容索引**: 自動將 Agent 生成的報告索引到知識庫。
*   **上下文檢索**: Agent 能讀取過去的報告作為參考。
*   **決策記錄**: 追蹤用戶的接受/拒絕決策，用於未來學習。

---

## 🛠️ 技術棧 (Tech Stack)

### Frontend
- **Framework**: React 18 + Vite + TypeScript
- **UI Library**: TailwindCSS + Lucide Icons
- **State Management**: Context API (Module-based)
- **AI Integration**: Vercel AI SDK (Streaming UI)

### Backend
- **Runtime**: Node.js 18+ + Express + TypeScript
- **Database**: Firebase Firestore (NoSQL + Vector Search)
- **AI Models**: Google Gemini 2.0 Flash
- **PDF Processing**: pdf-parse + Semantic Chunking
- **RAG System**: Custom Implementation (4-Phase L4 Growing RAG)

### DevOps
- **Hosting**: Google Cloud Run / Vercel
- **Auth**: Firebase Authentication
- **CI/CD**: GitHub Actions

### Security
- **Authentication**: Firebase Auth (Email/Password, Google)
- **Data Privacy**: Firestore Security Rules (Row-level security)
- **AI Safety**: PII Redaction, Content Safety Filters

---

## 📊 系統架構圖

```mermaid
graph TB
    subgraph Frontend["💻 Frontend (React)"]
        UI[UI Components]
        Wrapper[BaseModuleWrapper]
        Context[TCFDContext]
    end
    
    subgraph Backend["⚙️ Backend (Express)"]
        Controller[TCFDController]
        Orchestrator[TCFDOrchestrator]
        RAG[RAGService]
        Indexer[ContentIndexer]
    end
    
    subgraph Agents["🤖 Multi-Agent System"]
        Gov[GovernanceAgent]
        Risk[ConsultantAgent]
        Map[RiskAssetMappingAgent]
        Scenario[ScenarioAgent]
        Metrics[MetricsAgent]
        RiskMgmt[RiskManagementAgent]
        Report[ReportRefinerAgent]
    end
    
    subgraph Storage["💾 Firestore"]
        Projects[(project_memory)]
        Chat[(chat_history)]
        Decisions[(user_decisions)]
        Vectors[(document_embeddings)]
    end
    
    subgraph AI["🧠 Google Gemini"]
        LLM[Gemini 2.0 Flash]
        Embed[Text Embeddings]
    end
    
    UI --> Wrapper
    Wrapper --> Controller
    Controller --> Orchestrator
    Orchestrator --> Gov
    Gov --> Risk
    Risk --> Map
    Map --> Scenario
    Scenario --> Metrics
    Metrics --> RiskMgmt
    RiskMgmt --> Report
    
    Orchestrator --> RAG
    Controller --> Indexer
    Indexer --> Vectors
    RAG --> Vectors
    
    Agents --> LLM
    RAG --> Embed
    Indexer --> Embed
    
    Orchestrator --> Projects
    Wrapper --> Chat
    Wrapper --> Decisions
```

---

---

## 🚀 高效開發與架構整合成功關鍵 (Architecture Success Factors)

本次 IFRS S2 模組能快速實作並順利整合至現有生態系，歸功於以下五大核心架構決策與開發方法。

### 1. 文檔驅動開發 (Documentation-Driven Development, DDD)
在寫下第一行程式碼之前，我們先完成了詳細的設計藍圖。這消除了開發過程中的猶豫與反覆修改。
*   **I/O 明確化**: 在 `IFRSS2_Process_Flow_IO.md` 中，我們精確定義了每個步驟的輸入 (Input) 與輸出 (Output)。
*   **Agent 角色定義**: 在 `docs/Agents/IFRSS2/` 中，每個 Agent 的職責 (Role)、任務 (Mission) 與互動方式都被清晰定義。

### 2. 模組化與標準化模式 (Modularity & Standardization)
我們採用了高度標準化的設計模式，使得新模組可以像「積木」一樣快速組裝。
*   **BaseModuleWrapper**: 所有模組都包裝在 `BaseModuleWrapper` 中，自動處理了「上下文注入」與「活動日誌」。
*   **Wizard Pattern**: 統一使用 `StepWizardTemplate`，UI 結構與導航邏輯都已標準化。

### 3. 服務重用策略 (Service Reuse Strategy)
我們極大化地重用了現有的基礎設施，避免重複造輪子。
*   **ProjectMemoryService**: 直接擴充現有的 `ProjectMemoryService`，繼承資料存取與權限控管能力。
*   **RAG Service**: 使用通用的 `RAGService` 與 `SemanticChunker`，僅需撰寫簡單的 `ingest` 腳本即可匯入新法規。

### 4. 依賴反轉與介面隔離 (Dependency Inversion & Interface Segregation)
我們在整合時，採用了「介面優先」的策略，降低了模組間的耦合度。
*   **預留接口 (Placeholders)**: 針對尚未完成的「碳管理模組」，先定義 `getCarbonData` 介面，讓 IFRS S2 開發不卡關。
*   **Context 注入**: 透過 `IFRSS2Context` 注入外部數據，而非直接依賴外部服務，提升測試靈活性。

### 5. 多智能體分工 (Multi-Agent Specialization)
我們將複雜的 IFRS S2 報告生成任務拆解為多個專職 Agent。
*   **專職專責**: `FinancialImpactAgent` 專注算錢，`ReportGeneratorAgent` 專注寫作。
*   **效益**: 每個 Agent 的 Prompt 都很單純且易於除錯。

---

## 📝 最近更新 (v3.3.0)

### 2025-12-03: L4 Growing RAG 完整實作
- ✅ **Phase 1-4 全部完成**: 從基礎服務到前端視覺化
- ✅ **Firestore 持久化**: 所有資料雲端儲存
- ✅ **BaseModuleWrapper**: 通用模組包裝器
- ✅ **通用 UI/UX**: 一致的元件庫 (SuggestionCard, GenerationProgress)
- ✅ **系統完整性驗證**: 無舊模組干擾，Agent 協作正常

詳細的開發總結請參閱 [RECENT_DEVELOPMENT_SUMMARY.md](./docs/RECENT_DEVELOPMENT_SUMMARY.md)

---

**文件版本**: v3.3.0  
**最後更新**: 2025-12-03  
**狀態**: 生產就緒 (Production Ready)
