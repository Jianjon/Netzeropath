import React, { useState } from 'react';
import { useTNFD, NatureScenario } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext';
import { useAgents } from '@/contexts/AgentContext';
import { Sprout, TrendingUp, TrendingDown, Sparkles, RefreshCw, AlertTriangle } from 'lucide-react';

const Step4_Scenario: React.FC = () => {
    const { data, addScenario } = useTNFD();
    const { state } = useModule();
    const agents = useAgents();

    const [selectedScenario, setSelectedScenario] = useState<'naturePositive' | 'businessAsUsual'>('naturePositive');
    const [isGenerating, setIsGenerating] = useState(false);

    // Filter high material risks for analysis context
    const highMaterialRisks = data.risks.filter(r => r.materiality === 'high');

    const handleGenerateScenario = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2000)); // Mock delay

        // Mock AI Generation - in real app, would call an agent
        const naturePositive: NatureScenario = {
            id: 'scenario-np',
            name: 'Nature Positive 2030',
            description: '全球達成 2030 年扭轉自然流失目標 (Halt & Reverse Nature Loss)。嚴格的生態保護法規與高昂的生態系服務付費。',
            timeHorizon: '2030',
            resilienceScore: 4, // High resilience if adapted
            implications: '轉型風險高：需大幅改變採購模式，投入再生農業與生態復育成本。機會高：綠色產品溢價與生態信用收益。',
            strategicResponse: '加速供應鏈轉型，投資自然為本的解決方案 (NbS)，建立可追溯體系。'
        };

        const businessAsUsual: NatureScenario = {
            id: 'scenario-bau',
            name: 'Business as Usual (BAU)',
            description: '持續目前的自然流失趨勢。生態系統崩潰風險增加，原物料供應不穩定，極端氣候加劇。',
            timeHorizon: '2030',
            resilienceScore: 2, // Low resilience
            implications: '實體風險極高：關鍵原物料(如水、纖維)供應中斷風險增加，價格波動劇烈。商譽風險與法律訴訟增加。',
            strategicResponse: '強化供應鏈分散化，建立戰略庫存，購買巨災保險，但仍面臨系統性風險。'
        };

        addScenario(naturePositive);
        addScenario(businessAsUsual);

        setIsGenerating(false);
    };

    const currentScenario = data.scenarios.find(s =>
        selectedScenario === 'naturePositive' ? s.name.includes('Nature Positive') : s.name.includes('Business as Usual')
    );

    return (
        <div className="step-4-scenario space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">情境分析 (Scenario Analysis)</h2>
                <p className="text-slate-600">
                    模擬不同自然相關情境（如 Nature Positive vs BAU）下，企業策略的韌性。
                </p>
            </div>

            {/* AI Action */}
            <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Sprout className="w-5 h-5 text-emerald-600" />
                            <h3 className="font-semibold text-emerald-900">AI 情境模擬</h3>
                        </div>
                        <p className="text-sm text-emerald-700">
                            基於 {highMaterialRisks.length} 項高重大性風險，模擬 2030 年情境影響。
                        </p>
                    </div>
                    <button
                        onClick={handleGenerateScenario}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-emerald-200 text-emerald-700 cursor-wait'
                                : 'bg-emerald-600 text-white hover:bg-emerald-700'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                模擬中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 情境分析
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4">
                <button
                    onClick={() => setSelectedScenario('naturePositive')}
                    className={`
                        flex-1 p-4 rounded-xl border-2 transition-all group
                        ${selectedScenario === 'naturePositive'
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-slate-200 hover:border-emerald-200 bg-white'
                        }
                    `}
                >
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className={`w-5 h-5 ${selectedScenario === 'naturePositive' ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <span className={`font-semibold ${selectedScenario === 'naturePositive' ? 'text-emerald-900' : 'text-slate-600'}`}>
                            Nature Positive 2030
                        </span>
                    </div>
                    <p className="text-sm text-slate-500">
                        達成 GBF 2030 目標，轉型風險為主
                    </p>
                </button>
                <button
                    onClick={() => setSelectedScenario('businessAsUsual')}
                    className={`
                        flex-1 p-4 rounded-xl border-2 transition-all group
                        ${selectedScenario === 'businessAsUsual'
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-slate-200 hover:border-orange-200 bg-white'
                        }
                    `}
                >
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingDown className={`w-5 h-5 ${selectedScenario === 'businessAsUsual' ? 'text-orange-600' : 'text-slate-400'}`} />
                        <span className={`font-semibold ${selectedScenario === 'businessAsUsual' ? 'text-orange-900' : 'text-slate-600'}`}>
                            Business as Usual (BAU)
                        </span>
                    </div>
                    <p className="text-sm text-slate-500">
                        自然持續流失，實體風險為主
                    </p>
                </button>
            </div>

            {/* Content */}
            {currentScenario ? (
                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{currentScenario.name}</h3>
                            <p className="text-slate-600 mt-1">{currentScenario.description}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-slate-400 block mb-1">韌性評分</span>
                            <div className="flex gap-1 justify-end">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <div key={star} className={`h-2 w-6 rounded-full ${star <= (currentScenario.resilienceScore || 0) ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                            <h4 className="font-semibold text-slate-700 mb-2 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                                衝擊與影響 (Implications)
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {currentScenario.implications}
                            </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                            <h4 className="font-semibold text-slate-700 mb-2 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-blue-500" />
                                策略回應 (Strategic Response)
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {currentScenario.strategicResponse}
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-12 text-center text-slate-400">
                    <Sprout className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>尚未生成情境分析結果</p>
                    <p className="text-sm mt-2">請點擊上方按鈕開始模擬</p>
                </div>
            )}
        </div>
    );
};

export default Step4_Scenario;
