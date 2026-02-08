import React, { useState, useEffect } from 'react';
import { useS2, ImportedTCFD, ImportedTNFD } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { Download, CheckCircle2, AlertCircle, RefreshCw, AlertTriangle, TrendingUp, Link, Leaf } from 'lucide-react';

// Mock function to get M3 TCFD data
const getM3TCFDData = (): ImportedTCFD | null => {
    const stored = localStorage.getItem('m3_tcfd');
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            return null;
        }
    }
    // Return mock data for development
    return {
        transitionRisks: [
            { id: 'tr-1', type: 'transition', category: 'policy', name: '碳定價政策', description: '台灣碳費制度對製造業的影響', likelihood: 4, impact: 4, timeHorizon: 'short', source: 'ai' },
            { id: 'tr-2', type: 'transition', category: 'technology', name: '低碳技術轉型', description: '需投資低碳製程技術', likelihood: 3, impact: 4, timeHorizon: 'medium', source: 'ai' },
        ],
        physicalRisks: [
            { id: 'pr-1', type: 'physical', category: 'chronic', name: '水資源短缺', description: '長期乾旱影響製程用水', likelihood: 4, impact: 5, timeHorizon: 'long', source: 'ai' },
        ],
        opportunities: [
            { id: 'op-1', category: 'products', name: '低碳產品需求', description: '客戶對低碳產品需求增加', likelihood: 4, impact: 4, source: 'ai' },
        ],
        scenarios: {
            lowCarbon: { scenarioName: '1.5°C 低碳路徑', temperature: '1.5°C', businessImpact: '轉型成本增加但長期受益', financialImplication: '2030年前需額外投資營收3-5%', strategicResponse: '設定SBTi目標，投資再生能源', financialImpactScore: -2 },
            highCarbon: { scenarioName: '>2.7°C 高碳情境', temperature: '>2.7°C', businessImpact: '實體風險顯著增加', financialImplication: '年均損失營收1-2%', strategicResponse: '強化韌性，分散供應鏈', financialImpactScore: -4 },
        },
        ghgEmissions: { scope1: 10000, scope2: 50000, scope3: 200000, intensity: 2.5, baseYear: 2021 },
        targets: [
            { metric: 'Scope 1+2 Emissions', targetValue: '50% Reduction', targetYear: 2030, baseYear: 2021, baseline: '60000 tCO2e' }
        ],
        riskManagement: {
            identificationProcess: '整合式風險識別流程',
            materialityThreshold: '財務衝擊 > 1% 營收',
            reviewFrequency: '每半年',
            ermIntegration: true
        },
        tcfdGovernance: {
            boardClimateOversight: '董事會永續發展委員會',
            managementClimateRole: '永續長 (CSO)',
            climateReportingProcess: '每季向董事會報告'
        },
        importedProfile: {
            governance: {
                reportingFrequency: '每年',
            }
        },
        companyName: '示範公司',
        industry: '製造業',
        isImported: false,
    };
};

// Mock function to get M3.5 TNFD data
const getM3_5TNFDData = (): ImportedTNFD | null => {
    const stored = localStorage.getItem('m3_5_tnfd');
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            return null;
        }
    }
    // Mock TNFD Data
    return {
        risks: [
            { id: 'nr-1', type: 'physical', description: '地下水枯竭導致冷卻系統停擺', financialImpact: '營收損失預估 2%' },
            { id: 'nr-2', type: 'transition', description: '生物多樣性補償費用', financialImpact: '營運成本增加 1%' },
        ],
        impacts: [],
        isImported: false,
    };
};

const Step0_ImportTCFD: React.FC = () => {
    const { data, setImportedTCFD, setImportedTNFD } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isImportingTCFD, setIsImportingTCFD] = useState(false);
    const [isImportingTNFD, setIsImportingTNFD] = useState(false);
    const [m3Available, setM3Available] = useState<boolean | null>(null);
    const [m3_5Available, setM3_5Available] = useState<boolean | null>(null);

    useEffect(() => {
        setM3Available(!!getM3TCFDData());
        setM3_5Available(!!getM3_5TNFDData());
    }, []);

    const handleImportFromM3 = async () => {
        setIsImportingTCFD(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        const tcfdData = getM3TCFDData();
        if (tcfdData) {
            setImportedTCFD(tcfdData);
            addAssistantMessage(
                `已導入 M3 TCFD 資料：${tcfdData.transitionRisks.length} 項轉型風險, ${tcfdData.physicalRisks.length} 項實體風險。`,
                { stepId: state.currentStep }
            );
        }
        setIsImportingTCFD(false);
    };

    const handleImportFromM3_5 = async () => {
        setIsImportingTNFD(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        const tnfdData = getM3_5TNFDData();
        if (tnfdData) {
            setImportedTNFD(tnfdData);
            addAssistantMessage(
                `已導入 M3.5 TNFD 資料：${tnfdData.risks.length} 項自然相關風險。這將啟用 M4+ 擴充財務分析模式。`,
                { stepId: state.currentStep }
            );
        }
        setIsImportingTNFD(false);
    };

    const allTCFDRisks = [...(data.importedTCFD.transitionRisks || []), ...(data.importedTCFD.physicalRisks || [])];
    const allTNFDRisks = data.importedTNFD?.risks || [];

    return (
        <div className="step-0-import space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">跨模組數據導入 (Data Integration)</h2>
                <p className="text-slate-600">
                    IFRS S2 是財務揭露的核心。請從前方模組導入已識別的氣候與自然風險，進行統一的財務量化。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* M3 Card */}
                <div className={`rounded-xl border-2 p-6 transition-all ${data.importedTCFD.isImported ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-blue-100 rounded-lg text-blue-600"><Link className="w-6 h-6" /></div>
                        <div>
                            <h3 className="font-bold text-slate-800">M3: TCFD 氣候風險</h3>
                            <p className="text-sm text-slate-500">基礎門檻 (Mandatory)</p>
                        </div>
                        {data.importedTCFD.isImported && <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />}
                    </div>
                    <div className="text-sm text-slate-600 mb-6 min-h-[40px]">
                        {data.importedTCFD.isImported ? `已導入 ${allTCFDRisks.length} 項氣候風險` : '尚未導入數據'}
                    </div>
                    <button
                        onClick={handleImportFromM3}
                        disabled={isImportingTCFD || data.importedTCFD.isImported}
                        className={`w-full py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${data.importedTCFD.isImported ? 'bg-blue-200 text-blue-700' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                    >
                        {isImportingTCFD ? <RefreshCw className="animate-spin" /> : <Download />}
                        {data.importedTCFD.isImported ? '已完成' : '導入 TCFD'}
                    </button>
                </div>

                {/* M3.5 Card */}
                <div className={`rounded-xl border-2 p-6 transition-all ${data.importedTNFD?.isImported ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600"><Leaf className="w-6 h-6" /></div>
                        <div>
                            <h3 className="font-bold text-slate-800">M3.5: TNFD 自然風險</h3>
                            <p className="text-sm text-slate-500">擴充門檻 (M4+ Optional)</p>
                        </div>
                        {data.importedTNFD?.isImported && <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />}
                    </div>
                    <div className="text-sm text-slate-600 mb-6 min-h-[40px]">
                        {data.importedTNFD?.isImported ? `已導入 ${allTNFDRisks.length} 項自然風險` : '尚未導入數據 (可選)'}
                    </div>
                    <button
                        onClick={handleImportFromM3_5}
                        disabled={isImportingTNFD || data.importedTNFD?.isImported}
                        className={`w-full py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${data.importedTNFD?.isImported ? 'bg-emerald-200 text-emerald-700' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
                    >
                        {isImportingTNFD ? <RefreshCw className="animate-spin" /> : <Download />}
                        {data.importedTNFD?.isImported ? '已完成' : '導入 TNFD'}
                    </button>
                </div>
            </div>

            {/* Summary Section - Only show if something is imported */}
            {(data.importedTCFD.isImported || data.importedTNFD?.isImported) && (
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-purple-600" /> 財務量化範疇預覽
                    </h3>
                    <div className="space-y-2">
                        {data.importedTCFD.isImported && (
                            <div className="flex justify-between items-center p-3 bg-white border border-slate-200 rounded-lg">
                                <span className="text-slate-700 font-medium">氣候相關風險 (Climate Risks)</span>
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">{allTCFDRisks.length} Items</span>
                            </div>
                        )}
                        {data.importedTNFD?.isImported && (
                            <div className="flex justify-between items-center p-3 bg-white border border-slate-200 rounded-lg">
                                <span className="text-slate-700 font-medium">自然相關風險 (Nature Risks)</span>
                                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">{allTNFDRisks.length} Items</span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Step0_ImportTCFD;
