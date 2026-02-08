export type IndustryProfile = 'F&B' | 'Manufacturing' | 'Hospital' | 'School' | 'Tech' | 'General';

export interface ActivityPreset {
    name: string;
    unit?: string;
    notes?: string; // e.g. "AI Suggestion"
}

// Map Category ID (e.g., 'cat1') to list of activities
export type CategoryPresetMap = Record<string, ActivityPreset[]>;

export const INDUSTRY_ACTIVITY_PRESETS: Record<IndustryProfile, CategoryPresetMap> = {
    'F&B': {
        'cat1': [ // 購買商品與服務
            { name: '食材採購 - 肉類 (Beef/Pork/Poultry)', unit: 'kg' },
            { name: '食材採購 - 蔬菜與水果', unit: 'kg' },
            { name: '食材採購 - 海鮮水產', unit: 'kg' },
            { name: '食材採購 - 乳製品', unit: 'kg' },
            { name: '包材 - 外帶紙盒/紙袋', unit: '件' },
            { name: '包材 - 一次性杯具與吸管', unit: '件' },
            { name: '清潔用品採購', unit: 'TWD' },
            { name: '餐具清洗外包服務', unit: 'TWD' },
            { name: '廚餘處理委外服務', unit: 'TWD' },
        ],
        'cat2': [ // 資本財
            { name: '廚房設備 (冰箱/冷凍櫃)', unit: '台' },
            { name: '廚房設備 (瓦斯爐/烤箱)', unit: '台' },
            { name: '洗碗機', unit: '台' },
            { name: '店面裝潢工程', unit: 'TWD' },
            { name: 'POS 機系統硬體', unit: '台' },
            { name: '桌椅傢俱', unit: '件' },
        ],
        'cat3': [ // 燃料與能源相關
            { name: '瓦斯供應 (上游排放)', unit: 'm3' },
            { name: '電力傳輸損失 (T&D Losses)', unit: 'kWh' },
        ],
        'cat4': [ // 上游運輸
            { name: '食材配送里程 (供應商至餐廳)', unit: 'km' },
            { name: '外送包材運輸', unit: 't*km' },
        ],
        'cat5': [ // 廢棄物
            { name: '廚餘處理量', unit: 'kg' },
            { name: '一次性包材廢棄', unit: 'kg' },
            { name: '可回收物 (瓶罐/紙箱)', unit: 'kg' },
        ],
        'cat6': [ // 商務旅行
            { name: '員工教育訓練差旅', unit: 'TWD' },
            { name: '主管外出採購/訪談', unit: 'km' },
        ],
        'cat7': [ // 員工通勤
            { name: '員工通勤 - 機車', unit: 'km' },
            { name: '員工通勤 - 大眾運輸', unit: 'km' },
            { name: '員工通勤 - 汽車', unit: 'km' },
        ],
        'cat8': [ // 上游租賃
            { name: '租用場地 (共享廚房/店面)', unit: 'm2' },
            { name: '冷凍倉儲租賃', unit: 'm2' },
        ]
    },
    'Manufacturing': {
        'cat1': [
            { name: '原物料採購 - 鋼材/金屬', unit: 'kg' },
            { name: '原物料採購 - 塑料/橡膠', unit: 'kg' },
            { name: '化學品採購', unit: 'kg' },
            { name: '包材 - 紙箱/棧板', unit: 'kg' },
            { name: '包材 - 緩衝材料', unit: 'kg' },
            { name: '委外加工服務', unit: 'TWD' },
            { name: '工業清洗服務', unit: 'TWD' },
        ],
        'cat2': [
            { name: '機器設備 (生產機台)', unit: '台' },
            { name: '工廠設施改裝', unit: 'TWD' },
            { name: '廠房空調設備', unit: '台' },
        ],
        'cat3': [
            { name: '外購蒸氣供應', unit: 'MJ' },
            { name: '壓縮空氣外包', unit: 'm3' },
            { name: '上游燃料開採排放', unit: 'kWh' },
        ],
        'cat4': [
            { name: '材料運輸 (陸運)', unit: 't*km' },
            { name: '材料運輸 (海運 TEU)', unit: 't*km' },
        ],
        'cat5': [
            { name: '一般工業廢棄物', unit: 'kg' },
            { name: '危險廢棄物', unit: 'kg' },
            { name: '廢金屬回收', unit: 'kg' },
        ],
        'cat6': [
            { name: '海外展覽差旅', unit: 'TWD' },
            { name: '工程師出差', unit: 'km' },
        ],
        'cat7': [
            { name: '員工通勤 - 汽車', unit: 'km' },
            { name: '員工通勤 - 機車', unit: 'km' },
            { name: '廠區接駁車', unit: 'km' },
        ],
        'cat11': [
            { name: '產品使用耗能 (如家電)', unit: 'kWh' },
        ],
        'cat12': [
            { name: '產品報廢 - 塑料回收', unit: 'kg' },
            { name: '產品報廢 - 金屬回收', unit: 'kg' },
        ]
    },
    'Hospital': {
        'cat1': [
            { name: '醫療耗材 - 針頭/注射器', unit: '件' },
            { name: '醫療耗材 - 檢驗試劑', unit: '件' },
            { name: '醫療耗材 - 手套/防護衣', unit: '件' },
            { name: '藥品採購', unit: 'TWD' },
            { name: '清潔與消毒服務', unit: 'TWD' },
            { name: '洗滌外包 (床單/被服/制服)', unit: 'kg' },
        ],
        'cat3': [
            { name: '上游電力損失', unit: 'kWh' },
            { name: '醫療氣體 (氧氣/笑氣) 上游排放', unit: 'kg' },
        ],
        'cat5': [
            { name: '一般醫療廢棄物', unit: 'kg' },
            { name: '感染性廢棄物', unit: 'kg' },
        ]
    },
    'School': {
        'cat1': [
            { name: '教科書與圖書採購', unit: 'TWD' },
            { name: '教學耗材 (實驗室/美術)', unit: 'TWD' },
            { name: '校園餐飲外包服務', unit: 'TWD' },
            { name: '學生活動/營隊委外', unit: 'TWD' },
        ],
        'cat5': [
            { name: '一般生活垃圾', unit: 'kg' },
            { name: '資源回收物', unit: 'kg' },
        ],
        'cat6': [
            { name: '教師學術研討會差旅', unit: 'km' },
        ],
        'cat7': [
            { name: '教職員通勤', unit: 'km' },
            { name: '學生通學 (公車/校車)', unit: 'km' },
            { name: '學生通學 (機車/家長接送)', unit: 'km' },
        ]
    },
    'Tech': {
        'cat1': [
            { name: '高純度化學品', unit: 'kg' },
            { name: '晶圓/半導體材料', unit: 'pcs' },
            { name: '精密設備零件與材料', unit: 'kg' },
            { name: '無塵衣清洗外包', unit: 'kg' },
        ],
        'cat2': [
            { name: 'EUV 曝光機台', unit: '台' },
            { name: '自動化生產設備', unit: '台' },
            { name: '測試設備', unit: '台' },
        ],
        'cat4': [
            { name: '半導體物流 (高價值空運)', unit: 't*km' },
            { name: '精密設備運輸', unit: 'km' },
        ],
        'cat5': [
            { name: '化學廢液', unit: 'L' },
            { name: '特殊有害物質廢棄', unit: 'kg' },
            { name: '電子廢棄物', unit: 'kg' },
        ]
    },
    'General': {} // Fallback
};

export const detectIndustryProfile = (sasbString: string): IndustryProfile => {
    const s = sasbString.toLowerCase();

    if (s.includes('food') || s.includes('beverage') || s.includes('restaurant')) return 'F&B';
    if (s.includes('health') || s.includes('hospital') || s.includes('medical') || s.includes('care')) return 'Hospital';
    if (s.includes('education') || s.includes('school') || s.includes('university')) return 'School';
    if (s.includes('semiconductor') || s.includes('electronic') || s.includes('technology') || s.includes('hardware')) return 'Tech';
    if (s.includes('manufacturing') || s.includes('industrial') || s.includes('chemical') || s.includes('machinery')) return 'Manufacturing';

    // Default mappings for other sectors that might fit
    if (s.includes('service') || s.includes('hotel')) return 'F&B'; // Maybe generic service, but let's stick to requested specific ones

    return 'General';
};
