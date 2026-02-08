
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { TCFDAgentService, AgentResponse, RiskManagementProcess, GHGData } from '../services/TCFDAgentService';
import { INDUSTRIES } from '../constants/materialityPresets';
import { RISK_OPPORTUNITY_LIBRARY } from '../constants/tcfdPresets';
import { GOVERNANCE_OPTIONS } from '../constants/governanceOptions';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import * as pdfjsLib from 'pdfjs-dist';
import { ProcessReviewModal } from './ProcessReviewModal';
import { AssetMappingDialog } from './AssetMappingDialog';

// Initialize PDF.js worker
// @ts-ignore
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

const extractTextFromPdf = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += `Page ${i}:\n${pageText}\n\n`;
    }
    return fullText;
};

/**
 * Extract available assets from company profile for asset mapping
 */
const extractAssetsFromProfile = (profile: any): {
    productLines: string[];
    facilities: string[];
    suppliers: string[];
} => {
    const assets = {
        productLines: [] as string[],
        facilities: [] as string[],
        suppliers: [] as string[]
    };

    // Extract facilities from regions
    if (profile.regions && profile.regions.length > 0) {
        assets.facilities = profile.regions.map((r: string) => `${r}營運據點`);
    }

    // Extract from description if available
    if (profile.description && profile.description.length > 50) {
        // Simple keyword extraction for product lines
        const productKeywords = ['產品', '產線', '服務', '業務'];
        const hasProductMention = productKeywords.some(kw => profile.description.includes(kw));
        if (hasProductMention) {
            // User should manually add via custom input for now
            // Future: Use AI to extract
        }
    }

    // Extract from value chain
    if (profile.valueChain && profile.valueChain.length > 0) {
        // Map value chain to potential suppliers
        const valueChainToSuppliers: Record<string, string[]> = {
            '上游 (Upstream)': ['原料供應商', '零組件供應商'],
            '營運 (Operations)': ['能源供應商', '設備供應商'],
            '下游 (Downstream)': ['物流供應商', '通路商']
        };

        profile.valueChain.forEach((vc: string) => {
            if (valueChainToSuppliers[vc]) {
                assets.suppliers.push(...valueChainToSuppliers[vc]);
            }
        });
    }

    return assets;
};

// --- TYPES ---
interface CompanyProfile {
    industry: string;
    revenue: string;
    regions: string[];
    valueChain: string[];
    timeHorizons: { short: string; medium: string; long: string };
    governance?: {
        boardOversight: string;
        managementRole: string;
        reportingFrequency: string;
    };
    isAdvancedInfoOpen?: boolean; // UI state for collapsible section
    description?: string; // Products, production lines, customers
    website?: string;
    uploadedFiles?: { name: string; content: string }[]; // Extracted text from uploaded files
    riskAnalysis?: string; // AI generated analysis of risk sources
    memo?: string; // Consultant notes
}

interface TransitionRiskCategory {
    policyAndLegal: string[];
    technology: string[];
    market: string[];
    reputation: string[];
}

interface PhysicalRiskCategory {
    acute: string[];
    chronic: string[];
}

interface OpportunityCategory {
    resourceEfficiency: string[];
    energySource: string[];
    productsAndServices: string[];
    markets: string[];
    resilience: string[];
}

interface NestedRiskSelection {
    transitionRisks: TransitionRiskCategory;
    physicalRisks: PhysicalRiskCategory;
    opportunities: OpportunityCategory;
}

const emptyNestedSelection: NestedRiskSelection = {
    transitionRisks: { policyAndLegal: [], technology: [], market: [], reputation: [] },
    physicalRisks: { acute: [], chronic: [] },
    opportunities: { resourceEfficiency: [], energySource: [], productsAndServices: [], markets: [], resilience: [] },
};

// Asset mapping for each risk item
export interface RiskAssetMapping {
    productLines: string[];        // 受影響的產品線
    facilities: string[];          // 受影響的工廠/地點
    suppliers: string[];           // 受影響的供應商/原料
    markets: string[];             // 受影響的市場（選填）
    qualitativeContext?: string;   // AI 生成的定性說明
}

type AnalysisScores = Record<string, {
    likelihood?: number;
    impact?: number;
    affectedAssets?: RiskAssetMapping;  // Asset mapping data
    mappingComplete?: boolean;          // UI state tracking
}>;

interface ScenarioAnalysisResult {
    business_impact: string;
    financial_implication: string;
    strategic_response: string;
    financial_impact_score: number; // -5 (high risk) to +5 (high opportunity)
}

// Asset-level KPI for non-financial environmental metrics
interface AssetLevelKPI {
    id: string;
    assetType: 'productLine' | 'facility' | 'supplier';
    assetName: string;
    kpiName: string;
    kpiCategory: 'energy' | 'emissions' | 'water' | 'waste' | 'other';
    unit: string;
    baseline: string;
    target: string;
    targetYear: string;
    description?: string;
}

// --- IFRS S2 Enhanced Interfaces ---

// Asset Financial Data (用戶填寫)
export interface AssetFinancialData {
    assetName: string;
    assetType: 'productLine' | 'facility' | 'supplier' | 'market';
    annualRevenue?: number;      // 年營收（萬元）
    annualCost?: number;          // 年成本（萬元）
    assetValue?: number;          // 資產價值（萬元）
    employees?: number;           // 員工數
    capacity?: number;            // 產能（單位/年）
    utilizationRate?: number;     // 產能利用率（%）

    // Dynamic fields
    dynamicData?: Record<string, number>;
    requirements?: Array<{
        key: string;
        label: string;
        unit: string;
        description: string;
        suggestion: number;
        priority: 'High' | 'Medium' | 'Low'; // High = Required, Medium/Low = Optional
    }>;
    rationale?: string;
}


// Strategy Cost (用戶選擇並填寫)
export interface StrategyCost {
    id: string;
    strategyType: 'Relocation' | 'SupplierChange' | 'NewProduct' |
    'Insurance' | 'Equipment' | 'Training' | 'BackupPower' | 'Other';
    strategyName: string;
    oneTimeCost: number;         // 一次性成本（萬元）
    annualCost: number;          // 年度成本（萬元）
    implementationPeriod: number; // 實施期間（月）
    expectedBenefit: string;     // 預期效益描述

    // New fields for interactive validation
    effectiveness?: number;      // 預期風險減緩比例 (0-100%)
    rationale?: string;          // 策略邏輯說明
    validationStatus?: 'valid' | 'warning' | 'invalid';
    validationFeedback?: string;

    aiSuggestion?: {             // AI 建議
        costRange: { min: number; max: number };
        rationale: string;
    };
}

// Financial Impact Result (Step 3 Output)
export interface FinancialImpactResult {
    impact: {
        current: number;
        short: number;
        medium: number;
        long: number;
    };
    assumptions: string[];
    scenarios: {
        optimistic: number;
        baseline: number;
        pessimistic: number;
    };
    rationale: string;

    // Structured Calculation Logic (New)
    calculationLogic?: {
        formula: string;
        variables: Array<{ name: string; value: string | number; source: string }>;
        description: string;
    };

    // User modification & Validation fields
    userModified?: boolean;
    validationStatus?: 'valid' | 'warning' | 'invalid';
    validationFeedback?: string;
    originalResult?: {
        impact: { current: number; short: number; medium: number; long: number };
        assumptions: string[];
        scenarios: { optimistic: number; baseline: number; pessimistic: number };
        rationale: string;
    };
}

// Financial Impact Calculation (自動計算)
export interface FinancialImpactCalculation {
    riskOrOpportunityId: string;
    riskOrOpportunityText: string;
    affectedAssets: string[];

    // 策略實施前的影響
    beforeStrategy: {
        currentYear: number;     // 當期（萬元）
        shortTerm: number;       // 短期（萬元）
        mediumTerm: number;      // 中期年均（萬元/年）
        longTerm: number;        // 長期年均（萬元/年）
    };

    // 策略成本
    strategyCosts: StrategyCost[];
    totalStrategyCost: {
        oneTime: number;
        annual: number;
    };

    // 策略實施後的淨影響
    afterStrategy: {
        currentYear: number;
        shortTerm: number;
        mediumTerm: number;
        longTerm: number;
    };

    // 投資回報分析
    roi: number;                 // 投資回報率（%）
    paybackPeriod: number;       // 回收期（月）

    // 財務報表影響
    incomeStatementImpact: {
        revenue: number;
        cost: number;
        operatingProfit: number;
    };

    cashFlowImpact: {
        operating: number;
        investing: number;
        financing: number;
    };

    // 對籌資的影響（AI 生成）
    financingImpact: {
        creditRatingImpact: 'Positive' | 'Neutral' | 'Negative' | 'Severe';
        recommendedCreditLine: number;
        analysis: string;
    };

    // Optional fields for Step5 simplified calculation
    riskId?: string;
    originalImpact?: number;
    netImpact?: number;
    costBenefitRatio?: number;
    mitigatedImpact?: number;
}

// Legacy interfaces (保持向後兼容)
export interface FinancialEffect {
    id: string;
    category: 'Revenue' | 'CashFlow' | 'AssetValue' | 'Liability' | 'FinancingCost';
    amount: string;
    timeHorizon: 'Short' | 'Medium' | 'Long';
    description: string;
    isCommitted: boolean;
    relatedRiskId?: string;
}

export interface ValueChainImpact {
    id: string;
    stage: 'Upstream' | 'DirectOperations' | 'Downstream';
    affectedStakeholder: string;
    riskDescription: string;
    concentrationRisk: boolean;
}

export interface IFRSS2Data {
    // Enhanced financial data
    assetFinancialData: Record<string, AssetFinancialData>; // key: assetName
    financialImpactCalculations: FinancialImpactCalculation[];

    // Legacy fields
    financialEffects: FinancialEffect[];
    valueChainImpacts: ValueChainImpact[];
    materialityJudgements: string[];
    climateResilience: {
        scenarioAnalysisSummary: string;
        strategicResilience: string;
    };
}

interface StrategyItem {
    id: string;
    risk_opportunity: string; // The related risk/opportunity name
    strategy_text: string;
    time_horizon: '短期' | '中期' | '長期';
    category: '減緩 (Mitigation)' | '調適 (Adaptation)' | '轉移 (Transfer)' | '機會捕捉 (Capture)';
    financial_implication: string;
}

interface KpiItem {
    id: string;
    relatedStrategyId: string; // Connects to StrategyItem.id
    relatedStrategyText?: string; // Optional text for display
    kpiName: string;
    unit: string;
    baseline: string; // e.g., "2023: 100 tons"
    target: string;   // e.g., "2030: 70 tons"
}

interface ReportGenerationResult {
    governance: string;
    strategy: string;
    riskManagement: string;
    metricsAndTargets: string;
}


// --- CONSTANTS ---
const TCFD_STEPS = [
    { number: 1, title: '公司基本檔與邊界', description: '定義評估範圍與時間區間' },
    { number: 2, title: '風險與機會庫', description: '篩選攸關議題' },
    { number: 3, title: '風險優先級排序', description: '評分與矩陣分析' },
    { number: 4, title: '情境分析', description: '策略韌性評估' },
    { number: 5, title: '應對策略庫', description: '擬定具體行動' },
    { number: 6, title: '指標與目標', description: '設定 SMART KPI' },
    { number: 7, title: '報告生成', description: '產出完整報告草稿' },
];

const REGIONS = ['台灣', '中國大陸', '東南亞', '北美', '歐洲'];
const VALUE_CHAIN_SCOPES = ['上游 (供應商)', '自家營運', '下游 (客戶與產品)'];
const REVENUE_TIERS = ['< 1億美元', '1億 - 10億美元', '10億 - 100億美元', '> 100億美元'];

const CATEGORY_MAP = {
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


// --- DEFINITIONS ---
const TCFD_DEFINITIONS = {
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

const Tooltip: React.FC<{ text: string }> = ({ text }) => {
    const [isVisible, setIsVisible] = useState(false);
    return (
        <div className="relative inline-block ml-2" onClick={(e) => e.stopPropagation()}>
            <i
                className="fa-regular fa-circle-question text-gray-400 hover:text-blue-500 cursor-help"
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={() => setIsVisible(false)}
            ></i>
            {isVisible && (
                <div className="absolute z-50 w-64 p-3 mt-2 -ml-32 text-sm text-white bg-gray-800 rounded-lg shadow-lg opacity-100 transition-opacity duration-300 left-1/2 transform -translate-x-1/2 pointer-events-none">
                    {text}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-b-gray-800"></div>
                </div>
            )}
        </div>
    );
};

// --- UI COMPONENTS ---

const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => (
    <div className="flex items-center justify-center overflow-x-auto py-2">
        {TCFD_STEPS.map((step, index) => (
            <React.Fragment key={step.number}>
                <div className="flex flex-col items-center text-center w-28 flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${currentStep >= step.number ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-200 text-gray-500'
                        }`}>
                        <span className="font-bold text-lg">{step.number}</span>
                    </div>
                    <p className={`mt-2 text-xs md:text-sm font-semibold ${currentStep >= step.number ? 'text-gray-800' : 'text-gray-500'}`}>{step.title}</p>
                </div>
                {index < TCFD_STEPS.length - 1 && (
                    <div className={`flex-1 h-1 transition-colors duration-300 min-w-[20px] ${currentStep > step.number ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                )}
            </React.Fragment>
        ))}
    </div>
);



const Step1_CompanyProfile: React.FC<{
    profile: CompanyProfile;
    setProfile: React.Dispatch<React.SetStateAction<CompanyProfile>>;
    onGenerateList: () => void;
    onAnalyze: () => void;
    isLoading: boolean;
    agentService: TCFDAgentService;
}> = ({ profile, setProfile, onGenerateList, onAnalyze, isLoading, agentService }) => {

    const handleCheckboxChange = (field: 'regions' | 'valueChain', value: string) => {
        const currentValues = profile[field];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        setProfile(p => ({ ...p, [field]: newValues }));
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type === 'application/pdf') {
                try {
                    const text = await extractTextFromPdf(file);
                    setProfile(p => ({
                        ...p,
                        uploadedFiles: [...(p.uploadedFiles || []), { name: file.name, content: text }]
                    }));
                } catch (err) {
                    console.error("PDF extraction failed", err);
                    alert("PDF 讀取失敗，請確認檔案是否損毀或加密。");
                }
            } else {
                alert("目前僅支援 PDF 檔案上傳。");
            }
            // Reset input
            e.target.value = '';
        }
    };

    const removeFile = (index: number) => {
        setProfile(p => ({
            ...p,
            uploadedFiles: p.uploadedFiles?.filter((_, i) => i !== index)
        }));
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md border space-y-6 max-w-4xl mx-auto animate-fade-in relative">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">產業類型 <span className="text-red-500 text-xs">(必填)</span></label>
                    <select value={profile.industry} onChange={e => setProfile(p => ({ ...p, industry: e.target.value }))} className="w-full p-2 border rounded-md">
                        <option value="" disabled>請選擇...</option>
                        {INDUSTRIES.map(ind => <option key={ind.key} value={ind.key}>{ind.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">營收級距 <span className="text-red-500 text-xs">(必填)</span></label>
                    <select value={profile.revenue} onChange={e => setProfile(p => ({ ...p, revenue: e.target.value }))} className="w-full p-2 border rounded-md">
                        <option value="" disabled>請選擇...</option>
                        {REVENUE_TIERS.map(tier => <option key={tier} value={tier}>{tier}</option>)}
                    </select>
                </div>

            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">營運地区 (可複選) <span className="text-red-500 text-xs">(必填)</span></label>
                    <div className="grid grid-cols-2 gap-2 mt-2 p-2 bg-gray-50/70 rounded-md border">
                        {REGIONS.map(region => (
                            <label key={region} className="flex items-center p-2 rounded-md hover:bg-gray-100">
                                <input type="checkbox" checked={profile.regions.includes(region)} onChange={() => handleCheckboxChange('regions', region)} className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                                <span className="ml-2 text-sm">{region}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">價值鏈範圍 (可複選) <span className="text-red-500 text-xs">(必填)</span></label>
                    <div className="space-y-2 mt-2 p-2 bg-gray-50/70 rounded-md border">
                        {VALUE_CHAIN_SCOPES.map(scope => (
                            <label key={scope} className="flex items-center p-2 rounded-md hover:bg-gray-100">
                                <input type="checkbox" checked={profile.valueChain.includes(scope)} onChange={() => handleCheckboxChange('valueChain', scope)} className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                                <span className="ml-2 text-sm">{scope}</span>
                            </label>
                        ))}
                    </div>
                </div>

            </div>

            {/* Governance Section */}
            <div className="bg-gray-50 p-4 rounded-lg border">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-800">治理架構設定 (Governance) <span className="text-gray-500 text-sm font-normal">(選填)</span></h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Board Oversight */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">董事會監督</label>
                        <select
                            value={GOVERNANCE_OPTIONS.boardOversight.includes(profile.governance?.boardOversight || '') ? profile.governance?.boardOversight : (profile.governance?.boardOversight ? 'other' : '')}
                            onChange={e => setProfile(p => ({ ...p, governance: { ...p.governance!, boardOversight: e.target.value } }))}
                            className="w-full p-2 border rounded"
                        >
                            <option value="">請選擇...</option>
                            {GOVERNANCE_OPTIONS.boardOversight.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            <option value="other">其他 (請自行輸入)</option>
                        </select>
                        {(profile.governance?.boardOversight === 'other' || (profile.governance?.boardOversight && !GOVERNANCE_OPTIONS.boardOversight.includes(profile.governance.boardOversight))) && (
                            <input
                                type="text"
                                className="w-full mt-2 p-2 border rounded"
                                placeholder="請輸入委員會名稱"
                                value={profile.governance?.boardOversight === 'other' ? '' : profile.governance?.boardOversight}
                                onChange={e => setProfile(p => ({ ...p, governance: { ...p.governance!, boardOversight: e.target.value } }))}
                            />
                        )}
                    </div>

                    {/* Management Role */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">管理階層角色</label>
                        <select
                            value={GOVERNANCE_OPTIONS.managementRole.includes(profile.governance?.managementRole || '') ? profile.governance?.managementRole : (profile.governance?.managementRole ? 'other' : '')}
                            onChange={e => setProfile(p => ({ ...p, governance: { ...p.governance!, managementRole: e.target.value } }))}
                            className="w-full p-2 border rounded"
                        >
                            <option value="">請選擇...</option>
                            {GOVERNANCE_OPTIONS.managementRole.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            <option value="other">其他 (請自行輸入)</option>
                        </select>
                        {(profile.governance?.managementRole === 'other' || (profile.governance?.managementRole && !GOVERNANCE_OPTIONS.managementRole.includes(profile.governance.managementRole))) && (
                            <input
                                type="text"
                                className="w-full mt-2 p-2 border rounded"
                                placeholder="請輸入職稱或部門"
                                value={profile.governance?.managementRole === 'other' ? '' : profile.governance?.managementRole}
                                onChange={e => setProfile(p => ({ ...p, governance: { ...p.governance!, managementRole: e.target.value } }))}
                            />
                        )}
                    </div>

                    {/* Reporting Frequency */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">報告頻率</label>
                        <select
                            value={profile.governance?.reportingFrequency || ''}
                            onChange={e => setProfile(p => ({ ...p, governance: { ...p.governance!, reportingFrequency: e.target.value } }))}
                            className="w-full p-2 border rounded"
                        >
                            <option value="">請選擇...</option>
                            {GOVERNANCE_OPTIONS.reportingFrequency.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                    </div>
                </div>

            </div>

            {/* Advanced Info Section */}
            <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => setProfile(p => ({ ...p, isAdvancedInfoOpen: !p.isAdvancedInfoOpen }))}
                >
                    <h3 className="text-lg font-bold text-gray-800">進階資訊 (Advanced Info) <span className="text-gray-500 text-sm font-normal">(選填)</span></h3>
                    <i className={`fa-solid fa-chevron-${profile.isAdvancedInfoOpen ? 'up' : 'down'} text-gray-500`}></i>
                </div>

                {profile.isAdvancedInfoOpen && (
                    <div className="space-y-4 mt-4 animate-fade-in">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">公司簡介與關鍵資訊 (產品、產線、客戶等)</label>
                            <textarea
                                value={profile.description || ''}
                                onChange={e => setProfile(p => ({ ...p, description: e.target.value }))}
                                className="w-full p-2 border rounded-md h-24"
                                placeholder="請輸入公司主要產品、生產線資訊、主要客戶群等，這將有助於 AI 更精準地分析風險來源。"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">公司網站 (Website URL)</label>
                            <input
                                type="text"
                                value={profile.website || ''}
                                onChange={e => setProfile(p => ({ ...p, website: e.target.value }))}
                                className="w-full p-2 border rounded-md"
                                placeholder="https://www.example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">上傳公司文件 (PDF, 如 Company Profile, 永續報告書)</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleFileUpload}
                                    className="block w-full text-sm text-gray-500
                                        file:mr-4 file:py-2 file:px-4
                                        file:rounded-full file:border-0
                                        file:text-sm file:font-semibold
                                        file:bg-blue-50 file:text-blue-700
                                        hover:file:bg-blue-100"
                                />
                            </div>
                            {profile.uploadedFiles && profile.uploadedFiles.length > 0 && (
                                <div className="mt-2 space-y-1">
                                    {profile.uploadedFiles.map((f, i) => (
                                        <div key={i} className="flex justify-between items-center text-sm bg-gray-50 p-2 rounded border">
                                            <span className="truncate max-w-[200px]">{f.name}</span>
                                            <button onClick={() => removeFile(i)} className="text-red-500 hover:text-red-700">
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* AI Analysis Result Section */}
            {profile.riskAnalysis && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 animate-fade-in">
                    <h3 className="text-lg font-bold text-blue-900 mb-2">AI 風險源分析結果</h3>
                    <p className="text-sm text-blue-700 mb-2">您可以修改以下分析內容，這將直接影響下一步生成的風險情境。</p>
                    <textarea
                        value={profile.riskAnalysis}
                        onChange={e => setProfile(p => ({ ...p, riskAnalysis: e.target.value }))}
                        className="w-full p-4 border rounded-md h-64 font-mono text-sm"
                    />
                </div>
            )}

            <div className="pt-4 border-t flex gap-4">
                {!profile.riskAnalysis ? (
                    <button
                        onClick={onAnalyze}
                        disabled={isLoading || !profile.industry || !profile.revenue || profile.regions.length === 0 || profile.valueChain.length === 0}
                        className="w-full px-6 py-4 bg-blue-600 text-white font-bold text-lg rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all shadow-lg flex items-center justify-center"
                    >
                        {isLoading ? <><i className="fa-solid fa-spinner fa-spin mr-3"></i>AI 正在分析風險源...</> : <><i className="fa-solid fa-magnifying-glass-chart mr-3"></i>開始 AI 風險源分析</>}
                    </button>
                ) : (
                    <button
                        onClick={onGenerateList}
                        disabled={isLoading}
                        className="w-full px-6 py-4 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-all shadow-lg flex items-center justify-center"
                    >
                        {isLoading ? <><i className="fa-solid fa-spinner fa-spin mr-3"></i>AI 正在生成情境庫...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-3"></i>確認分析並生成風險情境庫</>}
                    </button>
                )}
            </div>
        </div >
    );
};

const Accordion: React.FC<{ title: string; icon: string; color: string; children: React.ReactNode; initialOpen?: boolean; tooltip?: string }> = ({ title, icon, color, children, initialOpen = true, tooltip }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);
    return (
        <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-4 text-left font-bold text-lg flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
                aria-expanded={isOpen}
            >
                <span className="flex items-center">
                    <i className={`${icon} ${color} mr-3 fa-fw`}></i>
                    {title}
                    {tooltip && <Tooltip text={tooltip} />}
                </span>
                <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-4 border-t border-gray-200">
                    {children}
                </div>

            </div>
        </div>
    );
};

const Step2_RiskLibrary: React.FC<{
    masterList: NestedRiskSelection;
    userSelection: NestedRiskSelection;
    customInputs: Record<string, string>;
    onUserSelectionChange: (mainCat: keyof NestedRiskSelection, subCat: string, value: string) => void;
    onCustomInputChange: (subCatKey: string, value: string) => void;
    onAddCustomItem: (mainCat: keyof NestedRiskSelection, subCatKey: string) => void;
    onGenerateMore: (mainCat: keyof NestedRiskSelection, subCat: string) => void;
    isLoading: boolean;
}> = ({ masterList, userSelection, customInputs, onUserSelectionChange, onCustomInputChange, onAddCustomItem, onGenerateMore, isLoading }) => {

    const renderSubCategory = (mainCat: keyof NestedRiskSelection, subCatKey: string) => {
        const subCatTitle = (CATEGORY_MAP[mainCat].subCategories as Record<string, string>)[subCatKey];
        const items = (((masterList[mainCat] as unknown) as Record<string, string[]>) || {})[subCatKey] || [];
        const selectedItems = (((userSelection[mainCat] as unknown) as Record<string, string[]>) || {})[subCatKey] || [];

        return (
            <div key={subCatKey} className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                    {subCatTitle}
                    <Tooltip text={TCFD_DEFINITIONS[subCatKey as keyof typeof TCFD_DEFINITIONS] || subCatTitle} />
                </h4>
                <div className="space-y-2 p-3 bg-gray-50 rounded-md border max-h-48 overflow-y-auto mb-2">
                    {items.map(item => (
                        <label key={item} className="flex items-center p-1.5 rounded-md hover:bg-gray-100 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedItems.includes(item)}
                                onChange={() => onUserSelectionChange(mainCat, subCatKey, item)}
                                className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                            />
                            <span className="ml-3 text-sm text-gray-800">{item}</span>
                        </label>
                    ))}
                </div>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={customInputs[subCatKey] || ''}
                        onChange={(e) => onCustomInputChange(subCatKey, e.target.value)}
                        placeholder="自行輸入其他項目..."
                        className="flex-grow p-2 border rounded text-sm focus:ring-2 focus:ring-green-500 focus:outline-none"
                        onKeyDown={(e) => e.key === 'Enter' && onAddCustomItem(mainCat, subCatKey)}
                    />
                    <button
                        onClick={() => onAddCustomItem(mainCat, subCatKey)}
                        disabled={!customInputs[subCatKey]?.trim()}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 text-sm whitespace-nowrap"
                    >
                        新增
                    </button>
                    <button
                        onClick={() => onGenerateMore(mainCat, subCatKey)}
                        disabled={isLoading}
                        className="px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 disabled:opacity-50 text-sm flex items-center whitespace-nowrap"
                        title="AI 生成更多此類別的建議"
                    >
                        {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
                        <span className="ml-1 hidden sm:inline">生成更多</span>
                    </button>
                </div>

            </div>
        );
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg">
                <h3 className="font-semibold text-blue-900 flex items-center"><i className="fa-solid fa-circle-info mr-2"></i>操作說明</h3>
                <p className="text-sm text-blue-800 mt-2">
                    AI 已為您生成下方十一大類的風險與機會情境。系統預設全選，請逐一檢視並<b>取消勾選</b>您認為與公司較不相關的項目。
                    <br />
                    要特別說明：<b>只留下公司最重要的議題及最終報告需考慮的內容即可，其他請勾選取消。</b>
                    您也可以在每個類別下方自行輸入公司特有的議題。
                </p>
            </div>
            {Object.keys(CATEGORY_MAP).map(mainCatKey => {
                const mainCat = mainCatKey as keyof typeof CATEGORY_MAP;
                return (
                    <Accordion
                        key={mainCat}
                        title={CATEGORY_MAP[mainCat].title}
                        icon={CATEGORY_MAP[mainCat].icon}
                        color={CATEGORY_MAP[mainCat].color}
                        tooltip={TCFD_DEFINITIONS[mainCat]}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.keys(CATEGORY_MAP[mainCat].subCategories).map(subCatKey => renderSubCategory(mainCat, subCatKey))}
                        </div>
                    </Accordion>
                );
            })}
        </div>
    );
};

interface SelectedItem {
    text: string;
    mainCat: keyof NestedRiskSelection;
    subCat: keyof TransitionRiskCategory | keyof PhysicalRiskCategory | keyof OpportunityCategory;
}

const RiskMatrix: React.FC<{
    items: SelectedItem[],
    scores: AnalysisScores,
    thresholds: { likelihood: number, impact: number }
}> = ({ items, scores, thresholds }) => {
    const width = 500;
    const height = 500;
    const margin = { top: 30, right: 30, bottom: 50, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const xScale = (v: number) => margin.left + (v - 1) / 4 * innerWidth;
    const yScale = (v: number) => margin.top + innerHeight - (v - 1) / 4 * innerHeight;

    const points = (items || []).map(item => {
        const scoreSet = scores[item.text];
        if (!scoreSet || scoreSet.impact === undefined || scoreSet.likelihood === undefined) return null;

        const x = scoreSet.impact;
        const y = scoreSet.likelihood;
        const isHighPriority = x >= thresholds.impact && y >= thresholds.likelihood;

        return { x, y, name: item.text, isHighPriority, mainCat: item.mainCat };
    }).filter(p => p !== null) as { x: number; y: number; name: string; isHighPriority: boolean; mainCat: keyof NestedRiskSelection }[];

    return (
        <div className="flex flex-col items-center h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-2">風險與機會矩陣圖</h3>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-w-full font-sans">
                {/* Quadrant Backgrounds */}
                <rect x={margin.left} y={margin.top} width={xScale(thresholds.impact) - margin.left} height={yScale(thresholds.likelihood) - margin.top} fill="#f3f4f6" />
                <rect x={xScale(thresholds.impact)} y={margin.top} width={width - margin.right - xScale(thresholds.impact)} height={yScale(thresholds.likelihood) - margin.top} fill="#fee2e2" />
                <rect x={margin.left} y={yScale(thresholds.likelihood)} width={xScale(thresholds.impact) - margin.left} height={height - margin.bottom - yScale(thresholds.likelihood)} fill="#e0f2f1" />
                <rect x={xScale(thresholds.impact)} y={yScale(thresholds.likelihood)} width={width - margin.right - xScale(thresholds.impact)} height={height - margin.bottom - yScale(thresholds.likelihood)} fill="#dcfce7" />

                {/* Axes and Labels */}
                <g>
                    <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#9ca3af" />
                    <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#9ca3af" />
                    <text x={width / 2} y={height - 15} textAnchor="middle" className="text-sm fill-gray-600">衝擊程度</text>
                    <text transform={`rotate(-90) translate(${-height / 2}, 20)`} textAnchor="middle" className="text-sm fill-gray-600">可能性</text>

                    {[1, 2, 3, 4, 5].map(tick => (
                        <g key={`tick-${tick}`}>
                            <g transform={`translate(${xScale(tick)}, ${height - margin.bottom})`}>
                                <line y2="5" stroke="#9ca3af" />
                                <text y="20" textAnchor="middle" className="text-xs fill-gray-500">{tick}</text>
                            </g>
                            <g transform={`translate(${margin.left}, ${yScale(tick)})`}>
                                <line x2="-5" stroke="#9ca3af" />
                                <text x="-10" dy="0.32em" textAnchor="end" className="text-xs fill-gray-500">{tick}</text>
                            </g>
                        </g>
                    ))}
                </g>

                {/* Threshold Lines */}
                <line x1={xScale(thresholds.impact)} y1={margin.top} x2={xScale(thresholds.impact)} y2={height - margin.bottom} stroke="#f59e0b" strokeDasharray="4" />
                <line x1={margin.left} y1={yScale(thresholds.likelihood)} x2={width - margin.right} y2={yScale(thresholds.likelihood)} stroke="#f59e0b" strokeDasharray="4" />

                {/* Points */}
                {points.map((p, i) => (
                    <g key={i} transform={`translate(${xScale(p.x)}, ${yScale(p.y)})`}>
                        <circle r="5" className={p.isHighPriority ? CATEGORY_MAP[p.mainCat].color.replace('text-', 'fill-') : "fill-gray-500"} />
                        <text x="8" dy="0.32em" className={`text-[10px] ${p.isHighPriority ? "fill-gray-800 font-semibold" : "fill-gray-600"}`}>{p.name}</text>
                    </g>
                ))}
            </svg>
        </div>
    );
};

const PriorityItemCard: React.FC<{ item: SelectedItem; scores: AnalysisScores }> = ({ item, scores }) => {
    const score = ((scores[item.text]?.likelihood || 0) * (scores[item.text]?.impact || 0)).toFixed(2);
    return (
        <div className="p-3 border rounded-md bg-white shadow-sm">
            <p className="text-sm font-semibold text-gray-800">{item.text}</p>
            <div className="text-xs text-gray-500 mt-1 flex justify-between items-center">
                <span>
                    L: <span className="font-medium">{scores[item.text]?.likelihood || 'N/A'}</span> | I: <span className="font-medium">{scores[item.text]?.impact || 'N/A'}</span>
                </span>
                <span className="font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded">Score: {score}</span>
            </div>
        </div>
    );
};

const ScoreInput: React.FC<{
    value: number;
    onChange: (val: number) => void;
}> = ({ value, onChange }) => {
    const [localValue, setLocalValue] = useState<string>(value?.toString() || '');

    useEffect(() => {
        setLocalValue(value?.toString() || '');
    }, [value]);

    const handleBlur = () => {
        let num = parseFloat(localValue);
        if (isNaN(num)) {
            setLocalValue(value?.toString() || '');
            return;
        }
        if (num < 1) num = 1;
        if (num > 5) num = 5;
        num = Math.round(num * 10) / 10;
        onChange(num);
        setLocalValue(num.toString());
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleBlur();
            (e.target as HTMLInputElement).blur();
        }
    };

    return (
        <input
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-24 p-1 border rounded text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
    );
};

const Step3_RiskPrioritization: React.FC<{
    selectedItems: SelectedItem[];
    scores: AnalysisScores;
    onScoreChange: (itemText: string, type: 'likelihood' | 'impact', value: number) => void;
    riskThresholds: { likelihood: number, impact: number };
    opportunityThresholds: { likelihood: number, impact: number };
    onRiskThresholdChange: React.Dispatch<React.SetStateAction<{ likelihood: number; impact: number }>>;
    onOpportunityThresholdChange: React.Dispatch<React.SetStateAction<{ likelihood: number; impact: number }>>;
    highPriorityItems: SelectedItem[];
    agentService: TCFDAgentService;
    companyProfile: CompanyProfile;
    riskManagementProcess: RiskManagementProcess | undefined;
    setRiskManagementProcess: React.Dispatch<React.SetStateAction<RiskManagementProcess | undefined>>;
    addAssistantMessage: (content: string) => void;
    // Asset Mapping props
    onAssetMappingClick: (riskItemText: string) => void;
    // Threshold locking
    thresholdsLocked: boolean;
    onLockThresholds: () => void;
    onUnlockThresholds: () => void;
}> = ({ selectedItems, scores, onScoreChange, riskThresholds, opportunityThresholds, onRiskThresholdChange, onOpportunityThresholdChange, highPriorityItems, agentService, companyProfile, riskManagementProcess, setRiskManagementProcess, addAssistantMessage, onAssetMappingClick, thresholdsLocked, onLockThresholds, onUnlockThresholds }) => {

    const [isAgentLoading, setIsAgentLoading] = useState(false);

    // Validate and clamp score input to 1-5 range
    const handleScoreInput = (itemText: string, type: 'likelihood' | 'impact', inputValue: string) => {
        const numValue = parseFloat(inputValue);

        // Allow empty input for user to type
        if (inputValue === '' || isNaN(numValue)) {
            return;
        }

        // Clamp value between 1 and 5
        const clampedValue = Math.max(1, Math.min(5, numValue));
        onScoreChange(itemText, type, clampedValue);
    };

    const rankedItems = useMemo(() => {
        return [...selectedItems].sort((a, b) => {
            // Sort by Category first
            if (a.mainCat !== b.mainCat) {
                return a.mainCat.localeCompare(b.mainCat);
            }
            // Then by Text (stable order)
            return a.text.localeCompare(b.text);
        });
    }, [selectedItems]);


    const { risks, opportunities } = useMemo(() => {
        const risks: SelectedItem[] = [];
        const opportunities: SelectedItem[] = [];
        highPriorityItems.forEach(item => {
            if (item.mainCat === 'opportunities') {
                opportunities.push(item);
            } else {
                risks.push(item);
            }
        });
        risks.sort((a, b) => ((scores[b.text]?.likelihood || 0) * (scores[b.text]?.impact || 0)) - ((scores[a.text]?.likelihood || 0) * (scores[a.text]?.impact || 0)));
        opportunities.sort((a, b) => ((scores[b.text]?.likelihood || 0) * (scores[b.text]?.impact || 0)) - ((scores[a.text]?.likelihood || 0) * (scores[a.text]?.impact || 0)));
        return { risks, opportunities };
    }, [highPriorityItems, scores]);

    const renderRow = (item: SelectedItem) => {
        const isHighPriority = highPriorityItems.some(hp => hp.text === item.text);
        const hasAssetMapping = scores[item.text]?.mappingComplete;

        return (
            <tr key={item.text} className="hover:bg-gray-50">
                <td className="p-3 text-gray-800">{item.text}</td>
                <td className="p-2">
                    <ScoreInput
                        value={scores[item.text]?.likelihood || 3}
                        onChange={(val) => onScoreChange(item.text, 'likelihood', val)}
                    />
                </td>
                <td className="p-2">
                    <ScoreInput
                        value={scores[item.text]?.impact || 3}
                        onChange={(val) => onScoreChange(item.text, 'impact', val)}
                    />
                </td>
                <td className="p-3 font-bold text-gray-700">{((scores[item.text]?.likelihood || 0) * (scores[item.text]?.impact || 0)).toFixed(2)}</td>
                <td className="p-3">
                    {isHighPriority ? (
                        hasAssetMapping ? (
                            <div className="flex items-center gap-2">
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-semibold flex items-center">
                                    <i className="fa-solid fa-check-circle mr-1"></i>
                                    已綁定
                                </span>
                                <button
                                    onClick={() => onAssetMappingClick(item.text)}
                                    className="text-xs text-blue-600 hover:text-blue-800 underline"
                                >
                                    編輯
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => onAssetMappingClick(item.text)}
                                className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded hover:bg-orange-200 font-semibold flex items-center"
                            >
                                <i className="fa-solid fa-link mr-1"></i>
                                綁定資產
                            </button>
                        )
                    ) : (
                        <span className="text-xs text-gray-400">-</span>
                    )}
                </td>
            </tr>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg">
                <h3 className="font-semibold text-blue-900 flex items-center"><i className="fa-solid fa-circle-info mr-2"></i>操作說明</h3>
                <p className="text-sm text-blue-800 mt-2">請為每個風險與機會評估其**可能性**與**衝擊程度** (1-5分)。您的評分將即時反映在排序列表與風險矩陣圖中。您也可以拖動滑桿來調整重大性的門檻，篩選出需優先處理的項目。</p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow-md border">
                <h3 className="text-xl font-bold text-gray-800 mb-4">詳細評分表</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left font-semibold text-gray-600 w-2/5">風險/機會描述</th>
                                <th className="p-3 text-left font-semibold text-gray-600">可能性 (1-5)</th>
                                <th className="p-3 text-left font-semibold text-gray-600">衝擊程度 (1-5)</th>
                                <th className="p-3 text-left font-semibold text-gray-600">風險值</th>
                                <th className="p-3 text-left font-semibold text-gray-600">
                                    <div className="flex items-center">
                                        <i className="fa-solid fa-link mr-2 text-blue-600"></i>
                                        資產綁定
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {rankedItems.some(i => i.mainCat === 'transitionRisks') && (
                                <>
                                    <tr className="bg-orange-50">
                                        <td colSpan={5} className="p-2 font-bold text-orange-800 border-b border-t">
                                            <i className="fa-solid fa-bolt mr-2"></i>轉型風險 (Transition Risks)
                                        </td>
                                    </tr>
                                    {rankedItems.filter(i => i.mainCat === 'transitionRisks').map(renderRow)}
                                </>
                            )}

                            {rankedItems.some(i => i.mainCat === 'physicalRisks') && (
                                <>
                                    <tr className="bg-red-50">
                                        <td colSpan={5} className="p-2 font-bold text-red-800 border-b border-t">
                                            <i className="fa-solid fa-house-crack mr-2"></i>實體風險 (Physical Risks)
                                        </td>
                                    </tr>
                                    {rankedItems.filter(i => i.mainCat === 'physicalRisks').map(renderRow)}
                                </>
                            )}

                            {rankedItems.some(i => i.mainCat === 'opportunities') && (
                                <>
                                    <tr className="bg-green-50">
                                        <td colSpan={5} className="p-2 font-bold text-green-800 border-b border-t">
                                            <i className="fa-solid fa-seedling mr-2"></i>機會 (Opportunities)
                                        </td>
                                    </tr>
                                    {rankedItems.filter(i => i.mainCat === 'opportunities').map(renderRow)}
                                </>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 bg-white rounded-lg shadow-md border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-orange-600 flex items-center">
                            <i className="fa-solid fa-triangle-exclamation mr-2"></i>風險重大性閾值設定
                        </h3>
                        {thresholdsLocked && (
                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded flex items-center">
                                <i className="fa-solid fa-lock mr-1"></i>已鎖定
                            </span>
                        )}
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">可能性閾值: <span className="font-bold text-orange-600">{riskThresholds.likelihood}</span></label>
                            <input
                                type="range"
                                min="1"
                                max="5"
                                step="0.1"
                                value={riskThresholds.likelihood}
                                onChange={e => onRiskThresholdChange(t => ({ ...t, likelihood: parseFloat(e.target.value) }))}
                                disabled={thresholdsLocked}
                                className={`w-full h-2 bg-orange-200 rounded-lg appearance-none ${thresholdsLocked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">衝擊程度閾值: <span className="font-bold text-orange-600">{riskThresholds.impact}</span></label>
                            <input
                                type="range"
                                min="1"
                                max="5"
                                step="0.1"
                                value={riskThresholds.impact}
                                onChange={e => onRiskThresholdChange(t => ({ ...t, impact: parseFloat(e.target.value) }))}
                                disabled={thresholdsLocked}
                                className={`w-full h-2 bg-orange-200 rounded-lg appearance-none ${thresholdsLocked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                            />
                        </div>
                    </div>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-md border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-green-600 flex items-center">
                            <i className="fa-solid fa-seedling mr-2"></i>機會重大性閾值設定
                        </h3>
                        {thresholdsLocked && (
                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded flex items-center">
                                <i className="fa-solid fa-lock mr-1"></i>已鎖定
                            </span>
                        )}
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">可能性閾值: <span className="font-bold text-green-600">{opportunityThresholds.likelihood}</span></label>
                            <input
                                type="range"
                                min="1"
                                max="5"
                                step="0.1"
                                value={opportunityThresholds.likelihood}
                                onChange={e => onOpportunityThresholdChange(t => ({ ...t, likelihood: parseFloat(e.target.value) }))}
                                disabled={thresholdsLocked}
                                className={`w-full h-2 bg-green-200 rounded-lg appearance-none ${thresholdsLocked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">衝擊程度閾值: <span className="font-bold text-green-600">{opportunityThresholds.impact}</span></label>
                            <input
                                type="range"
                                min="1"
                                max="5"
                                step="0.1"
                                value={opportunityThresholds.impact}
                                onChange={e => onOpportunityThresholdChange(t => ({ ...t, impact: parseFloat(e.target.value) }))}
                                disabled={thresholdsLocked}
                                className={`w-full h-2 bg-green-200 rounded-lg appearance-none ${thresholdsLocked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                            />
                        </div>
                    </div>
                </div>

            </div>

            {/* Lock/Unlock Threshold Button */}
            <div className="flex justify-center mt-6">
                {!thresholdsLocked ? (
                    <button
                        onClick={onLockThresholds}
                        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center shadow-md"
                    >
                        <i className="fa-solid fa-lock mr-2"></i>
                        確認閾值並開始資產綁定
                    </button>
                ) : (
                    <button
                        onClick={onUnlockThresholds}
                        className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors flex items-center shadow-md"
                    >
                        <i className="fa-solid fa-lock-open mr-2"></i>
                        解鎖閾值
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-4 bg-white rounded-lg shadow-md border h-full">
                    <h3 className="text-lg font-bold text-orange-600 mb-3 flex items-center"><i className="fa-solid fa-triangle-exclamation mr-2"></i>風險矩陣</h3>
                    <RiskMatrix items={selectedItems.filter(i => i.mainCat !== 'opportunities')} scores={scores} thresholds={riskThresholds} />
                </div>
                <div className="p-4 bg-white rounded-lg shadow-md border h-full">
                    <h3 className="text-lg font-bold text-green-600 mb-3 flex items-center"><i className="fa-solid fa-seedling mr-2"></i>機會矩陣</h3>
                    <RiskMatrix items={selectedItems.filter(i => i.mainCat === 'opportunities')} scores={scores} thresholds={opportunityThresholds} />
                </div>

            </div>

            <div className="p-4 bg-white rounded-lg shadow-md border">
                <h3 className="text-lg font-bold text-gray-800 mb-4">高優先級項目 ({highPriorityItems.length})</h3>
                {highPriorityItems.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <h4 className="font-semibold text-orange-600 flex items-center"><i className="fa-solid fa-triangle-exclamation mr-2"></i>風險 ({risks.length})</h4>
                            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                                {risks.map(item => <PriorityItemCard key={item.text} item={item} scores={scores} />)}
                            </div>
                        </div>
                        <div className="space-y-3">
                            <h4 className="font-semibold text-green-600 flex items-center"><i className="fa-solid fa-seedling mr-2"></i>機會 ({opportunities.length})</h4>
                            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                                {opportunities.map(item => <PriorityItemCard key={item.text} item={item} scores={scores} />)}
                            </div>
                        </div>
                    </div>
                ) : <p className="text-sm text-gray-500 text-center py-10">尚無高優先級項目，請調整閾值。</p>}
            </div>

            {/* Risk Management Process Section */}
            {/* Risk Management Process Section */}
            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md border border-blue-200">
                <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
                    <i className="fa-solid fa-shield-halved mr-2"></i>
                    風險管理流程設定
                </h3>
                <p className="text-sm text-blue-800 mb-4">
                    TCFD 要求揭露貴公司如何識別、評估和管理氣候相關風險。請設定您的風險管理機制。
                </p>

                <div className="bg-white p-5 rounded-lg shadow-sm border animate-fade-in">
                    <div className="space-y-5">
                        {/* ERM Integration */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">整合至 ERM (企業風險管理)</label>
                            <div className="flex items-center gap-6">
                                <label className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors">
                                    <input
                                        type="radio"
                                        checked={riskManagementProcess?.integrationWithERM === true}
                                        onChange={() => setRiskManagementProcess({ ...riskManagementProcess, integrationWithERM: true } as RiskManagementProcess)}
                                        className="mr-2 w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-800">是，已整合</span>
                                </label>
                                <label className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors">
                                    <input
                                        type="radio"
                                        checked={riskManagementProcess?.integrationWithERM === false || riskManagementProcess?.integrationWithERM === undefined}
                                        onChange={() => setRiskManagementProcess({ ...riskManagementProcess, integrationWithERM: false } as RiskManagementProcess)}
                                        className="mr-2 w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-800">否，獨立管理</span>
                                </label>
                            </div>
                        </div>

                        {/* Materiality Threshold */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">重大性門檻 (Materiality Threshold)</label>
                            <select
                                value={riskManagementProcess?.materialityThreshold || ''}
                                onChange={(e) => setRiskManagementProcess({ ...riskManagementProcess, materialityThreshold: e.target.value } as RiskManagementProcess)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                            >
                                <option value="" disabled>請選擇...</option>
                                <option value="營收 > 1%">營收 &gt; 1%</option>
                                <option value="淨利 > 5%">淨利 &gt; 5%</option>
                                <option value="資產總額 > 1%">資產總額 &gt; 1%</option>
                                <option value="定性評估 (Qualitative Assessment)">定性評估 (Qualitative Assessment)</option>
                                <option value="其他">其他 (自定義)</option>
                            </select>
                            {riskManagementProcess?.materialityThreshold === '其他' && (
                                <input
                                    type="text"
                                    placeholder="請輸入自定義門檻..."
                                    className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    onChange={(e) => setRiskManagementProcess({ ...riskManagementProcess, materialityThreshold: e.target.value } as RiskManagementProcess)}
                                />
                            )}
                            <p className="text-xs text-gray-500 mt-1">定義什麼程度的衝擊被視為「重大」</p>
                        </div>

                        {/* Review Frequency */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">審查頻率</label>
                            <select
                                value={riskManagementProcess?.reviewFrequency || ''}
                                onChange={(e) => setRiskManagementProcess({ ...riskManagementProcess, reviewFrequency: e.target.value } as RiskManagementProcess)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                            >
                                <option value="" disabled>請選擇...</option>
                                <option value="每年 (Annually)">每年 (Annually)</option>
                                <option value="每半年 (Semi-annually)">每半年 (Semi-annually)</option>
                                <option value="每季 (Quarterly)">每季 (Quarterly)</option>
                                <option value="不定期 (Ad-hoc)">不定期 (Ad-hoc)</option>
                            </select>
                            <p className="text-xs text-gray-500 mt-1">定期審查氣候風險的頻率</p>
                        </div>

                        {/* Identification Method */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">風險識別方法 (可複選)</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['跨部門工作坊', '專家諮詢', '文獻回顧', '歷史數據分析'].map(method => (
                                    <label key={method} className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={riskManagementProcess?.identificationMethod?.includes(method)}
                                            onChange={(e) => {
                                                const current = riskManagementProcess?.identificationMethod || [];
                                                const updated = e.target.checked
                                                    ? [...current, method]
                                                    : current.filter(m => m !== method);
                                                setRiskManagementProcess({ ...riskManagementProcess, identificationMethod: updated } as RiskManagementProcess);
                                            }}
                                            className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                                        />
                                        <span className="text-sm text-gray-700">{method}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Engagement Scope */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">議合範圍 (可複選)</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['直接營運', '上游供應鏈', '下游客戶', '投資人/股東'].map(scope => (
                                    <label key={scope} className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={riskManagementProcess?.engagementScope?.includes(scope)}
                                            onChange={(e) => {
                                                const current = riskManagementProcess?.engagementScope || [];
                                                const updated = e.target.checked
                                                    ? [...current, scope]
                                                    : current.filter(s => s !== scope);
                                                setRiskManagementProcess({ ...riskManagementProcess, engagementScope: updated } as RiskManagementProcess);
                                            }}
                                            className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                                        />
                                        <span className="text-sm text-gray-700">{scope}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};


const ScenarioAnalysisCard: React.FC<{
    scenario: { name: string; description: string };
    analysisData: ScenarioAnalysisResult | undefined;
    onChange: (field: keyof ScenarioAnalysisResult, value: string | number) => void;
}> = ({ scenario, analysisData, onChange }) => {

    const colorClasses = {
        '有序轉型 (1.5°C 情境)': 'border-green-500',
        '失序轉型 (2.0°C 情境)': 'border-yellow-500',
        '溫室世界 (>2.7°C 情境)': 'border-red-500',
    };
    const borderColorClass = colorClasses[scenario.name as keyof typeof colorClasses] || 'border-gray-300';

    return (
        <div className={`p-4 ${borderColorClass} border-l-4 rounded-r-lg bg-white shadow-md`}>
            <h4 className="font-bold text-lg text-gray-800">{scenario.name}</h4>
            <p className="text-xs text-gray-500 mb-4">{scenario.description}</p>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">對營運的衝擊</label>
                    <textarea
                        value={analysisData?.business_impact || ''}
                        onChange={e => onChange('business_impact', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        rows={4}
                        placeholder="請以條列式輸入關鍵點 (例如：- 營收預計減少 5%)..."
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">潛在財務影響</label>
                    <textarea
                        value={analysisData?.financial_implication || ''}
                        onChange={e => onChange('financial_implication', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        rows={4}
                        placeholder="請以條列式輸入關鍵點 (例如：- 碳稅成本上升)..."
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">策略性應對措施</label>
                    <textarea
                        value={analysisData?.strategic_response || ''}
                        onChange={e => onChange('strategic_response', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        rows={4}
                        placeholder="請以條列式輸入關鍵點 (例如：- 投資節能設備)..."
                    />
                </div>

            </div>
        </div>
    );
};

const Step4_ScenarioAnalysis: React.FC<{
    companyProfile: CompanyProfile;
    significantItems: SelectedItem[];
    scenarios: { name: string; description: string }[];
    analysis: Record<string, Record<string, ScenarioAnalysisResult>>;
    onAnalysisUpdate: React.Dispatch<React.SetStateAction<Record<string, Record<string, ScenarioAnalysisResult>>>>;
    agentService: TCFDAgentService;
    addAssistantMessage: (content: string) => void;
    scores: AnalysisScores; // NEW: to access asset mapping data
}> = ({ companyProfile, significantItems, scenarios, analysis, onAnalysisUpdate, agentService, addAssistantMessage, scores }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeAnalysisItem, setActiveAnalysisItem] = useState<SelectedItem | null>(null);

    useEffect(() => {
        if (significantItems.length > 0 && !activeAnalysisItem) {
            setActiveAnalysisItem(significantItems[0]);
        } else if (significantItems.length > 0 && activeAnalysisItem && !significantItems.find(i => i.text === activeAnalysisItem.text)) {
            setActiveAnalysisItem(significantItems[0]);
        } else if (significantItems.length === 0) {
            setActiveAnalysisItem(null);
        }
    }, [significantItems, activeAnalysisItem]);

    const isItemComplete = useCallback((item: SelectedItem) => {
        const itemAnalysis = analysis[item.text];
        if (!itemAnalysis) return false;
        return scenarios.every(scenario => {
            const scenarioData = itemAnalysis[scenario.name];
            return scenarioData &&
                scenarioData.business_impact?.trim() !== '' &&
                scenarioData.financial_implication?.trim() !== '' &&
                scenarioData.strategic_response?.trim() !== '';
        });
    }, [analysis, scenarios]);

    const handleGenerateAnalysis = useCallback(async () => {
        if (!activeAnalysisItem) return;
        setIsLoading(true);
        setError(null);

        try {
            // Get asset mapping data for this risk item
            const affectedAssets = scores[activeAnalysisItem.text]?.affectedAssets;

            const result = await agentService.scenarioAgent.analyzeScenario(
                companyProfile,
                activeAnalysisItem.text,
                scenarios,
                affectedAssets // Pass asset mapping to AI
            );

            // 直接填入數據
            const newScenarioAnalyses: Record<string, ScenarioAnalysisResult> = {};
            if (Array.isArray(result.data)) {
                result.data.forEach((analysisItem) => {
                    if (scenarios.some(s => s.name === analysisItem.scenario_name)) {
                        newScenarioAnalyses[analysisItem.scenario_name] = {
                            business_impact: analysisItem.business_impact,
                            financial_implication: analysisItem.financial_implication,
                            strategic_response: analysisItem.strategic_response,
                            financial_impact_score: analysisItem.financial_impact_score,
                        };
                    }
                });
            }

            onAnalysisUpdate({ ...analysis, [activeAnalysisItem.text]: newScenarioAnalyses });

            // 將教育性內容發送到顧問助理
            const educationalContent = `**情境分析建議 - ${activeAnalysisItem.text}**\n\n${result.message}\n\n${result.suggestions ? '**建議深入探討：**\n' + result.suggestions.map(s => `- ${s}`).join('\n') : ''}`;
            addAssistantMessage(educationalContent);

        } catch (e) {
            console.error("Scenario Analysis Generation Error:", e);
            setError("AI 顧問分析時發生錯誤，請檢查您的輸入或稍後再試。");
            addAssistantMessage("抱歉，生成情境分析時發生錯誤，請稍後再試。");
        } finally {
            setIsLoading(false);
        }
    }, [companyProfile, activeAnalysisItem, scenarios, onAnalysisUpdate, analysis, agentService, addAssistantMessage]);

    const handleCellChange = (itemText: string, scenarioName: string, field: keyof ScenarioAnalysisResult, value: string | number) => {
        onAnalysisUpdate(prev => {
            const newAnalysis = JSON.parse(JSON.stringify(prev)); // Deep copy
            if (!newAnalysis[itemText]) newAnalysis[itemText] = {};
            if (!newAnalysis[itemText][scenarioName]) newAnalysis[itemText][scenarioName] = { business_impact: '', financial_implication: '', strategic_response: '', financial_impact_score: 0 };
            (newAnalysis[itemText][scenarioName] as any)[field] = value;
            return newAnalysis;
        });
    };

    return (
        <div className="flex gap-6 h-full animate-fade-in">
            {/* Sidebar */}
            <div className="w-1/3 flex-shrink-0 bg-white rounded-lg shadow-md border h-full flex flex-col">
                <h3 className="text-lg font-bold p-4 border-b">高優先級項目 ({significantItems.length})</h3>
                <div className="overflow-y-auto flex-grow">
                    {significantItems.map(item => (
                        <button
                            key={item.text}
                            onClick={() => setActiveAnalysisItem(item)}
                            className={`w-full text-left p-3 border-b text-sm font-medium transition-colors flex justify-between items-center ${activeAnalysisItem?.text === item.text ? 'bg-green-50 text-green-800' : 'hover:bg-gray-50'}`}
                        >
                            <span className="truncate">{item.text}</span>
                            {isItemComplete(item) && <i className="fa-solid fa-check-circle text-green-500 ml-2 flex-shrink-0"></i>}
                        </button>
                    ))}
                </div>

            </div>

            {/* Main Content */}
            <div className="w-2/3 flex-grow overflow-y-auto">
                {activeAnalysisItem ? (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-gray-800">情境分析: {activeAnalysisItem.text}</h2>
                            <button
                                onClick={handleGenerateAnalysis}
                                disabled={isLoading}
                                className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                            >
                                {isLoading ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>AI 生成中...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>AI 生成此項分析</>}
                            </button>
                        </div>

                        {/* Asset Mapping Info */}
                        {scores[activeAnalysisItem.text]?.affectedAssets && (
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                                    <i className="fa-solid fa-link mr-2"></i>
                                    受影響的資產標的
                                </h4>
                                <div className="grid grid-cols-3 gap-3 text-sm">
                                    {scores[activeAnalysisItem.text].affectedAssets!.productLines.length > 0 && (
                                        <div>
                                            <span className="font-semibold text-blue-800">產品線：</span>
                                            <div className="mt-1 space-y-1">
                                                {scores[activeAnalysisItem.text].affectedAssets!.productLines.map(pl => (
                                                    <div key={pl} className="text-blue-700 bg-white px-2 py-1 rounded text-xs">
                                                        • {pl}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {scores[activeAnalysisItem.text].affectedAssets!.facilities.length > 0 && (
                                        <div>
                                            <span className="font-semibold text-blue-800">工廠/地點：</span>
                                            <div className="mt-1 space-y-1">
                                                {scores[activeAnalysisItem.text].affectedAssets!.facilities.map(f => (
                                                    <div key={f} className="text-blue-700 bg-white px-2 py-1 rounded text-xs">
                                                        • {f}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {scores[activeAnalysisItem.text].affectedAssets!.suppliers.length > 0 && (
                                        <div>
                                            <span className="font-semibold text-blue-800">供應商/原料：</span>
                                            <div className="mt-1 space-y-1">
                                                {scores[activeAnalysisItem.text].affectedAssets!.suppliers.map(s => (
                                                    <div key={s} className="text-blue-700 bg-white px-2 py-1 rounded text-xs">
                                                        • {s}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {scores[activeAnalysisItem.text].affectedAssets!.qualitativeContext && (
                                    <div className="mt-3 pt-3 border-t border-blue-200">
                                        <span className="font-semibold text-blue-800 text-xs">影響說明：</span>
                                        <p className="text-blue-700 text-xs mt-1">{scores[activeAnalysisItem.text].affectedAssets!.qualitativeContext}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

                        <div className="grid grid-cols-1 gap-6">
                            {scenarios.map((scenario) => (
                                <ScenarioAnalysisCard
                                    key={scenario.name}
                                    scenario={scenario}
                                    analysisData={analysis[activeAnalysisItem.text]?.[scenario.name]}
                                    onChange={(field, value) => handleCellChange(activeAnalysisItem.text, scenario.name, field, value)}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full bg-white rounded-lg shadow-md border text-center text-gray-500">
                        <div>
                            <i className="fa-solid fa-arrow-left text-3xl mb-4"></i>
                            <p>請從左側選擇一個項目開始分析。</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const Step5_StrategyLibrary: React.FC<{
    companyProfile: CompanyProfile;
    significantItems: SelectedItem[];
    analysis: Record<string, Record<string, ScenarioAnalysisResult>>;
    prioritizedStrategies: StrategyItem[];
    setPrioritizedStrategies: React.Dispatch<React.SetStateAction<StrategyItem[]>>;
    activeItem: SelectedItem | null;
    setActiveItem: React.Dispatch<React.SetStateAction<SelectedItem | null>>;
    addAssistantMessage: (content: string) => void;
    scenarios: { name: string; description: string }[];
    agentService: TCFDAgentService;
    metrics: KpiItem[];
    comprehensiveReport: string;
    setComprehensiveReport: React.Dispatch<React.SetStateAction<string>>;
    scores: AnalysisScores; // NEW: to access asset mapping data
}> = ({ companyProfile, significantItems, analysis, prioritizedStrategies, setPrioritizedStrategies, activeItem, setActiveItem, addAssistantMessage, scenarios, agentService, metrics, comprehensiveReport, setComprehensiveReport, scores }) => {
    // State for suggestions map instead of single list
    const [suggestedStrategiesMap, setSuggestedStrategiesMap] = useState<Record<string, StrategyItem[]>>({});
    const [isLoading, setIsLoading] = useState(false);

    // Comprehensive Report State
    const [showComprehensiveReport, setShowComprehensiveReport] = useState(!!comprehensiveReport);
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);

    // Group items for sidebar
    const groupedItems = useMemo(() => {
        return {
            transition: significantItems.filter(i => i.mainCat === 'transitionRisks'),
            physical: significantItems.filter(i => i.mainCat === 'physicalRisks'),
            opportunities: significantItems.filter(i => i.mainCat === 'opportunities')
        };
    }, [significantItems]);

    useEffect(() => {
        if (significantItems.length > 0 && !activeItem && !showComprehensiveReport) {
            setActiveItem(significantItems[0]);
        }
    }, [significantItems, activeItem, setActiveItem, showComprehensiveReport]);

    const hasStrategy = useCallback((itemText: string) => {
        return prioritizedStrategies.some(s => s.risk_opportunity === itemText);
    }, [prioritizedStrategies]);

    const allRisksCovered = useMemo(() => {
        return significantItems.length > 0 && significantItems.every(item => hasStrategy(item.text));
    }, [significantItems, hasStrategy]);

    const handleGenerateStrategies = useCallback(async () => {
        if (!activeItem) return;
        setIsLoading(true);
        const itemAnalysis = analysis[activeItem.text];
        if (!itemAnalysis) {
            alert("請先完成 Step 4 的情境分析");
            setIsLoading(false);
            return;
        }

        try {
            // Get asset mapping data
            const affectedAssets = scores[activeItem.text]?.affectedAssets;
            let assetContext = '';
            if (affectedAssets) {
                const assetParts = [];
                if (affectedAssets.productLines.length > 0) {
                    assetParts.push(`受影響的產品線: ${affectedAssets.productLines.join(', ')}`);
                }
                if (affectedAssets.facilities.length > 0) {
                    assetParts.push(`受影響的工廠/地點: ${affectedAssets.facilities.join(', ')}`);
                }
                if (affectedAssets.suppliers.length > 0) {
                    assetParts.push(`受影響的供應商/原料: ${affectedAssets.suppliers.join(', ')}`);
                }
                if (affectedAssets.qualitativeContext) {
                    assetParts.push(`影響說明: ${affectedAssets.qualitativeContext}`);
                }
                if (assetParts.length > 0) {
                    assetContext = `\n\n受影響的業務資產：\n${assetParts.join('\n')}\n`;
                }
            }

            const prompt = `你是一位企業策略顧問。針對風險/機會「${activeItem.text}」，以及以下的情境分析結果，請建議 3-5 個具體的應對策略。
${assetContext}
                        情境分析摘要：
                        ${JSON.stringify(itemAnalysis)}

                        要求：
                        1. 策略必須具體可行（包含數字或行動）。
                        2. 區分時間範疇（短期/中期/長期）。
                        3. 說明潛在財務影響。
                        4. 類別請選擇：減緩、調適、轉移或機會捕捉。
                        5. **具體性要求**: 請提及具體的技術名稱（如 SiC, CCS, AI 能源管理）、國際標準（如 ISO 50001, RE100, UL 2799）或具體合作模式，避免空泛的描述。
                        ${affectedAssets ? '6. **重要**: 策略應針對上述受影響的具體資產（產品線、工廠、供應商）提出具體行動方案。' : ''}

                        輸出格式：JSON Array of objects: {strategy_text, time_horizon, category, financial_implication}`;

            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || 'AIzaSyDtt5q6yQCF8J4lWAnbePvv1IVBrhA70P8';
            const ai = new GoogleGenerativeAI(apiKey);
            const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            const jsonResult = JSON.parse(text);
            const newStrategies = jsonResult.map((s: any) => ({
                ...s,
                id: Date.now().toString() + Math.random().toString(),
                risk_opportunity: activeItem.text
            }));

            // Append new strategies to the existing list for this item
            setSuggestedStrategiesMap(prev => ({
                ...prev,
                [activeItem.text]: [...(prev[activeItem.text] || []), ...newStrategies]
            }));

            // 將教育性內容發送到顧問助理
            const educationalContent = `**策略建議 - ${activeItem.text}**\n\n我已為您生成 ${newStrategies.length} 個應對策略。這些策略基於您在情境分析中的發現，涵蓋不同時間範疇和類別。\n\n**建議：**\n- 優先考慮短期策略以快速應對\n- 確保策略與您的業務目標一致\n- 評估每個策略的財務可行性\n- 考慮策略之間的協同效應`;
            addAssistantMessage(educationalContent);

        } catch (e) {
            console.error(e);
            alert("生成策略失敗");
            addAssistantMessage("抱歉，生成策略時發生錯誤，請稍後再試。");
        } finally {
            setIsLoading(false);
        }

    }, [activeItem, analysis, addAssistantMessage, scores]);

    const handleGenerateComprehensiveReport = async () => {
        setIsGeneratingReport(true);
        try {
            // Prepare data for the agent
            const scenariosData = scenarios.map(scenario => {
                const items = significantItems.map(item => {
                    const itemData = analysis[item.text]?.[scenario.name];
                    if (!itemData) return null;
                    return {
                        riskName: item.text,
                        business_impact: itemData.business_impact,
                        financial_implication: itemData.financial_implication,
                        strategic_response: itemData.strategic_response
                    };
                }).filter((i): i is NonNullable<typeof i> => i !== null);

                return {
                    scenarioName: scenario.name,
                    description: scenario.description,
                    items
                };
            });

            const report = await agentService.scenarioAgent.generateComprehensiveReport(
                companyProfile,
                scenariosData,
                prioritizedStrategies,
                metrics
            );
            setComprehensiveReport(report);
            addAssistantMessage("綜合氣候策略與情境分析報告已生成！這份報告整合了您的情境分析、應對策略與指標目標。");
        } catch (e) {
            console.error("Comprehensive Report Generation Error:", e);
            addAssistantMessage("生成綜合報告時發生錯誤，請稍後再試。");
        } finally {
            setIsGeneratingReport(false);
        }
    };

    const addStrategy = (strategy: StrategyItem) => {
        if (!prioritizedStrategies.some(s => s.id === strategy.id)) {
            setPrioritizedStrategies(prev => [...prev, strategy]);
        }
    };

    const removeStrategy = (id: string) => {
        setPrioritizedStrategies(prev => prev.filter(s => s.id !== id));
    };

    const renderSidebarItem = (item: SelectedItem) => (
        <button
            key={item.text}
            onClick={() => setActiveItem(item)}
            className={`w-full text-left p-3 border-b text-sm font-medium transition-colors rounded-md mb-1 flex justify-between items-center ${activeItem?.text === item.text ? 'bg-green-50 text-green-800 border-green-200' : 'hover:bg-gray-50 border-transparent'}`}
        >
            <span className="truncate">{item.text}</span>
            {hasStrategy(item.text) && <i className="fa-solid fa-check-circle text-green-500 ml-2 flex-shrink-0"></i>}
        </button>
    );

    const currentSuggestions = activeItem ? (suggestedStrategiesMap[activeItem.text] || []) : [];

    return (
        <div className="flex gap-6 h-full animate-fade-in">
            {/* Sidebar for Risk Selection */}
            <div className="w-1/4 flex-shrink-0 bg-white rounded-lg shadow-md border flex flex-col">
                <h3 className="text-lg font-bold p-4 border-b">選擇分析項目</h3>
                <div className="overflow-y-auto flex-grow p-3 space-y-4">
                    {/* Transition Risks */}
                    {groupedItems.transition.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2 px-1 flex items-center">
                                <i className="fa-solid fa-bolt mr-1"></i>轉型風險
                            </h4>
                            {groupedItems.transition.map(item => renderSidebarItem(item))}
                        </div>
                    )}
                    {/* Physical Risks */}
                    {groupedItems.physical.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2 px-1 flex items-center">
                                <i className="fa-solid fa-house-crack mr-1"></i>實體風險
                            </h4>
                            {groupedItems.physical.map(item => renderSidebarItem(item))}
                        </div>
                    )}
                    {/* Opportunities */}
                    {groupedItems.opportunities.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2 px-1 flex items-center">
                                <i className="fa-solid fa-lightbulb mr-1"></i>氣候機會
                            </h4>
                            {groupedItems.opportunities.map(item => renderSidebarItem(item))}
                        </div>
                    )}
                </div>

            </div>

            {/* Main Content */}
            <div className="w-3/4 flex flex-col gap-6 overflow-y-auto">
                {/* AI Suggestions */}
                <div className="bg-white rounded-lg shadow-md border p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-gray-800">AI 策略建議 ({activeItem?.text})</h3>
                        <button onClick={handleGenerateStrategies} disabled={isLoading || !activeItem} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300">
                            {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-robot mr-2"></i>{currentSuggestions.length > 0 ? '生成更多建議' : '生成建議'}</>}
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentSuggestions.map(s => (
                            <div key={s.id} className="p-4 border rounded-lg bg-gray-50 hover:shadow-md transition-shadow relative group">
                                <span className="text-xs font-bold px-2 py-1 bg-blue-100 text-blue-800 rounded mb-2 inline-block">{s.category}</span>
                                <span className="text-xs font-bold px-2 py-1 bg-gray-200 text-gray-700 rounded mb-2 ml-2 inline-block">{s.time_horizon}</span>
                                <p className="text-sm text-gray-800 font-medium mb-2">{s.strategy_text}</p>
                                <p className="text-xs text-gray-500">財務影響: {s.financial_implication}</p>
                                <button onClick={() => addStrategy(s)} className="absolute top-2 right-2 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity" title="加入核心策略庫">
                                    <i className="fa-solid fa-plus-circle text-xl"></i>
                                </button>
                            </div>
                        ))}
                        {currentSuggestions.length === 0 && !isLoading && <div className="col-span-2 text-center text-gray-500 py-8">點擊生成按鈕以獲取策略建議</div>}
                    </div>
                </div>

                {/* Selected Strategies */}
                <div className="bg-white rounded-lg shadow-md border p-6 flex-grow">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">已選定的核心策略庫</h3>
                    {prioritizedStrategies.length > 0 ? (
                        <div className="space-y-3">
                            {prioritizedStrategies.map(s => (
                                <div key={s.id} className="flex items-center justify-between p-3 border rounded-lg bg-green-50 border-green-200">
                                    <div>
                                        <div className="flex gap-2 mb-1">
                                            <span className="text-xs font-bold text-gray-500">[{s.risk_opportunity}]</span>
                                            <span className="text-xs font-bold text-blue-700">{s.category}</span>
                                            <span className="text-xs text-gray-600">{s.time_horizon}</span>
                                        </div>
                                        <p className="text-sm font-medium text-gray-800">{s.strategy_text}</p>
                                    </div>
                                    <button onClick={() => removeStrategy(s.id)} className="text-red-500 hover:text-red-700">
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : <div className="text-center text-gray-500 py-8">尚未選定任何策略，請從上方建議中添加。</div>}
                </div>

                {/* Comprehensive Report Section */}
                <div className="mt-6 bg-white rounded-lg shadow-md border p-6">
                    <div className="flex justify-between items-center mb-4 border-b pb-4">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 flex items-center">
                                <i className="fa-solid fa-file-contract mr-2 text-blue-600"></i>
                                綜合氣候策略與情境分析報告
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">整合 Step 4 的情境分析與本階段的策略規劃，生成完整的報告章節。</p>
                            {!allRisksCovered && <p className="text-xs text-red-500 mt-1"><i className="fa-solid fa-circle-exclamation mr-1"></i>請為所有分析項目選擇至少一個策略，才能生成報告。</p>}
                        </div>
                        <button
                            onClick={() => { setShowComprehensiveReport(true); handleGenerateComprehensiveReport(); }}
                            disabled={isGeneratingReport || !allRisksCovered}
                            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                        >
                            {isGeneratingReport ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>生成中...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>生成綜合報告</>}
                        </button>
                    </div>

                    {showComprehensiveReport && (
                        <div className="animate-fade-in">
                            {comprehensiveReport ? (
                                <div className="space-y-4">
                                    <textarea
                                        value={comprehensiveReport}
                                        onChange={(e) => setComprehensiveReport(e.target.value)}
                                        className="w-full h-96 p-4 border rounded-lg text-sm leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
                                        placeholder="報告將在此生成..."
                                    />
                                    <div className="flex justify-end">
                                        <button
                                            onClick={() => navigator.clipboard.writeText(comprehensiveReport)}
                                            className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
                                        >
                                            <i className="fa-solid fa-copy mr-1"></i> 複製內容
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
                                    <i className="fa-solid fa-file-lines text-3xl mb-3 text-gray-300"></i>
                                    <p>點擊上方按鈕開始生成報告。</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

const Step6_MetricsAndTargets: React.FC<{
    companyProfile: CompanyProfile;
    prioritizedStrategies: StrategyItem[];
    metrics: KpiItem[];
    onMetricsChange: (newMetrics: KpiItem[]) => void;
    agentService: TCFDAgentService;
    ghgData: GHGData;
    setGhgData: React.Dispatch<React.SetStateAction<GHGData>>;
    addAssistantMessage: (content: string) => void;
    // Asset-level KPI props
    assetLevelKPIs: AssetLevelKPI[];
    setAssetLevelKPIs: React.Dispatch<React.SetStateAction<AssetLevelKPI[]>>;
    uniqueMappedAssets: { type: 'productLine' | 'facility' | 'supplier'; name: string }[];
}> = ({ companyProfile, prioritizedStrategies, metrics, onMetricsChange, agentService, ghgData, setGhgData, addAssistantMessage, assetLevelKPIs, setAssetLevelKPIs, uniqueMappedAssets }) => {


    const [isLoading, setIsLoading] = useState(false);
    const [isGhgLoading, setIsGhgLoading] = useState(false);

    // Asset-level KPI state
    const [selectedAsset, setSelectedAsset] = useState<{ type: 'productLine' | 'facility' | 'supplier'; name: string } | null>(null);
    const [isAssetKpiFormOpen, setIsAssetKpiFormOpen] = useState(false);
    const [editingAssetKpi, setEditingAssetKpi] = useState<AssetLevelKPI | null>(null);
    const [assetKpiSuggestions, setAssetKpiSuggestions] = useState<any[]>([]);
    const [isLoadingAssetKpiSuggestions, setIsLoadingAssetKpiSuggestions] = useState(false);
    const [showAssetKpiSuggestions, setShowAssetKpiSuggestions] = useState(false);

    const handleGenerateGHGBenchmarks = async () => {
        setIsGhgLoading(true);
        try {
            const result = await agentService.metricsAgent.suggestBenchmarks(companyProfile);

            // 直接填入數據
            if (!ghgData.scope1) setGhgData(prev => ({ ...prev, scope1: result.data.scope1 }));
            if (!ghgData.scope2) setGhgData(prev => ({ ...prev, scope2: result.data.scope2 }));
            if (!ghgData.scope3) setGhgData(prev => ({ ...prev, scope3: result.data.scope3 }));
            if (!ghgData.intensity) setGhgData(prev => ({ ...prev, intensity: result.data.intensity }));

            // 將教育性內容發送到顧問助理
            const educationalContent = `**GHG 排放基準建議**\n\n${result.message}\n\n${result.suggestions ? '**進一步考慮：**\n' + result.suggestions.map(s => `- ${s}`).join('\n') : ''}`;
            addAssistantMessage(educationalContent);
        } catch (e) {
            console.error("Metrics Agent Error", e);
            addAssistantMessage("抱歉，生成 GHG 基準時發生錯誤，請稍後再試。");
        } finally {
            setIsGhgLoading(false);
        }
    };

    const handleGenerateKPIs = async () => {
        if (prioritizedStrategies.length === 0) return;
        setIsLoading(true);
        try {
            const strategiesText = prioritizedStrategies.map(s => `- 策略: ${s.strategy_text} (針對: ${s.risk_opportunity})`).join('\n');
            const prompt = `針對以下 TCFD 應對策略，請建議對應的 SMART KPI 指標 (Key Performance Indicators)。

                            策略清單:
                            ${strategiesText}

                            要求：
                            1. 每個策略建議 1 個最關鍵的 KPI。
                            2. KPI 必須具體可衡量。
                            3. 建議一個合理的單位。
                            4. 提供基準 (Baseline) 和目標 (Target) 的範例格式。

                            輸出格式: JSON Array of objects: {relatedStrategyText, kpiName, unit, baseline, target}`;

            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || 'AIzaSyDtt5q6yQCF8J4lWAnbePvv1IVBrhA70P8';
            const ai = new GoogleGenerativeAI(apiKey);
            const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            const jsonResult = JSON.parse(text);
            const newMetrics = jsonResult.map((m: any) => {
                const relatedStrategy = prioritizedStrategies.find(s => s.strategy_text === m.relatedStrategyText);
                return {
                    id: Date.now().toString() + Math.random().toString(),
                    relatedStrategyId: relatedStrategy?.id || '',
                    ...m
                };
            });
            onMetricsChange(newMetrics);

        } catch (e) {
            console.error(e);
            alert("KPI 生成失敗");
        } finally {
            setIsLoading(false);
        }
    };

    const updateMetric = (id: string, field: keyof KpiItem, value: string) => {
        onMetricsChange(metrics.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    // Asset-level KPI handlers
    const handleGetAssetKpiSuggestions = async () => {
        if (!selectedAsset) return;
        setIsLoadingAssetKpiSuggestions(true);
        try {
            const result = await agentService.metricsAgent.suggestAssetKPIs(
                selectedAsset.type,
                selectedAsset.name,
                companyProfile
            );
            setAssetKpiSuggestions(result.data);
            setShowAssetKpiSuggestions(true);

            const educationalContent = `**資產級 KPI 建議 - ${selectedAsset.name}**\n\n${result.message}\n\n${result.suggestions ? '**建議：**\n' + result.suggestions.map(s => `- ${s}`).join('\n') : ''}`;
            addAssistantMessage(educationalContent);
        } catch (e) {
            console.error("Asset KPI Suggestion Error", e);
            addAssistantMessage("抱歉，生成資產 KPI 建議時發生錯誤，請稍後再試。");
        } finally {
            setIsLoadingAssetKpiSuggestions(false);
        }
    };

    const handleAddAssetKpi = (kpiData: Omit<AssetLevelKPI, 'id'>) => {
        const newKpi: AssetLevelKPI = {
            ...kpiData,
            id: Date.now().toString() + Math.random().toString()
        };
        setAssetLevelKPIs(prev => [...prev, newKpi]);
        setIsAssetKpiFormOpen(false);
        setEditingAssetKpi(null);
        setSelectedAsset(null);
    };

    const handleEditAssetKpi = (kpi: AssetLevelKPI) => {
        setEditingAssetKpi(kpi);
        setSelectedAsset({ type: kpi.assetType, name: kpi.assetName });
        setIsAssetKpiFormOpen(true);
    };

    const handleUpdateAssetKpi = (kpiData: Omit<AssetLevelKPI, 'id'>) => {
        if (!editingAssetKpi) return;
        setAssetLevelKPIs(prev => prev.map(kpi =>
            kpi.id === editingAssetKpi.id ? { ...kpiData, id: kpi.id } : kpi
        ));
        setIsAssetKpiFormOpen(false);
        setEditingAssetKpi(null);
        setSelectedAsset(null);
    };

    const handleDeleteAssetKpi = (id: string) => {
        if (confirm('確定要刪除此 KPI 嗎？')) {
            setAssetLevelKPIs(prev => prev.filter(kpi => kpi.id !== id));
        }
    };

    const handleApplySuggestion = (suggestion: any) => {
        if (!selectedAsset) return;
        const kpiData: Omit<AssetLevelKPI, 'id'> = {
            assetType: selectedAsset.type,
            assetName: selectedAsset.name,
            kpiName: suggestion.kpiName,
            kpiCategory: suggestion.kpiCategory,
            unit: suggestion.unit,
            baseline: suggestion.baseline,
            target: suggestion.target,
            targetYear: suggestion.targetYear,
            description: suggestion.description
        };
        handleAddAssetKpi(kpiData);
        setShowAssetKpiSuggestions(false);
        setAssetKpiSuggestions([]);
    };

    return (
        <div className="flex flex-col h-full animate-fade-in gap-6">

            {/* GHG Data Section */}
            <div className="bg-white p-6 rounded-lg shadow-md border">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">溫室氣體排放數據 (GHG Emissions)</h3>
                        <p className="text-sm text-gray-500">TCFD 核心指標：請填寫 Scope 1, 2, 3 排放量。</p>
                    </div>
                    <button
                        onClick={handleGenerateGHGBenchmarks}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm font-semibold"
                    >
                        {isGhgLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-robot mr-2"></i>AI 建議行業基準</>}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Scope 1 (直接排放)</label>
                        <input type="text" value={ghgData.scope1} onChange={e => setGhgData(d => ({ ...d, scope1: e.target.value }))} className="w-full p-2 border rounded" placeholder="tCO2e" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Scope 2 (能源間接)</label>
                        <input type="text" value={ghgData.scope2} onChange={e => setGhgData(d => ({ ...d, scope2: e.target.value }))} className="w-full p-2 border rounded" placeholder="tCO2e" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Scope 3 (其他間接)</label>
                        <input type="text" value={ghgData.scope3} onChange={e => setGhgData(d => ({ ...d, scope3: e.target.value }))} className="w-full p-2 border rounded" placeholder="tCO2e" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">碳排放強度 (Intensity)</label>
                        <input type="text" value={ghgData.intensity} onChange={e => setGhgData(d => ({ ...d, intensity: e.target.value }))} className="w-full p-2 border rounded" placeholder="e.g. tCO2e/Revenue" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-gray-50 p-4 rounded-lg border border-dashed">
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">基準年 (Base Year)</label>
                        <input type="text" value={ghgData.baseYear || ''} onChange={e => setGhgData(d => ({ ...d, baseYear: e.target.value }))} className="w-full p-2 border rounded" placeholder="e.g. 2020" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">基準年排放量</label>
                        <input type="text" value={ghgData.baseYearEmissions || ''} onChange={e => setGhgData(d => ({ ...d, baseYearEmissions: e.target.value }))} className="w-full p-2 border rounded" placeholder="tCO2e" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">目標年 (Target Year)</label>
                        <input type="text" value={ghgData.targetYear || ''} onChange={e => setGhgData(d => ({ ...d, targetYear: e.target.value }))} className="w-full p-2 border rounded" placeholder="e.g. 2030" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">減量目標 (%)</label>
                        <input type="text" value={ghgData.targetReduction || ''} onChange={e => setGhgData(d => ({ ...d, targetReduction: e.target.value }))} className="w-full p-2 border rounded" placeholder="e.g. 25%" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">第三方查證</label>
                        <select value={ghgData.verificationStatus || ''} onChange={e => setGhgData(d => ({ ...d, verificationStatus: e.target.value }))} className="w-full p-2 border rounded">
                            <option value="">未查證</option>
                            <option value="ISO 14064-1">ISO 14064-1</option>
                            <option value="GHG Protocol">GHG Protocol</option>
                            <option value="Local Regulation">環保署盤查</option>
                        </select>
                    </div>
                </div>

            </div>

            {/* KPI Section */}
            <div className="flex-shrink-0 bg-white p-6 rounded-lg shadow-md border flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-gray-800">策略連結指標 (Key Performance Indicators)</h3>
                    <p className="text-sm text-gray-500">將策略轉化為可衡量的行動目標</p>
                </div>
                <button onClick={handleGenerateKPIs} disabled={isLoading || prioritizedStrategies.length === 0} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300">
                    {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-bullseye mr-2"></i>AI 建議 KPI</>}
                </button>
            </div>

            <div className="flex-grow overflow-y-auto bg-white rounded-lg shadow-md border p-6">
                {metrics.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 w-1/4">對應策略</th>
                                    <th className="px-4 py-3 w-1/5">KPI 指標名稱</th>
                                    <th className="px-4 py-3 w-1/12">單位</th>
                                    <th className="px-4 py-3 w-1/6">基準年/值 (Baseline)</th>
                                    <th className="px-4 py-3 w-1/6">目標年/值 (Target)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {metrics.map(m => (
                                    <tr key={m.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium text-gray-900">{m.relatedStrategyText}</td>
                                        <td className="px-4 py-3"><input type="text" value={m.kpiName} onChange={e => updateMetric(m.id, 'kpiName', e.target.value)} className="w-full border rounded p-1" /></td>
                                        <td className="px-4 py-3"><input type="text" value={m.unit} onChange={e => updateMetric(m.id, 'unit', e.target.value)} className="w-full border rounded p-1" /></td>
                                        <td className="px-4 py-3"><input type="text" value={m.baseline} onChange={e => updateMetric(m.id, 'baseline', e.target.value)} className="w-full border rounded p-1" /></td>
                                        <td className="px-4 py-3"><input type="text" value={m.target} onChange={e => updateMetric(m.id, 'target', e.target.value)} className="w-full border rounded p-1" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-12">請點擊上方按鈕，讓 AI 為您的策略建議合適的 KPI。</div>
                )}
            </div>

            {/* Asset-Level KPIs Section */}
            <div className="flex-shrink-0 bg-white p-6 rounded-lg shadow-md border">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 flex items-center">
                            <i className="fa-solid fa-link mr-2 text-blue-600"></i>
                            資產層級環境指標 (Asset-Level KPIs)
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">為 Step 3 中綁定的資產設定具體的非財務環境績效指標</p>
                    </div>
                </div>

                {uniqueMappedAssets.length === 0 ? (
                    <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed">
                        <i className="fa-solid fa-info-circle text-3xl text-gray-300 mb-3"></i>
                        <p className="text-gray-500">請先在 Step 3 完成風險-資產綁定</p>
                    </div>
                ) : (
                    <>
                        <div className="flex gap-3 mb-4">
                            <select
                                value={selectedAsset ? `${selectedAsset.type}-${selectedAsset.name}` : ''}
                                onChange={(e) => {
                                    if (!e.target.value) {
                                        setSelectedAsset(null);
                                        return;
                                    }
                                    const [type, ...nameParts] = e.target.value.split('-');
                                    const name = nameParts.join('-');
                                    setSelectedAsset({ type: type as any, name });
                                }}
                                className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                <option value="">選擇資產...</option>
                                {uniqueMappedAssets.filter(a => a.type === 'productLine').length > 0 && (
                                    <optgroup label="產品線">
                                        {uniqueMappedAssets.filter(a => a.type === 'productLine').map(asset => (
                                            <option key={`${asset.type}-${asset.name}`} value={`${asset.type}-${asset.name}`}>
                                                {asset.name}
                                            </option>
                                        ))}
                                    </optgroup>
                                )}
                                {uniqueMappedAssets.filter(a => a.type === 'facility').length > 0 && (
                                    <optgroup label="工廠/地點">
                                        {uniqueMappedAssets.filter(a => a.type === 'facility').map(asset => (
                                            <option key={`${asset.type}-${asset.name}`} value={`${asset.type}-${asset.name}`}>
                                                {asset.name}
                                            </option>
                                        ))}
                                    </optgroup>
                                )}
                                {uniqueMappedAssets.filter(a => a.type === 'supplier').length > 0 && (
                                    <optgroup label="供應商">
                                        {uniqueMappedAssets.filter(a => a.type === 'supplier').map(asset => (
                                            <option key={`${asset.type}-${asset.name}`} value={`${asset.type}-${asset.name}`}>
                                                {asset.name}
                                            </option>
                                        ))}
                                    </optgroup>
                                )}
                            </select>
                            <button
                                onClick={handleGetAssetKpiSuggestions}
                                disabled={!selectedAsset || isLoadingAssetKpiSuggestions}
                                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 flex items-center whitespace-nowrap"
                            >
                                {isLoadingAssetKpiSuggestions ? (
                                    <><i className="fa-solid fa-spinner fa-spin mr-2"></i>AI 分析中...</>
                                ) : (
                                    <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>AI 建議 KPI</>
                                )}
                            </button>
                        </div>

                        {showAssetKpiSuggestions && assetKpiSuggestions.length > 0 && (
                            <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                                <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                                    <i className="fa-solid fa-lightbulb mr-2"></i>
                                    AI 建議的 KPI ({assetKpiSuggestions.length} 個)
                                </h4>
                                <div className="space-y-2 max-h-64 overflow-y-auto">
                                    {assetKpiSuggestions.map((suggestion, idx) => (
                                        <div key={idx} className="bg-white p-3 rounded border flex justify-between items-start">
                                            <div className="flex-1">
                                                <div className="font-semibold text-gray-800">{suggestion.kpiName}</div>
                                                <div className="text-sm text-gray-600 mt-1">
                                                    基準: {suggestion.baseline} {suggestion.unit} → 目標: {suggestion.target} {suggestion.unit} ({suggestion.targetYear})
                                                </div>
                                                {suggestion.description && (
                                                    <div className="text-xs text-gray-500 mt-1">{suggestion.description}</div>
                                                )}
                                            </div>
                                            <button
                                                onClick={() => handleApplySuggestion(suggestion)}
                                                className="ml-3 px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 whitespace-nowrap"
                                            >
                                                套用
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => {
                                        setShowAssetKpiSuggestions(false);
                                        setAssetKpiSuggestions([]);
                                    }}
                                    className="mt-3 text-sm text-purple-600 hover:text-purple-800"
                                >
                                    關閉建議
                                </button>
                            </div>
                        )}

                        {assetLevelKPIs.length > 0 && (
                            <div className="mt-4">
                                <h4 className="font-semibold text-gray-800 mb-3">已設定的資產級 KPI ({assetLevelKPIs.length})</h4>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-100">
                                            <tr>
                                                <th className="p-2 text-left">資產</th>
                                                <th className="p-2 text-left">KPI 名稱</th>
                                                <th className="p-2 text-left">類別</th>
                                                <th className="p-2 text-left">基準值</th>
                                                <th className="p-2 text-left">目標值</th>
                                                <th className="p-2 text-left">目標年份</th>
                                                <th className="p-2 text-left">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {assetLevelKPIs.map(kpi => (
                                                <tr key={kpi.id} className="hover:bg-gray-50">
                                                    <td className="p-2">
                                                        <div className="text-xs text-gray-500">
                                                            {kpi.assetType === 'productLine' ? '產品線' : kpi.assetType === 'facility' ? '工廠' : '供應商'}
                                                        </div>
                                                        <div className="font-medium">{kpi.assetName}</div>
                                                    </td>
                                                    <td className="p-2">{kpi.kpiName}</td>
                                                    <td className="p-2">
                                                        <span className={`px-2 py-1 rounded text-xs ${kpi.kpiCategory === 'energy' ? 'bg-yellow-100 text-yellow-800' :
                                                            kpi.kpiCategory === 'emissions' ? 'bg-red-100 text-red-800' :
                                                                kpi.kpiCategory === 'water' ? 'bg-blue-100 text-blue-800' :
                                                                    kpi.kpiCategory === 'waste' ? 'bg-gray-100 text-gray-800' :
                                                                        'bg-green-100 text-green-800'
                                                            }`}>
                                                            {kpi.kpiCategory}
                                                        </span>
                                                    </td>
                                                    <td className="p-2">{kpi.baseline} {kpi.unit}</td>
                                                    <td className="p-2">{kpi.target} {kpi.unit}</td>
                                                    <td className="p-2">{kpi.targetYear}</td>
                                                    <td className="p-2">
                                                        <button
                                                            onClick={() => handleDeleteAssetKpi(kpi.id)}
                                                            className="text-red-600 hover:text-red-800 text-xs"
                                                            title="刪除"
                                                        >
                                                            <i className="fa-solid fa-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

const Step3_RiskMatrix: React.FC<{
    selectedItems: SelectedItem[];
    scores: AnalysisScores;
    onScoreChange: (itemText: string, type: 'likelihood' | 'impact', value: number) => void;
    thresholds: { likelihood: number; impact: number };
    onThresholdChange: (type: 'likelihood' | 'impact', value: number) => void;
    agentService: TCFDAgentService; // Pass service
    companyProfile: CompanyProfile; // Need profile for agent context
    riskManagementProcess: RiskManagementProcess | undefined;
    setRiskManagementProcess: React.Dispatch<React.SetStateAction<RiskManagementProcess | undefined>>;
}> = ({ selectedItems, scores, onScoreChange, thresholds, onThresholdChange, agentService, companyProfile, riskManagementProcess, setRiskManagementProcess }) => {

    const [showProcessModal, setShowProcessModal] = useState(false);
    const [agentSuggestion, setAgentSuggestion] = useState<AgentResponse<RiskManagementProcess> | null>(null);
    const [isAgentLoading, setIsAgentLoading] = useState(false);

    const handleGenerateProcessSuggestion = async () => {
        setIsAgentLoading(true);
        try {
            const result = await agentService.riskManagementAgent.suggestProcess(companyProfile);
            setAgentSuggestion(result);
            setRiskManagementProcess(result.data);
            setShowProcessModal(true);
        } catch (e) {
            console.error("Risk Management Agent Error", e);
        } finally {
            setIsAgentLoading(false);
        }
    };

    return (
        <div className="flex gap-6 h-full animate-fade-in">
            {/* Left Panel: Matrix and List */}
            <div className="w-2/3 flex flex-col gap-6 overflow-y-auto pr-2">
                <div className="bg-white p-4 rounded-lg shadow-md border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800">風險矩陣 (Risk Matrix)</h3>
                        <div className="flex gap-4 text-sm">
                            <label className="flex items-center">
                                <span className="mr-2 text-gray-600">可能性閾值:</span>
                                <input type="number" step="0.5" min="1" max="5" value={thresholds.likelihood} onChange={(e) => onThresholdChange('likelihood', parseFloat(e.target.value))} className="w-16 p-1 border rounded" />
                            </label>
                            <label className="flex items-center">
                                <span className="mr-2 text-gray-600">衝擊度閾值:</span>
                                <input type="number" step="0.5" min="1" max="5" value={thresholds.impact} onChange={(e) => onThresholdChange('impact', parseFloat(e.target.value))} className="w-16 p-1 border rounded" />
                            </label>
                        </div>
                    </div>
                    <div className="h-96 w-full flex justify-center items-center bg-gray-50 rounded border relative">
                        {/* Simplified Matrix Visualization for brevity - keep existing logic if complex, but here assuming standard rendering */}
                        <RiskMatrix items={selectedItems} scores={scores} thresholds={thresholds} />
                    </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-md border">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">評分調整</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3">風險/機會項目</th>
                                    <th className="px-4 py-3">可能性 (1-5)</th>
                                    <th className="px-4 py-3">衝擊度 (1-5)</th>
                                    <th className="px-4 py-3">狀態</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedItems.map(item => {
                                    const score = scores[item.text] || { likelihood: 3, impact: 3 };
                                    const isSignificant = (score.likelihood || 0) >= thresholds.likelihood && (score.impact || 0) >= thresholds.impact;
                                    return (
                                        <tr key={item.text} className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-4 py-2 font-medium text-gray-900">{item.text}</td>
                                            <td className="px-4 py-2">
                                                <input type="range" min="1" max="5" step="0.5" value={score.likelihood || 3} onChange={(e) => onScoreChange(item.text, 'likelihood', parseFloat(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                                                <span className="text-xs text-gray-500 ml-2">{score.likelihood}</span>
                                            </td>
                                            <td className="px-4 py-2">
                                                <input type="range" min="1" max="5" step="0.5" value={score.impact || 3} onChange={(e) => onScoreChange(item.text, 'impact', parseFloat(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                                                <span className="text-xs text-gray-500 ml-2">{score.impact}</span>
                                            </td>
                                            <td className="px-4 py-2">
                                                {isSignificant ? <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">重大</span> : <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">一般</span>}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

            {/* Right Panel: Risk Management Process */}
            <div className="w-1/3 flex flex-col gap-4">
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg shadow-sm">
                    <h4 className="font-bold text-blue-900 mb-2">TCFD 要求：風險管理流程</h4>
                    <p className="text-sm text-blue-800 mb-4">除了識別重大風險，您還需要揭露貴公司是如何管理這些風險的。</p>
                    <button
                        onClick={handleGenerateProcessSuggestion}
                        className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-semibold"
                    >
                        {isAgentLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-robot mr-2"></i>AI 建議管理流程</>}
                    </button>
                </div>

                {riskManagementProcess && (
                    <div className="bg-white p-4 rounded-lg shadow-md border flex-grow animate-fade-in">
                        <h4 className="font-bold text-gray-800 mb-4 border-b pb-2">風險管理機制設定</h4>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">整合至 ERM (企業風險管理)</label>
                                <div className="flex items-center gap-4">
                                    <label className="flex items-center">
                                        <input type="radio" checked={riskManagementProcess.integrationWithERM} onChange={() => setRiskManagementProcess(p => p ? ({ ...p, integrationWithERM: true }) : p)} className="mr-2" />
                                        <span className="text-sm">是，已整合</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input type="radio" checked={!riskManagementProcess.integrationWithERM} onChange={() => setRiskManagementProcess(p => p ? ({ ...p, integrationWithERM: false }) : p)} className="mr-2" />
                                        <span className="text-sm">否，獨立管理</span>
                                    </label>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">重大性門檻 (Materiality Threshold)</label>
                                <select
                                    value={riskManagementProcess.materialityThreshold}
                                    onChange={e => setRiskManagementProcess(p => p ? ({ ...p, materialityThreshold: e.target.value }) : p)}
                                    className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                >
                                    <option value="">請選擇...</option>
                                    <option value="低 (影響營收 &lt; 0.5%)">低 (影響營收 &lt; 0.5%)</option>
                                    <option value="中 (影響營收 0.5% - 2%)">中 (影響營收 0.5% - 2%)</option>
                                    <option value="高 (影響營收 &gt; 2%)">高 (影響營收 &gt; 2%)</option>
                                    <option value="自訂">自訂...</option>
                                </select>
                                {riskManagementProcess.materialityThreshold === '自訂' && (
                                    <input
                                        type="text"
                                        placeholder="請輸入自訂門檻..."
                                        className="w-full p-2 border rounded text-sm mt-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        onChange={e => setRiskManagementProcess(p => p ? ({ ...p, materialityThreshold: e.target.value }) : p)}
                                    />
                                )}
                                <p className="text-xs text-gray-500 mt-1">定義什麼程度的衝擊被視為「重大」</p>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">審查頻率</label>
                                <select
                                    value={riskManagementProcess.reviewFrequency}
                                    onChange={e => setRiskManagementProcess(p => p ? ({ ...p, reviewFrequency: e.target.value }) : p)}
                                    className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                >
                                    <option value="">請選擇...</option>
                                    <option value="每季 (Quarterly)">每季 (Quarterly)</option>
                                    <option value="每半年 (Semi-annually)">每半年 (Semi-annually)</option>
                                    <option value="每年 (Annually)">每年 (Annually)</option>
                                    <option value="每兩年 (Biennial)">每兩年 (Biennial)</option>
                                    <option value="自訂">自訂...</option>
                                </select>
                                {riskManagementProcess.reviewFrequency === '自訂' && (
                                    <input
                                        type="text"
                                        placeholder="請輸入自訂頻率..."
                                        className="w-full p-2 border rounded text-sm mt-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        onChange={e => setRiskManagementProcess(p => p ? ({ ...p, reviewFrequency: e.target.value }) : p)}
                                    />
                                )}
                                <p className="text-xs text-gray-500 mt-1">定期審查氣候風險的頻率</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const Step7_ReportGeneration: React.FC<{
    allData: any;
    onExport: (type: 'summary' | 'full') => void;
    isLoading: boolean;
    reportContent: ReportGenerationResult | null;
    onContentChange: (pillar: keyof ReportGenerationResult, content: string) => void;
    agentService: TCFDAgentService;
}> = ({ allData, onExport, isLoading, reportContent, onContentChange, agentService }) => {
    const [isRefining, setIsRefining] = useState(false);

    const handleRefineReport = async () => {
        if (!reportContent) return;
        setIsRefining(true);
        try {
            // Refine each section sequentially to avoid context limits and ensure quality
            const pillars: (keyof ReportGenerationResult)[] = ['governance', 'strategy', 'riskManagement', 'metricsAndTargets'];

            for (const pillar of pillars) {
                const currentContent = reportContent[pillar];
                // Pass specific context for better refinement
                const refinedContent = await agentService.reportRefinerAgent.refineReport(currentContent, allData);
                onContentChange(pillar, refinedContent);
            }
            alert('報告優化完成！已提升至企業級標準。');
        } catch (e) {
            console.error("Refinement Error", e);
            alert('優化過程中發生錯誤，請稍後再試。');
        } finally {
            setIsRefining(false);
        }
    };

    const exportPdf = useCallback(async () => {
        const reportElement = document.getElementById('tcfd-report-content');
        if (!reportElement) return;

        const canvas = await html2canvas(reportElement, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF('p', 'pt', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = imgWidth / imgHeight;
        const width = pdfWidth - 80; // with margin
        const height = width / ratio;

        let position = 40;
        pdf.addImage(imgData, 'PNG', 40, position, width, height);
        let heightLeft = height;

        while (heightLeft >= pdfHeight) {
            position -= pdfHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 40, position, width, height);
            heightLeft -= pdfHeight;
        }

        pdf.save("TCFD_Report_Draft.pdf");
    }, []);

    const renderPillar = (pillar: keyof ReportGenerationResult, title: string, icon: string, subtitle: string) => (
        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="border-b pb-3 mb-4">
                <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                    <i className={`fa-solid ${icon} mr-3 text-green-600`}></i>{title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            </div>
            <div
                contentEditable
                suppressContentEditableWarning
                onBlur={e => onContentChange(pillar, e.currentTarget.innerHTML)}
                className="prose max-w-none p-4 bg-gray-50 rounded-md border min-h-[150px] focus:outline-none focus:ring-2 focus:ring-green-500"
                dangerouslySetInnerHTML={{ __html: reportContent?.[pillar] || `<p class="text-gray-400 italic">內容生成中...</p>` }}
            />
        </div>
    );

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg">
                <h3 className="font-semibold text-blue-900"><i className="fa-solid fa-circle-info mr-2"></i>報告生成說明</h3>
                <p className="text-sm text-blue-800 mt-2">
                    本步驟將彙整您在 Step 1-6 的所有投入。
                    <br />- <strong>治理 & 指標</strong>：AI 將生成建議架構與填寫指引，請您後續補充實際數據與組織細節。
                    <br />- <strong>策略 & 風險管理</strong>：AI 將根據您的模擬結果，撰寫深度、具體且邏輯連貫的完整論述。
                </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md border text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4">報告生成與匯出</h3>
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => onExport('full')}
                        disabled={isLoading || isRefining}
                        className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors shadow-md"
                    >
                        {isLoading ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>生成中...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>AI 撰寫完整報告</>}
                    </button>

                    {reportContent && (
                        <button
                            onClick={handleRefineReport}
                            disabled={isLoading || isRefining}
                            className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition-colors shadow-md"
                        >
                            {isRefining ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>優化中...</> : <><i className="fa-solid fa-gem mr-2"></i>AI 深度優化 (Enterprise Polish)</>}
                        </button>
                    )}

                    <button
                        onClick={exportPdf}
                        disabled={!reportContent || isRefining}
                        className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors shadow-md"
                    >
                        <i className="fa-solid fa-file-pdf mr-2"></i>匯出 PDF
                    </button>
                </div>
                <div className="mt-4 pt-4 border-t space-y-2">
                    <button
                        onClick={() => {
                            // Export TCFD data to localStorage for IFRS S2
                            const tcfdExportData = {
                                profile: allData.profile,
                                significantItems: allData.significantItems,
                                scenarioAnalysis: allData.scenarioAnalysis,
                                strategies: allData.prioritizedStrategies,
                                metrics: allData.metricsAndTargets,
                                exportedAt: new Date().toISOString()
                            };
                            localStorage.setItem('tcfd_export_data', JSON.stringify(tcfdExportData));
                            alert('TCFD 數據已導出！\n\n請切換至「IFRS S2 模擬器」標籤頁進行導入。');
                        }}
                        disabled={!reportContent}
                        className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors shadow-md w-full"
                    >
                        <i className="fa-solid fa-arrow-right-arrow-left mr-2"></i>
                        導出至 IFRS S2 模組
                    </button>
                    <button
                        onClick={() => document.getElementById('process-review-btn')?.click()}
                        className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center justify-center w-full"
                    >
                        <i className="fa-solid fa-list-check mr-2"></i>
                        查看完整分析過程 (Pop-out)
                    </button>
                </div>
            </div>

            {reportContent && (
                <div id="tcfd-report-content" className="space-y-6">
                    {renderPillar('governance', '1. 治理 (Governance)', 'fa-building-columns', 'AI 提供填寫指引與架構建議')}
                    {renderPillar('strategy', '2. 策略 (Strategy)', 'fa-chess-board', 'AI 根據模擬結果生成的深度策略分析')}
                    {renderPillar('riskManagement', '3. 風險管理 (Risk Management)', 'fa-shield-halved', 'AI 描述您的風險鑑別與評估流程')}
                    {renderPillar('metricsAndTargets', '4. 指標與目標 (Metrics)', 'fa-bullseye', 'AI 彙整的建議指標表')}
                </div>
            )}
        </div>
    );
};

export const TCFDSimulator: React.FC<{ initialProfile?: any }> = ({ initialProfile }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showProcessModal, setShowProcessModal] = useState(false);
    const [showProcessReview, setShowProcessReview] = useState(false);

    // Agent Service
    const agentService = useMemo(() => new TCFDAgentService(import.meta.env.VITE_GOOGLE_API_KEY || ''), []);

    // --- STATE ---
    const [profile, setProfile] = useState<CompanyProfile>(() => {
        if (initialProfile) {
            return {
                industry: initialProfile.industry || '',
                revenue: initialProfile.revenue || '',
                regions: initialProfile.regions || [],
                valueChain: initialProfile.valueChain || [],
                timeHorizons: initialProfile.timeHorizons || { short: '1-3年', medium: '3-5年', long: '5-10年' },
                governance: initialProfile.governance || { boardOversight: '', managementRole: '', reportingFrequency: '' },
                description: initialProfile.description || '',
                website: initialProfile.website || '',
                isAdvancedInfoOpen: false
            };
        }
        return {
            industry: '',
            revenue: '',
            regions: [],
            valueChain: [],
            timeHorizons: { short: '1-3年', medium: '3-5年', long: '5-10年' },
            governance: { boardOversight: '', managementRole: '', reportingFrequency: '' },
            isAdvancedInfoOpen: false
        };
    });

    // Sync with initialProfile if it changes
    useEffect(() => {
        if (initialProfile) {
            setProfile(prev => ({
                ...prev,
                industry: initialProfile.industry || prev.industry,
                revenue: initialProfile.revenue || prev.revenue,
                regions: initialProfile.regions?.length ? initialProfile.regions : prev.regions,
                valueChain: initialProfile.valueChain?.length ? initialProfile.valueChain : prev.valueChain,
                description: initialProfile.description || prev.description,
            }));

            // Reset simulation state when project changes
            setMasterList(emptyNestedSelection);
            setUserSelection(emptyNestedSelection);
            setCurrentStep(1);
            setAnalysisScores({});
            setScenarioAnalysis({});
        }
    }, [initialProfile]);
    const [masterList, setMasterList] = useState<NestedRiskSelection>(emptyNestedSelection);
    const [userSelection, setUserSelection] = useState<NestedRiskSelection>(emptyNestedSelection);
    const [customInputs, setCustomInputs] = useState<Record<string, string>>({});

    // Step 3
    const [analysisScores, setAnalysisScores] = useState<AnalysisScores>({});
    const [riskMatrixThresholds, setRiskMatrixThresholds] = useState({ likelihood: 3.5, impact: 3.5 });
    const [opportunityMatrixThresholds, setOpportunityMatrixThresholds] = useState({ likelihood: 3.0, impact: 3.0 });
    const [thresholdsLocked, setThresholdsLocked] = useState(false); // NEW: Lock thresholds to fix highPriorityItems
    const [riskManagementProcess, setRiskManagementProcess] = useState<RiskManagementProcess | undefined>(undefined);

    // Asset Mapping (Step 3 enhancement)
    const [assetMappingDialogOpen, setAssetMappingDialogOpen] = useState<string | null>(null);
    const [availableAssets, setAvailableAssets] = useState<{
        productLines: string[];
        facilities: string[];
        suppliers: string[];
    }>({
        productLines: [],
        facilities: [],
        suppliers: []
    });

    // Extract available assets from profile when it changes
    useEffect(() => {
        const extracted = extractAssetsFromProfile(profile);
        setAvailableAssets(extracted);
    }, [profile]);

    // Step 4
    const [scenarioAnalysis, setScenarioAnalysis] = useState<Record<string, Record<string, ScenarioAnalysisResult>>>({});
    const [scenarios, setScenarios] = useState([
        { name: '有序轉型 (1.5°C 情境)', description: '全球政策協調一致，碳價穩定上升，綠色技術快速普及，實體風險較低但轉型風險高。' },
        { name: '失序轉型 (2.0°C 情境)', description: '氣候政策延遲推出但突然加嚴，導致市場劇烈波動與技術轉型壓力，轉型與實體風險皆為中高。' },
        { name: '溫室世界 (>2.7°C 情境)', description: '轉型行動不足，導致全球暖化加劇，轉型風險低但實體風險（如乾旱、洪水）頻繁且嚴重。' },
    ]);

    // Step 5
    const [prioritizedStrategies, setPrioritizedStrategies] = useState<StrategyItem[]>([]);
    const [activeStrategyItem, setActiveStrategyItem] = useState<SelectedItem | null>(null);
    const [step5Report, setStep5Report] = useState<string>('');

    // Step 6
    const [metricsAndTargets, setMetricsAndTargets] = useState<KpiItem[]>([]);
    const [assetLevelKPIs, setAssetLevelKPIs] = useState<AssetLevelKPI[]>([]);
    const [ghgData, setGhgData] = useState<GHGData>({
        scope1: '', scope2: '', scope3: '', intensity: '',
        baseYear: '', baseYearEmissions: '', targetYear: '', targetReduction: '', verificationStatus: ''
    });

    // Step 7
    const [generatedReport, setGeneratedReport] = useState<ReportGenerationResult | null>(null);

    // Floating Assistant Messages (shared state)
    const [assistantMessages, setAssistantMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        { role: 'assistant', content: '您好！我是您的 TCFD 專屬顧問。我會全程陪伴您完成報告。有任何問題，或需要建議時，隨時點擊我！' }
    ]);

    // Function to add assistant message from any component
    const addAssistantMessage = useCallback((content: string) => {
        setAssistantMessages(prev => [...prev, { role: 'assistant', content }]);
    }, []);

    const allSelectedItemsFlat = useMemo(() => {
        return Object.values(userSelection).flatMap(mainCat =>
            Object.values(mainCat).flat()
        );
    }, [userSelection]);

    const selectedItemsForMatrix = useMemo<SelectedItem[]>(() => {
        const items: SelectedItem[] = [];
        for (const mainCat in userSelection) {
            for (const subCat in userSelection[mainCat as keyof NestedRiskSelection]) {
                const itemList = (userSelection[mainCat as keyof NestedRiskSelection] as any)[subCat];
                if (Array.isArray(itemList)) {
                    itemList.forEach((text: string) => {
                        items.push({ text, mainCat: mainCat as keyof NestedRiskSelection, subCat: subCat as any });
                    });
                }
            }
        }
        return items;
    }, [userSelection]);

    const highPriorityItems = useMemo(() => {
        return selectedItemsForMatrix.filter(item => {
            const score = analysisScores[item.text];
            if (!score) return false;
            const thresholds = item.mainCat === 'opportunities' ? opportunityMatrixThresholds : riskMatrixThresholds;
            return (score.likelihood || 0) >= thresholds.likelihood && (score.impact || 0) >= thresholds.impact;
        });
    }, [selectedItemsForMatrix, analysisScores, riskMatrixThresholds, opportunityMatrixThresholds]);

    useEffect(() => {
        setAnalysisScores(prevScores => {
            const newScores: AnalysisScores = {};
            allSelectedItemsFlat.forEach((item: string) => {
                newScores[item] = prevScores[item] || { likelihood: 3, impact: 3 };
            });
            return newScores;
        });
    }, [allSelectedItemsFlat]);

    const isStep1Valid = useMemo(() => {
        return !!(profile.industry && profile.revenue && profile.regions.length > 0 && profile.valueChain.length > 0);
    }, [profile]);

    // Step 2 is valid if at least one risk/opportunity is selected
    const isStep2Valid = useMemo(() => {
        return selectedItemsForMatrix.length > 0;
    }, [selectedItemsForMatrix]);

    // Step 3 is valid if at least one risk/opportunity is selected as High Priority (Major)
    const isStep3Valid = useMemo(() => {
        return highPriorityItems.length > 0;
    }, [highPriorityItems]);

    // Step 4 is valid if ALL high priority items have been analyzed
    const isStep4Valid = useMemo(() => {
        if (highPriorityItems.length === 0) return false;
        return highPriorityItems.every(item =>
            scenarioAnalysis[item.text] && Object.keys(scenarioAnalysis[item.text]).length > 0
        );
    }, [highPriorityItems, scenarioAnalysis]);

    // Step 5 is valid if ALL high priority items have at least one strategy
    const isStep5Valid = useMemo(() => {
        if (highPriorityItems.length === 0) return false;
        return highPriorityItems.every(item =>
            prioritizedStrategies.some(s => s.risk_opportunity === item.text)
        );
    }, [highPriorityItems, prioritizedStrategies]);

    // Step 6 is valid if at least one KPI is set OR Scope 1/2 data is entered
    const isStep6Valid = useMemo(() => {
        return metricsAndTargets.length > 0 || !!ghgData.scope1 || !!ghgData.scope2;
    }, [metricsAndTargets, ghgData]);

    // Extract unique assets from Step 3 mappings for Step 6 asset-level KPIs
    const uniqueMappedAssets = useMemo(() => {
        const assetsMap = new Map<string, { type: 'productLine' | 'facility' | 'supplier'; name: string }>();

        highPriorityItems.forEach(item => {
            const assets = analysisScores[item.text]?.affectedAssets;
            if (assets) {
                assets.productLines.forEach(pl => {
                    assetsMap.set(`productLine-${pl}`, { type: 'productLine', name: pl });
                });
                assets.facilities.forEach(f => {
                    assetsMap.set(`facility-${f}`, { type: 'facility', name: f });
                });
                assets.suppliers.forEach(s => {
                    assetsMap.set(`supplier-${s}`, { type: 'supplier', name: s });
                });
            }
        });

        return Array.from(assetsMap.values());
    }, [highPriorityItems, analysisScores]);


    const handleAnalyzeRiskSources = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await agentService.consultantAgent.analyzeRiskSources(profile);
            setProfile(p => ({ ...p, riskAnalysis: result }));
        } catch (e) {
            console.error(e);
            alert("分析失敗，請稍後再試");
        } finally {
            setIsLoading(false);
        }
    }, [profile, agentService]);

    const handleSaveAssetMapping = useCallback((riskItemText: string, mapping: any) => {
        setAnalysisScores(prev => ({
            ...prev,
            [riskItemText]: {
                ...prev[riskItemText],
                affectedAssets: mapping,
                mappingComplete: true
            }
        }));
    }, []);

    const handleLockThresholds = useCallback(() => {
        if (highPriorityItems.length === 0) {
            alert('請先調整閾值，確保有高優先級項目後再鎖定。');
            return;
        }
        setThresholdsLocked(true);
    }, [highPriorityItems]);

    const handleUnlockThresholds = useCallback(() => {
        setThresholdsLocked(false);
    }, []);

    const handleGenerateDynamicList = useCallback(async () => {
        if (!isStep1Valid) return;

        // CRITICAL FIX: If masterList already exists (user navigated back from Step 2),
        // don't regenerate - just proceed to Step 2
        const hasExistingData = Object.values(masterList.transitionRisks as unknown as Record<string, string[]>).some(arr => arr.length > 0) ||
            Object.values(masterList.physicalRisks as unknown as Record<string, string[]>).some(arr => arr.length > 0) ||
            Object.values(masterList.opportunities as unknown as Record<string, string[]>).some(arr => arr.length > 0);

        if (hasExistingData) {
            setCurrentStep(2);
            return;
        }

        setIsLoading(true);
        setError(null);

        // Try to load from presets first
        const industryKey = profile.industry;
        if (RISK_OPPORTUNITY_LIBRARY[industryKey]) {
            try {
                // Direct assignment since RISK_OPPORTUNITY_LIBRARY now matches NestedRiskSelection structure
                const nestedData = RISK_OPPORTUNITY_LIBRARY[industryKey] as unknown as NestedRiskSelection;
                setMasterList(nestedData);
                setUserSelection(nestedData);
                setCurrentStep(2);
                setIsLoading(false);
                return;
            } catch (e) {
                console.error("Error loading presets:", e);
                // Fallback to AI if preset loading fails
            }
        }

        try {
            const industryName = INDUSTRIES.find(i => i.key === profile.industry)?.name || profile.industry;
            const prompt = `作為一名資深的 TCFD 顧問，請為「${industryName}」產業生成一份詳細的氣候相關風險與機會清單。
                                                公司背景資料：
                                                - 營收級距：${profile.revenue}
                                                - 主要營運地區：${profile.regions.join(', ')}
                                                - 價值鏈範疇：${profile.valueChain.join(', ')}
                                                - 公司簡介/產品：${profile.description || '無'}
                                                - 網站：${profile.website || '無'}

                                                **參考分析 (請基於此分析生成具體情境)：**
                                                ${profile.riskAnalysis || '無'}

                                                您的任務是，依循 TCFD 框架，為以下 11 個子類別，每一個都提供 3 到 5 個具體且合理的情境。

                                                請嚴格按照以下 JSON 格式輸出：
                                                {
                                                    "transitionRisks": {
                                                    "policyAndLegal": ["風險1", "風險2", ...],
                                                "technology": ["風險1", ...],
                                                "market": ["風險1", ...],
                                                "reputation": ["風險1", ...]
                },
                                                "physicalRisks": {
                                                    "acute": ["風險1", ...],
                                                "chronic": ["風險1", ...]
                },
                                                "opportunities": {
                                                    "resourceEfficiency": ["機會1", ...],
                                                "energySource": ["機會1", ...],
                                                "productsAndServices": ["機會1", ...],
                                                "markets": ["機會1", ...],
                                                "resilience": ["機會1", ...]
                }
            }

                                                輸出要求：
                                                - 輸出必須是嚴格的 JSON 物件格式，不可包含任何 markdown 語法或額外解釋。
                                                - 請使用繁體中文回答。`;

            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || 'AIzaSyDtt5q6yQCF8J4lWAnbePvv1IVBrhA70P8';
            const ai = new GoogleGenerativeAI(apiKey);
            const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            const generatedLists = JSON.parse(text) as NestedRiskSelection;

            setMasterList(generatedLists);
            setUserSelection(generatedLists);
            setCurrentStep(2);

        } catch (e) {
            console.error(e);
            setError('AI 生成建議清單時發生錯誤，請稍後再試。');
        } finally {
            setIsLoading(false);
        }
    }, [profile, isStep1Valid]);

    const handleGenerateMoreRisks = useCallback(async (mainCat: keyof NestedRiskSelection, subCat: string) => {
        setIsLoading(true);
        try {
            const industryName = INDUSTRIES.find(i => i.key === profile.industry)?.name || profile.industry;
            const subCatName = (CATEGORY_MAP[mainCat].subCategories as any)[subCat];

            const prompt = `作為一名資深的 TCFD 顧問，請為「${industryName}」產業的「${subCatName}」類別，**額外**生成 5 個具體的氣候相關風險或機會情境。

                                                目前的清單可能不足，請提供 5 個新的、不重複的具體情境。

                                                請嚴格按照以下 JSON 格式輸出字串陣列：
                                                ["新情境1", "新情境2", "新情境3", "新情境4", "新情境5"]

                                                輸出要求：
                                                - 輸出必須是嚴格的 JSON 陣列格式。
                                                - 請使用繁體中文回答。`;

            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || 'AIzaSyDtt5q6yQCF8J4lWAnbePvv1IVBrhA70P8';
            const ai = new GoogleGenerativeAI(apiKey);
            const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            const newItems = JSON.parse(text) as string[];

            setMasterList(current => {
                const currentList = (current[mainCat] as any)[subCat] || [];
                // Avoid duplicates
                const uniqueNew = newItems.filter(i => !currentList.includes(i));

                return {
                    ...current,
                    [mainCat]: {
                        ...current[mainCat],
                        [subCat]: [...currentList, ...uniqueNew]
                    }
                };
            });

        } catch (e) {
            console.error("Error generating more risks:", e);
            setError('生成更多議題時發生錯誤，請稍後再試。');
        } finally {
            setIsLoading(false);
        }
    }, [profile]);

    const handleUserSelectionChange = useCallback((mainCat: keyof NestedRiskSelection, subCat: string, value: string) => {
        setUserSelection(current => {
            const subCategoryList = (current[mainCat] as any)[subCat] as string[];
            const newSubCategoryList = subCategoryList.includes(value)
                ? subCategoryList.filter(v => v !== value)
                : [...subCategoryList, value];

            const newMainCatState = { ...current[mainCat], [subCat]: newSubCategoryList };

            return { ...current, [mainCat]: newMainCatState };
        });
    }, []);

    const handleAddCustomItem = useCallback((mainCat: keyof NestedRiskSelection, subCatKey: string) => {
        const text = customInputs[subCatKey]?.trim();
        if (!text) return;

        setMasterList(current => {
            const newSubList = [...(current[mainCat] as any)[subCatKey], text];
            const newMainCat = { ...current[mainCat], [subCatKey]: newSubList };
            return { ...current, [mainCat]: newMainCat };
        });

        setUserSelection(current => {
            const newSubList = [...(current[mainCat] as any)[subCatKey], text];
            const newMainCat = { ...current[mainCat], [subCatKey]: newSubList };
            return { ...current, [mainCat]: newMainCat };
        });

        setCustomInputs(current => ({ ...current, [subCatKey]: '' }));
    }, [customInputs]);

    const handleScoreChange = useCallback((itemText: string, type: 'likelihood' | 'impact', value: number) => {
        const scoreValue = isNaN(value) ? undefined : value;
        setAnalysisScores(prev => ({
            ...prev,
            [itemText]: {
                ...prev[itemText],
                [type]: scoreValue,
            },
        }));
    }, []);

    const handleGenerateReport = useCallback(async (type: 'summary' | 'full') => {
        setIsLoading(true);
        setError(null);
        try {
            // Extract asset mapping data for high priority items
            const assetMappings = highPriorityItems.map(item => ({
                riskItem: item.text,
                assets: analysisScores[item.text]?.affectedAssets || null
            })).filter(m => m.assets !== null);

            const allData = {
                profile,
                significantItems: highPriorityItems,
                scenarioAnalysis,
                prioritizedStrategies,
                metricsAndTargets,
                assetMappings, // NEW: Include asset mapping data
                assetLevelKPIs // NEW: Include asset-level KPIs
            };

            const prompt = `你是一位頂尖的 TCFD 報告撰寫專家，精通氣候相關財務揭露框架。請根據我提供的模擬資料，為一家公司撰寫完整的 TCFD 報告草稿。

                                                **輸入資料:**
                                                \`\`\`json
                                                ${JSON.stringify(allData, null, 2)}
                                                \`\`\`

                                                **關鍵指令：**
                                                ${assetMappings.length > 0 ? `\n**重要提示：** 在策略章節中，請特別引用 assetMappings 中的資訊，說明哪些具體的產品線、工廠、供應商受到氣候風險影響。這將使報告更加具體和可信。\n` : ''}
                                                ${assetLevelKPIs.length > 0 ? `\n**重要提示：** 在指標與目標章節中，請務必包含 assetLevelKPIs 中的資產層級指標，展示公司對具體資產（如特定工廠或產品線）的環境績效管理。\n` : ''}

                                                ## 1. 治理 (Governance)

                                                **要求:**
                                                - **不要**虛構不存在的委員會名單或會議頻率
                                                - 生成一份「TCFD 建議的治理揭露架構」
                                                - 使用 \`[請填入...]\` 標註需要用戶填寫的具體資訊
                                                - 提供填寫指引

                                                **應包含的子章節:**
                                                1. 董事會監督 (Board Oversight)
                                                - 董事會如何監督氣候相關風險與機會
                                                - 氣候議題在董事會層級的討論頻率
                                                - 相關委員會的職責 (例如: \`[請填入貴公司負責監督氣候議題的委員會名稱，如：永續發展委員會]\`)

                                                2. 管理階層的角色 (Management's Role)
                                                - 管理階層如何評估和管理氣候相關風險與機會
                                                - 氣候相關職責的組織架構
                                                - 向董事會報告的機制

                                                **輸出長度:** 約 300-400 字
                                                **語氣:** 專業、正式
                                                **格式:** HTML (使用 <h3>, <p>, <ul>, <li> 等標籤)

                                                    ---

                                                    ## 2. 策略 (Strategy) ⭐ 核心章節，請深度生成

                                                    **要求:**
                                                    - 這是報告的核心，請進行**深度、完整**的生成
                                                    - 將「風險識別 → 情境分析 → 應對策略」串聯成完整、有邏輯的敘事
                                                    - 強調財務重要性 (financial materiality)
                                                    - 分析對商業模式、營運、財務規劃的影響
                                                    ${assetMappings.length > 0 ? '- **特別強調**: 在分析中明確提及受影響的具體資產（產品線、工廠、供應商），引用 assetMappings 資料' : ''}

                                                    **必須包含的子章節:**

                                                    ### 2.1 氣候相關風險與機會的描述 (約 250 字)
                                                    - 簡述已識別的轉型風險 (政策法規、技術、市場、聲譽)
                                                    - 簡述已識別的實體風險 (急性、慢性)
                                                    - 簡述已識別的機會 (資源效率、能源來源、產品服務、市場、韌性)
                                                    - 說明這些議題對公司的短期 (${profile.timeHorizons.short})、中期 (${profile.timeHorizons.medium})、長期 (${profile.timeHorizons.long}) 影響
                                                    - 引用 highPriorityItems 中的具體項目和評分
                                                    ${assetMappings.length > 0 ? '- **具體說明**: 對於每個高優先級風險，說明其影響的具體資產（例如：「此風險將影響我們在台灣的生產設施以及主要供應商...」）' : ''}

                                                    ### 2.2 對組織業務、策略和財務規劃的影響 (約 350 字)
                                                    - **風險傳導路徑分析 (Risk Transmission Channels):**
                                                    * 請描述氣候風險如何透過具體業務環節傳導至財務報表 (定性描述，暫不需具體金額)
                                                                * 例如: "極端氣候 -> 工廠停工 -> 產能下降 -> 營收減少 (Revenue)"
                                                                * 例如: "碳費徵收 -> 生產成本上升 -> 毛利率下降 (Gross Margin)"
                                                    - **商業模式影響:** 分析氣候議題如何影響公司的商業模式 (例如: 產品組合調整、供應鏈重組)
                                                    - **財務影響科目識別:**
                                                    * 營收 (Revenue): 需求變化、產能中斷
                                                    * 支出 (Expenditures): 能源成本、研發投入、合規成本
                                                    * 資產與負債 (Assets & Liabilities): 資產減損、融資成本
                                                    - **策略調整:** 說明公司如何調整策略以應對這些影響

                                                    ### 2.3 策略韌性 (Climate Resilience) (約 300 字) ⭐ 重點
                                                    - **情境分析對照表 (請務必以表格呈現):**
                                                                * 建立一個比較表格，欄位包含: "情境假設 (1.5°C vs >3°C)", "主要風險驅動因子", "對本公司的潛在衝擊", "應對策略韌性"
                                                    - **韌性評估:**
                                                    * 分析公司策略在不同情境下的適應性
                                                    * 指出策略的優勢和脆弱點
                                                    * 說明如何在不確定性中保持競爭力
                                                    - **引用數據:** 使用 scenarioAnalysis 中的具體分析結果

                                                    ### 2.4 應對策略 (約 250 字)
                                                    - 整合 prioritizedStrategies 中的策略
                                                    - 按時間範疇分類:
                                                    * 短期策略 (${profile.timeHorizons.short})
                                                    * 中期策略 (${profile.timeHorizons.medium})
                                                    * 長期策略 (${profile.timeHorizons.long})
                                                    - 每個策略說明:
                                                    * 具體行動
                                                    * 預期效果
                                                    * 財務影響

                                                    **輸出長度:** 約 1000-1200 字 (這是最重要的章節)
                                                    **語氣:** 專業、具體、有數據支撐
                                                    **格式:** HTML (使用 <h3>, <h4>, <p>, <ul>, <li>, <strong> 等標籤)

                                                        ---

                                                        ## 3. 風險管理 (Risk Management) ⭐ 重點章節，請深度生成

                                                        **要求:**
                                                        - 根據用戶在模擬過程中經歷的步驟，描述成一套嚴謹的「氣候風險管理流程」
                                                        - 說明如何識別、評估及管理氣候相關風險
                                                        - 強調系統性和整合性

                                                        **必須包含的子章節:**

                                                        ### 3.1 識別氣候相關風險的流程 (約 200 字)
                                                        - 說明公司如何系統性地識別氣候風險:
                                                        * 使用 TCFD 框架進行分類 (轉型風險、實體風險)
                                                        * 跨部門協作機制 (例如: 永續部門、財務部門、營運部門)
                                                        * 參考外部資源 (產業報告、氣候科學、政策趨勢)
                                                        * 利益相關者諮詢
                                                        - 識別頻率: 建議每年進行一次全面評估
                                                        - 涵蓋範圍: ${profile.valueChain.join('、')}

                                                        ### 3.2 評估氣候相關風險的流程 (約 200 字)
                                                        - 說明評估方法:
                                                        * 使用 5x5 風險矩陣 (可能性 × 影響程度)
                                                        * 評估標準:
                                                        - 可能性: 1 (極低) 到 5 (極高)
                                                        - 影響: 1 (微小) 到 5 (嚴重)
                                                        * 重大性閾值: 影響 ≥ ${riskMatrixThresholds.impact} 且 可能性 ≥ ${riskMatrixThresholds.likelihood}
                                                        - 情境分析:
                                                        * 針對高優先級風險，進行多情境壓力測試
                                                        * 評估在不同氣候路徑下的財務影響
                                                        - 量化方法: 使用 financial_impact_score (-5 到 +5) 量化財務影響

                                                        ### 3.3 管理氣候相關風險的流程 (約 200 字)
                                                        - 風險回應策略:
                                                        * **減緩 (Mitigation):** 降低風險發生的可能性或影響 (例如: 減少碳排放、提升能源效率)
                                                        * **調適 (Adaptation):** 調整營運以適應氣候變化 (例如: 供應鏈多元化、設施防災強化)
                                                        * **轉移 (Transfer):** 透過保險或合約轉移風險
                                                        * **接受 (Accept):** 對於低優先級風險，持續監控但暫不採取行動
                                                        - 監控機制:
                                                        * 定期追蹤 KPI (參見指標與目標章節)
                                                        * 向管理階層和董事會報告
                                                        - 審查頻率: 建議每季度審查高優先級風險，每年全面審查

                                                        ### 3.4 與整體風險管理的整合 (約 150 字)
                                                        - 說明氣候風險如何納入企業整體風險管理 (ERM) 框架
                                                        - 與其他風險類別的關聯 (例如: 營運風險、財務風險、聲譽風險)
                                                        - 整合的好處: 避免孤島效應、提升決策效率、確保資源有效配置

                                                        **輸出長度:** 約 700-800 字
                                                        **語氣:** 專業、系統性、強調流程
                                                        **格式:** HTML (使用 <h3>, <h4>, <p>, <ul>, <li>, <strong> 等標籤)

                                                            ---

                                                            ## 4. 指標與目標 (Metrics and Targets)

                                                            **要求:**
                                                            - 將用戶在 Step 6 設定的指標整理成清晰的表格
                                                            - 對於未提供的數據 (如 Scope 1/2/3 排放)，生成標準表格框架並標註 \`[請填入 202X 年數據]\`

                                                            **應包含的內容:**

                                                            ### 4.1 氣候相關指標
                                                            - 溫室氣體排放:
                                                            * Scope 1 (直接排放): \`[請填入 ${new Date().getFullYear() - 1} 年數據，單位: 公噸 CO2e]\`
                                                            * Scope 2 (能源間接排放): \`[請填入 ${new Date().getFullYear() - 1} 年數據，單位: 公噸 CO2e]\`
                                                            * Scope 3 (其他間接排放): \`[請填入 ${new Date().getFullYear() - 1} 年數據，單位: 公噸 CO2e]\`
                                                            * **Scope 3 細項分析表 (範本):** 請建立一個包含 Scope 3 全部 15 個類別 (如: 購買的商品與服務、資本財、上下游運輸等) 的表格框架，供用戶填寫細項數據。這展現了企業對價值鏈排放的深度掌握。
                                                            - 產業特定指標 (根據 ${profile.industry} 產業):
                                                            * 能源密集度 (能源消耗 / 營收)
                                                            * 碳密集度 (GHG 排放 / 營收)
                                                            * 再生能源使用比例
                                                            * [其他相關指標]

                                                            ### 4.2 目標與 KPI
                                                            - 將 metricsAndTargets 中的每個 KPI 整理成表格，包含:
                                                            * KPI 名稱
                                                            * 單位
                                                            * 基準值 (baseline)
                                                            * 目標值 (target)
                                                            * 目標年份 (target year)
                                                            * 對應的策略

                                                            ### 4.3 資產層級環境指標 (Asset-Level KPIs)
                                                            ${assetLevelKPIs.length > 0 ? `
                                                                        - **重要**: 請為以下資產建立詳細的績效追蹤表格:
                                                                        - 將 assetLevelKPIs 中的數據整理成表格，欄位包含:
                                                                        * 資產名稱 (Asset Name)
                                                                        * 資產類型 (Type)
                                                                        * 指標名稱 (KPI Name)
                                                                        * 類別 (Category)
                                                                        * 基準值 (Baseline)
                                                                        * 目標值 (Target)
                                                                        * 目標年份 (Target Year)
                                                                        - 說明這些資產級指標如何支持公司的整體減排目標
                                                                        ` : '- (此部分無數據，請簡略說明公司計畫未來將指標延伸至資產層級)'}

                                                            **輸出長度:** 約 500-600 字
                                                            **語氣:** 客觀、數據導向
                                                            **格式:** HTML (使用表格 <table>, <h3>, <h4>, <p> 等標籤)
                                                                ### 4.4 進度追蹤
                                                                - **歷年績效追蹤表 (範本):**
                                                                * 請建立一個表格框架，用於追蹤過去 3 年的績效 (例如: 2022, 2023, 2024)
                                                                * 欄位包含: "指標名稱", "2022 實績", "2023 實績", "2024 實績", "2025 目標", "達成率/狀態"
                                                                * 註明: "此表格為範本，請填入實際歷史數據以追蹤進度"
                                                                - 說明如何監控和報告這些指標
                                                                - 建議的報告頻率 (例如: 每季度內部追蹤，每年對外揭露)

                                                                **輸出長度:** 約 400-500 字
                                                                **語氣:** 清晰、數據導向
                                                                **格式:** HTML (使用 <h3>, <table>, <tr>, <td>, <ul>, <li> 等標籤，特別是表格)

                                                                    ---

                                                                    **最終輸出要求:**
                                                                    - 輸出必須是一個有效的 JSON 物件
                                                                    - JSON 結構必須包含 "governance", "strategy", "riskManagement", "metricsAndTargets" 四個鍵
                                                                    - 每個鍵的值都應為一段專業、流暢、可直接用於報告書的 HTML 格式字串
                                                                    - 所有內容都必須使用**繁體中文**
                                                                    - HTML 必須格式良好，使用適當的標籤和結構
                                                                    - 策略和風險管理章節必須深入、完整，達到可直接用於正式報告的水準`;

            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || 'AIzaSyDtt5q6yQCF8J4lWAnbePvv1IVBrhA70P8';
            const ai = new GoogleGenerativeAI(apiKey);
            const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            const jsonResult = JSON.parse(text) as ReportGenerationResult;
            setGeneratedReport(jsonResult);

            // 將教育性內容發送到顧問助理
            const educationalContent = `**TCFD 報告已生成**\n\n恭喜！我已根據您在前 6 個步驟中的輸入，為您生成完整的 TCFD 報告草稿。\n\n**報告包含：**\n- **治理 (Governance)**：董事會監督與管理階層角色\n- **策略 (Strategy)**：風險機會分析、情境分析、應對策略\n- **風險管理 (Risk Management)**：識別、評估、管理流程\n- **指標與目標 (Metrics & Targets)**：GHG 排放數據與 KPI 追蹤\n\n**下一步建議：**\n- 仔細審閱每個章節的內容\n- 補充具體的組織資訊和數據\n- 調整語氣和細節以符合貴公司風格\n- 使用「匯出 PDF」功能保存報告`;
            addAssistantMessage(educationalContent);

        } catch (e) {
            console.error("Report Generation Error:", e);
            setError("AI 生成報告時發生錯誤。");
            addAssistantMessage("抱歉，生成報告時發生錯誤，請稍後再試。");
        } finally {
            setIsLoading(false);
        }
    }, [profile, highPriorityItems, scenarioAnalysis, prioritizedStrategies, metricsAndTargets, riskMatrixThresholds, addAssistantMessage]);

    // Prepare context data for the consultant agent
    const currentContextData = useMemo(() => {
        switch (currentStep) {
            case 1: return profile;
            case 2: return { selectedRisks: selectedItemsForMatrix };
            case 3: return { scores: analysisScores, riskThresholds: riskMatrixThresholds, opportunityThresholds: opportunityMatrixThresholds, process: riskManagementProcess };
            case 4: return { scenarios, analysis: scenarioAnalysis };
            case 5: return { strategies: prioritizedStrategies };
            case 6: return { metrics: metricsAndTargets, ghg: ghgData };
            case 7: return generatedReport;
            default: return {};
        }
    }, [currentStep, profile, selectedItemsForMatrix, analysisScores, riskMatrixThresholds, opportunityMatrixThresholds, riskManagementProcess, scenarios, scenarioAnalysis, prioritizedStrategies, metricsAndTargets, ghgData, generatedReport]);

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return <Step1_CompanyProfile profile={profile} setProfile={setProfile} onGenerateList={handleGenerateDynamicList} onAnalyze={handleAnalyzeRiskSources} isLoading={isLoading} agentService={agentService} />;
            case 2:
                return (
                    <Step2_RiskLibrary
                        masterList={masterList}
                        userSelection={userSelection}
                        customInputs={customInputs}
                        onUserSelectionChange={handleUserSelectionChange}
                        onCustomInputChange={(key, val) => setCustomInputs(c => ({ ...c, [key]: val }))}
                        onAddCustomItem={handleAddCustomItem}
                        onGenerateMore={handleGenerateMoreRisks}
                        isLoading={isLoading}
                    />
                );
            case 3:
                return <Step3_RiskPrioritization
                    selectedItems={selectedItemsForMatrix}
                    scores={analysisScores}
                    onScoreChange={handleScoreChange}
                    riskThresholds={riskMatrixThresholds}
                    opportunityThresholds={opportunityMatrixThresholds}
                    onRiskThresholdChange={setRiskMatrixThresholds}
                    onOpportunityThresholdChange={setOpportunityMatrixThresholds}
                    highPriorityItems={highPriorityItems}
                    agentService={agentService}
                    companyProfile={profile}
                    riskManagementProcess={riskManagementProcess}
                    setRiskManagementProcess={setRiskManagementProcess}
                    addAssistantMessage={addAssistantMessage}
                    onAssetMappingClick={setAssetMappingDialogOpen}
                    thresholdsLocked={thresholdsLocked}
                    onLockThresholds={handleLockThresholds}
                    onUnlockThresholds={handleUnlockThresholds}
                />;
            case 4:
                return <Step4_ScenarioAnalysis
                    companyProfile={profile}
                    significantItems={highPriorityItems}
                    scenarios={scenarios}
                    analysis={scenarioAnalysis}
                    onAnalysisUpdate={setScenarioAnalysis}
                    agentService={agentService}
                    addAssistantMessage={addAssistantMessage}
                    scores={analysisScores}
                />;
            case 5:
                return <Step5_StrategyLibrary
                    companyProfile={profile}
                    significantItems={highPriorityItems}
                    analysis={scenarioAnalysis}
                    prioritizedStrategies={prioritizedStrategies}
                    setPrioritizedStrategies={setPrioritizedStrategies}
                    activeItem={activeStrategyItem}
                    setActiveItem={setActiveStrategyItem}
                    addAssistantMessage={addAssistantMessage}
                    scenarios={scenarios}
                    agentService={agentService}
                    metrics={metricsAndTargets}
                    comprehensiveReport={step5Report}
                    setComprehensiveReport={setStep5Report}
                    scores={analysisScores}
                />;
            case 6:
                return <Step6_MetricsAndTargets
                    companyProfile={profile}
                    prioritizedStrategies={prioritizedStrategies}
                    metrics={metricsAndTargets}
                    onMetricsChange={setMetricsAndTargets}
                    agentService={agentService}
                    ghgData={ghgData}
                    setGhgData={setGhgData}
                    addAssistantMessage={addAssistantMessage}
                    assetLevelKPIs={assetLevelKPIs}
                    setAssetLevelKPIs={setAssetLevelKPIs}
                    uniqueMappedAssets={uniqueMappedAssets}
                />;
            case 7:
                return <Step7_ReportGeneration
                    allData={{ profile, significantItems: highPriorityItems, scenarioAnalysis, prioritizedStrategies, metricsAndTargets }}
                    onExport={handleGenerateReport}
                    isLoading={isLoading}
                    reportContent={generatedReport}
                    onContentChange={(pillar, content) => setGeneratedReport(prev => prev ? { ...prev, [pillar]: content } : null)}
                    agentService={agentService}
                />;
            default:
                return null;
        }
    };



    const getIsNextDisabled = () => {
        switch (currentStep) {
            case 1: return !isStep1Valid || isLoading;
            case 2: return !isStep2Valid || isLoading;
            case 3: return !isStep3Valid || isLoading;
            case 4: return !isStep4Valid || isLoading;
            case 5: return !isStep5Valid || isLoading;
            case 6: return !isStep6Valid || isLoading;
            case TCFD_STEPS.length: return true;
            default: return false;
        }
    }

    return (
        <div className="animate-fade-in flex flex-col h-full bg-gray-50 rounded-lg shadow-lg border">
            <div className="flex-shrink-0 p-6 border-b bg-white rounded-t-lg flex justify-between items-center">
                <div className="flex-grow">
                    <Stepper currentStep={currentStep} />
                </div>
                <button
                    onClick={() => setShowProcessModal(true)}
                    id="process-review-btn"
                    className="ml-4 px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-sm font-semibold flex items-center whitespace-nowrap"
                    title="查看完整分析過程"
                >
                    <i className="fa-solid fa-list-check mr-2"></i>
                    過程檢視
                </button>
            </div>
            <div className="flex-grow min-h-0 p-6 overflow-y-auto">
                {error && <div className="mb-4 p-3 text-sm text-red-700 bg-red-100 rounded-md" role="alert">{error}</div>}
                {renderStepContent()}
            </div>
            <div className="flex justify-between items-center p-4 bg-white border-t rounded-b-lg shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.05)]">
                <button
                    onClick={() => setCurrentStep(s => s - 1)}
                    disabled={currentStep === 1 || isLoading}
                    className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 disabled:opacity-50"
                >
                    <i className="fa-solid fa-arrow-left mr-2"></i>上一步
                </button>
                <button
                    onClick={() => setCurrentStep(s => s + 1)}
                    disabled={getIsNextDisabled()}
                    className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {currentStep >= TCFD_STEPS.length ? '完成' : '下一步'}
                    {currentStep < TCFD_STEPS.length && <i className="fa-solid fa-arrow-right ml-2"></i>}
                    {currentStep >= TCFD_STEPS.length && <i className="fa-solid fa-flag-checkered ml-2"></i>}
                </button>

            </div>



            <ProcessReviewModal
                isOpen={showProcessModal}
                onClose={() => setShowProcessModal(false)}
                data={{
                    profile,
                    riskSelection: userSelection,
                    scores: analysisScores,
                    scenarios: scenarioAnalysis,
                    strategies: prioritizedStrategies,
                    metrics: metricsAndTargets,
                    ghg: ghgData,
                    report: generatedReport
                }}
            />

            {assetMappingDialogOpen && (
                <AssetMappingDialog
                    isOpen={true}
                    onClose={() => setAssetMappingDialogOpen(null)}
                    riskItem={selectedItemsForMatrix.find(item => item.text === assetMappingDialogOpen)!}
                    currentMapping={analysisScores[assetMappingDialogOpen]?.affectedAssets}
                    availableAssets={availableAssets}
                    onSave={(mapping) => handleSaveAssetMapping(assetMappingDialogOpen, mapping)}
                    agentService={agentService}
                    companyProfile={profile}
                />
            )}
        </div>
    );
};
