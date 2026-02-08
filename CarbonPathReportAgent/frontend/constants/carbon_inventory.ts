import type { Topic } from '../types';

export const TOPIC_CARBON: Topic = {
    id: 'T5',
    title: 'T5: 溫室氣體盤查 (Carbon Inventory)',
    description: '建立企業碳帳本的核心。學習如何依循 GHG Protocol 與 ISO 14064-1 標準，系統性地盤查範疇一、二、三的溫室氣體排放，並生成合規報告。',
    modules: [
        {
            id: 'C1_2',
            title: 'Scope 1 & 2: 營運邊界盤查',
            description: '整合範疇一（直接排放）與範疇二（能源間接排放）的盤查流程。包含排放源識別、活動數據收集、係數匹配與雙重報告計算。',
            icon: 'fa-solid fa-industry',
            learningObjectives: [
                '辨識固定、移動、製程、逸散與外購能源排放源。',
                '掌握活動數據收集標準與單據管理。',
                '應用雙重報告 (Location-based vs. Market-based)。',
                '運用 AI 輔助係數匹配與異常偵測。',
            ],
            deliverables: [
                'Scope 1 & 2 排放源清冊',
                '活動數據收集表',
                '排放量計算書',
            ],
        },
        {
            id: 'C3_GHG',
            title: 'Scope 3: GHG Protocol 價值鏈盤查',
            description: '依循 GHG Protocol 標準，盤查價值鏈上下游的 15 個類別。包含採購、物流、產品使用與廢棄等，適合供應鏈管理與 SBTi 目標設定。',
            icon: 'fa-solid fa-globe',
            learningObjectives: [
                '掌握 Scope 3 的 15 個類別定義與計算方法。',
                '運用支出法、平均數據法與混合法進行估算。',
                '識別價值鏈中的排放熱點 (Hotspots)。',
            ],
            deliverables: [
                'Scope 3 (15類別) 排放清冊',
                '價值鏈排放熱點分析',
            ],
        },
        {
            id: 'C3_ISO',
            title: 'ISO 14064-1 間接排放盤查',
            description: '依循 ISO 14064-1:2018 標準，盤查類別 3 至類別 6 的間接排放。建立重大性準則 (Significance Criteria)，篩選並報告重大間接排放。',
            icon: 'fa-solid fa-scale-balanced',
            learningObjectives: [
                '理解 ISO 14064-1 的 6 大類別架構 (Cat 1-6)。',
                '建立間接排放的重大性評估準則。',
                '將 GHG Protocol 數據映射至 ISO 格式。',
            ],
            deliverables: [
                '重大間接排放清冊',
                '重大性評估報告',
            ],
        },
        {
            id: 'C_Report',
            title: '盤查總結與報告確信',
            description: '彙整全範疇盤查數據，生成符合 ISO 14064-1 規範的溫室氣體盤查報告書，並執行內部稽核以準備第三方查證。',
            icon: 'fa-solid fa-file-signature',
            learningObjectives: [
                '彙整 Scope 1, 2, 3 數據並進行熱點分析。',
                '撰寫 ISO 14064-1 合規盤查報告書。',
                '執行不確定性評估與內部稽核。',
                '準備查證所需的佐證文件清單。',
            ],
            deliverables: [
                '溫室氣體盤查報告書 (GHG Inventory Report)',
                '不確定性評估報告',
                '內部稽核缺失改善表',
            ],
        },
        {
            id: 'C_Mgmt_Proc',
            title: '盤查管理程序 (Management Procedures)',
            description: '建立標準化盤查流程 (SOP)，包含組織邊界設定、基準年政策、不確定性評估與數據品質管理 (QA/QC)。',
            icon: 'fa-solid fa-book-open',
            learningObjectives: [
                '設定組織邊界 (營運控制權 vs. 股權比例)。',
                '定義 Scope 3 採用混合方法 (Hybrid Method) 之政策。',
                '建立 AI 輔助數據處理的品管機制 (AI Validation)。',
            ],
            deliverables: [
                '溫室氣體盤查管理程序書 (Management Manual)',
                '各類別權責與頻率清單',
                '不確定性評估計畫',
            ],
        },
    ],
};
