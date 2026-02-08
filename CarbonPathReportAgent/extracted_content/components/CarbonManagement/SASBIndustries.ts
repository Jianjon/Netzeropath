// IFRS S1 / SASB Industry Classification (Complete 77 Industries)
// Source: IFRS Sustainability Disclosure Standards (2023)

export const SASB_INDUSTRIES = {
    '消費品 (Consumer Goods)': {
        '服裝、配飾與鞋類': {
            en: 'Apparel, Accessories & Footwear',
            code: 'CG-AA',
            description: '設計、製造或銷售服裝、配飾、鞋類及相關產品'
        },
        '家電製造': {
            en: 'Appliance Manufacturing',
            code: 'CG-AM',
            description: '製造家用電器，如冰箱、洗衣機、空調等'
        },
        '建材與家具': {
            en: 'Building Products & Furnishings',
            code: 'CG-BF',
            description: '製造建築材料、家具及室內裝飾產品'
        },
        '電子商務': {
            en: 'E-Commerce',
            code: 'CG-EC',
            description: '透過網路平台銷售商品或服務'
        },
        '家庭與個人用品': {
            en: 'Household & Personal Products',
            code: 'CG-HP',
            description: '製造清潔用品、個人護理產品等'
        },
        '多元零售': {
            en: 'Multiline and Specialty Retailers & Distributors',
            code: 'CG-MR',
            description: '經營多元商品零售或專業零售通路'
        },
        '玩具與體育用品': {
            en: 'Toys & Sporting Goods',
            code: 'CG-TS',
            description: '設計、製造或銷售玩具及體育用品'
        }
    },
    '採掘與礦產加工 (Extractives & Minerals Processing)': {
        '建築材料': {
            en: 'Construction Materials',
            code: 'EM-CM',
            description: '生產水泥、混凝土、骨材等建築材料'
        },
        '煤炭開採': {
            en: 'Coal Operations',
            code: 'EM-CO',
            description: '開採、加工及銷售煤炭'
        },
        '鋼鐵生產': {
            en: 'Iron & Steel Producers',
            code: 'EM-IS',
            description: '生產鋼鐵及相關金屬產品'
        },
        '金屬與礦業': {
            en: 'Metals & Mining',
            code: 'EM-MM',
            description: '開採及加工金屬礦產（不含鋼鐵）'
        },
        '石油與天然氣 - 勘探與生產': {
            en: 'Oil & Gas - Exploration & Production',
            code: 'EM-EP',
            description: '探勘及開採石油與天然氣'
        },
        '石油與天然氣 - 中游': {
            en: 'Oil & Gas - Midstream',
            code: 'EM-MD',
            description: '運輸、儲存及批發石油與天然氣'
        },
        '石油與天然氣 - 精煉與行銷': {
            en: 'Oil & Gas - Refining & Marketing',
            code: 'EM-RM',
            description: '煉油及零售石油產品'
        },
        '石油與天然氣 - 服務': {
            en: 'Oil & Gas - Services',
            code: 'EM-SV',
            description: '提供油氣探勘、鑽井等技術服務'
        }
    },
    '金融 (Financials)': {
        '資產管理與託管': {
            en: 'Asset Management & Custody Activities',
            code: 'FN-AC',
            description: '管理投資組合或提供資產託管服務'
        },
        '商業銀行': {
            en: 'Commercial Banks',
            code: 'FN-CB',
            description: '提供存款、貸款及金融服務'
        },
        '消費金融': {
            en: 'Consumer Finance',
            code: 'FN-CF',
            description: '提供個人信貸、信用卡等消費金融服務'
        },
        '保險': {
            en: 'Insurance',
            code: 'FN-IN',
            description: '提供人壽、財產或再保險服務'
        },
        '投資銀行與經紀': {
            en: 'Investment Banking & Brokerage',
            code: 'FN-IB',
            description: '提供證券承銷、併購顧問及經紀服務'
        },
        '抵押貸款金融': {
            en: 'Mortgage Finance',
            code: 'FN-MF',
            description: '提供房屋貸款及相關金融服務'
        },
        '證券與商品交易所': {
            en: 'Security & Commodity Exchanges',
            code: 'FN-EX',
            description: '經營證券或商品交易平台'
        }
    },
    '食品與飲料 (Food & Beverage)': {
        '農產品': {
            en: 'Agricultural Products',
            code: 'FB-AG',
            description: '種植、養殖或加工農產品'
        },
        '酒精飲料': {
            en: 'Alcoholic Beverages',
            code: 'FB-AB',
            description: '生產或銷售啤酒、葡萄酒、烈酒等'
        },
        '食品零售與配送': {
            en: 'Food Retailers & Distributors',
            code: 'FB-FR',
            description: '經營超市、便利商店或食品批發'
        },
        '肉類、家禽與乳製品': {
            en: 'Meat, Poultry & Dairy',
            code: 'FB-MP',
            description: '加工肉類、家禽或乳製品'
        },
        '非酒精飲料': {
            en: 'Non-Alcoholic Beverages',
            code: 'FB-NB',
            description: '生產軟性飲料、果汁、茶飲等'
        },
        '加工食品': {
            en: 'Processed Foods',
            code: 'FB-PF',
            description: '製造包裝食品、調味料、零食等'
        },
        '餐廳': {
            en: 'Restaurants',
            code: 'FB-RN',
            description: '經營餐飲服務或連鎖餐廳'
        },
        '菸草': {
            en: 'Tobacco',
            code: 'FB-TB',
            description: '生產或銷售菸草製品'
        }
    },
    '醫療保健 (Health Care)': {
        '生物科技與製藥': {
            en: 'Biotechnology & Pharmaceuticals',
            code: 'HC-BP',
            description: '研發、製造或銷售藥品及生技產品'
        },
        '藥品零售': {
            en: 'Drug Retailers',
            code: 'HC-DR',
            description: '經營藥局或藥品零售通路'
        },
        '醫療保健配送': {
            en: 'Health Care Delivery',
            code: 'HC-DY',
            description: '提供醫院、診所等醫療服務'
        },
        '醫療保健配銷商': {
            en: 'Health Care Distributors',
            code: 'HC-DI',
            description: '批發或配送醫療用品及藥品'
        },
        '受管理照護': {
            en: 'Managed Care',
            code: 'HC-MC',
            description: '提供健康保險或管理式醫療服務'
        },
        '醫療設備與用品': {
            en: 'Medical Equipment & Supplies',
            code: 'HC-MS',
            description: '製造醫療器材、耗材或診斷設備'
        }
    },
    '基礎設施 (Infrastructure)': {
        '電力公用事業與發電商': {
            en: 'Electric Utilities & Power Generators',
            code: 'IF-EU',
            description: '發電、輸配電或經營電力公用事業'
        },
        '工程與建築服務': {
            en: 'Engineering & Construction Services',
            code: 'IF-EN',
            description: '提供工程設計或建築施工服務'
        },
        '天然氣公用事業與配送商': {
            en: 'Gas Utilities & Distributors',
            code: 'IF-GU',
            description: '輸配天然氣或經營天然氣公用事業'
        },
        '住宅建築': {
            en: 'Home Builders',
            code: 'IF-HB',
            description: '開發或建造住宅建築'
        },
        '房地產': {
            en: 'Real Estate',
            code: 'IF-RE',
            description: '持有、開發或管理不動產'
        },
        '房地產服務': {
            en: 'Real Estate Services',
            code: 'IF-RS',
            description: '提供不動產仲介、估價或管理服務'
        },
        '廢棄物管理': {
            en: 'Waste Management',
            code: 'IF-WM',
            description: '收集、處理或回收廢棄物'
        },
        '水利與公用事業': {
            en: 'Water Utilities & Services',
            code: 'IF-WU',
            description: '供水、污水處理或經營水利公用事業'
        }
    },
    '可再生資源與替代能源 (Renewable Resources & Alternative Energy)': {
        '生物燃料': {
            en: 'Biofuels',
            code: 'RR-BI',
            description: '生產生質柴油、生質酒精等生物燃料'
        },
        '林業管理': {
            en: 'Forestry Management',
            code: 'RR-FM',
            description: '經營林地或木材採伐'
        },
        '紙漿與紙製品': {
            en: 'Pulp & Paper Products',
            code: 'RR-PP',
            description: '製造紙漿、紙張或紙製品'
        },
        '太陽能技術與專案開發': {
            en: 'Solar Technology & Project Developers',
            code: 'RR-ST',
            description: '製造太陽能設備或開發太陽能電廠'
        },
        '風能技術與專案開發': {
            en: 'Wind Technology & Project Developers',
            code: 'RR-WT',
            description: '製造風力發電設備或開發風電專案'
        }
    },
    '資源轉型 (Resource Transformation)': {
        '航太與國防': {
            en: 'Aerospace & Defense',
            code: 'RT-AE',
            description: '製造航空器、國防裝備或提供相關服務'
        },
        '化學品': {
            en: 'Chemicals',
            code: 'RT-CH',
            description: '生產基礎化學品、特用化學品或農藥'
        },
        '容器與包裝': {
            en: 'Containers & Packaging',
            code: 'RT-CP',
            description: '製造金屬、塑膠或紙質容器及包裝材料'
        },
        '電氣與電子設備': {
            en: 'Electrical & Electronic Equipment',
            code: 'RT-EE',
            description: '製造電氣設備、電子零組件或工業電子產品'
        },
        '工業機械與商品': {
            en: 'Industrial Machinery & Goods',
            code: 'RT-IG',
            description: '製造工業機械、工具或重型設備'
        }
    },
    '服務 (Services)': {
        '廣告與行銷': {
            en: 'Advertising & Marketing',
            code: 'SV-AD',
            description: '提供廣告、行銷或公關服務'
        },
        '賭場與博弈': {
            en: 'Casinos & Gaming',
            code: 'SV-CA',
            description: '經營賭場或博弈事業'
        },
        '教育': {
            en: 'Education',
            code: 'SV-ED',
            description: '提供學校教育或職業訓練服務'
        },
        '飯店與住宿': {
            en: 'Hotels & Lodging',
            code: 'SV-HL',
            description: '經營飯店、旅館或住宿服務'
        },
        '休閒設施': {
            en: 'Leisure Facilities',
            code: 'SV-LF',
            description: '經營遊樂園、健身房或休閒娛樂設施'
        },
        '媒體與娛樂': {
            en: 'Media & Entertainment',
            code: 'SV-ME',
            description: '製作或發行影視、音樂或出版內容'
        },
        '專業與商業服務': {
            en: 'Professional & Commercial Services',
            code: 'SV-PS',
            description: '提供法律、會計、顧問或商業支援服務'
        }
    },
    '科技與通訊 (Technology & Communications)': {
        '電子製造服務與原始設計製造': {
            en: 'Electronic Manufacturing Services & Original Design Manufacturing',
            code: 'TC-ES',
            description: '提供電子產品代工製造或設計服務'
        },
        '硬體': {
            en: 'Hardware',
            code: 'TC-HW',
            description: '製造電腦、伺服器、儲存設備等硬體產品'
        },
        '網路媒體與服務': {
            en: 'Internet Media & Services',
            code: 'TC-IM',
            description: '提供網路內容、搜尋引擎或線上服務'
        },
        '半導體': {
            en: 'Semiconductors',
            code: 'TC-SC',
            description: '設計或製造半導體晶片及相關產品'
        },
        '軟體與資訊科技服務': {
            en: 'Software & IT Services',
            code: 'TC-SI',
            description: '開發軟體或提供資訊科技服務'
        },
        '電信服務': {
            en: 'Telecommunication Services',
            code: 'TC-TL',
            description: '提供有線、無線或網路通訊服務'
        }
    },
    '運輸 (Transportation)': {
        '航空貨運與物流': {
            en: 'Air Freight & Logistics',
            code: 'TR-AF',
            description: '提供航空貨運或綜合物流服務'
        },
        '航空公司': {
            en: 'Airlines',
            code: 'TR-AL',
            description: '經營客運或貨運航空服務'
        },
        '汽車': {
            en: 'Automobiles',
            code: 'TR-AU',
            description: '製造汽車、卡車或其他機動車輛'
        },
        '汽車零件': {
            en: 'Auto Parts',
            code: 'TR-AP',
            description: '製造汽車零組件或售後市場產品'
        },
        '郵輪': {
            en: 'Cruise Lines',
            code: 'TR-CL',
            description: '經營郵輪旅遊服務'
        },
        '海運': {
            en: 'Marine Transportation',
            code: 'TR-MT',
            description: '提供海上貨運或客運服務'
        },
        '鐵路運輸': {
            en: 'Rail Transportation',
            code: 'TR-RA',
            description: '經營鐵路貨運或客運服務'
        },
        '道路運輸': {
            en: 'Road Transportation',
            code: 'TR-RO',
            description: '提供公路貨運或客運服務'
        }
    }
};

// Helper function to get all industries as flat list
export const getAllIndustries = (): Array<{
    sector: string;
    industry: string;
    code: string;
    en: string;
    description: string;
}> => {
    const result: Array<{
        sector: string;
        industry: string;
        code: string;
        en: string;
        description: string;
    }> = [];

    Object.entries(SASB_INDUSTRIES).forEach(([sector, industries]) => {
        Object.entries(industries).forEach(([industry, details]) => {
            result.push({
                sector,
                industry,
                code: details.code,
                en: details.en,
                description: details.description
            });
        });
    });

    return result;
};

// Helper function to search industries
export const searchIndustries = (query: string): Array<{
    sector: string;
    industry: string;
    code: string;
    en: string;
    description: string;
}> => {
    const allIndustries = getAllIndustries();
    const lowerQuery = query.toLowerCase();

    return allIndustries.filter(item =>
        item.industry.toLowerCase().includes(lowerQuery) ||
        item.en.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery) ||
        item.code.toLowerCase().includes(lowerQuery)
    );
};
