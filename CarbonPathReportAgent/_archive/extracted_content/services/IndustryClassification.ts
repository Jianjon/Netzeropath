// IFRS S1 / SASB Industry Classification (Updated 2024 - 87 Industries)
// Source: IFRS Sustainability Disclosure Standards

export const IFRS_SASB_INDUSTRIES = {
    '消費者商品 (Consumer Goods)': [
        '服飾、配件與鞋類',
        '汽車零售商',
        '建材與家居裝修零售',
        '家用與個人用品',
        '家具與家居用品',
        '電器製造',
        '玩具與體育用品',
        '其他專賣店（獨立商店）',
        '百貨公司與大賣場',
        '電子商務'
    ],
    '服務 (Services)': [
        '餐飲服務',
        '旅館與娛樂',
        '娛樂與主題樂園',
        '媒體與娛樂內容',
        '廣告與行銷',
        '教育服務',
        '垃圾處理服務（非公用事業類）',
        '專業與商業服務',
        '人力派遣與就業服務',
        '資訊科技服務外包',
        '房地產服務（管理/仲介）'
    ],
    '金融 (Financials)': [
        '商業銀行',
        '投資銀行與資本市場',
        '資產管理與基金',
        '保險',
        '創投與私募',
        '房地產投資信託（REITs）',
        '消費金融',
        '抵押貸款與金融'
    ],
    '科技與通訊 (Technology & Communications)': [
        '軟體與 IT 服務',
        '互聯網媒體',
        '電子製造服務',
        '半導體',
        '電子設備、儀器與元件',
        '電信服務',
        '通訊硬體',
        '數位基礎設施（雲端/資料中心）'
    ],
    '醫療保健 (Healthcare)': [
        '生物科技',
        '製藥',
        '醫療器材',
        '醫療服務',
        '藥品零售',
        '醫療管理 / 健保支付'
    ],
    '資源轉換 (Resource Transformation)': [
        '航太與國防',
        '汽車製造',
        '工業機械',
        '電器與電子設備（重工）',
        '建築材料',
        '金屬加工',
        '化學製造',
        '包裝材料'
    ],
    '可再生資源與替代能源 (Renewable Resources & Alternative Energy)': [
        '太陽能',
        '風能',
        '生質燃料',
        '燃料電池與儲能',
        '林業管理',
        '紙與木材製造'
    ],
    '食品與飲料 (Food & Beverage)': [
        '農產品',
        '肉品、家禽、畜牧',
        '飲料',
        '加工食品',
        '食品經銷與批發',
        '便利商店',
        '餐廳（部分分類交叉）'
    ],
    '提煉與礦產加工 (Extractives & Minerals Processing)': [
        '石油與天然氣—勘探生產',
        '石油與天然氣—中游運輸',
        '石油與天然氣—煉製與行銷',
        '石油與天然氣—服務',
        '煤礦開採',
        '金屬與礦物採掘',
        '建材（礦物）',
        '石化與化工（含肥料）',
        '砂石、礦砂',
        '鑄造與冶煉'
    ],
    '交通運輸 (Transportation)': [
        '航空運輸',
        '海運',
        '公路與鐵路運輸',
        '物流',
        '機場與港口營運'
    ],
    '基礎設施 (Infrastructure)': [
        '電力公用事業',
        '天然氣公用事業',
        '水務與汙水處理',
        '廢棄物管理（公用事業類）',
        '建築承包',
        '房地產營運（物業/開發）',
        '通訊基礎設施（基地台/塔台）',
        '道路、橋樑與公共建設'
    ]
};

export interface CompanyIndustryProfile {
    id: string;
    companyName: string;
    sector: string;
    industry: string;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
}

export const getTotalIndustries = (): number => {
    return Object.values(IFRS_SASB_INDUSTRIES).reduce((sum, industries) => sum + industries.length, 0);
};

export const searchIndustries = (query: string): Array<{ sector: string; industry: string }> => {
    const results: Array<{ sector: string; industry: string }> = [];
    const lowerQuery = query.toLowerCase();

    Object.entries(IFRS_SASB_INDUSTRIES).forEach(([sector, industries]) => {
        industries.forEach(industry => {
            if (industry.toLowerCase().includes(lowerQuery) || sector.toLowerCase().includes(lowerQuery)) {
                results.push({ sector, industry });
            }
        });
    });

    return results;
};
