# Scope 3 Emission Factor Database (Public Sources)

本文件彙整了 **GHG Protocol Scope 3** 常用的公開排放係數來源。這些數據將作為 `EmissionFactorAgent` 的基礎知識庫 (Knowledge Base)，用於協助用戶進行初步估算與熱點分析。

> **⚠️ 注意**: 以下係數僅供參考與粗估 (Screening)。若需進行精確盤查或通過第三方查證，建議購買商業資料庫 (如 Ecoinvent, GaBi) 或向供應商索取一級數據。

---

## 📂 Category 1: 購買商品與服務 (Purchased Goods and Services)

### 🧱 原物料 (Materials) - Cradle-to-Gate
| 項目 | 單位 | 排放係數 (kgCO2e/unit) | 來源參考 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| **鋼鐵 (Steel)** | kg | 1.8 - 2.5 | World Steel / EPA | 視製程 (高爐/電爐) 而定 |
| **鋁 (Aluminum)** | kg | 8.0 - 12.0 | IAI / EPA | 耗電量大，視電力排碳而定 |
| **塑膠 (Plastic - PET)** | kg | 2.2 - 3.0 | PlasticsEurope | |
| **塑膠 (Plastic - PP)** | kg | 1.8 - 2.0 | PlasticsEurope | |
| **紙張 (Paper)** | kg | 0.9 - 1.2 | EPA / DEFRA | 含再生紙比例影響大 |
| **水泥 (Cement)** | kg | 0.8 - 0.9 | GCCA / EPA | |
| **玻璃 (Glass)** | kg | 0.9 - 1.1 | EPA | |
| **水 (Water)** | m3 | 0.3 - 0.5 | DEFRA | 自來水處理與輸送 |

### 💰 服務 (Services) - Spend-based (EEIO 估算)
*此類通常使用「支出法」，係數單位為 kgCO2e / USD (或 TWD)*
| 服務類型 | 單位 | 估算係數 (kgCO2e/USD) | 來源參考 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| **IT 服務** | USD | 0.1 - 0.2 | USEEIO / CEDA | 數據中心能耗為主 |
| **法律/諮詢服務** | USD | 0.05 - 0.1 | USEEIO | 辦公室能耗為主 |
| **廣告行銷** | USD | 0.05 - 0.1 | USEEIO | |
| **餐飲服務** | USD | 0.3 - 0.5 | USEEIO | 食材與烹飪能耗 |

---

## 📂 Category 3: 燃料與能源相關活動 (Fuel- and Energy-Related Activities)

*此類別計算 Scope 1 & 2 未涵蓋的「上游排放」 (Well-to-Tank, WTT) 與「輸配損失」 (T&D Losses)*

| 能源類型 | 項目 | 係數 (kgCO2e/unit) | 來源參考 |
| :--- | :--- | :--- | :--- |
| **電力 (Electricity)** | 輸配損失 (T&D) | 0.02 - 0.05 (每 kWh) | 能源局 / 台電 |
| **電力 (Electricity)** | 發電上游 (WTT) | 0.05 - 0.1 (每 kWh) | DEFRA / IEA |
| **柴油 (Diesel)** | WTT | 0.5 - 0.6 (每 liter) | DEFRA |
| **天然氣 (Natural Gas)** | WTT | 0.3 - 0.4 (每 m3) | DEFRA |

---

## 📂 Category 4 & 9: 運輸與配送 (Upstream/Downstream Transportation)

| 運輸模式 | 單位 | 排放係數 (kgCO2e/ton-km) | 來源參考 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| **海運 (貨櫃船)** | ton-km | 0.01 - 0.02 | GLEC / DEFRA | 遠程運輸最低碳 |
| **空運 (貨機)** | ton-km | 0.5 - 1.2 | GLEC / DEFRA | 短程/長程差異大 |
| **陸運 (柴油貨車)** | ton-km | 0.1 - 0.2 | GLEC / EPA | 視載重率與車型而定 |
| **鐵路 (貨運)** | ton-km | 0.02 - 0.05 | GLEC | 視電力/柴油火車而定 |

---

## 📂 Category 5: 營運產生之廢棄物 (Waste Generated in Operations)

| 廢棄物處理方式 | 單位 | 排放係數 (kgCO2e/kg) | 來源參考 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| **掩埋 (Landfill)** | kg | 0.5 - 1.0 | EPA / DEFRA | 產生甲烷，係數高 |
| **焚化 (Incineration)** | kg | 0.02 - 0.05 | EPA | 若有能源回收係數更低 |
| **回收 (Recycling)** | kg | 0.02 (或更低) | EPA | 主要是運輸排放 |
| **堆肥 (Composting)** | kg | 0.01 - 0.02 | EPA | |

---

## 📂 Category 6: 商務旅行 (Business Travel)

| 交通工具 | 單位 | 排放係數 (kgCO2e/p-km) | 來源參考 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| **飛機 (經濟艙)** | passenger-km | 0.09 - 0.15 | ICAO / DEFRA | 短程係數較高 |
| **飛機 (商務艙)** | passenger-km | 0.25 - 0.45 | ICAO / DEFRA | 佔用空間大，係數高 |
| **高鐵 (HSR)** | passenger-km | 0.03 - 0.04 | THSRC (台灣高鐵) | |
| **小客車 (汽油)** | km | 0.17 - 0.20 | EPA | 假設一人駕駛 |

---

## 📂 Category 7: 員工通勤 (Employee Commuting)

| 交通工具 | 單位 | 排放係數 (kgCO2e/p-km) | 來源參考 |
| :--- | :--- | :--- | :--- |
| **機車 (汽油)** | km | 0.05 - 0.08 | EPA / 能源局 |
| **公車 (Bus)** | passenger-km | 0.03 - 0.05 | DEFRA |
| **捷運 (MRT)** | passenger-km | 0.01 - 0.02 | 台北捷運 |

---

## 📂 Category 11: 產品使用階段 (Use of Sold Products)

*此類別高度依賴產品特性，通常需自行計算*

*   **能耗型產品 (如電器)**: $全生命週期耗電量 (kWh) \times 使用地電網係數$
*   **燃料型產品 (如汽車)**: $全生命週期耗油量 (L) \times 燃料燃燒係數$
*   **溫室氣體產品 (如冷媒)**: $填充量 (kg) \times 洩漏率 (\%) \times GWP$

---

## 📂 Category 15: 投資 (Investments)

*   **上市櫃公司**: 引用該公司 CSR 報告書之 Scope 1+2 數據 $\times$ 持股比例。
*   **未上市公司**: 使用 EEIO 係數 (依產業別) $\times$ 投資金額。
