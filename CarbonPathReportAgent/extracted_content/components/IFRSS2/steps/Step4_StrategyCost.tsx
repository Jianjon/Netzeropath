import React, { useState } from 'react';
import { useIFRSS2, ifrsS2AgentService } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { StrategyEditor } from '../../StrategyEditor';
import type { StrategyCost } from '../../TCFDSimulator';

export const Step4_StrategyCost: React.FC = () => {
    const {
        tcfdData,
        selectedRisks,
        strategyCosts,
        setStrategyCosts,
        setCurrentStep,
        isLoading,
        setIsLoading
    } = useIFRSS2();

    const [editingStrategy, setEditingStrategy] = useState<{ riskId: string; cost: StrategyCost } | null>(null);

    const handleSuggestStrategies = async (riskId: string) => {
        const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
        if (!risk) return;

        setIsLoading(true);
        try {
            const result = await ifrsS2AgentService.strategyCostAgent.suggestStrategyCosts(
                risk.text,
                tcfdData.profile?.industry || 'Unknown'
            );

            setStrategyCosts(prev => ({
                ...prev,
                [riskId]: result
            }));
        } catch (e) {
            console.error('Failed to suggest strategies', e);
            alert('AI 建議失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <StepWrapper
            title="策略成本估算"
            description="AI 建議應對策略並估算一次性成本與年度成本，協助您評估減緩效益。"
            currentStep={4}
            totalSteps={7}
            onPrev={() => setCurrentStep(3)}
            onNext={() => setCurrentStep(5)}
        >
            <div className="space-y-6">
                {selectedRisks.map(riskId => {
                    const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
                    const costs = strategyCosts[riskId];

                    return (
                        <AdaptiveCard key={riskId}>
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <h3 className="font-bold text-gray-900">{risk?.text}</h3>
                                    <p className="text-xs text-gray-500">ID: {riskId}</p>
                                </div>
                                {!costs && (
                                    <button
                                        onClick={() => handleSuggestStrategies(riskId)}
                                        disabled={isLoading}
                                        className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded hover:bg-purple-100 text-sm font-medium flex items-center transition-colors"
                                    >
                                        {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-lightbulb mr-2"></i>}
                                        AI 建議策略
                                    </button>
                                )}
                            </div>

                            {costs && (
                                <div className="space-y-3 animate-fade-in">
                                    {costs.map((cost, idx) => (
                                        <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-purple-200 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <div className="flex items-center">
                                                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full mr-2">
                                                            {cost.strategyType}
                                                        </span>
                                                        <h4 className="font-bold text-gray-800">{cost.strategyName}</h4>
                                                    </div>
                                                    <p className="text-sm text-gray-600 mt-1">{cost.expectedBenefit}</p>
                                                </div>
                                                <button
                                                    onClick={() => setEditingStrategy({ riskId, cost })}
                                                    className="text-gray-400 hover:text-purple-600 transition-colors"
                                                >
                                                    <i className="fa-solid fa-pen"></i>
                                                </button>
                                            </div>
                                            <div className="grid grid-cols-3 gap-4 text-sm bg-gray-50 p-3 rounded">
                                                <div>
                                                    <span className="block text-xs text-gray-500">一次性成本</span>
                                                    <span className="font-medium">{cost.oneTimeCost} 萬</span>
                                                </div>
                                                <div>
                                                    <span className="block text-xs text-gray-500">年度成本</span>
                                                    <span className="font-medium">{cost.annualCost} 萬</span>
                                                </div>
                                                <div>
                                                    <span className="block text-xs text-gray-500">實施期</span>
                                                    <span className="font-medium">{cost.implementationPeriod} 月</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </AdaptiveCard>
                    );
                })}
            </div>

            {/* Strategy Editor Modal */}
            {editingStrategy && (
                <StrategyEditor
                    onCancel={() => setEditingStrategy(null)}
                    initialData={editingStrategy.cost}
                    onSave={(newCost) => {
                        setStrategyCosts(prev => ({
                            ...prev,
                            [editingStrategy.riskId]: prev[editingStrategy.riskId].map(s =>
                                s.strategyName === editingStrategy.cost.strategyName ? newCost : s
                            )
                        }));
                        setEditingStrategy(null);
                    }}
                    onValidate={async (data) => {
                        const risk = tcfdData?.significantItems.find((i: any) => i.id === editingStrategy.riskId);
                        return await ifrsS2AgentService.strategyCostAgent.validateStrategy(
                            data,
                            risk?.text || '',
                            tcfdData?.profile?.industry || ''
                        );
                    }}
                />
            )}
        </StepWrapper>
    );
};
