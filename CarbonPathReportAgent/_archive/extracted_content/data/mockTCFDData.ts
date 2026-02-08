export const TCFD_MOCK_DATA = {
    exportedAt: new Date().toISOString(),
    profile: {
        companyName: "TechNova Semiconductor Corp.",
        industry: "Semiconductor Manufacturing",
        description: "Global leader in advanced logic chips (3nm/5nm) and automotive power ICs. Committed to Net Zero 2050.",
        region: "Global (HQ: Hsinchu Science Park, Taiwan)",
        scale: "Large Enterprise",
        employees: 15000,
        revenue: 12500, // Million USD
        products: ["Logic Chips (3nm/5nm)", "Automotive MCUs", "Power Management ICs", "AI Accelerators"],
        facilities: ["Fab 1 (Hsinchu)", "Fab 2 (Tainan)", "Fab 3 (Taichung)", "Assembly Plant A (Taoyuan)", "Assembly Plant B (Vietnam)"]
    },
    significantItems: [
        // Physical Risks
        {
            id: "risk-phy-001",
            type: "Risk",
            category: "Physical",
            subCategory: "Acute",
            text: "極端降雨與颱風導致的營運中斷",
            description: "氣候變遷導致颱風強度增加與降雨模式改變。新竹與桃園廠區位於潛在淹水熱點，可能造成廠房淹水、電力中斷與供應鏈物流受阻。預估每十年發生一次嚴重事件，可能導致停工 3-5 天。",
            timeHorizon: "Short-term",
            impact: "High",
            likelihood: "Medium"
        },
        {
            id: "risk-phy-002",
            type: "Risk",
            category: "Physical",
            subCategory: "Chronic",
            text: "長期乾旱導致的製程用水短缺",
            description: "台灣南部科學園區面臨長期降雨減少趨勢。半導體先進製程（特別是 3nm）需水量巨大。若發生嚴重缺水（如 2021 年大旱重演），可能面臨 15-20% 的限水要求，直接衝擊產能利用率。",
            timeHorizon: "Medium-term",
            impact: "Very High",
            likelihood: "High"
        },
        {
            id: "risk-phy-003",
            type: "Risk",
            category: "Physical",
            subCategory: "Chronic",
            text: "平均氣溫上升增加冷卻成本",
            description: "預估 2030 年平均氣溫上升 1.5°C，將導致無塵室空調與製程冷卻系統負載增加，預計電力消耗將增加 5-8%，直接影響營運成本。",
            timeHorizon: "Long-term",
            impact: "Medium",
            likelihood: "Very High"
        },

        // Transition Risks
        {
            id: "risk-tran-001",
            type: "Risk",
            category: "Transition",
            subCategory: "Policy & Legal",
            text: "全球碳定價與碳關稅 (CBAM/Carbon Fee)",
            description: "台灣預計 2025 年開徵碳費（起徵點 300 TWD/tCO2e），歐盟 CBAM 2026 年正式實施。作為高耗能產業，若未達減排目標，將面臨鉅額碳稅支出，且可能喪失歐洲車用晶片市場競爭力。",
            timeHorizon: "Short-term",
            impact: "Very High",
            likelihood: "Very High"
        },
        {
            id: "risk-tran-002",
            type: "Risk",
            category: "Transition",
            subCategory: "Market",
            text: "客戶對低碳產品的強制性要求",
            description: "主要客戶（如 Apple, Google, Tesla）已承諾 2030 供應鏈碳中和。若無法提供低碳足跡晶片，將面臨訂單流失風險。預計 2027 年起，未達標供應商將被剔除。",
            timeHorizon: "Medium-term",
            impact: "High",
            likelihood: "High"
        },
        {
            id: "risk-tran-003",
            type: "Risk",
            category: "Transition",
            subCategory: "Technology",
            text: "低碳製程技術轉型成本",
            description: "導入極紫外光 (EUV) 機台雖提升效能但耗電量大增。需投入鉅資研發低功耗製程與含氟氣體 (F-gases) 削減技術，資本支出 (CapEx) 壓力大增。",
            timeHorizon: "Medium-term",
            impact: "High",
            likelihood: "Medium"
        },

        // Opportunities
        {
            id: "opp-001",
            type: "Opportunity",
            category: "Resource Efficiency",
            subCategory: "Energy Source",
            text: "全面採用再生能源 (RE100)",
            description: "透過簽署長期綠電購售合約 (PPA) 與自建太陽能，達成 2040 RE100 目標。除規避碳稅外，亦可溢價銷售「綠色晶片」給終端品牌客戶。",
            timeHorizon: "Long-term",
            impact: "High",
            likelihood: "High"
        },
        {
            id: "opp-002",
            type: "Opportunity",
            category: "Products & Services",
            subCategory: "Development",
            text: "開發超低功耗 AI 運算晶片",
            description: "針對資料中心散熱瓶頸，開發新一代低功耗 AI 加速器。預計該市場年複合成長率 (CAGR) 達 25%，可成為新營收成長引擎。",
            timeHorizon: "Medium-term",
            impact: "Very High",
            likelihood: "Medium"
        },
        {
            id: "opp-003",
            type: "Opportunity",
            category: "Resilience",
            subCategory: "Supply Chain",
            text: "建立分散式水資源韌性系統",
            description: "投資再生水廠與海水淡化技術，建立自有水源。不僅解決缺水風險，更可將水處理技術模組化輸出，創造額外服務收入。",
            timeHorizon: "Long-term",
            impact: "Medium",
            likelihood: "Medium"
        }
    ],
    riskAssetMappings: [
        {
            riskId: "risk-phy-001", // Flood
            mapping: {
                productLines: ["Logic Chips (3nm/5nm)", "Automotive MCUs"],
                facilities: ["Fab 1 (Hsinchu)", "Assembly Plant A (Taoyuan)"],
                suppliers: ["Chemical Supplier A (Taoyuan)"]
            }
        },
        {
            riskId: "risk-phy-002", // Drought
            mapping: {
                productLines: ["Logic Chips (3nm/5nm)", "AI Accelerators"],
                facilities: ["Fab 2 (Tainan)", "Fab 3 (Taichung)"],
                suppliers: ["Wafer Supplier X"]
            }
        },
        {
            riskId: "risk-tran-001", // Carbon Tax
            mapping: {
                productLines: ["All Products"],
                facilities: ["All Facilities"],
                suppliers: ["Logistics Partner Y", "Raw Material Suppliers"]
            }
        },
        {
            riskId: "risk-tran-002", // Customer Demand
            mapping: {
                productLines: ["Logic Chips (3nm/5nm)", "AI Accelerators"],
                facilities: ["Fab 1 (Hsinchu)", "Fab 2 (Tainan)"],
                suppliers: []
            }
        },
        {
            riskId: "opp-001", // RE100
            mapping: {
                productLines: ["Green Series ICs"],
                facilities: ["Fab 2 (Tainan)", "Fab 3 (Taichung)"],
                suppliers: []
            }
        },
        {
            riskId: "opp-002", // Low Power AI Chips
            mapping: {
                productLines: ["AI Accelerators"],
                facilities: ["Fab 1 (Hsinchu)"],
                suppliers: ["IP Partner Z"]
            }
        }
    ],
    strategies: [
        {
            riskId: "risk-phy-001",
            name: "韌性廠房升級計畫",
            description: "投資 5 億元於 Fab 1 與 Assembly Plant A 增設自動化防水閘門，並將關鍵電力設備架高 1.5 公尺。建立緊急應變中心 (EOC) 與氣象局連線。",
            status: "In Progress"
        },
        {
            riskId: "risk-phy-002",
            name: "全廠製程水回收 2.0",
            description: "導入 MBR 與 RO 雙重過濾技術，目標將製程水回收率從 85% 提升至 98%。並與台南市政府合作，承諾使用 50% 再生水。",
            status: "In Progress"
        },
        {
            riskId: "risk-tran-001",
            name: "內部碳定價 (ICP) 機制",
            description: "實施內部碳定價 US$50/tCO2e，將碳成本納入各部門績效考核與新建廠投資評估 (ROI) 中，驅動主動減排。",
            status: "Implemented"
        },
        {
            riskId: "opp-002",
            name: "綠色研發創新專案",
            description: "投入年度營收 8% 於低功耗架構研發，並與學界設立聯合實驗室，加速新一代綠色晶片上市。",
            status: "Planned"
        }
    ],
    metrics: {
        scope1: 125000, // tCO2e (Process gases)
        scope2: 850000, // tCO2e (Electricity)
        scope3: 2500000, // tCO2e (Supply chain & Product use)
        waterUsage: 12000000, // m3
        waterRecyclingRate: 88, // %
        energyConsumption: 3500000, // MWh
        renewableEnergyRatio: 25, // %
        wasteRecyclingRate: 95, // %
        carbonIntensity: 0.45 // kgCO2e / Revenue USD
    },
    governance: {
        boardOversight: "董事會下設「永續發展委員會」，由獨立董事擔任召集人，每季定期審查氣候風險矩陣與減碳路徑。氣候相關績效連結高階主管薪酬 (權重 15%)。",
        managementRole: "成立「ESG 執行辦公室」，由 CSO (永續長) 領軍，下轄綠色製造、綠色供應鏈、社會共融三個工作小組，每月召開進度追蹤會議。"
    }
};
