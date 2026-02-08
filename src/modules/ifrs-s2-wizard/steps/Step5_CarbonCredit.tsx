import React, { useState } from 'react';
import { useS2 } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { Leaf, Wallet, ArrowRight, DollarSign, Sparkles } from 'lucide-react';

const Step5_CarbonCredit: React.FC = () => {
    const { data, updateCarbonCreditPlan, addUnknownItem } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { carbonCredit } = useAgents();
    const [isSuggesting, setIsSuggesting] = useState(false);

    // Calculated based on current GHG data (Mock)
    const residualEmissions = 10000;

    const handleAISuggest = async () => {
        setIsSuggesting(true);
        try {
            const plan = await carbonCredit.draftTransitionPlan(residualEmissions, 2050);

            updateCarbonCreditPlan({
                requiredOffsets: residualEmissions,
                purchasedCredits: plan.purchasedCredits,
                averageCostPerCredit: plan.averageCostPerCredit,
                transitionBudget: plan.transitionBudget,
            });

            addAssistantMessage(
                `基於剩餘排放量 (${residualEmissions} tCO2e)，已草擬轉型計畫：\n\n建議購買 ${plan.purchasedCredits} 噸碳權 (約 20% 抵換率)，單價預估 $${plan.averageCostPerCredit}。\n建議編列轉型預算 $${(plan.transitionBudget / 1000000).toFixed(1)}M。\n\n${plan.strategyDescription}`,
                { stepId: state.currentStep, agentName: 'CarbonCreditAgent' }
            );
        } catch (error) {
            console.error(error);
        } finally {
            setIsSuggesting(false);
        }
    };

    const handleChange = (field: string, value: number) => {
        const updates: any = { [field]: value };

        // Auto-calculate total cost
        if (field === 'purchasedCredits' || field === 'averageCostPerCredit') {
            const qty = field === 'purchasedCredits' ? value : data.carbonCreditPlan.purchasedCredits;
            const cost = field === 'averageCostPerCredit' ? value : data.carbonCreditPlan.averageCostPerCredit;
            updates.totalCost = qty * cost;
        }

        updateCarbonCreditPlan(updates);
    };

    const handleUnknown = () => {
        addUnknownItem({
            field: '碳權規劃',
            stepId: state.currentStep,
            stepName: '碳權與轉型',
        });
        addAssistantMessage(
            `標記「碳權規劃」為不確定。\n\nIFRS S2 要求揭露轉型計畫對財務報表的影響。\n請確認：\n1. 公司是否有剩餘排放需要抵換？\n2. 預計採購的碳權類型與價格？\n3. 內部是否有編列轉型預算？`,
            { stepId: state.currentStep }
        );
    };

    return (
        <div className="step-5-carbon-credit space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">碳權與轉型計畫 (Carbon Credits & Transition)</h2>
                <p className="text-slate-600">
                    請說明為達成淨零目標的碳權抵換策略，以及預留的內部轉型資金。
                </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* Carbon Credits Section */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-6 text-green-700">
                        <Leaf className="w-6 h-6" />
                        <h3 className="text-lg font-bold">碳權抵換計畫</h3>
                    </div>

                    <button
                        onClick={handleAISuggest}
                        disabled={isSuggesting}
                        className="w-full mb-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm border border-green-200 hover:bg-green-100 flex items-center justify-center gap-2"
                    >
                        {isSuggesting ? '計算中...' : <><Sparkles className="w-4 h-4" /> AI 建議抵換策略</>}
                    </button>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">預估需抵換排放量 (tCO2e)</label>
                            <input
                                type="number"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                value={data.carbonCreditPlan.requiredOffsets || ''}
                                onChange={e => handleChange('requiredOffsets', parseFloat(e.target.value))}
                                placeholder="例如: 5000"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">預計購買量</label>
                                <input
                                    type="number"
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                    value={data.carbonCreditPlan.purchasedCredits || ''}
                                    onChange={e => handleChange('purchasedCredits', parseFloat(e.target.value))}
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">平均單價 (NTD)</label>
                                <input
                                    type="number"
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                    value={data.carbonCreditPlan.averageCostPerCredit || ''}
                                    onChange={e => handleChange('averageCostPerCredit', parseFloat(e.target.value))}
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                            <span className="text-sm text-slate-500">預估碳權總成本</span>
                            <span className="text-xl font-bold text-green-700">
                                ${data.carbonCreditPlan.totalCost.toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Transition Budget Section */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-6 text-blue-700">
                        <Wallet className="w-6 h-6" />
                        <h3 className="text-lg font-bold">內部轉型資金</h3>
                    </div>

                    <div className="space-y-4">
                        <p className="text-sm text-slate-600">
                            除了購買碳權，公司為達成氣候目標所規劃的內部研發或設備更新預算 (Transition Budget)。
                        </p>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">轉型預算總額 (NTD)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                                <input
                                    type="number"
                                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={data.carbonCreditPlan.transitionBudget || ''}
                                    onChange={e => handleChange('transitionBudget', parseFloat(e.target.value))}
                                    placeholder="例如: 10000000"
                                />
                            </div>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg mt-4">
                            <h4 className="text-sm font-semibold text-blue-800 mb-2">財務報表揭露預覽</h4>
                            <p className="text-xs text-blue-600 leading-relaxed">
                                本公司已承諾投入 NT${data.carbonCreditPlan.transitionBudget.toLocaleString()} 用於低碳轉型技術升級，
                                並預計編列 NT${data.carbonCreditPlan.totalCost.toLocaleString()} 用於購買高品質碳權以抵換剩餘排放...
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <button onClick={handleUnknown} className="text-sm text-slate-500 hover:text-green-600 underline">
                我不確定相關數據
            </button>
        </div>
    );
};

export default Step5_CarbonCredit;
