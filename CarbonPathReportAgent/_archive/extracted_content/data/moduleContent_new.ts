import { ModuleNode } from '../types/learningTypes';
import { ModuleData } from '../components/shared/ModuleDashboardLayout';

export const PLATFORM_MODULES: ModuleNode[] = [
    {
        id: 'm0',
        title: '模組 0: 專案管理 (Project Nexus)',
        description: '建立與管理公司的基礎資料檔案',
        children: [
            { id: 'm0-1', title: '公司基本資料建立' },
            { id: 'm0-2', title: '業務資訊收集' },
            { id: 'm0-3', title: '永續現況盤點' }
        ]
    }
];

// MODULE_CONTENT: Dashboard data for all modules and sub-modules
export const MODULE_CONTENT: Record<string, ModuleData> = {
    'carbon-inventory': {
        id: 'carbon-inventory',
        title: '碳盤查 (ISO 14064-1)',
        breadcrumbs: ['碳管理', '碳盤查'],
        badge: { text: '開發中', color: 'yellow' },
        standard: 'ISO 14064-1:2018 或 GHG Protocol Corporate Standard',
        objective: '完成組織型溫室氣體盤查,建立排放基線,作為所有碳管理模組的前置條件',
        stages: [
            { title: '組織邊界設定', description: '營運控制法/財務控制法/股權比例法', agent: 'InventoryAgent', status: 'pending' },
            { title: '排放源鑑別', description: '範疇一、二、三排放源清單', agent: 'EmissionCalculator', status: 'pending' },
            { title: '活動數據收集', description: '能源使用、燃料消耗、製程數據', agent: 'DataCollector', status: 'pending' },
            { title: '排放量計算', description: '排放係數選擇與計算', agent: 'EmissionCalculator', status: 'pending' }
        ],
        deliverables: ['組織邊界聲明書', '排放源清單', '排放量計算表', 'ISO 14064-1 盤查報告書']
    },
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
    'sasb': {
        id: 'sasb',
        title: 'SASB + IFRS S1',
        breadcrumbs: ['永續揭露準則', 'SASB + IFRS S1'],
        badge: { text: '規劃中', color: 'gray' },
        standard: 'SASB Standards + IFRS S1',
        objective: '產出符合 IFRS S1 的永續相關財務資訊揭露',
        stages: [
            { title: 'SASB 產業分類', description: '77 個產業分類與議題對應', agent: 'SASBClassifier', status: 'pending' },
            { title: 'IFRS S1 四大支柱', description: '治理、策略、風險管理、指標', agent: 'S1StrategyAgent', status: 'pending' },
            { title: '財務連結分析', description: '財務報表影響評估', agent: 'FinancialLinkageAgent', status: 'pending' },
            { title: '報告編製', description: 'IFRS S1 報告生成', agent: 'S1ReportGenerator', status: 'pending' }
        ],
        deliverables: ['SASB 產業指標表', 'IFRS S1 報告', '財務影響分析', '確信報告']
    }
};
