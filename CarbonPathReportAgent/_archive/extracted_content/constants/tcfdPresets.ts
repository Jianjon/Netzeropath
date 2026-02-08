// constants/tcfdPresets.ts

export const RISK_OPPORTUNITY_LIBRARY: Record<string, {
    transitionRisks: {
        policyAndLegal: string[];
        technology: string[];
        market: string[];
        reputation: string[];
    };
    physicalRisks: {
        acute: string[];
        chronic: string[];
    };
    opportunities: {
        resourceEfficiency: string[];
        energySource: string[];
        productsAndServices: string[];
        markets: string[];
        resilience: string[];
    };
}> = {
    // 預設庫已清空，所有產業皆使用 AI 動態生成內容
};

export const CATEGORY_MAP = {
    transitionRisks: {
        title: '轉型風險',
        icon: 'fa-solid fa-industry',
        color: 'text-orange-500',
        subCategories: {
            policyAndLegal: '政策與法規風險',
            technology: '技術風險',
            market: '市場風險',
            reputation: '聲譽風險',
        }
    },
    physicalRisks: {
        title: '實體風險',
        icon: 'fa-solid fa-house-flood-water',
        color: 'text-blue-500',
        subCategories: {
            acute: '急性風險',
            chronic: '慢性風險',
        }
    },
    opportunities: {
        title: '機會',
        icon: 'fa-solid fa-seedling',
        color: 'text-green-500',
        subCategories: {
            resourceEfficiency: '資源效率',
            energySource: '能源來源',
            productsAndServices: '產品與服務',
            markets: '市場',
            resilience: '韌性',
        }
    }
} as const;

export const TCFD_DEFINITIONS = {
    transitionRisks: "轉型風險：指為應對氣候變遷，在廣泛的政策、法律、技術和市場變化中產生的風險。",
    physicalRisks: "實體風險：指氣候變遷造成的實體影響，包括極端天氣事件（急性）和氣候模式的長期轉變（慢性）。",
    opportunities: "機會：指企業通過資源效率、能源來源、產品/服務、市場和韌性等方面的努力，所創造的潛在財務收益。",
    policyAndLegal: "政策與法規風險：因應氣候變遷的政策行動（如碳定價）或氣候相關訴訟增加所帶來的風險。",
    technology: "技術風險：新技術取代舊有系統，或低碳技術轉型失敗所帶來的風險。",
    market: "市場風險：供需結構改變、消費者偏好轉向低碳產品所帶來的風險。",
    reputation: "聲譽風險：客戶或社區對企業氣候貢獻的看法改變，影響品牌價值。",
    acute: "急性風險：由極端天氣事件（如颱風、洪水）造成的風險。",
    chronic: "慢性風險：氣候模式長期轉變（如海平面上升、持續高溫）造成的風險。",
    resourceEfficiency: "資源效率：提升生產、運輸、建築等環節的效率。",
    energySource: "能源來源：使用低碳或再生能源。",
    productsAndServices: "產品與服務：開發低碳產品或服務。",
    markets: "市場：開拓新市場或各類資產。",
    resilience: "韌性：提升應對氣候變遷的能力。"
};
