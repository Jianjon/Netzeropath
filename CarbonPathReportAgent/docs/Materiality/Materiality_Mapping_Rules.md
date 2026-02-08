# 重大議題強制對應規則 (Materiality Mapping Rules)

本文件定義了系統如何將「法規與標準」強制對應到「Master List (194項議題)」。
`IndustryAnalystAgent` 在執行時，**必須**優先讀取並應用此規則，確保合規性議題的範圍是固定且一致的。

---

## 1. 金管會 (FSC) 強制揭露項目 (Taiwan Stock Exchange Mandates)

依據《上市上櫃公司編製與申報永續報告書作業辦法》及《年報應行記載事項》，以下議題對特定公司為**強制 (Mandatory)**。

| 法規要求 (Regulation) | 適用對象 (Applicability) | 對應 Master List 議題 (Mandatory IDs) | 備註 |
| :--- | :--- | :--- | :--- |
| **氣候變遷 (Climate Change)** | 全體上市櫃公司 (依資本額分階段) | **1** (氣候變遷影響與策略)<br>**2** (溫室氣體排放管理)<br>**137** (氣候轉型計畫揭露) | 需符合 TCFD 架構 |
| **資訊安全 (Cyber Security)** | 全體上市櫃公司 | **51** (數據保護與網絡安全)<br>**164** (網路安全治理與董事會監督)<br>**165** (資料外洩應變與復原計畫) | |
| **人權管理 (Human Rights)** | 全體上市櫃公司 | **20** (人權政策與實踐)<br>**148** (招聘與晉升機會均等) | |
| **薪資與福利 (Wages)** | 全體上市櫃公司 | **28** (公平薪酬與福利)<br>**144** (薪酬公平性分析與差距修正) | 需揭露非主管職務薪資 |
| **職業安全 (Occupational Safety)** | 全體上市櫃公司 | **17** (職業健康與安全)<br>**113** (健康與安全標準) | |

---

## 2. SASB 產業標準對應 (SASB Industry Standards)

本系統依據 SASB SICS® (Sustainable Industry Classification System) 的 11 大類別、77 個產業，定義強制揭露議題。
若 `ProjectContext.industry` 符合下列分類，系統將強制鎖定對應的 Master List 議題。

### 2.1 消費品 (Consumer Goods)
*   **包含產業**: 服飾配件與鞋類 (Apparel, Accessories & Footwear)、家電製造 (Appliance Manufacturing)、建築用品與家具 (Building Products & Furnishings)、電子商務 (E-Commerce)、家庭與個人用品 (Household & Personal Products)、多線與專門零售 (Multiline and Specialty Retailers & Distributors)、玩具與運動用品 (Toys & Sporting Goods)。
*   **關鍵議題**: 供應鏈管理、原材料採購、產品安全、勞工權益。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Supply Chain Management | **26** (供應鏈社會責任)<br>**105** (可持續供應鏈管理) |
| Materials Sourcing | **10** (資源使用及效率)<br>**193** (衝突礦產管理) |
| Product Safety | **26** (產品責任與安全)<br>**181** (化學品安全管理) |
| Labor Conditions | **16** (勞工權益與條件)<br>**144** (薪酬公平性分析) |

### 2.2 採掘與礦物加工 (Extractives & Minerals Processing)
*   **包含產業**: 煤炭營運 (Coal Operations)、建材 (Construction Materials)、鋼鐵生產 (Iron & Steel Producers)、金屬與礦業 (Metals & Mining)、油氣探勘與生產 (Oil & Gas – Exploration & Production)、油氣中游 (Midstream)、油氣煉製與行銷 (Refining & Marketing)、油氣服務 (Services)。
*   **關鍵議題**: 溫室氣體排放、空氣品質、水資源、生物多樣性、社區關係。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| GHG Emissions | **2** (溫室氣體排放管理)<br>**1** (氣候變遷影響與策略) |
| Air Quality | **104** (污染控制與減排計劃) |
| Water Management | **5** (水資源管理)<br>**6** (廢水排放及處理) |
| Biodiversity | **9** (生物多樣性保護)<br>**152** (營運對地方水生態系的衝擊) |
| Community Relations | **21** (社區影響及參與)<br>**157** (新專案的社區衝擊評估) |

### 2.3 金融 (Financials)
*   **包含產業**: 資產管理與託管 (Asset Management & Custody Activities)、商業銀行 (Commercial Banks)、消費金融 (Consumer Finance)、保險 (Insurance)、投資銀行與經紀 (Investment Banking & Brokerage)、抵押金融 (Mortgage Finance)、證券與商品交易所 (Security & Commodity Exchanges)。
*   **關鍵議題**: 系統性風險、ESG 整合、數據安全、普惠金融。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Systemic Risk Management | **40** (風險管理策略)<br>**65** (財務風險管理) |
| Integration of ESG Factors | **45** (責任投資策略)<br>**170** (永續金融與分類法合規) |
| Data Security | **51** (數據保護與網絡安全)<br>**165** (資料外洩應變與復原計畫) |
| Financial Inclusion | **71** (金融健康與包容性) |

### 2.4 食品與飲料 (Food & Beverage)
*   **包含產業**: 農產品 (Agricultural Products)、酒類飲料 (Alcoholic Beverages)、食品零售與分銷 (Food Retailers & Distributors)、肉類家禽與乳製品 (Meat, Poultry & Dairy)、非酒精飲料 (Non-Alcoholic Beverages)、加工食品 (Processed Foods)、餐廳 (Restaurants)、菸草 (Tobacco)。
*   **關鍵議題**: 食品安全、水資源、包裝、供應鏈環境衝擊。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Food Safety | **26** (產品責任與安全)<br>**79** (可持續農業與食品安全) |
| Water Management | **5** (水資源管理)<br>**149** (水足跡評估) |
| Packaging Lifecycle | **140** (永續包裝材料創新)<br>**139** (一次性塑膠減量策略) |
| Supply Chain (Env/Social) | **105** (可持續供應鏈管理)<br>**17** (職業健康與安全) |

### 2.5 醫療保健 (Health Care)
*   **包含產業**: 生物科技與製藥 (Biotechnology & Pharmaceuticals)、藥品零售 (Drug Retailers)、醫療照護提供 (Health Care Delivery)、醫療保健分銷 (Health Care Distributors)、管理式醫療 (Managed Care)、醫療設備與用品 (Medical Equipment & Supplies)。
*   **關鍵議題**: 藥品安全、醫療可及性、商業倫理、產品創新。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Product Safety & Quality | **26** (產品責任與安全) |
| Access to Healthcare | **100** (健康技術與創新)<br>**112** (弱勢群體的支持與包容措施) |
| Business Ethics | **37** (企業倫理與合規)<br>**180** (動物福利 - 若適用) |
| Product Design | **11** (產品生命週期分析) |

### 2.6 基礎設施 (Infrastructure)
*   **包含產業**: 電力公用事業 (Electric Utilities & Power Generators)、工程與營建服務 (Engineering & Construction Services)、瓦斯公用事業 (Gas Utilities & Distributors)、住宅建設 (Home Builders)、房地產 (Real Estate)、房地產服務 (Real Estate Services)、廢棄物管理 (Waste Management)、水務公用事業 (Water Utilities & Services)。
*   **關鍵議題**: 能源管理、氣候調適、廢棄物管理、社區影響。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Energy Management | **3** (能源使用及效率)<br>**4** (可再生能源採用) |
| Climate Adaptation | **101** (氣候變遷適應措施)<br>**99** (綠色建築與可持續設計) |
| Waste Management | **7** (廢棄物管理及減量)<br>**143** (廢棄物資源化創新) |
| Community Impacts | **21** (社區影響及參與)<br>**154** (新專案的社區衝擊評估) |

### 2.7 再生資源與替代能源 (Renewable Resources & Alternative Energy)
*   **包含產業**: 生物燃料 (Biofuels)、林業管理 (Forestry Management)、燃料電池與工業電池 (Fuel Cells & Industrial Batteries)、紙漿與造紙 (Pulp & Paper Products)、太陽能科技 (Solar Technology & Project Developers)、風能科技 (Wind Technology & Project Developers)。
*   **關鍵議題**: 生態系統管理、能源足跡、產品效能。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Ecosystem Management | **15** (生態系統服務)<br>**106** (生態系統恢復與保護) |
| Energy Management | **3** (能源使用及效率) |
| Product Efficiency | **138** (低碳產品與服務創新) |

### 2.8 資源轉化 (Resource Transformation)
*   **包含產業**: 航太與國防 (Aerospace & Defense)、化學品 (Chemicals)、容器與包裝 (Containers & Packaging)、電機與電子設備 (Electrical & Electronic Equipment)、工業機械與商品 (Industrial Machinery & Goods)。
*   **關鍵議題**: 能源管理、廢棄物與有害物質、產品安全。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Energy Management | **3** (能源使用及效率) |
| Hazardous Materials | **181** (化學品安全管理)<br>**7** (廢棄物管理及減量) |
| Product Safety | **26** (產品責任與安全) |

### 2.9 服務 (Services)
*   **包含產業**: 廣告與行銷 (Advertising & Marketing)、賭場與博弈 (Casinos & Gaming)、教育 (Education)、飯店與住宿 (Hotels & Lodging)、休閒設施 (Leisure Facilities)、媒體與娛樂 (Media & Entertainment)、專業與商業服務 (Professional & Commercial Services)。
*   **關鍵議題**: 顧客隱私、勞工實務、生態足跡 (飯店業)。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Customer Privacy | **25** (顧客隱私與數據保護)<br>**51** (數據保護與網絡安全) |
| Labor Practices | **16** (勞工權益與條件)<br>**18** (員工多樣性與包容性) |
| Ecological Impacts | **5** (水資源管理 - 飯店業)<br>**3** (能源使用及效率) |

### 2.10 科技與通訊 (Technology & Communications)
*   **包含產業**: 電子製造服務 (Electronic Manufacturing Services & ODM)、硬體 (Hardware)、網路媒體與服務 (Internet Media & Services)、半導體 (Semiconductors)、軟體與 IT 服務 (Software & IT Services)、電信服務 (Telecommunication Services)。
*   **關鍵議題**: 能源管理 (資料中心)、數據隱私、供應鏈、產品生命週期。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| Energy Management | **3** (能源使用及效率)<br>**166** (AI 運算的能源消耗) |
| Data Privacy & Security | **25** (顧客隱私與數據保護)<br>**164** (網路安全治理) |
| Supply Chain | **26** (供應鏈社會責任)<br>**193** (衝突礦產管理) |
| Product Lifecycle | **11** (產品生命週期分析)<br>**142** (產品生命週期終端責任) |

### 2.11 交通運輸 (Transportation)
*   **包含產業**: 航空貨運與物流 (Air Freight & Logistics)、航空客運 (Airlines)、汽車零組件 (Auto Parts)、汽車 (Automobiles)、租車與租賃 (Car Rental & Leasing)、郵輪 (Cruise Lines)、海運 (Marine Transportation)、鐵路運輸 (Rail Transportation)、公路運輸 (Road Transportation)。
*   **關鍵議題**: 溫室氣體排放、空氣品質、員工健康與安全、意外與安全管理。

| SASB Topic | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| GHG Emissions | **2** (溫室氣體排放管理)<br>**103** (智慧交通與綠色運輸) |
| Air Quality | **104** (污染控制與減排計劃) |
| Employee Health & Safety | **17** (職業健康與安全) |
| Accident & Safety Mgmt | **79** (危機管理與應急計劃) |

---

## 3. 供應鏈要求 (Supply Chain Requirements)

若公司標記為特定國際大廠供應鏈 (如 Apple, Dell)，以下議題將被鎖定。

| 客戶/倡議 | 對應 Master List 議題 (Mandatory IDs) |
| :--- | :--- |
| **Apple Supplier Code** | **4** (可再生能源採用 - RE100)<br>**131** (SBTi 目標設定與驗證)<br>**17** (職業健康與安全) |
| **RBA (責任商業聯盟)** | **16** (勞工權益與條件)<br>**193** (衝突礦產管理)<br>**37** (企業倫理與合規) |

---

## 4. 系統執行邏輯 (System Execution Logic)

1.  **Stage 1A (Baseline)**: 系統直接讀取 `ProjectContext`，若符合「金管會」條件，直接將 Section 1 的議題加入 `BaselineTopics`。
2.  **Stage 1B (Strategic)**: `IndustryAnalystAgent` 讀取 `ProjectContext.industry`，查找 Section 2 對應的 SASB 議題，將其加入 `RecommendedTopics` 並標記 `is_locked: true`。
3.  **例外管理**: 若使用者堅持移除強制議題，必須輸入「解釋理由 (Explanation)」，並在最終報告中揭露「未揭露之重大議題」。

---

## 5. 本地化補充參考 (Localization & Supplemental References)

除了上述強制性標準外，系統亦參考使用者提供的實務筆記 (`Materiality_Issues_From_Notes.json`)，其中包含 130+ 項議題，涵蓋：
*   **GRI 規範內/外利害關係人關注點**
*   **ISO 26000 社會責任指引**
*   **SDGs 永續發展目標對應**
*   **國內外評鑑 (如天下雜誌、DJSI) 要求**

這些議題可作為 `IndustryAnalystAgent` 在「策略性選擇 (Strategic Selection)」時的補充資料庫，特別是針對台灣在地法規與市場情境的脈絡化建議。

