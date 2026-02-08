import React, { useState } from 'react';
import { useIFRSS2, ifrsS2AgentService } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { ValueChainEditor } from '../../ValueChainEditor';

export const Step6_ValueChain: React.FC = () => {
    const {
        tcfdData,
        selectedRisks,
        valueChainAnalysis,
        setValueChainAnalysis,
        setCurrentStep,
        isLoading,
        setIsLoading
    } = useIFRSS2();

    const [editingValueChain, setEditingValueChain] = useState<{ type: 'upstream' | 'downstream'; index: number; data: any } | null>(null);

    const handleAnalyzeValueChain = async () => {
        setIsLoading(true);
        try {
            const risks = tcfdData.significantItems
                .filter((i: any) => selectedRisks.includes(i.id) && i.type === 'Risk')
                .map((i: any) => i.text);

            const opportunities = tcfdData.significantItems
                .filter((i: any) => selectedRisks.includes(i.id) && i.type === 'Opportunity')
                .map((i: any) => i.text);

            const result = await ifrsS2AgentService.valueChainAgent.analyzeValueChain(
                tcfdData.profile?.industry || 'Unknown',
                risks,
                opportunities
            );

            setValueChainAnalysis(result);
        } catch (e) {
            console.error('Failed to analyze value chain', e);
            alert('AI 分析失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveImpact = (newData: any) => {
        if (!editingValueChain) return;

        setValueChainAnalysis((prev: any) => {
            const key = editingValueChain.type === 'upstream' ? 'upstreamImpacts' : 'downstreamImpacts';
            const newImpacts = [...prev[key]];
            newImpacts[editingValueChain.index] = newData;
            return { ...prev, [key]: newImpacts };
        });
        setEditingValueChain(null);
    };

    const renderImpacts = (impacts: any[], type: 'upstream' | 'downstream') => {
        return (
            <div key={type} className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center">
                    <i className={`fa-solid ${type === 'upstream' ? 'fa-dolly' : 'fa-truck-fast'} mr-2 text-purple-600`}></i>
                    {type === 'upstream' ? '上游價值鏈 (Upstream)' : '下游價值鏈 (Downstream)'}
                </h3>

                {impacts.length > 0 ? (
                    impacts.map((impact: any, idx: number) => (
                        <AdaptiveCard key={idx} className="hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-bold text-gray-900">{impact.stage}</span>
                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${impact.severity === 'High' ? 'bg-red-100 text-red-700' :
                                            impact.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-green-100 text-green-700'
                                            }`}>
                                            {impact.severity}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 font-medium">{impact.impact}</p>
                                    {impact.description && (
                                        <p className="text-xs text-gray-500 mt-1">{impact.description}</p>
                                    )}
                                </div>
                                <button
                                    onClick={() => setEditingValueChain({ data: impact, type, index: idx })}
                                    className="text-gray-400 hover:text-purple-600 transition-colors"
                                >
                                    <i className="fa-solid fa-pen"></i>
                                </button>
                            </div>
                        </AdaptiveCard>
                    ))
                ) : (
                    <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        <p className="text-sm text-gray-500">尚無分析結果</p>
                    </div>
                )}
            </div>
        );
    };

    return (
        <StepWrapper
            title="價值鏈影響分析"
            description="分析上游與下游價值鏈的氣候風險影響，識別供應鏈與市場端的脆弱點。"
            currentStep={6}
            totalSteps={7}
            onPrev={() => setCurrentStep(5)}
            onNext={() => setCurrentStep(7)}
        >
            {!valueChainAnalysis ? (
                <AdaptiveCard className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300">
                    <i className="fa-solid fa-link text-4xl text-gray-400 mb-4"></i>
                    <p className="text-gray-600 mb-6">尚未進行價值鏈分析</p>
                    <button
                        onClick={handleAnalyzeValueChain}
                        disabled={isLoading}
                        className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                    >
                        {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>}
                        AI 分析價值鏈
                    </button>
                </AdaptiveCard>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AdaptiveCard>
                        {renderImpacts(valueChainAnalysis.upstreamImpacts, 'upstream')}
                    </AdaptiveCard>
                    <AdaptiveCard>
                        {renderImpacts(valueChainAnalysis.downstreamImpacts, 'downstream')}
                    </AdaptiveCard>
                </div>
            )}

            {/* Value Chain Editor */}
            {editingValueChain && (
                <ValueChainEditor
                    onCancel={() => setEditingValueChain(null)}
                    initialData={editingValueChain.data}
                    type={editingValueChain.type}
                    onSave={handleSaveImpact}
                    onValidate={async (data) => {
                        // Assuming editingValueChain.type is the 'editingType' needed for validation
                        return await ifrsS2AgentService.valueChainAgent.validateValueChainAdjustments(
                            data,
                            editingValueChain.type,
                            tcfdData?.profile?.industry || ''
                        );
                    }}
                />
            )}
        </StepWrapper>
    );
};
