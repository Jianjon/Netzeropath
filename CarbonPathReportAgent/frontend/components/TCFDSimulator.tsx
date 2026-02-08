
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { INDUSTRIES } from '../constants/materialityPresets';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// --- TYPES ---
interface CompanyProfile {
    industry: string;
    revenue: string;
    regions: string[];
    valueChain: string[];
    timeHorizons: { short: string; medium: string; long: string };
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

type AnalysisScores = Record<string, {
    likelihood?: number;
    impact?: number;
}>;

interface ScenarioAnalysisResult {
    business_impact: string;
    financial_implication: string;
    strategic_response: string;
    financial_impact_score: number; // -5 (high risk) to +5 (high opportunity)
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


// --- UI COMPONENTS ---

const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => (
    <div className="flex items-center justify-center overflow-x-auto py-2">
        {TCFD_STEPS.map((step, index) => (
            <React.Fragment key={step.number}>
                <div className="flex flex-col items-center text-center w-28 flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${
                        currentStep >= step.number ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-200 text-gray-500'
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
    isLoading: boolean;
}> = ({ profile, setProfile, onGenerateList, isLoading }) => {
    
    const handleCheckboxChange = (field: 'regions' | 'valueChain', value: string) => {
        const currentValues = profile[field];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        setProfile(p => ({ ...p, [field]: newValues }));
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md border space-y-6 max-w-4xl mx-auto animate-fade-in">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">產業類型</label>
                <select value={profile.industry} onChange={e => setProfile(p => ({ ...p, industry: e.target.value }))} className="w-full p-2 border rounded-md">
                    <option value="" disabled>請選擇...</option>
                    {INDUSTRIES.map(ind => <option key={ind.key} value={ind.key}>{ind.name}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">營收級距</label>
                 <select value={profile.revenue} onChange={e => setProfile(p => ({ ...p, revenue: e.target.value }))} className="w-full p-2 border rounded-md">
                    <option value="" disabled>請選擇...</option>
                    {REVENUE_TIERS.map(tier => <option key={tier} value={tier}>{tier}</option>)}
                </select>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">營運地区 (可複選)</label>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">價值鏈範圍 (可複選)</label>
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
            <div className="pt-4 border-t">
                <button 
                    onClick={onGenerateList} 
                    disabled={isLoading || !profile.industry || profile.regions.length === 0 || profile.valueChain.length === 0} 
                    className="w-full px-6 py-4 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                     {isLoading ? <><i className="fa-solid fa-spinner fa-spin mr-3"></i>AI 正在為您客製化議題清單...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-3"></i>AI 生成風險與機會建議清單</>}
                </button>
                <p className="text-xs text-gray-500 mt-2 text-center">AI 將根據您提供的公司基本資料，生成一份符合 TCFD 框架的詳細議題清單，並自動為您跳轉至下一步。</p>
            </div>
        </div>
    );
};

const Accordion: React.FC<{ title: string; icon: string; color: string; children: React.ReactNode; initialOpen?: boolean }> = ({ title, icon, color, children, initialOpen = true }) => {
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
}> = ({ masterList, userSelection, customInputs, onUserSelectionChange, onCustomInputChange, onAddCustomItem }) => {
    
    const renderSubCategory = (mainCat: keyof NestedRiskSelection, subCatKey: string) => {
        const subCatTitle = (CATEGORY_MAP[mainCat].subCategories as Record<string, string>)[subCatKey];
        const items = (((masterList[mainCat]) as unknown) as Record<string, string[]>)[subCatKey] || [];
        const selectedItems = (((userSelection[mainCat]) as unknown) as Record<string, string[]>)[subCatKey] || [];

        return (
            <div key={subCatKey} className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2">{subCatTitle}</h4>
                <div className="space-y-2 p-3 bg-gray-50 rounded-md border max-h-48 overflow-y-auto">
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
                <div className="mt-2 flex gap-2">
                    <input
                        type="text"
                        placeholder="輸入自訂議題..."
                        value={customInputs[subCatKey] || ''}
                        onChange={(e) => onCustomInputChange(subCatKey, e.target.value)}
                        className="flex-grow p-2 border border-gray-300 rounded-md text-sm"
                    />
                    <button
                        onClick={() => onAddCustomItem(mainCat, subCatKey)}
                        disabled={!customInputs[subCatKey]?.trim()}
                        className="px-4 py-2 bg-blue-500 text-white font-semibold text-sm rounded-md hover:bg-blue-600 disabled:bg-gray-300"
                    >
                        <i className="fa-solid fa-plus mr-1"></i> 新增
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg">
                <h3 className="font-semibold text-blue-900 flex items-center"><i className="fa-solid fa-circle-info mr-2"></i>操作說明</h3>
                <p className="text-sm text-blue-800 mt-2">AI 已為您生成下方十一大類的風險與機會情境。系統預設全選，請逐一檢視並取消勾選您認為與公司較不相關的項目。您也可以在每個類別下方自行輸入公司特有的議題。</p>
            </div>
            {Object.keys(CATEGORY_MAP).map(mainCatKey => {
                const mainCat = mainCatKey as keyof typeof CATEGORY_MAP;
                return (
                    <Accordion 
                        key={mainCat}
                        title={CATEGORY_MAP[mainCat].title}
                        icon={CATEGORY_MAP[mainCat].icon}
                        color={CATEGORY_MAP[mainCat].color}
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

    const points = items.map(item => {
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
                    <text transform={`rotate(-90) translate(${-height/2}, 20)`} textAnchor="middle" className="text-sm fill-gray-600">可能性</text>
                    
                    {[1, 2, 3, 4, 5].forEach(tick => (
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

const PriorityItemCard: React.FC<{item: SelectedItem; scores: AnalysisScores}> = ({ item, scores }) => {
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

const Step3_RiskPrioritization: React.FC<{
    selectedItems: SelectedItem[];
    scores: AnalysisScores;
    onScoreChange: (itemText: string, type: 'likelihood' | 'impact', value: number) => void;
    thresholds: { likelihood: number, impact: number };
    onThresholdChange: React.Dispatch<React.SetStateAction<{ likelihood: number; impact: number }>>;
    highPriorityItems: SelectedItem[];
}> = ({ selectedItems, scores, onScoreChange, thresholds, onThresholdChange, highPriorityItems }) => {

    const rankedItems = useMemo(() => {
        return [...selectedItems].sort((a, b) => {
            const scoreA = (scores[a.text]?.likelihood || 0) * (scores[a.text]?.impact || 0);
            const scoreB = (scores[b.text]?.likelihood || 0) * (scores[b.text]?.impact || 0);
            return scoreB - scoreA;
        });
    }, [selectedItems, scores]);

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
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {rankedItems.map(item => (
                                <tr key={item.text} className="hover:bg-gray-50">
                                    <td className="p-3 text-gray-800">{item.text}</td>
                                    <td className="p-2"><input type="number" min="1" max="5" step="0.1" value={scores[item.text]?.likelihood || ''} onChange={e => onScoreChange(item.text, 'likelihood', parseFloat(e.target.value))} className="w-24 p-1 border rounded text-center" /></td>
                                    <td className="p-2"><input type="number" min="1" max="5" step="0.1" value={scores[item.text]?.impact || ''} onChange={e => onScoreChange(item.text, 'impact', parseFloat(e.target.value))} className="w-24 p-1 border rounded text-center" /></td>
                                    <td className="p-3 font-bold text-gray-700">{((scores[item.text]?.likelihood || 0) * (scores[item.text]?.impact || 0)).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="p-6 bg-white rounded-lg shadow-md border">
                <h3 className="text-lg font-bold text-gray-800 mb-4">重大性閥值設定</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">可能性閥值: <span className="font-bold text-green-700">{thresholds.likelihood}</span></label>
                        <input type="range" min="1" max="5" step="0.1" value={thresholds.likelihood} onChange={e => onThresholdChange(t => ({ ...t, likelihood: parseFloat(e.target.value) }))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">衝擊程度閥值: <span className="font-bold text-green-700">{thresholds.impact}</span></label>
                        <input type="range" min="1" max="5" step="0.1" value={thresholds.impact} onChange={e => onThresholdChange(t => ({ ...t, impact: parseFloat(e.target.value) }))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <div className="p-4 bg-white rounded-lg shadow-md border h-full">
                    <RiskMatrix items={selectedItems} scores={scores} thresholds={thresholds} />
                 </div>
                 <div className="p-4 bg-white rounded-lg shadow-md border h-full">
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
                    ) : <p className="text-sm text-gray-500 text-center py-10">尚無高優先級項目，請調整閥值。</p>}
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
                        placeholder="描述對營運、供應鏈或市場的具體衝擊..."
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">潛在財務影響</label>
                    <textarea
                        value={analysisData?.financial_implication || ''}
                        onChange={e => onChange('financial_implication', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        rows={4}
                        placeholder="描述對營收、成本、資產的量化或質化影響..."
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">策略性應對措施</label>
                    <textarea
                        value={analysisData?.strategic_response || ''}
                        onChange={e => onChange('strategic_response', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        rows={4}
                        placeholder="提出具體的策略、行動方案或投資計畫..."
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
}> = ({ companyProfile, significantItems, scenarios, analysis, onAnalysisUpdate }) => {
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
            const industryName = INDUSTRIES.find(i => i.key === companyProfile.industry)?.name || companyProfile.industry;
            const prompt = `你是一位 TCFD 專家，正在為一家 **${industryName}** 產業的公司，針對「**${activeAnalysisItem.text}**」此項議題，進行氣候情境分析。

            **公司簡介：** 營收級距: ${companyProfile.revenue}, 主要營運地區: ${companyProfile.regions.join(', ')}, 價值鏈焦點: ${companyProfile.valueChain.join(', ')}。
            
            請根據以下 **${scenarios.length} 個**氣候情境進行評估：
            ${scenarios.map(s => `- **${s.name}：** ${s.description}`).join('\n')}
            
            **輸出要求：**
            請輸出一個 JSON 陣列，陣列中包含 **${scenarios.length} 個**物件，每個物件代表一個情境下的分析。
            每個物件必須包含以下鍵：
            - "scenario_name": (string) 情境的完整名稱。
            - "business_impact": (string) 對公司的具體營運、策略或市場衝擊。
            - "financial_implication": (string) 潛在的量化或質化財務影響。
            - "strategic_response": (string) 公司可以採取的具體策略性應對措施。
            - "financial_impact_score": (number) 一個從 -5（最高風險）到 +5（最高機會）的數字分數。
            
            您的輸出必須是嚴格的 JSON 陣列格式，不要包含任何 markdown 語法或額外解釋。JSON 物件的值必須使用**繁體中文**。`;

            const responseSchema = {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        scenario_name: { type: Type.STRING },
                        business_impact: { type: Type.STRING },
                        financial_implication: { type: Type.STRING },
                        strategic_response: { type: Type.STRING },
                        financial_impact_score: { type: Type.NUMBER },
                    },
                    required: ["scenario_name", "business_impact", "financial_implication", "strategic_response", "financial_impact_score"],
                }
            };

            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { responseMimeType: 'application/json', responseSchema }
            });

            const result = JSON.parse(response.text.trim());
            
            const newScenarioAnalyses: Record<string, ScenarioAnalysisResult> = {};
            if (Array.isArray(result)) {
                result.forEach((analysisItem: any) => {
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

        } catch (e) {
            console.error("Scenario Analysis Generation Error:", e);
            setError("AI 生成情境分析時發生錯誤，請檢查您的輸入或稍後再試。");
        } finally {
            setIsLoading(false);
        }
    }, [companyProfile, activeAnalysisItem, scenarios, onAnalysisUpdate, analysis]);

    const handleCellChange = (itemText: string, scenarioName: string, field: keyof ScenarioAnalysisResult, value: string | number) => {
        onAnalysisUpdate(prev => {
            const newAnalysis = JSON.parse(JSON.stringify(prev)); // Deep copy
            if (!newAnalysis[itemText]) newAnalysis[itemText] = {};
            if (!newAnalysis[itemText][scenarioName]) newAnalysis[itemText][scenarioName] = { business_impact: '', financial_implication: '', strategic_response: '', financial_impact_score: 0};
            (newAnalysis[itemText][scenarioName] as any)[field] = value;
            return newAnalysis;
        });
    };

    return (
        <div className="flex gap-6 h-full animate-fade-in">
            {/* Sidebar */}
            <div className="w-1/3 flex-shrink-0 bg-white rounded-lg shadow-md border h-full flex flex-col">
                <h3 className="text-lg font-bold p-4 border-b">高優先級項目 ({significantItems.length})</h3>
                <div className="overflow-y-auto">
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
}> = ({ companyProfile, significantItems, analysis, prioritizedStrategies, setPrioritizedStrategies, activeItem, setActiveItem }) => {
    const [generatedStrategies, setGeneratedStrategies] = useState<StrategyItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
         if (significantItems.length > 0 && !activeItem) {
            setActiveItem(significantItems[0]);
        }
    }, [significantItems, activeItem, setActiveItem]);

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
            const prompt = `你是一位企業策略顧問。針對風險/機會「${activeItem.text}」，以及以下的情境分析結果，請建議 3-5 個具體的應對策略。
            
            情境分析摘要：
            ${JSON.stringify(itemAnalysis)}
            
            要求：
            1. 策略必須具體可行（包含數字或行動）。
            2. 區分時間範疇（短期/中期/長期）。
            3. 說明潛在財務影響。
            4. 類別請選擇：減緩、調適、轉移或機會捕捉。
            
            輸出格式：JSON Array of objects: { strategy_text, time_horizon, category, financial_implication }`;

             const responseSchema = {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        strategy_text: { type: Type.STRING },
                        time_horizon: { type: Type.STRING, enum: ['短期', '中期', '長期'] },
                        category: { type: Type.STRING, enum: ['減緩 (Mitigation)', '調適 (Adaptation)', '轉移 (Transfer)', '機會捕捉 (Capture)'] },
                        financial_implication: { type: Type.STRING }
                    },
                    required: ["strategy_text", "time_horizon", "category", "financial_implication"]
                }
            };
            
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { responseMimeType: 'application/json', responseSchema }
            });
            
            const result = JSON.parse(response.text.trim());
            const newStrategies = result.map((s: any) => ({
                ...s,
                id: Date.now().toString() + Math.random().toString(),
                risk_opportunity: activeItem.text
            }));
            setGeneratedStrategies(newStrategies);

        } catch (e) {
            console.error(e);
            alert("生成策略失敗");
        } finally {
            setIsLoading(false);
        }

    }, [activeItem, analysis]);

    const addStrategy = (strategy: StrategyItem) => {
        if (!prioritizedStrategies.some(s => s.id === strategy.id)) {
            setPrioritizedStrategies(prev => [...prev, strategy]);
        }
    };

    const removeStrategy = (id: string) => {
        setPrioritizedStrategies(prev => prev.filter(s => s.id !== id));
    };

    return (
        <div className="flex gap-6 h-full animate-fade-in">
             {/* Sidebar for Risk Selection */}
            <div className="w-1/4 flex-shrink-0 bg-white rounded-lg shadow-md border flex flex-col">
                 <h3 className="text-lg font-bold p-4 border-b">選擇分析項目</h3>
                 <div className="overflow-y-auto flex-grow">
                    {significantItems.map(item => (
                         <button
                            key={item.text}
                            onClick={() => { setActiveItem(item); setGeneratedStrategies([]); }}
                            className={`w-full text-left p-3 border-b text-sm font-medium transition-colors ${activeItem?.text === item.text ? 'bg-green-50 text-green-800' : 'hover:bg-gray-50'}`}
                        >
                            {item.text}
                        </button>
                    ))}
                 </div>
            </div>

            {/* Main Content */}
            <div className="w-3/4 flex flex-col gap-6 overflow-y-auto">
                {/* AI Suggestions */}
                <div className="bg-white rounded-lg shadow-md border p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-gray-800">AI 策略建議 ({activeItem?.text})</h3>
                        <button onClick={handleGenerateStrategies} disabled={isLoading || !activeItem} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300">
                             {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-robot mr-2"></i>生成建議</>}
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {generatedStrategies.map(s => (
                            <div key={s.id} className="p-4 border rounded-lg bg-gray-50 hover:shadow-md transition-shadow relative group">
                                <span className="text-xs font-bold px-2 py-1 bg-blue-100 text-blue-800 rounded mb-2 inline-block">{s.category}</span>
                                <span className="text-xs font-bold px-2 py-1 bg-gray-200 text-gray-700 rounded mb-2 ml-2 inline-block">{s.time_horizon}</span>
                                <p className="text-sm text-gray-800 font-medium mb-2">{s.strategy_text}</p>
                                <p className="text-xs text-gray-500">財務影響: {s.financial_implication}</p>
                                <button onClick={() => addStrategy(s)} className="absolute top-2 right-2 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <i className="fa-solid fa-plus-circle text-xl"></i>
                                </button>
                            </div>
                        ))}
                        {generatedStrategies.length === 0 && !isLoading && <div className="col-span-2 text-center text-gray-500 py-8">點擊生成按鈕以獲取策略建議</div>}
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
            </div>
        </div>
    );
};

const Step6_MetricsAndTargets: React.FC<{
    companyProfile: CompanyProfile;
    prioritizedStrategies: StrategyItem[];
    metrics: KpiItem[];
    onMetricsChange: (newMetrics: KpiItem[]) => void;
}> = ({ companyProfile, prioritizedStrategies, metrics, onMetricsChange }) => {
    const [isLoading, setIsLoading] = useState(false);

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
            
            輸出格式: JSON Array of objects: { relatedStrategyText, kpiName, unit, baseline, target }`;

            const responseSchema = {
                 type: Type.ARRAY,
                 items: {
                     type: Type.OBJECT,
                     properties: {
                         relatedStrategyText: { type: Type.STRING },
                         kpiName: { type: Type.STRING },
                         unit: { type: Type.STRING },
                         baseline: { type: Type.STRING },
                         target: { type: Type.STRING }
                     },
                     required: ["relatedStrategyText", "kpiName", "unit", "baseline", "target"]
                 }
            };

            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { responseMimeType: 'application/json', responseSchema }
            });

            const result = JSON.parse(response.text.trim());
            const newMetrics = result.map((m: any) => {
                const relatedStrategy = prioritizedStrategies.find(s => s.strategy_text === m.relatedStrategyText);
                return {
                    id: Date.now().toString() + Math.random().toString(),
                    relatedStrategyId: relatedStrategy?.id || '',
                    ...m
                };
            });
            onMetricsChange(newMetrics);

        } catch(e) {
            console.error(e);
            alert("KPI 生成失敗");
        } finally {
            setIsLoading(false);
        }
    };

    const updateMetric = (id: string, field: keyof KpiItem, value: string) => {
        onMetricsChange(metrics.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    return (
        <div className="flex flex-col h-full animate-fade-in gap-6">
            <div className="flex-shrink-0 bg-white p-6 rounded-lg shadow-md border flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-gray-800">指標與目標設定</h3>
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
                                    <td className="px-4 py-3"><input type="text" value={m.kpiName} onChange={e => updateMetric(m.id, 'kpiName', e.target.value)} className="w-full border rounded p-1"/></td>
                                    <td className="px-4 py-3"><input type="text" value={m.unit} onChange={e => updateMetric(m.id, 'unit', e.target.value)} className="w-full border rounded p-1"/></td>
                                    <td className="px-4 py-3"><input type="text" value={m.baseline} onChange={e => updateMetric(m.id, 'baseline', e.target.value)} className="w-full border rounded p-1"/></td>
                                    <td className="px-4 py-3"><input type="text" value={m.target} onChange={e => updateMetric(m.id, 'target', e.target.value)} className="w-full border rounded p-1"/></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
                ) : (
                    <div className="text-center text-gray-500 py-12">請點擊上方按鈕，讓 AI 為您的策略建議合適的 KPI。</div>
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
}> = ({ allData, onExport, isLoading, reportContent, onContentChange }) => {
    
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
                    <br/>- <strong>治理 & 指標</strong>：AI 將生成建議架構與填寫指引，請您後續補充實際數據與組織細節。
                    <br/>- <strong>策略 & 風險管理</strong>：AI 將根據您的模擬結果，撰寫深度、具體且邏輯連貫的完整論述。
                </p>
            </div>
             <div className="p-6 bg-white rounded-lg shadow-md border text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4">報告生成與匯出</h3>
                <div className="flex justify-center gap-4">
                     <button
                        onClick={() => onExport('full')}
                        disabled={isLoading}
                        className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors shadow-md"
                    >
                        {isLoading ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>生成中...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>AI 撰寫完整報告</>}
                    </button>
                    <button
                        onClick={exportPdf}
                        disabled={!reportContent}
                        className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors shadow-md"
                    >
                        <i className="fa-solid fa-file-pdf mr-2"></i>匯出 PDF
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


export const TCFDSimulator: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Step 1
    const [profile, setProfile] = useState<CompanyProfile>({
        industry: '', revenue: '', regions: [], valueChain: [],
        timeHorizons: { short: '1-3 年', medium: '3-10 年', long: '10-30 年' },
    });
    
    // Step 2
    const [masterList, setMasterList] = useState<NestedRiskSelection>(emptyNestedSelection);
    const [userSelection, setUserSelection] = useState<NestedRiskSelection>(emptyNestedSelection);
    const [customInputs, setCustomInputs] = useState<Record<string, string>>({});

    // Step 3
    const [analysisScores, setAnalysisScores] = useState<AnalysisScores>({});
    const [riskMatrixThresholds, setRiskMatrixThresholds] = useState({ likelihood: 3.5, impact: 3.5 });
    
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

    // Step 6
    const [metricsAndTargets, setMetricsAndTargets] = useState<KpiItem[]>([]);

    // Step 7
    const [generatedReport, setGeneratedReport] = useState<ReportGenerationResult | null>(null);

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
                itemList.forEach((text: string) => {
                    items.push({ text, mainCat: mainCat as keyof NestedRiskSelection, subCat: subCat as any });
                });
            }
        }
        return items;
    }, [userSelection]);
    
    const significantItems = useMemo<SelectedItem[]>(() => {
        return selectedItemsForMatrix.filter(item => {
            const score = analysisScores[item.text];
            if (!score) return false;
            return (score.likelihood || 0) >= riskMatrixThresholds.likelihood && (score.impact || 0) >= riskMatrixThresholds.impact;
        });
    }, [selectedItemsForMatrix, analysisScores, riskMatrixThresholds]);

    useEffect(() => {
        setAnalysisScores(prevScores => {
            const newScores: AnalysisScores = {};
            allSelectedItemsFlat.forEach(item => {
                newScores[item] = prevScores[item] || { likelihood: 3, impact: 3 };
            });
            return newScores;
        });
    }, [allSelectedItemsFlat]);

    const isStep1Valid = useMemo(() => profile.industry && profile.revenue && profile.regions.length > 0 && profile.valueChain.length > 0, [profile]);
    const isStep2Valid = useMemo(() => allSelectedItemsFlat.length > 0, [allSelectedItemsFlat]);
    const isStep3Valid = useMemo(() => significantItems.length > 0, [significantItems]);
    const isStep4Valid = useMemo(() => significantItems.length > 0 && Object.keys(scenarioAnalysis).length >= significantItems.length, [significantItems, scenarioAnalysis]);
    const isStep5Valid = useMemo(() => prioritizedStrategies.length > 0, [prioritizedStrategies]);
    const isStep6Valid = useMemo(() => metricsAndTargets.length > 0, [metricsAndTargets]);


    const handleGenerateDynamicList = useCallback(async () => {
        if (!isStep1Valid) return;
        
        setIsLoading(true);
        setError(null);
        try {
            const industryName = INDUSTRIES.find(i => i.key === profile.industry)?.name || profile.industry;
            const prompt = `作為一名資深的 TCFD 顧問，請為「${industryName}」產業生成一份詳細的氣候相關風險與機會清單。
            公司背景資料：
            - 營收級距：${profile.revenue}
            - 主要營運地區：${profile.regions.join(', ')}
            - 價值鏈範疇：${profile.valueChain.join(', ')}

            您的任務是，依循 TCFD 框架，為以下 11 個子類別，每一個都提供 4 到 5 個具體且合理的情境。

            輸出要求：
            - 輸出必須是嚴格的 JSON 物件格式，不可包含任何 markdown 語法或額外解釋。
            - JSON 結構必須與提供的 schema 完全一致。
            - 請使用繁體中文回答。`;
            
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({ 
                model: 'gemini-2.5-flash', 
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            transitionRisks: { type: Type.OBJECT, properties: { policyAndLegal: { type: Type.ARRAY, items: { type: Type.STRING } }, technology: { type: Type.ARRAY, items: { type: Type.STRING } }, market: { type: Type.ARRAY, items: { type: Type.STRING } }, reputation: { type: Type.ARRAY, items: { type: Type.STRING } } }, required: ["policyAndLegal", "technology", "market", "reputation"] },
                            physicalRisks: { type: Type.OBJECT, properties: { acute: { type: Type.ARRAY, items: { type: Type.STRING } }, chronic: { type: Type.ARRAY, items: { type: Type.STRING } } }, required: ["acute", "chronic"] },
                            opportunities: { type: Type.OBJECT, properties: { resourceEfficiency: { type: Type.ARRAY, items: { type: Type.STRING } }, energySource: { type: Type.ARRAY, items: { type: Type.STRING } }, productsAndServices: { type: Type.ARRAY, items: { type: Type.STRING } }, markets: { type: Type.ARRAY, items: { type: Type.STRING } }, resilience: { type: Type.ARRAY, items: { type: Type.STRING } } }, required: ["resourceEfficiency", "energySource", "productsAndServices", "markets", "resilience"] }
                        },
                        required: ["transitionRisks", "physicalRisks", "opportunities"]
                    }
                }
            });

            const jsonString = response.text.trim();
            const generatedLists = JSON.parse(jsonString) as NestedRiskSelection;
            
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
            const newMainCat = {...current[mainCat], [subCatKey]: newSubList };
            return { ...current, [mainCat]: newMainCat };
        });

        setUserSelection(current => {
            const newSubList = [...(current[mainCat] as any)[subCatKey], text];
            const newMainCat = {...current[mainCat], [subCatKey]: newSubList };
            return { ...current, [mainCat]: newMainCat };
        });

        setCustomInputs(current => ({...current, [subCatKey]: '' }));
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
             const allData = {
                profile,
                significantItems,
                scenarioAnalysis,
                prioritizedStrategies,
                metricsAndTargets
            };

            const prompt = `你是一位頂尖的 ESG 報告書撰寫顧問，精通 TCFD 框架。請根據我提供的模擬資料，為一家公司撰寫 TCFD 報告草稿。

            **輸入資料:**
            \`\`\`json
            ${JSON.stringify(allData, null, 2)}
            \`\`\`

            **關鍵指令：**
            請區分「自動生成」與「引導填寫」的內容：
            
            1.  **治理 (Governance):**
                - 請**不要**虛構不存在的委員會名單或會議頻率。
                - 請生成一份**「TCFD 建議的治理揭露架構」**，並使用 \`[ ]\` 標註需要用戶填寫的具體資訊（例如：\`[請填入貴公司氣候風險監督單位的名稱]\`）。
                - 提供填寫指引，告訴用戶這裡應該揭露什麼。

            2.  **策略 (Strategy):**
                - **這是報告的核心，請進行深度生成。**
                - 請將資料中的「風險(Step 2/3) -> 情境衝擊(Step 4) -> 應對策略(Step 5)」串聯成一個完整、有邏輯的敘事。
                - 詳細描述在不同情境下的策略韌性，並強調已規劃的具體行動。

            3.  **風險管理 (Risk Management):**
                - **請進行深度生成。**
                - 根據用戶在模擬過程中經歷的步驟（鑑別、評分、矩陣排序），描述成一套嚴謹的「氣候風險管理流程」。
                - 說明如何識別、評估及管理氣候相關風險。

            4.  **指標與目標 (Metrics and Targets):**
                - 將用戶在 Step 6 設定的指標整理成表格。
                - 對於 Scope 1/2/3 等未提供的數據，請生成**標準表格框架**，並標註 \`[請填入 202X 年數據]\` 供用戶後續補充。

            **輸出要求:**
            - 輸出必須是一個有效的 JSON 物件。
            - JSON 結構必須包含 "governance", "strategy", "riskManagement", "metricsAndTargets" 四個鍵。
            - 每個鍵的值都應為一段專業、流暢、可直接用於報告書的 HTML 格式字串。
            - 所有內容都必須使用**繁體中文**。`;
            
            const responseSchema = {
                type: Type.OBJECT,
                properties: {
                    governance: { type: Type.STRING },
                    strategy: { type: Type.STRING },
                    riskManagement: { type: Type.STRING },
                    metricsAndTargets: { type: Type.STRING }
                },
                required: ["governance", "strategy", "riskManagement", "metricsAndTargets"]
            };

            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { responseMimeType: 'application/json', responseSchema }
            });

            const result = JSON.parse(response.text.trim()) as ReportGenerationResult;
            setGeneratedReport(result);

        } catch (e) {
            console.error("Report Generation Error:", e);
            setError("AI 生成報告時發生錯誤。");
        } finally {
            setIsLoading(false);
        }
    }, [profile, significantItems, scenarioAnalysis, prioritizedStrategies, metricsAndTargets]);

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return <Step1_CompanyProfile profile={profile} setProfile={setProfile} onGenerateList={handleGenerateDynamicList} isLoading={isLoading} />;
            case 2:
                return <Step2_RiskLibrary 
                            masterList={masterList}
                            userSelection={userSelection}
                            customInputs={customInputs}
                            onUserSelectionChange={handleUserSelectionChange}
                            onCustomInputChange={(key, val) => setCustomInputs(c => ({...c, [key]: val}))}
                            onAddCustomItem={handleAddCustomItem}
                        />;
            case 3:
                return <Step3_RiskPrioritization
                            selectedItems={selectedItemsForMatrix}
                            scores={analysisScores}
                            onScoreChange={handleScoreChange}
                            thresholds={riskMatrixThresholds}
                            onThresholdChange={setRiskMatrixThresholds}
                            highPriorityItems={significantItems}
                        />;
            case 4:
                return <Step4_ScenarioAnalysis
                            companyProfile={profile}
                            significantItems={significantItems}
                            scenarios={scenarios}
                            analysis={scenarioAnalysis}
                            onAnalysisUpdate={setScenarioAnalysis}
                        />;
            case 5:
                return <Step5_StrategyLibrary
                            companyProfile={profile}
                            significantItems={significantItems}
                            analysis={scenarioAnalysis}
                            prioritizedStrategies={prioritizedStrategies} 
                            setPrioritizedStrategies={setPrioritizedStrategies}
                            activeItem={activeStrategyItem}
                            setActiveItem={setActiveStrategyItem}
                        />;
            case 6:
                 return <Step6_MetricsAndTargets
                            companyProfile={profile}
                            prioritizedStrategies={prioritizedStrategies}
                            metrics={metricsAndTargets}
                            onMetricsChange={setMetricsAndTargets}
                        />;
            case 7:
                 return <Step7_ReportGeneration
                            allData={{ profile, significantItems, scenarioAnalysis, prioritizedStrategies, metricsAndTargets }}
                            onExport={handleGenerateReport}
                            isLoading={isLoading}
                            reportContent={generatedReport}
                            onContentChange={(pillar, content) => setGeneratedReport(prev => prev ? {...prev, [pillar]: content} : null)}
                         />;
            default:
                return null;
        }
    };
    
    const getIsNextDisabled = () => {
        switch(currentStep) {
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
            <div className="flex-shrink-0 p-6 border-b bg-white rounded-t-lg">
                <Stepper currentStep={currentStep} />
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
        </div>
    );
};
