import React, { useState } from 'react';
import { useIFRSS2, ifrsS2AgentService } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { FinancialImpactEditor } from '../../FinancialImpactEditor';

export const Step3_FinancialImpact: React.FC = () => {
    const {
        tcfdData,
        selectedRisks,
        assetFinancialData,
        financialImpacts,
        setFinancialImpacts,
        setCurrentStep,
        isLoading,
        setIsLoading
    } = useIFRSS2();

    const [editingImpact, setEditingImpact] = useState<{ riskId: string; data: any } | null>(null);

    const handleCalculateImpact = async (riskId: string) => {
        const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
        const mapping = tcfdData.riskAssetMappings?.find((m: any) => m.riskId === riskId);

        if (!risk || !mapping) return;

        const aggregatedDynamicData: Record<string, number> = {};
        let assetCount = 0;

        const aggregateFromAssets = (assetNames: string[]) => {
            assetNames.forEach(name => {
                const data = assetFinancialData[name];
                if (data && data.dynamicData) {
                    assetCount++;
                    Object.entries(data.dynamicData).forEach(([key, value]) => {
                        if (typeof value === 'number') {
                            aggregatedDynamicData[key] = (aggregatedDynamicData[key] || 0) + value;
                        }
                    });
                }
            });
        };

        if (mapping.mapping) {
            aggregateFromAssets(mapping.mapping.facilities || []);
            aggregateFromAssets(mapping.mapping.productLines || []);
            aggregateFromAssets(mapping.mapping.suppliers || []);
        }

        setIsLoading(true);
        try {
            const result = await ifrsS2AgentService.financialImpactAgent.calculateImpact(
                risk.text,
                {
                    assetName: `Aggregated (${assetCount} assets)`,
                    assetType: 'Mixed' as any,
                    dynamicData: aggregatedDynamicData
                },
                tcfdData.profile?.industry || 'Unknown'
            );

            setFinancialImpacts(prev => ({
                ...prev,
                [riskId]: result
            }));
        } catch (e) {
            console.error('Failed to calculate impact', e);
            alert('AI 計算失敗，請檢查數據是否完整');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <StepWrapper
            title="風險財務影響量化"
            description="AI 自動計算每個風險對資產的潛在財務衝擊（策略實施前），並提供三種情境分析。"
            currentStep={3}
            totalSteps={7}
            onPrev={() => setCurrentStep(2)}
            onNext={() => setCurrentStep(4)}
        >
            <div className="space-y-6">
                {selectedRisks.map(riskId => {
                    const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
                    const impact = financialImpacts[riskId];

                    return (
                        <AdaptiveCard key={riskId} className="overflow-hidden">
                            <div className="bg-gray-50 -mx-6 -mt-6 px-6 py-4 border-b border-gray-200 flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="font-bold text-gray-900">{risk?.text}</h3>
                                    <p className="text-xs text-gray-500 mt-1">ID: {riskId}</p>
                                </div>
                                <button
                                    onClick={() => handleCalculateImpact(riskId)}
                                    disabled={isLoading}
                                    className="px-4 py-2 bg-white border border-purple-200 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium flex items-center shadow-sm"
                                >
                                    {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-calculator mr-2"></i>}
                                    AI 計算影響
                                </button>
                            </div>

                            {impact && (
                                <div className="animate-fade-in">
                                    {/* Scenarios */}
                                    <div className="grid grid-cols-3 gap-4 mb-6">
                                        <div className="p-3 bg-green-50 rounded-lg text-center">
                                            <p className="text-xs text-green-600 font-semibold mb-1">樂觀情境</p>
                                            <p className="text-lg font-bold text-green-700">{impact.scenarios.optimistic} 萬</p>
                                        </div>
                                        <div className="p-3 bg-blue-50 rounded-lg text-center border-2 border-blue-200">
                                            <p className="text-xs text-blue-600 font-semibold mb-1">基準情境</p>
                                            <p className="text-lg font-bold text-blue-700">{impact.scenarios.baseline} 萬</p>
                                        </div>
                                        <div className="p-3 bg-red-50 rounded-lg text-center">
                                            <p className="text-xs text-red-600 font-semibold mb-1">悲觀情境</p>
                                            <p className="text-lg font-bold text-red-700">{impact.scenarios.pessimistic} 萬</p>
                                        </div>
                                    </div>

                                    {/* Detailed Impact */}
                                    <div className="mb-6">
                                        <h4 className="text-sm font-bold text-gray-700 mb-3">分期財務影響（基準）</h4>
                                        <div className="grid grid-cols-4 gap-4 text-sm">
                                            <div>
                                                <span className="block text-gray-500 text-xs">當期 (2024)</span>
                                                <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.current)} 萬</span>
                                            </div>
                                            <div>
                                                <span className="block text-gray-500 text-xs">短期 (2025)</span>
                                                <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.short)} 萬</span>
                                            </div>
                                            <div>
                                                <span className="block text-gray-500 text-xs">中期 (2030)</span>
                                                <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.medium)} 萬/年</span>
                                            </div>
                                            <div>
                                                <span className="block text-gray-500 text-xs">長期 (2050)</span>
                                                <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.long)} 萬/年</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Calculation Logic */}
                                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4 shadow-sm">
                                        <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex justify-between items-center">
                                            <h4 className="text-base font-bold text-gray-800">
                                                <i className="fa-solid fa-calculator mr-2 text-purple-600"></i>
                                                計算邏輯與假設
                                            </h4>
                                            <button
                                                onClick={() => setEditingImpact({ riskId, data: impact })}
                                                className="text-sm text-purple-600 hover:text-purple-800 font-medium flex items-center px-3 py-1 rounded-md hover:bg-purple-50 transition-colors"
                                            >
                                                <i className="fa-solid fa-pen mr-1"></i> 編輯與驗證
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <div className="mb-4">
                                                <h5 className="text-sm font-bold text-gray-700 mb-2">估算邏輯說明</h5>
                                                <p className="text-sm text-gray-600 leading-relaxed">{impact.rationale}</p>
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-bold text-gray-700 mb-2">關鍵假設</h5>
                                                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                                    {impact.assumptions.map((assumption: string, idx: number) => (
                                                        <li key={idx}>{assumption}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </AdaptiveCard>
                    );
                })}
            </div>

            {/* Editor Modal */}
            {editingImpact && (
                <FinancialImpactEditor
                    onCancel={() => setEditingImpact(null)}
                    initialData={editingImpact.data}
                    onSave={(newData) => {
                        setFinancialImpacts(prev => ({
                            ...prev,
                            [editingImpact.riskId]: newData
                        }));
                        setEditingImpact(null);
                    }}
                    onValidate={async (data) => {
                        const risk = tcfdData?.significantItems.find((i: any) => i.id === editingImpact.riskId);
                        return await ifrsS2AgentService.financialImpactAgent.validateFinancialAdjustments(
                            editingImpact.data,
                            data,
                            risk?.text || ''
                        );
                    }}
                />
            )}
        </StepWrapper>
    );
};
