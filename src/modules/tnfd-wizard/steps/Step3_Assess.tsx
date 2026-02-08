import React, { useState } from 'react';
import { useTNFD, NatureRisk } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext';
import { useAgents } from '@/contexts/AgentContext';
import { DollarSign, Loader2, AlertOctagon, TrendingUp, Filter } from 'lucide-react';
import { NatureFinancialRiskInput } from '@/agents/m3_5/types';

const Step3_Assess: React.FC = () => {
    const { data, setRisks } = useTNFD();
    const { state } = useModule();
    const agents = useAgents();

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const hasData = data.risks.length > 0;
    const [opportunities, setOpportunities] = useState<{ id: string; description: string; financialBenefit: string; }[]>([]);

    const handleAnalyze = async () => {
        if (data.impacts.length === 0) return;

        setIsAnalyzing(true);
        try {
            const input: NatureFinancialRiskInput = {
                dependencies: data.impacts.filter(i => i.category === 'dependency').map(d => ({
                    asset: d.relatedAssets[0],
                    description: d.description,
                    magnitude: d.magnitude
                })),
                impacts: data.impacts.filter(i => i.category === 'impact').map(imp => ({
                    driver: imp.relatedAssets[0],
                    description: imp.description,
                    magnitude: imp.magnitude
                })),
                sector: data.importedProfile.sasbSectors[0] || 'Technology'
            };

            const output = await agents.financialRisk.assessFinancialRisks(input);

            const transformedRisks: NatureRisk[] = output.risks.map(r => ({
                id: r.id,
                type: r.category,
                description: r.description,
                timeHorizon: 'medium',
                financialImpact: `${r.financialImpact}`,
                impactScore: 3, // Default mid value
                likelihoodScore: 3, // Default mid value
                materiality: 'high' // Assume high for generated risks initially
            }));

            setRisks(transformedRisks);
            setOpportunities(output.opportunities);

        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="step-3-assess space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">重大性評估 (Assess)</h2>
                <p className="text-slate-600">
                    評估自然相關依賴與衝擊所衍生的風險與機會，並確定其對企業財務的重大性。
                </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="font-semibold text-slate-800">財務衝擊模擬</h3>
                        <p className="text-sm text-slate-500">基於 Step 2 識別出的 {data.impacts.length} 項議題進行量化評估</p>
                    </div>
                    <button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || data.impacts.length === 0}
                        className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all ${isAnalyzing || data.impacts.length === 0
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20'
                            }`}
                    >
                        {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <DollarSign className="w-4 h-4" />}
                        {isAnalyzing ? '評估中...' : '執行評估'}
                    </button>
                </div>

                {!hasData && !isAnalyzing && (
                    <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                        <Filter className="w-12 h-12 mb-4 opacity-20" />
                        <p>尚無評估結果</p>
                        <p className="text-sm text-slate-400">請點擊上方按鈕進行分析</p>
                    </div>
                )}

                {(hasData || opportunities.length > 0) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Risks */}
                        <div className="space-y-4">
                            <h4 className="text-rose-700 font-bold flex items-center gap-2 border-b border-rose-100 pb-2">
                                <AlertOctagon className="w-4 h-4" /> 財務風險 (Risks)
                            </h4>
                            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                                {data.risks.map(risk => (
                                    <div key={risk.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-rose-300 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${risk.type === 'physical' ? 'bg-orange-50 text-orange-700 border border-orange-100' : 'bg-purple-50 text-purple-700 border border-purple-100'
                                                }`}>{risk.type} RISK</span>
                                            <span className="text-slate-500 text-xs">{risk.timeHorizon} term</span>
                                        </div>
                                        <p className="text-slate-700 font-medium mb-2">{risk.description}</p>
                                        <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-sm">
                                            <span className="text-slate-500">預估衝擊:</span>
                                            <span className="text-rose-700 font-mono font-medium">{risk.financialImpact}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Opportunities */}
                        <div className="space-y-4">
                            <h4 className="text-emerald-700 font-bold flex items-center gap-2 border-b border-emerald-100 pb-2">
                                <TrendingUp className="w-4 h-4" /> 自然機會 (Opportunities)
                            </h4>
                            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                                {opportunities.map(opp => (
                                    <div key={opp.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-emerald-300 transition-colors">
                                        <p className="text-slate-700 font-medium mb-2">{opp.description}</p>
                                        <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-sm">
                                            <span className="text-slate-500">潛在效益:</span>
                                            <span className="text-emerald-700 font-mono font-medium">{opp.financialBenefit}</span>
                                        </div>
                                    </div>
                                ))}
                                {opportunities.length === 0 && hasData && (
                                    <p className="text-slate-400 text-sm text-center italic">本次評估未識別出顯著機會</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step3_Assess;
