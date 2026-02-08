import React, { useState } from 'react';
import { useS2, StrategyCost } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { Shield, Sparkles, RefreshCw, Plus, Trash2 } from 'lucide-react';

const Step3_StrategyCost: React.FC = () => {
    const { data, addStrategyCost, removeStrategyCost, addUnknownItem } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const allRisks = [...data.importedTCFD.transitionRisks, ...data.importedTCFD.physicalRisks];

    const { s2Strategy } = useAgents();

    const handleAISuggest = async () => {
        setIsGenerating(true);
        addAssistantMessage(
            `正在啟動 **IFRS S2 氣候策略專家**... \n` +
            `分析 ${allRisks.slice(0, 5).length} 項主要風險，並規劃減緩與調適策略。`,
            { stepId: state.currentStep }
        );

        try {
            // Use Capex Budget or estimate one if 0
            const availableBudget = data.companyFinancials.capexBudget || data.companyFinancials.annualRevenue * 0.1 || 100000000;

            const result = await s2Strategy.suggestStrategies({
                risks: allRisks.slice(0, 5).map(r => ({ id: r.id, name: r.name, type: r.type })), // Limit to top 5 for performance
                financials: { availableBudget }
            });

            result.strategies.forEach(s => {
                addStrategyCost({
                    id: `strat-${Date.now()}-${s.riskId}-${Math.random().toString(36).substr(2, 5)}`,
                    riskId: s.riskId,
                    strategyType: s.strategyType,
                    strategyName: s.strategyName,
                    description: s.description,
                    upfrontCost: s.upfrontCost,
                    annualCost: s.annualCost,
                    paybackYears: s.paybackYears,
                    source: 'ai'
                });
            });

            addAssistantMessage(
                `已建議 ${result.strategies.length} 項應對策略。\n\n` +
                `**策略成本摘要**：\n` +
                `- 總前期投資 (CapEx): $${result.strategies.reduce((a, b) => a + b.upfrontCost, 0).toLocaleString()}\n` +
                `- 總年度成本 (OpEx): $${result.strategies.reduce((a, b) => a + b.annualCost, 0).toLocaleString()}\n\n` +
                `請根據實際專案規劃調整成本估算。`,
                { stepId: state.currentStep, agentName: 'S2StrategyAgent' }
            );

        } catch (error) {
            console.error(error);
            addAssistantMessage("策略生成失敗，請稍後再試。", { stepId: state.currentStep });
        } finally {
            setIsGenerating(false);
        }
    };

    const totalUpfront = data.strategyCosts.reduce((sum, s) => sum + s.upfrontCost, 0);
    const totalAnnual = data.strategyCosts.reduce((sum, s) => sum + s.annualCost, 0);

    const getRiskName = (riskId: string) => {
        const risk = allRisks.find(r => r.id === riskId);
        return risk?.name || riskId;
    };

    return (
        <div className="step-3-strategy-cost space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">策略成本估算</h2>
                <p className="text-slate-600">
                    評估應對氣候風險所需的減緩與調適策略成本。
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-slate-800">{data.strategyCosts.length}</p>
                    <p className="text-sm text-slate-500">策略數量</p>
                </div>
                <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 text-center">
                    <p className="text-2xl font-bold text-blue-700">
                        ${(totalUpfront / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-sm text-blue-600">前期投資</p>
                </div>
                <div className="bg-green-50 rounded-xl border border-green-200 p-4 text-center">
                    <p className="text-2xl font-bold text-green-700">
                        ${(totalAnnual / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-sm text-green-600">年度營運成本</p>
                </div>
            </div>

            {/* AI Suggest */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Shield className="w-5 h-5 text-slate-600" />
                            <h3 className="font-semibold text-slate-900">AI 策略建議</h3>
                        </div>
                        <p className="text-sm text-slate-600">
                            根據識別的風險，建議適當的應對策略與成本估算。
                        </p>
                    </div>
                    <button
                        onClick={handleAISuggest}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-slate-200 text-slate-700 cursor-wait'
                                : 'bg-slate-700 text-white hover:bg-slate-800'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                生成中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 建議策略
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Strategy List */}
            <div className="bg-white rounded-xl border border-slate-200">
                <div className="px-6 py-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-800">應對策略清單</h3>
                </div>

                {data.strategyCosts.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                        {data.strategyCosts.map((strategy) => (
                            <div key={strategy.id} className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-slate-800">{strategy.strategyName}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded ${strategy.strategyType === 'mitigation'
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'bg-green-100 text-green-700'
                                                }`}>
                                                {strategy.strategyType === 'mitigation' ? '減緩' : '調適'}
                                            </span>
                                            {strategy.source === 'ai' && (
                                                <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded">
                                                    AI 建議
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-slate-500 mt-1">{strategy.description}</p>
                                        <p className="text-xs text-slate-400 mt-1">
                                            針對：{getRiskName(strategy.riskId)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => removeStrategyCost(strategy.id)}
                                        className="p-1 text-slate-400 hover:text-red-500"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex items-center gap-6 text-sm">
                                    <span className="text-blue-600">
                                        前期: ${strategy.upfrontCost.toLocaleString()}
                                    </span>
                                    <span className="text-green-600">
                                        年度: ${strategy.annualCost.toLocaleString()}
                                    </span>
                                    <span className="text-slate-500">
                                        回收期: {strategy.paybackYears} 年
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-8 text-center text-slate-500">
                        <Shield className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                        <p>尚未設定應對策略</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step3_StrategyCost;
