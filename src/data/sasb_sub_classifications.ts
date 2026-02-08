/**
 * SASB Sub-Classifications
 * 
 * This file defines sub-categories for SASB industries to enable more granular
 * classification. These sub-classifications help inform more precise analysis
 * in downstream modules (TCFD, TNFD, S1, S2).
 * 
 * Structure:
 * - key: SASB Industry Code (e.g., 'TC-SC')
 * - value: { subCategories, esgImpactNotes }
 */

export interface SubCategory {
    id: string;
    nameTW: string;
    nameEN: string;
    description: string;
    /** How this sub-category differs in ESG focus compared to the parent industry */
    esgDifferentiators: {
        higherPriority: string[];  // Topics with increased importance
        lowerPriority: string[];   // Topics with decreased importance
    };
    /** Keywords that indicate a company belongs to this sub-category */
    matchingKeywords: string[];
}

export interface IndustrySubClassification {
    industryCode: string;
    industryNameTW: string;
    industryNameEN: string;
    /** Brief explanation of why sub-classification matters for this industry */
    rationale: string;
    subCategories: SubCategory[];
}

export const SASB_SUB_CLASSIFICATIONS: Record<string, IndustrySubClassification> = {
    // ============================================================================
    // TECHNOLOGY & COMMUNICATIONS (技術與通訊)
    // ============================================================================
    'TC-SC': {
        industryCode: 'TC-SC',
        industryNameTW: '半導體',
        industryNameEN: 'Semiconductors',
        rationale: '半導體產業涵蓋從設計到製造的完整價值鏈，不同環節的 ESG 重點差異極大。晶圓代工廠的水資源與能源消耗遠高於 IC 設計公司，而設備製造商則更關注供應鏈與產品生命週期。',
        subCategories: [
            {
                id: 'foundry',
                nameTW: '晶圓代工',
                nameEN: 'Foundry / Wafer Fabrication',
                description: '從事晶圓製造的公司，如台積電、聯電。擁有半導體製造廠（fab），進行光刻、蝕刻、沉積等製程。',
                esgDifferentiators: {
                    higherPriority: ['水資源管理', '能源管理', '溫室氣體排放', '廢棄物管理', '有害化學品'],
                    lowerPriority: ['智慧財產權']
                },
                matchingKeywords: ['晶圓代工', 'foundry', 'fab', '晶圓廠', '製程技術', 'nm製程', '光刻', '蝕刻', '薄膜']
            },
            {
                id: 'osat',
                nameTW: '封裝測試',
                nameEN: 'OSAT (Outsourced Assembly & Test)',
                description: '從事晶片封裝與測試的公司，如日月光、矽品。負責將晶圓切割、封裝成成品 IC 並進行功能測試。',
                esgDifferentiators: {
                    higherPriority: ['水資源管理', '廢棄物管理', '員工健康與安全', '化學品管理'],
                    lowerPriority: ['溫室氣體排放', '智慧財產權']
                },
                matchingKeywords: ['封裝', '測試', 'packaging', 'assembly', 'OSAT', '打線', '切割', '晶圓切割', '測試治具']
            },
            {
                id: 'fabless',
                nameTW: 'IC 設計',
                nameEN: 'Fabless / IC Design',
                description: '專注於晶片設計的公司，如聯發科、高通。不擁有製造廠，設計完成後委託代工廠生產。',
                esgDifferentiators: {
                    higherPriority: ['智慧財產權', '人才招募與留任', '供應鏈管理', '商業道德'],
                    lowerPriority: ['水資源管理', '廢棄物管理', '能源管理']
                },
                matchingKeywords: ['IC設計', 'fabless', '晶片設計', '無晶圓廠', 'SoC', 'ASIC', 'IP', '矽智財']
            },
            {
                id: 'idm',
                nameTW: '整合元件製造',
                nameEN: 'IDM (Integrated Device Manufacturer)',
                description: '同時進行設計與製造的垂直整合公司，如英特爾、三星。需同時關注設計與製造端的 ESG 議題。',
                esgDifferentiators: {
                    higherPriority: ['水資源管理', '能源管理', '溫室氣體排放', '智慧財產權', '人才招募'],
                    lowerPriority: []
                },
                matchingKeywords: ['IDM', '垂直整合', '整合元件', '自有晶圓廠', '設計製造']
            },
            {
                id: 'equipment',
                nameTW: '半導體設備',
                nameEN: 'Semiconductor Equipment',
                description: '製造半導體生產設備的公司，如 ASML、應材、東京威力。產品包括光刻機、蝕刻機、檢測設備等。',
                esgDifferentiators: {
                    higherPriority: ['產品生命週期管理', '供應鏈管理', '材料採購', '技術人才'],
                    lowerPriority: ['水資源管理', '廢棄物管理']
                },
                matchingKeywords: ['設備', 'equipment', '機台', '光刻機', '蝕刻機', '檢測設備', '量測', 'CVD', 'PVD']
            },
            {
                id: 'materials',
                nameTW: '半導體材料與耗材',
                nameEN: 'Semiconductor Materials & Consumables',
                description: '提供半導體製造材料的公司，包括特用氣體、化學品、光阻、矽晶圓、靶材等。',
                esgDifferentiators: {
                    higherPriority: ['有害化學品管理', '供應鏈管理', '產品安全', '運輸安全'],
                    lowerPriority: ['能源管理', '智慧財產權']
                },
                matchingKeywords: ['材料', 'materials', '耗材', '化學品', '氣體', '光阻', '矽晶圓', '靶材', 'CMP']
            },
            {
                id: 'memory',
                nameTW: '記憶體',
                nameEN: 'Memory (DRAM / NAND)',
                description: '專注於記憶體晶片的設計與製造，如美光、SK 海力士。產品包括 DRAM、NAND Flash 等。',
                esgDifferentiators: {
                    higherPriority: ['水資源管理', '能源管理', '溫室氣體排放', '產品生命週期'],
                    lowerPriority: []
                },
                matchingKeywords: ['記憶體', 'memory', 'DRAM', 'NAND', 'Flash', '快閃記憶體', '3D NAND']
            },
            {
                id: 'other',
                nameTW: '其他半導體相關',
                nameEN: 'Other Semiconductor-Related',
                description: '其他無法歸類到上述子分類的半導體相關業務，如 EDA 軟體、IP 授權、半導體通路商等。',
                esgDifferentiators: {
                    higherPriority: ['智慧財產權', '商業道德'],
                    lowerPriority: ['水資源管理', '能源管理', '廢棄物管理']
                },
                matchingKeywords: ['EDA', 'IP授權', '通路', '代理', '分銷']
            }
        ]
    },

    // ============================================================================
    // FINANCIALS (金融)
    // ============================================================================
    'FN-CB': {
        industryCode: 'FN-CB',
        industryNameTW: '商業銀行',
        industryNameEN: 'Commercial Banks',
        rationale: '商業銀行的 ESG 重點因業務模式差異很大。專注企業放款的銀行需關注 ESG 放貸標準，而零售銀行則更重視金融包容性與客戶隱私。',
        subCategories: [
            {
                id: 'corporate',
                nameTW: '企業金融',
                nameEN: 'Corporate Banking',
                description: '專注於企業客戶的銀行服務，包括企業放款、貿易融資、現金管理等。',
                esgDifferentiators: {
                    higherPriority: ['ESG 放貸標準', '氣候變遷風險評估', '轉型融資'],
                    lowerPriority: ['金融包容性']
                },
                matchingKeywords: ['企業金融', '企業放款', '貿易融資', 'corporate banking', '聯貸', 'project finance']
            },
            {
                id: 'retail',
                nameTW: '零售金融',
                nameEN: 'Retail Banking',
                description: '面向個人客戶的銀行服務，包括存款、消費信貸、房貸、信用卡等。',
                esgDifferentiators: {
                    higherPriority: ['金融包容性', '客戶隱私', '負責任放貸', '數位金融安全'],
                    lowerPriority: ['ESG 放貸標準']
                },
                matchingKeywords: ['零售金融', 'retail banking', '消費金融', '房貸', '信用卡', '數位銀行']
            },
            {
                id: 'wealth',
                nameTW: '財富管理',
                nameEN: 'Wealth Management',
                description: '提供高淨值客戶的財富管理與投資顧問服務。',
                esgDifferentiators: {
                    higherPriority: ['ESG 投資整合', '透明度', '客戶適合性'],
                    lowerPriority: ['金融包容性']
                },
                matchingKeywords: ['財富管理', 'wealth management', '私人銀行', '投資顧問', '高淨值']
            }
        ]
    },

    // ============================================================================
    // EXTRACTIVES & MINERALS PROCESSING (採掘與礦產加工)
    // ============================================================================
    'EM-EP': {
        industryCode: 'EM-EP',
        industryNameTW: '石油與天然氣探勘與生產',
        industryNameEN: 'Oil & Gas – Exploration & Production',
        rationale: '上游油氣業務因作業環境差異（陸上 vs 海上、傳統 vs 非傳統）面臨不同的 ESG 挑戰。海上作業的溢油風險更高，而頁岩氣開採則涉及水力壓裂的水資源議題。',
        subCategories: [
            {
                id: 'conventional-onshore',
                nameTW: '傳統陸上油氣',
                nameEN: 'Conventional Onshore',
                description: '在陸地進行傳統油氣田的探勘與生產。',
                esgDifferentiators: {
                    higherPriority: ['社區關係', '土地使用', '溫室氣體排放'],
                    lowerPriority: ['海洋生態影響']
                },
                matchingKeywords: ['陸上', 'onshore', '傳統油田', '陸域']
            },
            {
                id: 'offshore',
                nameTW: '海上油氣',
                nameEN: 'Offshore',
                description: '在海上平台進行油氣探勘與生產，包括淺水與深水作業。',
                esgDifferentiators: {
                    higherPriority: ['溢油預防', '海洋生態影響', '操作安全', '除役責任'],
                    lowerPriority: ['社區關係']
                },
                matchingKeywords: ['海上', 'offshore', '海洋平台', '深水', '淺水', '鑽井平台']
            },
            {
                id: 'unconventional',
                nameTW: '非傳統油氣',
                nameEN: 'Unconventional (Shale / Tight Oil)',
                description: '透過水力壓裂 (fracking) 等技術開採頁岩氣、緻密油等非傳統資源。',
                esgDifferentiators: {
                    higherPriority: ['水資源管理', '水力壓裂化學品', '誘發地震', '甲烷排放'],
                    lowerPriority: ['海洋生態影響']
                },
                matchingKeywords: ['頁岩', 'shale', '水力壓裂', 'fracking', '非傳統', '緻密油', 'tight oil']
            },
            {
                id: 'lng',
                nameTW: '液化天然氣 (LNG)',
                nameEN: 'LNG Production',
                description: '專注於天然氣液化與 LNG 出口設施的運營。',
                esgDifferentiators: {
                    higherPriority: ['能源管理', '甲烷排放', '製程安全'],
                    lowerPriority: ['社區關係']
                },
                matchingKeywords: ['LNG', '液化天然氣', '天然氣液化', 'liquefied natural gas']
            }
        ]
    },

    // ============================================================================
    // INFRASTRUCTURE (基礎建設)
    // ============================================================================
    'IF-EU': {
        industryCode: 'IF-EU',
        industryNameTW: '電力公用事業',
        industryNameEN: 'Electric Utilities & Power Generators',
        rationale: '電力事業的能源結構直接決定其碳排放強度。火力發電廠面臨能源轉型壓力，而再生能源發電廠則更關注土地使用與電網整合。',
        subCategories: [
            {
                id: 'thermal',
                nameTW: '火力發電',
                nameEN: 'Thermal Power Generation',
                description: '以煤炭、天然氣或石油為燃料的火力發電廠。',
                esgDifferentiators: {
                    higherPriority: ['溫室氣體排放', '空氣品質', '煤炭退場計劃', '轉型計劃'],
                    lowerPriority: ['生態影響']
                },
                matchingKeywords: ['火力', 'thermal', '燃煤', '燃氣', 'coal', 'gas-fired', 'CCGT']
            },
            {
                id: 'nuclear',
                nameTW: '核能發電',
                nameEN: 'Nuclear Power Generation',
                description: '運營核能發電廠，提供低碳基載電力。',
                esgDifferentiators: {
                    higherPriority: ['核能安全', '放射性廢棄物', '除役責任', '緊急應變'],
                    lowerPriority: ['溫室氣體排放']
                },
                matchingKeywords: ['核能', 'nuclear', '核電廠', '原子能']
            },
            {
                id: 'renewable',
                nameTW: '再生能源發電',
                nameEN: 'Renewable Power Generation',
                description: '運營太陽能、風力、水力等再生能源發電設施。',
                esgDifferentiators: {
                    higherPriority: ['土地使用', '生態影響', '電網整合', '產品生命週期'],
                    lowerPriority: ['溫室氣體排放', '空氣品質']
                },
                matchingKeywords: ['再生能源', 'renewable', '太陽能', '風力', '水力', 'solar', 'wind', 'hydro']
            },
            {
                id: 'transmission',
                nameTW: '輸配電',
                nameEN: 'Transmission & Distribution',
                description: '負責電力輸送與配電網路的運營與維護。',
                esgDifferentiators: {
                    higherPriority: ['電網韌性', '極端氣候調適', '野火預防', '能源可負擔性'],
                    lowerPriority: ['溫室氣體排放']
                },
                matchingKeywords: ['輸電', '配電', 'transmission', 'distribution', '電網', 'grid', '變電所']
            }
        ]
    },

    // ============================================================================
    // RESOURCE TRANSFORMATION (資源轉化)
    // ============================================================================
    'RT-CH': {
        industryCode: 'RT-CH',
        industryNameTW: '化學品',
        industryNameEN: 'Chemicals',
        rationale: '化學品產業涵蓋範圍極廣，從大宗化學品到特用化學品，其製程複雜度、危險性及環境影響差異很大。',
        subCategories: [
            {
                id: 'basic',
                nameTW: '基礎化學品',
                nameEN: 'Basic / Commodity Chemicals',
                description: '生產乙烯、丙烯、苯、甲醇等大宗化學品，通常為石化業上游。',
                esgDifferentiators: {
                    higherPriority: ['溫室氣體排放', '能源管理', '製程安全', '空氣品質'],
                    lowerPriority: ['產品安全標籤']
                },
                matchingKeywords: ['石化', 'petrochemical', '乙烯', '丙烯', '基礎化學', 'commodity']
            },
            {
                id: 'specialty',
                nameTW: '特用化學品',
                nameEN: 'Specialty Chemicals',
                description: '生產電子化學品、塗料、黏著劑、催化劑等高附加價值化學品。',
                esgDifferentiators: {
                    higherPriority: ['產品安全', '有害物質管理', 'REACH/RoHS 合規', '創新研發'],
                    lowerPriority: ['溫室氣體排放']
                },
                matchingKeywords: ['特用化學', 'specialty', '電子化學', '塗料', '黏著劑', '催化劑']
            },
            {
                id: 'agrochemical',
                nameTW: '農用化學品',
                nameEN: 'Agrochemicals',
                description: '生產農藥、肥料、除草劑等農業用化學品。',
                esgDifferentiators: {
                    higherPriority: ['產品環境影響', '生態毒性', '永續農業', '產品標籤'],
                    lowerPriority: ['溫室氣體排放']
                },
                matchingKeywords: ['農藥', 'pesticide', '肥料', 'fertilizer', '除草劑', 'herbicide', '農用']
            }
        ]
    }
};

/**
 * Get sub-classification options for a given SASB industry code
 */
export const getSubClassifications = (industryCode: string): IndustrySubClassification | null => {
    return SASB_SUB_CLASSIFICATIONS[industryCode] || null;
};

/**
 * Check if an industry has sub-classifications defined
 */
export const hasSubClassifications = (industryCode: string): boolean => {
    return industryCode in SASB_SUB_CLASSIFICATIONS;
};

/**
 * Get all industry codes that have sub-classifications
 */
export const getIndustriesWithSubClassifications = (): string[] => {
    return Object.keys(SASB_SUB_CLASSIFICATIONS);
};
