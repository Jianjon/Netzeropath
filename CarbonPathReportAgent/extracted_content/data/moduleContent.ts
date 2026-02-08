import { ModuleNode } from '../types/learningTypes';
import { ModuleData } from '../components/shared/ModuleDashboardLayout';

export const PLATFORM_MODULES: ModuleNode[] = [
    {
        id: 'm0',
        title: '模組 0: 專案管理 (Project Nexus)',
        description: '建立與管理公司的基礎資料檔案',
        children: [
            { id: 'profile-manager', title: '專案管理' }
        ]
    },
    {
        id: 'm1',
        title: '模組 1: 碳管理 (Carbon Management)',
        description: '組織型與產品型碳管理的完整循環',
        children: [
            {
                id: 'carbon-inventory',
                title: '1.1 碳盤查 (ISO 14064-1)',
                children: [
                    { id: 'carbon-inventory-scope12', title: '1.1.1 範疇一 & 二' },
                    { id: 'carbon-inventory-scope3-iso', title: '1.1.2 範疇三 (ISO)' },
                    { id: 'carbon-inventory-scope3-ghg', title: '1.1.3 範疇三 (GHG)' },
                    { id: 'carbon-inventory-verification', title: '1.1.4 盤查管理程序' }
                ]
            },
            {
                id: 'carbon-footprint',
                title: '1.2 碳足跡 (ISO 14067)',
                children: [
                    { id: 'carbon-footprint-product', title: '1.2.1 產品碳足跡' },
                    { id: 'carbon-footprint-service', title: '1.2.2 服務碳足跡' }
                ]
            },
            { id: 'sbti', title: '1.3 SBTi 減量目標' },
            { id: 'carbon-reduction', title: '1.4 碳減量 (ISO 14064-2)' },
            { id: 'carbon-neutrality', title: '1.5 碳中和 (ISO 14068-1)' },
            { id: 'carbon-fee', title: '1.6 碳費申報' },
            { id: 'cbam', title: '1.7 CBAM' }
        ]
    },
    {
        id: 'm2',
        title: '模組 2: ESG 報告書 (ESG Report)',
        description: '符合 GRI 標準的完整 ESG 永續報告書',
        children: [
            { id: 'esg-materiality', title: '2.1 重大議題鑑別' },
            {
                id: 'esg-environment-overview',
                title: '2.2 環境 (Environment)',
                children: [
                    { id: 'esg-environment-energy', title: '2.2.1 能源管理' },
                    { id: 'esg-environment-water', title: '2.2.2 水資源管理' },
                    { id: 'esg-environment-waste', title: '2.2.3 廢棄物管理' },
                    { id: 'esg-environment-bio', title: '2.2.4 生物多樣性' }
                ]
            },
            {
                id: 'esg-social-overview',
                title: '2.3 社會 (Social)',
                children: [
                    { id: 'esg-social-workplace', title: '2.3.1 幸福職場與人才' },
                    { id: 'esg-social-human-rights', title: '2.3.2 人權保障' },
                    { id: 'esg-social-participation', title: '2.3.3 社會參與' },
                    { id: 'esg-social-product', title: '2.3.4 產品責任' }
                ]
            },
            {
                id: 'esg-governance-overview',
                title: '2.4 治理 (Governance)',
                children: [
                    { id: 'esg-governance-corporate', title: '2.4.1 公司治理' },
                    { id: 'esg-governance-supply-chain', title: '2.4.2 供應鏈管理' },
                    { id: 'esg-governance-economic', title: '2.4.3 經濟績效與稅務' }
                ]
            },
            { id: 'esg-report-integration', title: '2.5 ESG 報告書整合' },
            { id: 'esg-performance', title: '2.6 績效與確信' }
        ]
    },
    {
        id: 'm3',
        title: '模組 3: SASB + IFRS S1',
        description: '符合 IFRS S1 的永續相關財務資訊揭露',
        children: [
            { id: 'sasb', title: '3.1 SASB 產業準則' },
            { id: 'ifrs-s1', title: '3.2 IFRS S1 一般揭露' }
        ]
    },
    {
        id: 'm4',
        title: '模組 4: TCFD + IFRS S2',
        description: '符合 TCFD 與 IFRS S2 的氣候相關財務揭露報告',
        children: [
            { id: 'tcfd', title: '4.1 TCFD 氣候揭露' },
            { id: 'ifrs-s2', title: '4.2 IFRS S2 財務量化' }
        ]
    },
    {
        id: 'm5',
        title: '模組 5: AI 教學 (AI Learning)',
        description: '客製化的 ESG/永續知識學習路徑',
        children: [
            { id: 'ai-learning', title: '學習中心' }
        ]
    }
];

// LEARNING_MODULES: Filtered version for AI Learning Center
// Excludes Module 0 (Project Nexus) and Module 5 (AI Learning) to focus on knowledge-based content
export const LEARNING_MODULES: ModuleNode[] = PLATFORM_MODULES.filter(
    module => module.id !== 'm0' && module.id !== 'm5'
);

// MODULE_CONTENT: Dashboard data for all modules and sub-modules
// Based on README.md and PLATFORM_ARCHITECTURE.md
export const MODULE_CONTENT: Record<string, ModuleData> = {
    // ========== Module 0: Project Nexus ==========
    'project-nexus': {
        id: 'project-nexus',
        title: '專案管理 (Project Nexus)',
        breadcrumbs: ['模組 0', '專案管理'],
        badge: { text: '核心模組', color: 'blue' },
        standard: 'Enterprise Data Management',
        objective: '建立與管理公司的基礎資料檔案，作為所有 ESG 模組的共用基礎',
        stages: [
            { title: '公司基本資料', description: '設定公司名稱、統編、產業類別', agent: 'ProfileManager', status: 'completed' },
            { title: '業務資訊收集', description: '營收、員工數、據點分佈', agent: 'DataCollector', status: 'completed' },
            { title: '永續現況盤點', description: '評估當前 ESG 成熟度與目標', agent: 'GapAnalyzer', status: 'pending' },
            { title: '系統設定', description: '使用者權限與模組配置', agent: 'SystemAdmin', status: 'completed' }
        ],
        deliverables: ['公司履歷表', '營運邊界設定', '永續路徑圖', '系統配置檔']
    },

    // ========== Module 1: Carbon Management ==========

    'carbon-inventory': {
        id: 'carbon-inventory',
        title: '碳盤查 (ISO 14064-1)',
        breadcrumbs: ['碳管理', '碳盤查'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'ISO 14064-1:2018 或 GHG Protocol Corporate Standard',
        objective: '完成組織型溫室氣體盤查,建立排放基線,作為所有碳管理模組的前置條件',
        stages: [
            { title: '範疇一 & 二', description: '固定/移動燃燒源、外購電力排放', agent: 'InventoryAgent', status: 'pending', link: 'carbon-inventory-scope12' },
            { title: '範疇三 (ISO)', description: 'ISO 14064-1 重大性評估路徑', agent: 'Scope3Agent_ISO', status: 'pending', link: 'carbon-inventory-scope3-iso' },
            { title: '範疇三 (GHG)', description: 'GHG Protocol 15 類別完整盤查', agent: 'Scope3Agent_GHG', status: 'pending', link: 'carbon-inventory-scope3-ghg' },
            { title: '第三方查證', description: '查證準備與聲明書取得', agent: 'VerificationPrep', status: 'pending', link: 'carbon-inventory-verification' }
        ],
        deliverables: ['組織邊界聲明書', '排放源清單', '排放量計算表', 'ISO 14064-1 盤查報告書']
    },

    'carbon-inventory-scope12': {
        id: 'carbon-inventory-scope12',
        title: '範疇一 & 二盤查',
        breadcrumbs: ['碳管理', '碳盤查', '範疇一 & 二'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'ISO 14064-1:2018 / GHG Protocol',
        objective: '量化組織邊界內的直接排放(範疇一)與能源間接排放(範疇二)',
        stages: [
            { title: '固定燃燒源', description: '鍋爐、加熱爐、發電機', agent: 'Scope1Agent', status: 'pending' },
            { title: '移動燃燒源', description: '公務車、堆高機、船舶', agent: 'Scope1Agent', status: 'pending' },
            { title: '外購電力', description: '市場基礎法 vs 地點基礎法', agent: 'Scope2Agent', status: 'pending' },
            { title: '排放強度', description: 'tCO2e/營收、tCO2e/員工數', agent: 'IntensityCalculator', status: 'pending' }
        ],
        deliverables: ['範疇一排放清單', '範疇二排放清單', '排放強度指標', '基準年設定']
    },

    'carbon-inventory-scope3-iso': {
        id: 'carbon-inventory-scope3-iso',
        title: '範疇三盤查 (ISO 14064-1 路徑)',
        breadcrumbs: ['碳管理', '碳盤查', '範疇三 (ISO)'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'ISO 14064-1:2018 (重大性評估)',
        objective: '依據 ISO 規範，透過重大性評估篩選並量化顯著間接排放',
        stages: [
            { title: '重大性評估', description: '影響程度 × 數據可得性評分', agent: 'MaterialityAssessor', status: 'pending' },
            { title: '邊界篩選', description: '選定 3-6 個重大類別', agent: 'Scope3Agent_ISO', status: 'pending' },
            { title: '數據收集', description: '針對重大類別進行精算 (通勤/差旅等)', agent: 'DataCollector', status: 'pending' },
            { title: '排除說明', description: '生成未納入類別的排除理由書', agent: 'ComplianceChecker', status: 'pending' }
        ],
        deliverables: ['重大性矩陣', '邊界篩選報告', '排除理由說明書', 'ISO 範疇三清冊']
    },

    'carbon-inventory-scope3-ghg': {
        id: 'carbon-inventory-scope3-ghg',
        title: '範疇三盤查 (GHG Protocol 路徑)',
        breadcrumbs: ['碳管理', '碳盤查', '範疇三 (GHG)'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GHG Protocol Scope 3 Standard',
        objective: '完整盤查 15 個類別，建立價值鏈排放全貌',
        stages: [
            { title: '15類別全面盤查', description: '逐一檢視 15 個類別 (不可排除)', agent: 'Scope3Agent_GHG', status: 'pending' },
            { title: '數據品質評估', description: 'Tier 1/2/3 數據分級', agent: 'DataQualityAssessor', status: 'pending' },
            { title: '熱點分析', description: '識別排放佔比最高之類別', agent: 'HotspotAnalyzer', status: 'pending' },
            { title: '供應鏈議合', description: '針對關鍵供應商發送問卷', agent: 'SupplyChainAgent', status: 'pending' }
        ],
        deliverables: ['15類別排放清單', '數據品質矩陣', '熱點分析報告', '供應鏈議合紀錄']
    },

    'carbon-inventory-verification': {
        id: 'carbon-inventory-verification',
        title: '盤查管理程序',
        breadcrumbs: ['碳管理', '碳盤查', '管理程序'],
        badge: { text: '制度建立', color: 'purple' },
        standard: 'ISO 14064-1:2018 Ch.8',
        objective: '依據盤查結果，建立企業專屬的溫室氣體盤查管理程序書 (SOP)',
        stages: [
            { title: '程序架構設定', description: '定義盤查邊界、基準年與修訂規則', agent: 'ProcedureArchitect', status: 'pending' },
            { title: '權責與頻率', description: '設定各排放源之數據收集頻率與負責人', agent: 'RoleManager', status: 'pending' },
            { title: '數據品質規範', description: '制定數據品質管理 (QA/QC) 與不確定性評估流程', agent: 'QualityManager', status: 'pending' },
            { title: '程序書生成', description: '自動生成完整「溫室氣體盤查管理程序書」', agent: 'DocGenerator', status: 'pending' }
        ],
        deliverables: ['盤查管理程序書', '數據收集規範表', '內部查證計畫', '管理審查紀錄']
    },

    'carbon-footprint': {
        id: 'carbon-footprint',
        title: '產品碳足跡 (ISO 14067)',
        breadcrumbs: ['碳管理', '產品碳足跡'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'ISO 14067:2018',
        objective: '針對特定產品進行生命週期碳排放評估,取得碳足跡標籤',
        stages: [
            { title: 'PCR 選擇', description: '產品類別規則選擇', agent: 'ProductLCAAgent', status: 'pending' },
            { title: '生命週期盤查', description: '原料、製造、配送、使用、廢棄', agent: 'LCIAgent', status: 'pending' },
            { title: '衝擊評估', description: '碳足跡計算與熱點分析', agent: 'LCIAAgent', status: 'pending' },
            { title: '減量方案', description: '減量潛力評估與成本效益分析', agent: 'ReductionPlanner', status: 'pending' }
        ],
        deliverables: ['生命週期盤查清冊', '碳足跡計算報告', '熱點分析圖', 'ISO 14067 報告書']
    },

    'carbon-footprint-product': {
        id: 'carbon-footprint-product',
        title: '產品碳足跡 (Product Carbon Footprint)',
        breadcrumbs: ['碳管理', '產品碳足跡', '產品'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'ISO 14067:2018 (B2B/B2C)',
        objective: '評估實體產品全生命週期碳排放,包含供應鏈管理',
        stages: [
            { title: 'PCR 選擇', description: '依據產品類別選擇適用規則', agent: 'ProductLCAAgent', status: 'pending' },
            { title: '供應鏈管理', description: 'B2B 供應商數據收集與議合', agent: 'SupplyChainAgent', status: 'pending' },
            { title: '生命週期盤查', description: 'Cradle-to-Gate (B2B) 或 Cradle-to-Grave (B2C)', agent: 'LCIAgent', status: 'pending' },
            { title: '碳標籤申請', description: '產品碳標籤或減碳標籤申請', agent: 'LabelApplication', status: 'pending' }
        ],
        deliverables: ['產品碳足跡報告', '供應商排放數據', '碳標籤證書', '減量承諾']
    },

    'carbon-footprint-service': {
        id: 'carbon-footprint-service',
        title: '服務碳足跡 (Service Carbon Footprint)',
        breadcrumbs: ['碳管理', '產品碳足跡', '服務'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'ISO 14067:2018 (Service)',
        objective: '評估服務流程(如運輸、餐飲、金融)的碳排放',
        stages: [
            { title: '服務流程定義', description: '定義服務單位與系統邊界', agent: 'ServiceLCAAgent', status: 'pending' },
            { title: '活動數據收集', description: '服務過程中的能源與資源消耗', agent: 'DataCollector', status: 'pending' },
            { title: '分配原則', description: '共用資源的排放分配計算', agent: 'AllocationAgent', status: 'pending' },
            { title: '服務碳足跡報告', description: '計算結果與熱點分析', agent: 'ReportGenerator', status: 'pending' }
        ],
        deliverables: ['服務流程圖', '服務碳足跡報告', '低碳服務設計建議']
    },

    'sbti': {
        id: 'sbti',
        title: 'SBTi 科學基礎減量目標',
        breadcrumbs: ['碳管理', 'SBTi 減量目標'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'SBTi Corporate Net-Zero Standard',
        objective: '設定符合巴黎協定 1.5°C 路徑的科學基礎減量目標',
        stages: [
            { title: '承諾書簽署', description: '提交 Commitment Letter', agent: 'SBTiAgent', status: 'pending' },
            { title: '近期目標設定', description: '5-10 年減量目標 (Near-term)', agent: 'TargetSetter', status: 'pending' },
            { title: '淨零目標設定', description: '2050 淨零路徑 (Long-term)', agent: 'TargetSetter', status: 'pending' },
            { title: '目標驗證', description: '提交 SBTi 審核與驗證', agent: 'ValidationSupport', status: 'pending' }
        ],
        deliverables: ['SBTi 承諾書', '目標設定表', '減量路徑模擬', 'SBTi 驗證通過證書']
    },

    'carbon-reduction': {
        id: 'carbon-reduction',
        title: '碳減量 (ISO 14064-2)',
        breadcrumbs: ['碳管理', '碳減量'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'ISO 14064-2:2019 / CDM / VCS / Gold Standard',
        objective: '規劃與執行減量專案,申請碳權或進行自願性減量',
        stages: [
            { title: '方法學選擇', description: 'CDM/VCS/GS 方法學適用性評估', agent: 'MethodologyExpert', status: 'pending' },
            { title: '基線情境設定', description: '未執行專案前的排放推估', agent: 'BaselineModeler', status: 'pending' },
            { title: '外加性分析', description: '法規、財務、技術外加性證明', agent: 'AdditionalityCheck', status: 'pending' },
            { title: 'PDD 設計文件', description: '撰寫專案設計文件 (PDD)', agent: 'PDDWriter', status: 'pending' },
            { title: '自願性減量', description: '企業自主減量計畫與成效追蹤', agent: 'VoluntaryReduction', status: 'pending' }
        ],
        deliverables: ['專案設計文件 (PDD)', '外加性分析報告', '監測計畫', '減量額度 (Carbon Credits)']
    },

    'carbon-neutrality': {
        id: 'carbon-neutrality',
        title: '碳中和 (ISO 14068-1)',
        breadcrumbs: ['碳管理', '碳中和'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'ISO 14068-1:2023 (取代 PAS 2060)',
        objective: '達成組織或產品的碳中和,並進行合規宣告',
        stages: [
            { title: '碳中和承諾', description: '高層承諾與路徑規劃', agent: 'StrategyAdvisor', status: 'pending' },
            { title: '減量優先', description: '證明已盡力減量 (殘餘排放)', agent: 'ReductionVerifier', status: 'pending' },
            { title: '碳權抵換', description: '購買高品質碳權抵換殘餘排放', agent: 'CreditTrader', status: 'pending' },
            { title: '碳中和宣告', description: '符合 ISO 14068-1 的公開聲明', agent: 'DeclarationAgent', status: 'pending' }
        ],
        deliverables: ['碳中和管理計畫', '減量實績證明', '碳權註銷證明', '碳中和聲明書']
    },

    'carbon-fee': {
        id: 'carbon-fee',
        title: '碳費申報',
        breadcrumbs: ['碳管理', '碳費申報'],
        badge: { text: '規劃中', color: 'gray' },
        standard: '台灣氣候變遷因應法 / 碳費徵收辦法',
        objective: '計算應繳碳費,規劃減量額度抵扣與自主減量計畫',
        stages: [
            { title: '碳費試算', description: '排放量 × 費率 (一般/優惠)', agent: 'FeeCalculator', status: 'pending' },
            { title: '自主減量計畫', description: '申請優惠費率 (SBTi/標竿)', agent: 'ReductionPlanAgent', status: 'pending' },
            { title: '減量額度抵扣', description: '使用國內外碳權抵扣碳費', agent: 'CreditOffsetAgent', status: 'pending' },
            { title: '申報與繳納', description: '完成法定申報程序', agent: 'ComplianceAgent', status: 'pending' }
        ],
        deliverables: ['碳費試算表', '自主減量計畫書', '抵扣申請書', '繳費證明']
    },

    'cbam': {
        id: 'cbam',
        title: 'CBAM (碳邊境調整機制)',
        breadcrumbs: ['碳管理', 'CBAM'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'EU CBAM Regulation',
        objective: '計算出口歐盟產品的內含碳排放,申報 CBAM 報告',
        stages: [
            { title: '產品 CN Code 判定', description: '確認是否在 CBAM 管制範圍', agent: 'ProductClassifier', status: 'pending' },
            { title: '內含排放計算', description: '簡單/複雜製程排放計算', agent: 'EmbeddedEmission', status: 'pending' },
            { title: '分配原則', description: '依 CBAM 規範分配安裝排放', agent: 'AllocationAgent', status: 'pending' },
            { title: 'CBAM 報告', description: '產出季度申報 XML/Excel', agent: 'CBAMReporter', status: 'pending' }
        ],
        deliverables: ['CN Code 判定表', '內含排放計算表', 'CBAM 溝通模板', 'CBAM 季度報告']
    },

    // ========== Module 2: ESG Report ==========

    'esg-materiality': {
        id: 'esg-materiality',
        title: '重大議題鑑別',
        breadcrumbs: ['ESG 報告書', '重大議題鑑別'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'GRI 3: Material Topics 2021',
        objective: '透過雙重重大性評估,識別企業最重要的永續議題',
        stages: [
            { title: '利害關係人識別', description: '內外部利害關係人清單', agent: 'MaterialityAgent', status: 'pending' },
            { title: '議題庫建立', description: 'GRI + SASB + 新興議題', agent: 'IssueLibrarian', status: 'pending' },
            { title: '雙重重大性評估', description: '財務重大性 × 衝擊重大性', agent: 'MaterialityAgent', status: 'pending' },
            { title: '重大議題矩陣', description: '問卷調查與矩陣繪製', agent: 'MatrixGenerator', status: 'pending' }
        ],
        deliverables: ['利害關係人清單', '永續議題庫', '重大性評估問卷', '重大議題矩陣圖']
    },

    'esg-environment-energy': {
        id: 'esg-environment-energy',
        title: '能源管理 (GRI 302)',
        breadcrumbs: ['ESG 報告書', '環境', '能源管理'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'GRI 302: Energy 2016',
        objective: '揭露能源使用與溫室氣體排放,展現能源效率提升措施',
        stages: [
            { title: '能源使用統計', description: '組織內外能源消耗量', agent: 'EnvironmentalAgent', status: 'pending' },
            { title: '再生能源比例', description: '再生能源使用量與佔比', agent: 'RenewableAnalyzer', status: 'pending' },
            { title: '能源強度', description: '能源強度指標計算', agent: 'IntensityCalculator', status: 'pending' },
            { title: '節能措施', description: '能源效率提升專案與成效', agent: 'EfficiencyPlanner', status: 'pending' }
        ],
        deliverables: ['能源使用統計表', '再生能源證明', '能源強度趨勢圖', '節能專案清單']
    },

    'esg-environment-water': {
        id: 'esg-environment-water',
        title: '水資源管理 (GRI 303)',
        breadcrumbs: ['ESG 報告書', '環境', '水資源管理'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 303: Water and Effluents 2018',
        objective: '揭露水資源取用、排放與管理措施',
        stages: [
            { title: '用水量統計', description: '取水來源與用水量', agent: 'EnvironmentalAgent', status: 'pending' },
            { title: '水資源風險', description: '水壓力地區評估', agent: 'WaterRiskAnalyzer', status: 'pending' },
            { title: '廢水排放', description: '排放量與水質管理', agent: 'EffluentManager', status: 'pending' },
            { title: '節水措施', description: '節水專案與循環利用', agent: 'WaterEfficiencyPlanner', status: 'pending' }
        ],
        deliverables: ['用水量統計表', '水資源風險評估', '廢水排放報告', '節水專案清單']
    },

    'esg-environment-waste': {
        id: 'esg-environment-waste',
        title: '廢棄物管理 (GRI 306)',
        breadcrumbs: ['ESG 報告書', '環境', '廢棄物管理'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 306: Waste 2020',
        objective: '揭露廢棄物產生、處理與循環經濟實踐',
        stages: [
            { title: '廢棄物統計', description: '產生量與分類統計', agent: 'EnvironmentalAgent', status: 'pending' },
            { title: '處理方式', description: '回收、焚化、掩埋比例', agent: 'WasteManager', status: 'pending' },
            { title: '回收再利用', description: '回收率與再利用措施', agent: 'CircularEconomyAgent', status: 'pending' },
            { title: '減廢專案', description: '源頭減量與循環設計', agent: 'WasteReductionPlanner', status: 'pending' }
        ],
        deliverables: ['廢棄物統計表', '處理方式清單', '回收率趨勢圖', '減廢專案報告']
    },

    'esg-environment-bio': {
        id: 'esg-environment-bio',
        title: '生物多樣性 (GRI 304)',
        breadcrumbs: ['ESG 報告書', '環境', '生物多樣性'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 304: Biodiversity 2016',
        objective: '評估營運據點對生態的影響,展現保育措施',
        stages: [
            { title: '據點生態評估', description: '保護區與高生態價值區域', agent: 'BiodiversityAgent', status: 'pending' },
            { title: '影響評估', description: '棲地破壞與物種影響', agent: 'ImpactAssessor', status: 'pending' },
            { title: '保育措施', description: '棲地復育與保護計畫', agent: 'ConservationPlanner', status: 'pending' },
            { title: '監測機制', description: '生態監測與成效追蹤', agent: 'MonitoringAgent', status: 'pending' }
        ],
        deliverables: ['生態影響評估', '保護區清單', '保育計畫書', '監測報告']
    },

    'esg-social-workplace': {
        id: 'esg-social-workplace',
        title: '幸福職場 (GRI 401-405)',
        breadcrumbs: ['ESG 報告書', '社會', '幸福職場'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'GRI 401/402/403/404/405',
        objective: '揭露員工權益、福利、安全衛生與人才發展',
        stages: [
            { title: '員工結構', description: '按性別、年齡、地區統計', agent: 'SocialAgent', status: 'pending' },
            { title: '職業安全衛生', description: '工傷率、職業病統計', agent: 'OHSAgent', status: 'pending' },
            { title: '教育訓練', description: '訓練時數與職涯發展', agent: 'TrainingAgent', status: 'pending' },
            { title: '多元平等', description: '性別平等與薪酬公平', agent: 'DiversityAgent', status: 'pending' }
        ],
        deliverables: ['員工結構統計', '職安衛報告', '訓練計畫', '薪酬公平分析']
    },

    'esg-social-human-rights': {
        id: 'esg-social-human-rights',
        title: '人權保障 (GRI 412)',
        breadcrumbs: ['ESG 報告書', '社會', '人權保障'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 412: Human Rights Assessment 2016',
        objective: '執行人權盡職調查,建立申訴機制',
        stages: [
            { title: '人權政策', description: '人權承諾與政策制定', agent: 'SocialAgent', status: 'pending' },
            { title: '盡職調查', description: '人權風險評估與改善', agent: 'HumanRightsAgent', status: 'pending' },
            { title: '申訴機制', description: '申訴管道與案件處理', agent: 'GrievanceManager', status: 'pending' },
            { title: '教育訓練', description: '人權意識提升訓練', agent: 'TrainingAgent', status: 'pending' }
        ],
        deliverables: ['人權政策聲明', '盡職調查報告', '申訴案件統計', '訓練紀錄']
    },

    'esg-social-participation': {
        id: 'esg-social-participation',
        title: '社區參與 (GRI 413)',
        breadcrumbs: ['ESG 報告書', '社會', '社區參與'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 413: Local Communities 2016',
        objective: '評估營運對在地社區的影響,展現社會投資',
        stages: [
            { title: '社區影響評估', description: '營運據點社區影響分析', agent: 'SocialAgent', status: 'pending' },
            { title: '議合機制', description: '社區溝通與參與機制', agent: 'EngagementAgent', status: 'pending' },
            { title: '社會投資', description: '公益活動與社區發展', agent: 'CommunityAgent', status: 'pending' },
            { title: '成效追蹤', description: '社會影響力評估', agent: 'ImpactMeasurement', status: 'pending' }
        ],
        deliverables: ['社區影響評估', '議合紀錄', '公益活動清單', '影響力報告']
    },

    'esg-social-product': {
        id: 'esg-social-product',
        title: '產品責任 (GRI 416-418)',
        breadcrumbs: ['ESG 報告書', '社會', '產品責任'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 416/417/418',
        objective: '確保產品安全、行銷誠信與客戶隱私保護',
        stages: [
            { title: '產品安全', description: '健康安全評估與認證', agent: 'ProductSafetyAgent', status: 'pending' },
            { title: '標示與行銷', description: '產品標示與行銷溝通', agent: 'MarketingAgent', status: 'pending' },
            { title: '客戶隱私', description: '個資保護與資安措施', agent: 'PrivacyAgent', status: 'pending' },
            { title: '客戶滿意度', description: '客訴處理與滿意度調查', agent: 'CustomerServiceAgent', status: 'pending' }
        ],
        deliverables: ['產品安全認證', '標示合規報告', '隱私政策', '客戶滿意度報告']
    },

    'esg-governance-corporate': {
        id: 'esg-governance-corporate',
        title: '公司治理 (GRI 2/205/206)',
        breadcrumbs: ['ESG 報告書', '治理', '公司治理'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'GRI 2/205/206',
        objective: '揭露治理架構、反貪腐與誠信經營',
        stages: [
            { title: '董事會組成', description: '董事會結構與獨立性', agent: 'GovernanceAgent', status: 'pending' },
            { title: '永續治理', description: '永續委員會與職責', agent: 'SustainabilityGovernance', status: 'pending' },
            { title: '反貪腐', description: '反貪腐政策與訓練', agent: 'AntiCorruptionAgent', status: 'pending' },
            { title: '誠信經營', description: '反競爭行為與法規遵循', agent: 'ComplianceAgent', status: 'pending' }
        ],
        deliverables: ['董事會組成表', '永續治理架構', '反貪腐政策', '法遵報告']
    },

    'esg-governance-supply-chain': {
        id: 'esg-governance-supply-chain',
        title: '供應鏈管理 (GRI 308/414)',
        breadcrumbs: ['ESG 報告書', '治理', '供應鏈管理'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 308/414',
        objective: '評估供應商環境與社會風險,推動永續供應鏈',
        stages: [
            { title: '供應商篩選', description: '永續採購政策與標準', agent: 'SupplyChainAgent', status: 'pending' },
            { title: '環境評估', description: '供應商環境衝擊評估', agent: 'EnvironmentalAgent', status: 'pending' },
            { title: '社會評估', description: '供應商社會衝擊評估', agent: 'SocialAgent', status: 'pending' },
            { title: '改善輔導', description: '供應商能力建構與稽核', agent: 'SupplierDevelopment', status: 'pending' },
            { title: 'B2B 碳數據', description: '供應鏈碳排放數據交換', agent: 'CarbonDataExchange', status: 'pending' }
        ],
        deliverables: ['永續採購政策', '供應商評估表', '稽核報告', '改善計畫']
    },

    'esg-governance-economic': {
        id: 'esg-governance-economic',
        title: '經濟績效 (GRI 201/207)',
        breadcrumbs: ['ESG 報告書', '治理', '經濟績效'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 201/207',
        objective: '揭露直接經濟價值產生與分配、稅務治理',
        stages: [
            { title: '經濟價值產生', description: '營收、營運成本、員工薪酬', agent: 'EconomicAgent', status: 'pending' },
            { title: '經濟價值分配', description: '利害關係人價值分配', agent: 'ValueDistribution', status: 'pending' },
            { title: '稅務治理', description: '稅務策略與透明度', agent: 'TaxGovernance', status: 'pending' },
            { title: '財務影響', description: '氣候變遷財務影響', agent: 'FinancialImpactAgent', status: 'pending' }
        ],
        deliverables: ['經濟價值分配表', '稅務治理報告', '國別報告', '財務影響分析']
    },

    'esg-governance-risk': {
        id: 'esg-governance-risk',
        title: '風險管理 (GRI 2-12/2-25)',
        breadcrumbs: ['ESG 報告書', '治理', '風險管理'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'GRI 2-12 / 2-25 / ISO 31000',
        objective: '建立全公司風險管理架構 (ERM)，識別並應對新興風險',
        stages: [
            { title: '風險識別', description: '由下而上與由上而下的風險盤點', agent: 'RiskOfficer', status: 'pending' },
            { title: '風險評估', description: '衝擊度與發生機率評估 (Heatmap)', agent: 'RiskOfficer', status: 'pending' },
            { title: '風險應對', description: '規避、降低、移轉或承擔策略', agent: 'RiskOfficer', status: 'pending' },
            { title: '新興風險', description: '識別 AI、地緣政治等新興風險', agent: 'IssueScanner', status: 'pending' }
        ],
        deliverables: ['風險管理政策', '風險地圖 (Heatmap)', '新興風險報告', '風險應對計畫']
    },

    'esg-performance': {
        id: 'esg-performance',
        title: '永續績效管理',
        breadcrumbs: ['ESG 報告書', '績效管理'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'AA1000 / ISAE 3000',
        objective: 'KPI 追蹤、第三方確信與報告書編製',
        stages: [
            { title: 'KPI 體系建立', description: '短中長期目標設定', agent: 'KPIArchitect', status: 'pending' },
            { title: '數據收集', description: '數據管理與儀表板', agent: 'DataCollector', status: 'pending' },
            { title: '第三方確信', description: 'AA1000/ISAE3000 確信', agent: 'AssuranceAgent', status: 'pending' },
            { title: '報告書編製', description: '章節整合與視覺設計', agent: 'ReportDesigner', status: 'pending' }
        ],
        deliverables: ['KPI 追蹤表', '數據儀表板', '確信報告', 'ESG 報告書 PDF']
    },

    // ========== Module 3: SASB + IFRS S1 ==========

    // ========== Module 3: SASB + IFRS S1 ==========
    'sasb': {
        id: 'sasb',
        title: 'SASB 產業準則',
        breadcrumbs: ['永續揭露準則', 'SASB 產業準則'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'SASB Standards',
        objective: '依據 SASB 產業分類，識別對財務有重大影響的永續議題與指標',
        stages: [
            { title: 'SICS 產業分類', description: '確認企業所屬 SICS 產業別', agent: 'SASBClassifier', status: 'pending' },
            { title: '揭露主題識別', description: '識別該產業之重大揭露主題', agent: 'MaterialityAgent', status: 'pending' },
            { title: '會計指標計算', description: '計算相關會計指標 (Accounting Metrics)', agent: 'DataCollector', status: 'pending' },
            { title: '活動指標收集', description: '收集活動指標 (Activity Metrics)', agent: 'DataCollector', status: 'pending' }
        ],
        deliverables: ['SICS 產業分類報告', 'SASB 揭露主題清單', 'SASB 指標數據表', 'SASB 報告書']
    },

    'ifrs-s1': {
        id: 'ifrs-s1',
        title: 'IFRS S1 一般揭露',
        breadcrumbs: ['模組 3', 'SASB + IFRS S1', 'IFRS S1'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'IFRS S1 General Requirements',
        objective: '整合 SASB 與 GRI 數據，補足財務連結缺口，產出合規報告',
        stages: [
            { title: '數據聚合', description: '從 M1/M2/M3/M4 拉取數據', agent: 'S1StrategyAgent', status: 'pending' },
            { title: '財務連結', description: '分析永續風險對財報三表的影響', agent: 'FinancialLinkageAgent', status: 'pending' },
            { title: '一般規定檢核', description: '檢查報告個體、頻率與公允表達', agent: 'S1StrategyAgent', status: 'pending' },
            { title: '報告生成', description: '依據四大支柱架構生成報告', agent: 'S1ReportGenerator', status: 'pending' }
        ],
        deliverables: ['IFRS S1 報告書', '財務連結分析報告', '合規聲明書']
    },

    // ========== Module 4: TCFD + IFRS S2 ==========
    'climate-disclosure': {
        id: 'climate-disclosure',
        title: '氣候相關財務揭露 (TCFD + IFRS S2)',
        breadcrumbs: ['模組 4', '氣候揭露'],
        badge: { text: '核心模組', color: 'blue' },
        standard: 'TCFD / IFRS S2',
        objective: '整合 TCFD 建議與 IFRS S2 準則，建立完整的氣候風險財務揭露體系',
        stages: [
            { title: 'TCFD 氣候揭露', description: '治理、策略、風險管理、指標目標', agent: 'TCFDAgent', status: 'completed', link: 'tcfd' },
            { title: 'IFRS S2 財務量化', description: '財務影響評估與量化指標', agent: 'S2Agent', status: 'pending', link: 'ifrs-s2' },
            { title: '情境分析', description: '氣候情境模擬與韌性評估', agent: 'ScenarioAgent', status: 'processing' },
            { title: '淨零轉型', description: '轉型計畫與減量路徑', agent: 'TransitionAgent', status: 'pending' }
        ],
        deliverables: ['TCFD 報告書', 'IFRS S2 揭露報告', '氣候風險矩陣', '財務衝擊評估']
    },

    'tcfd': {
        id: 'tcfd',
        title: 'TCFD 氣候揭露',
        breadcrumbs: ['氣候相關揭露', 'TCFD'],
        badge: { text: '已上線', color: 'green' },
        standard: 'TCFD Recommendations',
        objective: '識別氣候風險與機會，評估財務影響並擬定策略',
        stages: [
            { title: '治理架構', description: '董事會與管理層監督機制', agent: 'GovernanceAgent', status: 'completed' },
            { title: '風險識別', description: '實體風險與轉型風險評估', agent: 'RiskAgent', status: 'completed' },
            { title: '情境分析', description: '1.5°C / 2°C / >3°C 氣候情境模擬', agent: 'ScenarioAgent', status: 'processing' },
            { title: '策略與指標', description: '減緩與調適策略、指標設定', agent: 'StrategyAgent', status: 'pending' },
            { title: '報告生成', description: 'TCFD 報告書自動生成', agent: 'ReportAgent', status: 'pending' }
        ],
        deliverables: ['氣候風險矩陣', '情境分析報告', '財務衝擊評估', 'TCFD 報告書']
    },

    'ifrs-s2': {
        id: 'ifrs-s2',
        title: 'IFRS S2 氣候揭露',
        breadcrumbs: ['氣候相關揭露', 'IFRS S2'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'IFRS S2 Climate-related Disclosures',
        objective: '符合國際準則的氣候相關財務揭露',
        stages: [
            { title: '數據導入', description: '整合 TCFD 與碳盤查數據', agent: 'DataIntegrator', status: 'pending' },
            { title: '資產財務', description: '資產受氣候風險影響之比例', agent: 'FinancialAgent', status: 'pending' },
            { title: '策略彈性', description: '氣候韌性與策略調整成本', agent: 'ResilienceAgent', status: 'pending' },
            { title: '價值鏈分析', description: '上下游價值鏈氣候影響', agent: 'ValueChainAgent', status: 'pending' },
            { title: '報告編製', description: 'IFRS S2 合規報告生成', agent: 'S2ReportGenerator', status: 'pending' }
        ],
        deliverables: ['IFRS S2 揭露報告', '資產財務影響表', '氣候韌性評估', '價值鏈分析報告']
    },

    // ========== Parent Modules ==========
    'carbon-mgmt': {
        id: 'carbon-mgmt',
        title: '碳管理 (Carbon Management)',
        breadcrumbs: ['模組 1', '碳管理'],
        badge: { text: '核心模組', color: 'blue' },
        standard: 'ISO 14064 / GHG Protocol / SBTi',
        objective: '一站式管理碳盤查、減量目標與碳中和路徑',
        stages: [
            { title: '組織型碳盤查', description: 'ISO 14064-1 / GHG Protocol', agent: 'InventoryAgent', status: 'completed', link: 'carbon-inventory' },
            { title: '產品碳足跡', description: 'ISO 14067 產品生命週期評估', agent: 'FootprintAgent', status: 'pending', link: 'carbon-footprint' },
            { title: '科學基礎目標', description: 'SBTi 減量目標設定', agent: 'SBTiAgent', status: 'pending', link: 'sbti' },
            { title: '碳中和規劃', description: 'PAS 2060 碳中和路徑', agent: 'NeutralityAgent', status: 'pending', link: 'carbon-neutrality' }
        ],
        deliverables: ['溫室氣體盤查報告書', '產品碳足跡證書', 'SBTi 目標核准函', '碳中和宣告']
    },

    'esg-report-group': {
        id: 'esg-report-group',
        title: 'ESG 報告書 (ESG Report)',
        breadcrumbs: ['模組 2', 'ESG 報告書'],
        badge: { text: '核心模組', color: 'blue' },
        standard: 'GRI Standards 2021',
        objective: '整合環境、社會、治理績效，產出合規永續報告書',
        stages: [
            { title: '重大主題分析', description: '雙重重大性評估 (GRI 3)', agent: 'MaterialityAgent', status: 'pending', link: 'esg-materiality' },
            { title: '環境揭露 (E)', description: '能源、水、廢棄物 (GRI 300)', agent: 'EnvironmentalAgent', status: 'pending', link: 'esg-environment-overview' },
            { title: '社會揭露 (S)', description: '人權、勞工、社區 (GRI 400)', agent: 'SocialAgent', status: 'pending', link: 'esg-social-overview' },
            { title: '治理揭露 (G)', description: '公司治理、經濟績效 (GRI 200)', agent: 'GovernanceAgent', status: 'pending', link: 'esg-governance-overview' },
            { title: 'ESG 報告書整合', description: '整合全平台數據，一鍵生成合規報告', agent: 'ReportIntegrator', status: 'pending', link: 'esg-report-integration' },
            { title: '績效與確信', description: '數據品質檢核與第三方確信準備', agent: 'AssuranceAgent', status: 'pending', link: 'esg-performance' }
        ],
        deliverables: ['重大性分析報告', 'ESG 數據彙整表', 'GRI 對照表', '永續報告書草稿']
    },

    'esg-report-integration': {
        id: 'esg-report-integration',
        title: 'ESG 報告書整合',
        breadcrumbs: ['ESG 報告書', '報告書整合'],
        badge: { text: '核心模組', color: 'blue' },
        standard: 'GRI / SASB / TCFD / TWSE',
        objective: '整合 Carbon Management, TCFD, SASB 等模組數據，一鍵生成合規永續報告書',
        stages: [
            { title: '數據同步', description: '從各模組提取最新數據', agent: 'DataIntegrator', status: 'pending' },
            { title: '內容編輯', description: 'AI 輔助撰寫與排版', agent: 'EditorAgent', status: 'pending', link: 'esg-report-integration-edit' },
            { title: '確信標註', description: '標記數據來源與計算邏輯', agent: 'AssuranceAgent', status: 'pending' },
            { title: '報告發布', description: '生成 PDF 與 GRI 索引表', agent: 'PublisherAgent', status: 'pending' }
        ],
        deliverables: ['ESG 永續報告書 (PDF)', 'GRI/SASB 對照表', '確信索引表']
    },

    'esg-environment-overview': {
        id: 'esg-environment-overview',
        title: '環境 (Environment) - 總覽',
        breadcrumbs: ['ESG 報告書', '環境'],
        badge: { text: '核心模組', color: 'green' },
        standard: 'GRI 300 Series',
        objective: '管理與揭露企業對環境的影響，包含能源、水資源、廢棄物與生物多樣性',
        stages: [
            { title: '能源管理', description: 'GRI 302: 能源消耗與強度', agent: 'EnvironmentalAgent', status: 'pending', link: 'esg-environment-energy' },
            { title: '水資源管理', description: 'GRI 303: 取水、排水與耗水', agent: 'EnvironmentalAgent', status: 'pending', link: 'esg-environment-water' },
            { title: '廢棄物管理', description: 'GRI 306: 廢棄物產生與處置', agent: 'EnvironmentalAgent', status: 'pending', link: 'esg-environment-waste' },
            { title: '生物多樣性', description: 'GRI 304: 棲地保護與影響', agent: 'EnvironmentalAgent', status: 'pending', link: 'esg-environment-bio' }
        ],
        deliverables: ['環境數據清冊', '能源管理報告', '水資源風險評估', '廢棄物減量計畫']
    },

    'esg-social-overview': {
        id: 'esg-social-overview',
        title: '社會 (Social) - 總覽',
        breadcrumbs: ['ESG 報告書', '社會'],
        badge: { text: '核心模組', color: 'green' },
        standard: 'GRI 400 Series',
        objective: '管理與揭露企業對社會的影響，包含員工、人權、社區與產品責任',
        stages: [
            { title: '幸福職場與人才', description: 'GRI 401-405: 員工權益與發展', agent: 'SocialAgent', status: 'pending', link: 'esg-social-workplace' },
            { title: '人權保障', description: 'GRI 412: 人權盡職調查', agent: 'SocialAgent', status: 'pending', link: 'esg-social-human-rights' },
            { title: '社會參與', description: 'GRI 413: 在地社區議合', agent: 'SocialAgent', status: 'pending', link: 'esg-social-participation' },
            { title: '產品責任', description: 'GRI 416-418: 客戶健康與隱私', agent: 'SocialAgent', status: 'pending', link: 'esg-social-product' }
        ],
        deliverables: ['人力資本報告', '人權評估報告', '社區參與成果', '產品責任聲明']
    },

    'esg-governance-overview': {
        id: 'esg-governance-overview',
        title: '治理 (Governance) - 總覽',
        breadcrumbs: ['ESG 報告書', '治理'],
        badge: { text: '核心模組', color: 'green' },
        standard: 'GRI 200 Series / GRI 2',
        objective: '強化公司治理架構，落實誠信經營與供應鏈管理',
        stages: [
            { title: '公司治理', description: 'GRI 2/205: 治理架構與反貪腐', agent: 'GovernanceAgent', status: 'pending', link: 'esg-governance-corporate' },
            { title: '風險管理', description: 'GRI 2-12/2-25: 全公司風險管理 (ERM)', agent: 'RiskOfficer', status: 'pending', link: 'esg-governance-risk' },
            { title: '供應鏈管理', description: 'GRI 308/414: 供應商評估', agent: 'GovernanceAgent', status: 'pending', link: 'esg-governance-supply-chain' },
            { title: '經濟績效', description: 'GRI 201/207: 經濟價值與稅務', agent: 'GovernanceAgent', status: 'pending', link: 'esg-governance-economic' }
        ],
        deliverables: ['公司治理報告', '供應商評估報告', '稅務治理報告', '誠信經營守則']
    },

    'sustainability-standards-overview': {
        id: 'sustainability-standards-overview',
        title: 'SASB + IFRS S1',
        breadcrumbs: ['模組 3', 'SASB + IFRS S1'],
        badge: { text: '核心模組', color: 'blue' },
        standard: 'SASB / IFRS S1',
        objective: '整合 SASB 產業準則與 IFRS S1 一般揭露要求，接軌國際資本市場',
        stages: [
            { title: 'SASB 產業準則', description: '77 產業特定永續會計準則', agent: 'SASBClassifier', status: 'pending', link: 'sasb' },
            { title: 'IFRS S1 一般揭露', description: '永續相關財務資訊揭露一般要求', agent: 'S1StrategyAgent', status: 'pending', link: 'ifrs-s1' }
        ],
        deliverables: ['SASB 揭露報告', 'IFRS S1 合規聲明', '財務連結分析', '永續風險評估']
    },



    'ai-learning': {
        id: 'ai-learning',
        title: '學習中心 (Learning Center)',
        breadcrumbs: ['模組 5', 'AI 永續顧問'],
        badge: { text: '輔助模組', color: 'green' },
        standard: 'Internal Knowledge Base',
        objective: '提供即時法規諮詢、教育訓練與最佳實務建議',
        stages: [
            { title: '法規資料庫', description: '最新國內外永續法規查詢', agent: 'LegalAgent', status: 'completed' },
            { title: '教育訓練', description: 'ESG 基礎知識與實作課程', agent: 'TutorAgent', status: 'completed' },
            { title: '案例分析', description: '同業標竿與最佳實務分析', agent: 'AnalystAgent', status: 'pending' },
            { title: '智能問答', description: '針對特定問題提供 AI 解答', agent: 'ConsultantAgent', status: 'completed' }
        ],
        deliverables: ['法規異動通知', '員工教育訓練紀錄', '標竿分析報告', '諮詢紀錄']
    }


};
