import React, { useState } from 'react';
import { useTNFD } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext';
import { useAgents } from '@/contexts/AgentContext';
import { ShieldCheck, Scale, Leaf, Recycle, Lightbulb, Loader2, ArrowRight } from 'lucide-react';
import { NatureStrategyInput } from '@/agents/m3_5/types';

const Step6_StrategyPrepare: React.FC = () => {
    const { data, setStrategies } = useTNFD();
    const { state } = useModule();
    const agents = useAgents();

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const hasData = data.risks.length > 0;

    const handleAnalyze = async () => {
        if (!hasData) return;
        setIsAnalyzing(true);
        try {
            const input: NatureStrategyInput = {
                risks: data.risks.map(r => ({
                    id: r.id,
                    category: r.type,
                    description: r.description,
                    financialImpact: r.financialImpact
                })),
                opportunities: [], // Could pull from prev step if stored in context
                sector: data.importedProfile.sasbSectors[0] || 'Technology'
            };

            const output = await agents.natureStrategy.suggestStrategies(input);

            // Map output strategies to NatureStrategy type
            const mappedStrategies = output.strategies.map(s => ({
                id: crypto.randomUUID(),
                type: s.type as any,
                description: s.description,
                timeframe: s.timeframe,
                relatedRisks: [] // Agent doesn't return this mapping yet
            }));

            setStrategies(mappedStrategies);
        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getAr3tIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'avoid': return <ShieldCheck className="w-5 h-5 text-indigo-600" />;
            case 'reduce': return <Scale className="w-5 h-5 text-blue-600" />;
            case 'restore': return <Leaf className="w-5 h-5 text-emerald-600" />;
            case 'transform': return <Recycle className="w-5 h-5 text-purple-600" />;
            default: return <Lightbulb className="w-5 h-5 text-yellow-500" />;
        }
    };

    return (
        <div className="step-6-strategy space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">策略與準備 (Strategy & Prepare)</h2>
                <p className="text-slate-600">
                    基於擬定的風險與機會，制定 AR3T (Avoid, Reduce, Restore, Transform) 回應策略。
                </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="font-semibold text-slate-800">AI 策略建議</h3>
                        <p className="text-sm text-slate-500">針對識別出的 {data.risks.length} 項風險生成回應策略</p>
                    </div>
                    <button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !hasData}
                        className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all ${isAnalyzing || !hasData
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20'
                            }`}
                    >
                        {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lightbulb className="w-4 h-4" />}
                        {isAnalyzing ? '生成策略中...' : '生成 AR3T 策略'}
                    </button>
                </div>

                {!data.strategies.length && !isAnalyzing && (
                    <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                        <Lightbulb className="w-12 h-12 mb-4 opacity-20" />
                        <p>尚未生成策略</p>
                        {!hasData && <p className="text-amber-500 text-sm mt-2">請先完成風險評估</p>}
                    </div>
                )}

                {data.strategies.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.strategies.map((strat) => (
                            <div key={strat.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors group">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="p-1.5 bg-white rounded-md shadow-sm">
                                            {getAr3tIcon(strat.type)}
                                        </div>
                                        <span className="font-bold text-slate-800 capitalize">{strat.type}</span>
                                    </div>
                                    <span className="text-xs text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">{strat.timeframe}</span>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed">{strat.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step6_StrategyPrepare;
