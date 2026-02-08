import React, { useState, useEffect } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import { SuggestionCard, GenerationProgress } from '../../shared';
import tcfdService from '../../../services/TCFDService';

export const RiskIdentificationStep: React.FC = () => {
    const { projectContext, riskLibrary, saveAgentOutput } = useTCFD();
    const [generationStep, setGenerationStep] = useState<'idle' | 'retrieving' | 'generating' | 'indexing' | 'complete'>('idle');
    const [risks, setRisks] = useState<any[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const categories = [
        { id: 'all', label: '全部', count: 0 },
        { id: 'transition-policy', label: '轉型-政策', count: 0 },
        { id: 'transition-tech', label: '轉型-技術', count: 0 },
        { id: 'transition-market', label: '轉型-市場', count: 0 },
        { id: 'transition-reputation', label: '轉型-聲譽', count: 0 },
        { id: 'physical-acute', label: '實體-急性', count: 0 },
        { id: 'physical-chronic', label: '實體-慢性', count: 0 },
        { id: 'opportunity', label: '機會', count: 0 },
    ];

    useEffect(() => {
        if (!riskLibrary && projectContext) {
            // Don't auto-generate on mount if we want to show the button first, 
            // or if we do, we should trigger the flow. 
            // For this demo, let's keep manual trigger or check if we should auto-start.
            // If riskLibrary is empty, we show the button.
        } else if (riskLibrary) {
            // Load existing data
            transformAndSetRisks(riskLibrary);
        }
    }, [projectContext, riskLibrary]);

    const transformAndSetRisks = (result: any) => {
        const risks = result.insight_payload.risks.map((r: any) => ({
            id: r.id,
            category: r.category,
            title: r.title,
            tags: [
                { label: r.timeHorizon, color: 'blue' as const },
                { label: r.valueChainStage, color: 'gray' as const }
            ],
            description: r.description,
            aiReasoning: 'AI 識別之潛在風險'
        }));

        const opportunities = result.insight_payload.opportunities.map((o: any) => ({
            id: o.id,
            category: 'opportunity',
            title: o.title,
            tags: [
                { label: 'Opportunity', color: 'green' as const }
            ],
            description: o.description,
            aiReasoning: 'AI 識別之潛在機會'
        }));

        setRisks([...risks, ...opportunities]);
    };

    const generateRiskLibrary = async () => {
        if (!projectContext?.projectId) return;

        try {
            // Step 1: Retrieving
            setGenerationStep('retrieving');
            await new Promise(resolve => setTimeout(resolve, 1500)); // Mock delay

            // Step 2: Generating
            setGenerationStep('generating');
            const result = await tcfdService.generateRiskLibrary(projectContext.projectId);

            // Step 3: Indexing
            setGenerationStep('indexing');
            await new Promise(resolve => setTimeout(resolve, 1000)); // Mock delay

            saveAgentOutput('riskLibrary', result);
            transformAndSetRisks(result);

            setGenerationStep('complete');

        } catch (error) {
            console.error('Failed to generate risk library:', error);
            setGenerationStep('idle');
        }
    };

    const filteredRisks =
        selectedCategory === 'all'
            ? risks
            : risks.filter((r) => r.category === selectedCategory);

    return (
        <div className="risk-identification-step space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">風險識別</h2>
                    <p className="text-gray-600">
                        AI 將根據貴公司的產業與地區，生成客製化的氣候風險與機會清單。
                    </p>
                </div>
                {/* Context Badge */}
                {risks.length > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm border border-green-200">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>已參考：治理結構 (Governance)</span>
                    </div>
                )}
            </div>

            {/* Category Filter */}
            {risks.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`
                px-4 py-2 text-sm font-medium rounded-md transition-colors
                ${selectedCategory === cat.id
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                }
              `}
                        >
                            {cat.label}
                            {cat.count > 0 && (
                                <span className="ml-2 text-xs opacity-75">({cat.count})</span>
                            )}
                        </button>
                    ))}
                </div>
            )}

            {/* Generate Button */}
            {risks.length === 0 && generationStep === 'idle' && (
                <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                    <button
                        onClick={generateRiskLibrary}
                        className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                        生成風險清單
                    </button>
                </div>
            )}

            {/* Progress Visualization */}
            {generationStep !== 'idle' && generationStep !== 'complete' && (
                <GenerationProgress currentStep={generationStep} />
            )}

            {/* Risk Cards */}
            {filteredRisks.length > 0 && (
                <div className="space-y-4">
                    {filteredRisks.map((risk) => (
                        <SuggestionCard
                            key={risk.id}
                            title={risk.title}
                            tags={risk.tags}
                            description={risk.description}
                            aiReasoning={risk.aiReasoning}
                            onAccept={async () => {
                                console.log('Accept', risk);
                                if (projectContext?.projectId) {
                                    try {
                                        await tcfdService.recordDecision({
                                            projectId: projectContext.projectId,
                                            module: 'tcfd',
                                            step: 'risk_identification',
                                            decisionType: 'accept_risk',
                                            content: {
                                                riskId: risk.id,
                                                riskTitle: risk.title,
                                                category: risk.category,
                                                aiReasoning: risk.aiReasoning
                                            }
                                        });
                                        console.log('Decision logged: accept_risk');
                                    } catch (err) {
                                        console.error('Failed to log decision', err);
                                    }
                                }
                            }}
                            onEdit={() => console.log('Edit', risk)}
                            onDelete={async () => {
                                setRisks((prev) => prev.filter((r) => r.id !== risk.id));
                                if (projectContext?.projectId) {
                                    try {
                                        await tcfdService.recordDecision({
                                            projectId: projectContext.projectId,
                                            module: 'tcfd',
                                            step: 'risk_identification',
                                            decisionType: 'reject_risk',
                                            content: {
                                                riskId: risk.id,
                                                riskTitle: risk.title,
                                                category: risk.category,
                                                aiReasoning: risk.aiReasoning
                                            }
                                        });
                                        console.log('Decision logged: reject_risk');
                                    } catch (err) {
                                        console.error('Failed to log decision', err);
                                    }
                                }
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Teaching Block */}
            <div className="bg-purple-50 border border-purple-200 rounded-md p-4">
                <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <div>
                        <p className="text-sm font-medium text-purple-900 mb-1">💡 實體 vs. 轉型風險</p>
                        <p className="text-sm text-purple-700">
                            <strong>實體風險</strong>：氣候變遷直接造成的物理影響（颱風、洪水、高溫）。<br />
                            <strong>轉型風險</strong>：低碳轉型過程中的政策、技術、市場變化（碳稅、綠能要求）。<br />
                            兩者都需要納入策略規劃。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
