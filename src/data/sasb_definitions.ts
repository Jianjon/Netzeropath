export interface SASBIndustry {
    code: string;
    nameTW: string;
    nameEN: string;
    /** Official industry description from SASB Standards (Traditional Chinese) */
    description: string;
    /** Original English description from SASB PDF for reference */
    descriptionEN?: string;
    /** Key disclosure topics for this industry (preview for M0, detailed analysis in M1) */
    disclosureTopicsPreview?: string[];
}

export interface SASBSector {
    id: string;
    nameTW: string;
    nameEN: string;
    industries: SASBIndustry[];
}

export const SASB_TAXONOMY: SASBSector[] = [
    {
        id: 'consumer_goods',
        nameTW: '消費品',
        nameEN: 'Consumer Goods',
        industries: [
            {
                code: 'CG-AA',
                nameTW: '服飾、配件與鞋類',
                nameEN: 'Apparel, Accessories & Footwear',
                description: '包括涉及設計、製造、外包製造和銷售服裝、配件及鞋類的企業。供應鏈管理、原材料採購和化學品管理是關鍵議題。'
            },
            {
                code: 'CG-AM',
                nameTW: '電器與特種設備製造',
                nameEN: 'Appliance Manufacturing',
                description: '涉及家用電器及手動工具的設計與製造。重點在於產品生命週期管理、能源效率及材料安全。'
            },
            {
                code: 'CG-BF',
                nameTW: '建築產品與陳設',
                nameEN: 'Building Products & Furnishings',
                description: '包括設計和製造家居固定裝置、家具及建築材料的公司。產品的環境影響、木材採購及化學品安全是主要考量。'
            },
            {
                code: 'CG-EC',
                nameTW: '電子商務',
                nameEN: 'E-Commerce',
                description: '透過線上平台銷售商品的公司。數據隱私、碳足跡管理（物流）及包裝廢棄物是核心議題。'
            },
            {
                code: 'CG-HP',
                nameTW: '家居與個人用品',
                nameEN: 'Household & Personal Products',
                description: '生產化妝品、清潔用品及其他消費品的企業。關注化學成分安全、包裝生命週期及棕櫚油採購。'
            },
            {
                code: 'CG-MR',
                nameTW: '多線零售及分銷',
                nameEN: 'Multiline and Specialty Retailers & Distributors',
                description: '經營百貨公司、大賣場及專賣店的企業。勞動條件、供應鏈管理及能源效益是關鍵。'
            },
            {
                code: 'CG-TS',
                nameTW: '玩具與體育用品',
                nameEN: 'Toys & Sporting Goods',
                description: '製造玩具、運動器材及自行車的公司。產品安全（化學物質）、供應鏈勞工權益為主要風險。'
            }
        ]
    },
    {
        id: 'extractives',
        nameTW: '採掘與礦產加工',
        nameEN: 'Extractives & Minerals Processing',
        industries: [
            {
                code: 'EM-CO',
                nameTW: '煤炭運營',
                nameEN: 'Coal Operations',
                description: '涉及煤炭開採及加工的公司。溫室氣體排放、水資源管理及礦區復育是核心挑戰。'
            },
            {
                code: 'EM-CM',
                nameTW: '建築材料',
                nameEN: 'Construction Materials',
                description: '生產水泥、骨材、混凝土等材料。能源管理、空氣品質及生態影響為重點。'
            },
            {
                code: 'EM-IS',
                nameTW: '鋼鐵生產',
                nameEN: 'Iron & Steel Producers',
                description: '鋼鐵製造商。屬於高耗能產業，溫室氣體排放管理及廢棄物回收是關鍵。'
            },
            {
                code: 'EM-MM',
                nameTW: '金屬與採礦',
                nameEN: 'Metals & Mining',
                description: '開採各類金屬與非金屬礦產。包括水資源管理、廢棄物（尾礦）管理及社區關係。'
            },
            {
                code: 'EM-EP',
                nameTW: '石油與天然氣探勘與生產',
                nameEN: 'Oil & Gas – Exploration & Production',
                description: '從事油氣探勘及開採的上游業者。溫室氣體排放、水資源及生態衝擊管理至關重要。'
            },
            {
                code: 'EM-MD',
                nameTW: '石油與天然氣中游',
                nameEN: 'Oil & Gas – Midstream',
                description: '從事油氣運輸、儲存及加工。包括管線完整性、洩漏預防及排放控制。'
            },
            {
                code: 'EM-RM',
                nameTW: '石油與天然氣煉製與行銷',
                nameEN: 'Oil & Gas – Refining & Marketing',
                description: '負責煉油及銷售油品。製程安全、空氣排放及能源管理是主要議題。'
            },
            {
                code: 'EM-SV',
                nameTW: '石油與天然氣服務',
                nameEN: 'Oil & Gas – Services',
                description: '提供鑽井、完井及油田服務的承包商。操作安全及排放控制是重點。'
            }
        ]
    },
    {
        id: 'financials',
        nameTW: '金融',
        nameEN: 'Financials',
        industries: [
            {
                code: 'FN-AC',
                nameTW: '資產管理與託管活動',
                nameEN: 'Asset Management & Custody Activities',
                description: '管理客戶資產及提供託管服務。ESG整合投資、透明度及商業道德是關鍵。'
            },
            {
                code: 'FN-CB',
                nameTW: '商業銀行',
                nameEN: 'Commercial Banks',
                description: '提供貸款及存款服務的銀行。金融包容性、ESG風險放貸管理及系統性風險是重點。'
            },
            {
                code: 'FN-CF',
                nameTW: '消費金融',
                nameEN: 'Consumer Finance',
                description: '提供個人信貸、信用卡及支付服務。客戶隱私、銷售行為及 predatory lending 是主要風險。'
            },
            {
                code: 'FN-IN',
                nameTW: '保險',
                nameEN: 'Insurance',
                description: '提供人壽、財產及意外保險。氣候變遷風險模型、產品透明度及ESG投資管理。'
            },
            {
                code: 'FN-IB',
                nameTW: '投資銀行與經紀商',
                nameEN: 'Investment Banking & Brokerage',
                description: '提供併購顧問、承銷及交易服務。員工操守、風險管理及ESG整合。'
            },
            {
                code: 'FN-MF',
                nameTW: '抵押金融',
                nameEN: 'Mortgage Finance',
                description: '提供不動產抵押貸款融資。包括放貸公平性及氣候變遷對抵押資產的影響。'
            },
            {
                code: 'FN-EX',
                nameTW: '證券與商品交易所',
                nameEN: 'Security & Commodity Exchanges',
                description: '營運金融交易市場。系統穩定性、市場公平性及透明度。'
            }
        ]
    },
    {
        id: 'food_beverage',
        nameTW: '食品與飲料',
        nameEN: 'Food & Beverage',
        industries: [
            {
                code: 'FB-AG',
                nameTW: '農產品',
                nameEN: 'Agricultural Products',
                description: '種植作物及初級加工。水資源、氣候調適、土壤健康及供應鏈勞工權益。'
            },
            {
                code: 'FB-AB',
                nameTW: '酒精飲料',
                nameEN: 'Alcoholic Beverages',
                description: '釀造及蒸餾酒類。水資源管理、負責任行銷及包裝。'
            },
            {
                code: 'FB-FR',
                nameTW: '食品零售商與分銷商',
                nameEN: 'Food Retailers & Distributors',
                description: '超市及食品批發商。食品浪費、能源管理及供應鏈認證。'
            },
            {
                code: 'FB-MP',
                nameTW: '肉類、家禽與乳製品',
                nameEN: 'Meat, Poultry & Dairy',
                description: '畜牧及乳製品生產。溫室氣體（甲烷）、動物福利及抗生素使用。'
            },
            {
                code: 'FB-NB',
                nameTW: '非酒精飲料',
                nameEN: 'Non-Alcoholic Beverages',
                description: '軟性飲料及瓶裝水生產。水資源管理、包裝塑膠減量及健康與營養。'
            },
            {
                code: 'FB-PF',
                nameTW: '加工食品',
                nameEN: 'Processed Foods',
                description: '生產包裝食品。食品安全、包裝減量、健康營養及供應鏈採購。'
            },
            {
                code: 'FB-RN',
                nameTW: '餐飲服務',
                nameEN: 'Restaurants',
                description: '連鎖餐廳及餐飲服務。食品浪費、勞工權益及供應鏈管理。'
            },
            {
                code: 'FB-TB',
                nameTW: '菸草',
                nameEN: 'Tobacco',
                description: '菸草製品。公共衛生影響、行銷行為及供應鏈勞工。'
            }
        ]
    },
    {
        id: 'health_care',
        nameTW: '醫療保健',
        nameEN: 'Health Care',
        industries: [
            {
                code: 'HC-BP',
                nameTW: '生物科技與製藥',
                nameEN: 'Biotechnology & Pharmaceuticals',
                description: '藥物研發與製造。藥品可及性、臨床試驗安全及產品品質。'
            },
            {
                code: 'HC-DI',
                nameTW: '藥品零售商',
                nameEN: 'Drug Retailers',
                description: '藥局及藥品分銷。處方藥管理、各資隱私及能源效率。'
            },
            {
                code: 'HC-DY',
                nameTW: '醫療保健服務',
                nameEN: 'Health Care Delivery',
                description: '醫院及診所。病患安全、醫療品質、個資隱私及廢棄物管理。'
            },
            {
                code: 'HC-MC',
                nameTW: '醫療保健供應鏈',
                nameEN: 'Health Care Managed Care',
                description: '健康保險及管理式醫療。醫療可及性、顧客隱私及預防性健康。'
            },
            {
                code: 'HC-MS',
                nameTW: '醫療設備與用品',
                nameEN: 'Medical Equipment & Supplies',
                description: '製造醫療器材。產品安全、道德行銷及供應鏈管理。'
            }
        ]
    },
    {
        id: 'infrastructure',
        nameTW: '基礎建設',
        nameEN: 'Infrastructure',
        industries: [
            {
                code: 'IF-EU',
                nameTW: '電力公用事業',
                nameEN: 'Electric Utilities & Power Generators',
                description: '發電及輸配電。溫室氣體排放、能源轉型及電網韌性。'
            },
            {
                code: 'IF-EN',
                nameTW: '工程與營建服務',
                nameEN: 'Engineering & Construction Services',
                description: '大型基建工程承包。結構安全、勞工安全及建築生命週期影響。'
            },
            {
                code: 'IF-GU',
                nameTW: '燃氣公用事業',
                nameEN: 'Gas Utilities & Distributors',
                description: '天然氣配送。管線安全、甲烷逸散管理及能源可負擔性。'
            },
            {
                code: 'IF-HB',
                nameTW: '住宅營造',
                nameEN: 'Home Builders',
                description: '住宅開發與建設。土地利用生態影響、建築能效及勞工安全。'
            },
            {
                code: 'IF-RE',
                nameTW: '不動產',
                nameEN: 'Real Estate',
                description: '擁有或管理房地產。建築能效、氣候變遷適應及租戶健康。'
            },
            {
                code: 'IF-RS',
                nameTW: '不動產服務',
                nameEN: 'Real Estate Services',
                description: '房地產經紀與物業管理。專業誠信及建築永續性顧問。'
            },
            {
                code: 'IF-WM',
                nameTW: '廢棄物管理',
                nameEN: 'Waste Management',
                description: '垃圾收集與回收。掩埋場排放、回收率及勞工安全。'
            },
            {
                code: 'IF-WU',
                nameTW: '水資源公用事業',
                nameEN: 'Water Utilities',
                description: '供水與污水處理。水質安全、管線漏水管理及供水韌性。'
            }
        ]
    },
    {
        id: 'renewable_resources',
        nameTW: '可再生資源與替代能源',
        nameEN: 'Renewable Resources & Alternative Energy',
        industries: [
            {
                code: 'RR-BI',
                nameTW: '生物燃料',
                nameEN: 'Biofuels',
                description: '生產乙醇、生物柴油。生命週期排放、土地利用及糧食安全衝突。'
            },
            {
                code: 'RR-FM',
                nameTW: '林業管理',
                nameEN: 'Forestry Management',
                description: '木材種植與採伐。生態系保護、原住民權利及氣候變遷調適。'
            },
            {
                code: 'RR-FC',
                nameTW: '燃料電池與工業電池',
                nameEN: 'Fuel Cells & Industrial Batteries',
                description: '儲能技術製造。產品效率、原材料（如鋰、鈷）採購及回收利用。'
            },
            {
                code: 'RR-ST',
                nameTW: '太陽能技術',
                nameEN: 'Solar Technology',
                description: '太陽能面板製造與專案開發。有害物質管理及產品回收。'
            },
            {
                code: 'RR-WT',
                nameTW: '風能技術',
                nameEN: 'Wind Technology',
                description: '風機製造與維運。材料效率及生態影響（如鳥擊）。'
            },
            {
                code: 'RR-PP',
                nameTW: '紙漿與造紙產品',
                nameEN: 'Pulp & Paper Products',
                description: '紙張與紙漿生產。水資源使用、能源管理及森林永續採購。'
            }
        ]
    },
    {
        id: 'resource_transformation',
        nameTW: '資源轉化',
        nameEN: 'Resource Transformation',
        industries: [
            {
                code: 'RT-AE',
                nameTW: '航太與國防',
                nameEN: 'Aerospace & Defense',
                description: '製造飛機與國防設備。產品安全、燃料效率及供應鏈管理。'
            },
            {
                code: 'RT-CH',
                nameTW: '化學品',
                nameEN: 'Chemicals',
                description: '生產基礎與特用化學品。溫室氣體排放、有害物質管理及製程安全。'
            },
            {
                code: 'RT-CP',
                nameTW: '容器與包裝',
                nameEN: 'Containers & Packaging',
                description: '製造紙、塑膠、金屬包裝。原料回收、產品生命週期環境影響。'
            },
            {
                code: 'RT-EE',
                nameTW: '電氣與電子設備',
                nameEN: 'Electrical & Electronic Equipment',
                description: '製造電氣組件與照明設備。產品能效及電子廢棄物管理。'
            },
            {
                code: 'RT-IG',
                nameTW: '工業機械與大宗商品',
                nameEN: 'Industrial Machinery & Goods',
                description: '製造重型機械。產品燃油效率及再製造潛力。'
            }
        ]
    },
    {
        id: 'services',
        nameTW: '服務',
        nameEN: 'Services',
        industries: [
            {
                code: 'SV-AD',
                nameTW: '廣告與行銷',
                nameEN: 'Advertising & Marketing',
                description: '廣告代理。廣告誠信、數據隱私及社會影響。'
            },
            {
                code: 'SV-CA',
                nameTW: '賭場與博彩',
                nameEN: 'Casinos & Gaming',
                description: '經營賭場與線上博彩。負責任博彩、反洗錢及能源管理。'
            },
            {
                code: 'SV-ED',
                nameTW: '教育',
                nameEN: 'Education',
                description: '各級教育機構。教育品質、數據安全及學生就業力。'
            },
            {
                code: 'SV-HL',
                nameTW: '飯店與住宿',
                nameEN: 'Hotels & Lodging',
                description: '旅館營運。能源與水資源管理、勞動權益及生態旅遊。'
            },
            {
                code: 'SV-LF',
                nameTW: '休閒設施',
                nameEN: 'Leisure Facilities',
                description: '主題公園、健身房等。客戶安全及環境足跡。'
            },
            {
                code: 'SV-ME',
                nameTW: '媒體與娛樂',
                nameEN: 'Media & Entertainment',
                description: '內容製作與發行。內容多元性、知識產權保護及言論自由。'
            },
            {
                code: 'SV-PS',
                nameTW: '專業與商業服務',
                nameEN: 'Professional & Commercial Services',
                description: '顧問、人力資源等服務。專業誠信、員工多樣性及數據安全。'
            }
        ]
    },
    {
        id: 'technology',
        nameTW: '技術與通訊',
        nameEN: 'Technology & Communications',
        industries: [
            {
                code: 'TC-ES',
                nameTW: '電子製造服務與原始設計製造',
                nameEN: 'Electronic Manufacturing Services & ODM',
                description: '代工製造電子產品。勞工權益、水資源及化學品管理。'
            },
            {
                code: 'TC-HW',
                nameTW: '硬體',
                nameEN: 'Hardware',
                description: '品牌電腦及周邊設備。供應鏈責任、產品原料採購及產品回收。'
            },
            {
                code: 'TC-IM',
                nameTW: '網際網路媒體與服務',
                nameEN: 'Internet Media & Services',
                description: '搜尋引擎、社群媒體。數據隱私、內容審查及資料中心能耗。'
            },
            {
                code: 'TC-SC',
                nameTW: '半導體',
                nameEN: 'Semiconductors',
                description: '半導體產業包含設計或製造半導體元件、積體電路（IC）、其原材料與零組件，或資本設備的企業。部分企業為晶片設計公司提供外包製造、封裝組裝或其他服務。此產業是全球科技供應鏈的核心，其製造過程高度仰賴水資源與超純水、大量電力消耗，以及特殊化學品與氣體。吸引並留住高技術人才是產業競爭力的關鍵。',
                descriptionEN: 'The Semiconductors industry entities design or manufacture semiconductor devices, integrated circuits, their raw materials and components, or capital equipment. Some entities in the industry provide outsourced manufacturing, assembly or other services for designers of semiconductor devices.',
                disclosureTopicsPreview: [
                    '溫室氣體排放 (GHG Emissions)',
                    '製造過程能源管理',
                    '水資源管理',
                    '廢棄物管理',
                    '員工健康與安全',
                    '全球化技術人才招募與管理',
                    '產品生命週期管理',
                    '原物料採購',
                    '智慧財產權保護與競爭行為'
                ]
            },
            {
                code: 'TC-SI',
                nameTW: '軟體與IT服務',
                nameEN: 'Software & IT Services',
                description: '軟體開發及雲端服務。數據安全、系統穩定性及資料中心能效。'
            },
            {
                code: 'TC-TL',
                nameTW: '電信服務',
                nameEN: 'Telecommunication Services',
                description: '無線與固網通訊。網路韌性、數位包容性及客戶隱私。'
            }
        ]
    },
    {
        id: 'transportation',
        nameTW: '交通運輸',
        nameEN: 'Transportation',
        industries: [
            {
                code: 'TR-AF',
                nameTW: '航空貨運與物流',
                nameEN: 'Air Freight & Logistics',
                description: '空運物流服務。溫室氣體排放（燃料）及供應鏈管理。'
            },
            {
                code: 'TR-AL',
                nameTW: '航空公司',
                nameEN: 'Airlines',
                description: '客運航空。燃油效率、碳抵換及勞資關係。'
            },
            {
                code: 'TR-AP',
                nameTW: '汽車零部件',
                nameEN: 'Auto Parts',
                description: '製造汽車零組件。產品效率、材料採購及廢棄物管理。'
            },
            {
                code: 'TR-AU',
                nameTW: '汽車',
                nameEN: 'Automobiles',
                description: '製造乘用車與輕型卡車。燃油經濟性、電動車轉型及車輛安全。'
            },
            {
                code: 'TR-CR',
                nameTW: '汽車租賃',
                nameEN: 'Car Rental & Leasing',
                description: '車輛租賃服務。車隊燃油效率及客戶安全。'
            },
            {
                code: 'TR-CL',
                nameTW: '郵輪',
                nameEN: 'Cruise Lines',
                description: '郵輪旅遊。廢氣排放、海洋汙染防治及乘客安全。'
            },
            {
                code: 'TR-MT',
                nameTW: '海運',
                nameEN: 'Marine Transportation',
                description: '海運貨櫃與散裝運輸。船舶排放、生態影響及船員安全。'
            },
            {
                code: 'TR-RA',
                nameTW: '軌道交通',
                nameEN: 'Rail Transportation',
                description: '鐵路貨運與客運。燃油效率、事故預防及基礎設施維護。'
            },
            {
                code: 'TR-RO',
                nameTW: '道路運輸',
                nameEN: 'Road Transportation',
                description: '卡車貨運。燃油消耗、駕駛員工作條件及道路安全。'
            }
        ]
    },
];

// Import detailed content from separate file
import { getIndustryDetails } from './sasb_industry_details';

/**
 * Get industry by code with merged detailed content
 */
export const getIndustryByCode = (code: string): SASBIndustry | null => {
    for (const sector of SASB_TAXONOMY) {
        const industry = sector.industries.find(i => i.code === code);
        if (industry) {
            // Merge detailed content if available
            const details = getIndustryDetails(code);
            if (details) {
                return {
                    ...industry,
                    description: details.description,
                    descriptionEN: details.descriptionEN,
                    disclosureTopicsPreview: details.disclosureTopics,
                };
            }
            return industry;
        }
    }
    return null;
};

/**
 * Get industry by Traditional Chinese name with merged detailed content
 */
export const getIndustryByName = (nameTW: string): SASBIndustry | null => {
    for (const sector of SASB_TAXONOMY) {
        const industry = sector.industries.find(i => i.nameTW === nameTW);
        if (industry) {
            // Merge detailed content if available
            const details = getIndustryDetails(industry.code);
            if (details) {
                return {
                    ...industry,
                    description: details.description,
                    descriptionEN: details.descriptionEN,
                    disclosureTopicsPreview: details.disclosureTopics,
                };
            }
            return industry;
        }
    }
    return null;
};
