import React, { useCallback } from 'react';
import { useIFRSS2, ifrsS2AgentService } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { ContextualHelpButton } from '../../TCFD/ContextualHelpButton';

// ... (rest of imports)

// ... inside component ...
export const Step2_AssetData: React.FC = () => {
    const {
        tcfdData,
        selectedRisks,
        assetFinancialData,
        setAssetFinancialData,
        setCurrentStep,
        isLoading,
        setIsLoading
    } = useIFRSS2();

    const getUniqueAssets = useCallback(() => {
        if (!tcfdData?.riskAssetMappings) return [];
        const assets = new Set<string>();

        const relevantMappings = tcfdData.riskAssetMappings.filter((m: any) =>
            selectedRisks.includes(m.riskId)
        );

        relevantMappings.forEach((m: any) => {
            if (m.mapping) {
                m.mapping.facilities?.forEach((a: string) => assets.add(`${a}|Facility`));
                m.mapping.productLines?.forEach((a: string) => assets.add(`${a}|Product`));
                m.mapping.suppliers?.forEach((a: string) => assets.add(`${a}|Supplier`));
            }
        });

        return Array.from(assets).map(a => {
            const [name, type] = a.split('|');
            return { name, type };
        });
    }, [tcfdData, selectedRisks]);

    const handleAnalyzeRequirements = async (assetName: string, assetType: string) => {
        setIsLoading(true);
        try {
            const affectedRisks = tcfdData.riskAssetMappings
                ?.filter((m: any) => {
                    const mapping = m.mapping;
                    return (
                        mapping.productLines.includes(assetName) ||
                        mapping.facilities.includes(assetName) ||
                        mapping.suppliers.includes(assetName)
                    ) && selectedRisks.includes(m.riskId);
                })
                .map((m: any) => {
                    const risk = tcfdData.significantItems.find((i: any) => i.id === m.riskId);
                    return risk ? risk.text : m.riskId;
                }) || [];

            const result = await ifrsS2AgentService.financialImpactAgent.analyzeFinancialDataRequirements(
                assetName,
                assetType,
                tcfdData.profile?.industry || 'Unknown',
                affectedRisks
            );

            setAssetFinancialData(prev => ({
                ...prev,
                [assetName]: {
                    ...prev[assetName],
                    assetName,
                    assetType: assetType as any,
                    requirements: result.requiredFields,
                    rationale: result.rationale,
                    dynamicData: {}
                }
            }));
        } catch (e) {
            console.error('Failed to analyze requirements', e);
            alert('AI 分析失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <StepWrapper
            title="資產財務數據收集"
            description="AI 將根據您選擇的風險，自動分析每個資產需要收集的關鍵財務數據。"
            currentStep={2}
            totalSteps={7}
            onPrev={() => setCurrentStep(1)}
            onNext={() => setCurrentStep(3)}
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {getUniqueAssets().map((asset) => {
                    const assetData = assetFinancialData[asset.name];
                    const hasRequirements = assetData?.requirements && assetData.requirements.length > 0;

                    return (
                        <AdaptiveCard key={`${asset.type}-${asset.name}`} className="hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${asset.type === 'Facility' ? 'bg-blue-100 text-blue-600' :
                                        asset.type === 'Product' ? 'bg-green-100 text-green-600' :
                                            'bg-orange-100 text-orange-600'
                                        }`}>
                                        <i className={`fa-solid ${asset.type === 'Facility' ? 'fa-industry' :
                                            asset.type === 'Product' ? 'fa-box' : 'fa-truck'
                                            }`}></i>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{asset.name}</h3>
                                        <span className="text-xs text-gray-500 uppercase">{asset.type}</span>
                                    </div>
                                </div>
                                {!hasRequirements && (
                                    <button
                                        onClick={() => handleAnalyzeRequirements(asset.name, asset.type)}
                                        disabled={isLoading}
                                        className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded hover:bg-purple-100 text-sm font-medium flex items-center transition-colors"
                                    >
                                        {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>}
                                        AI 分析需求
                                    </button>
                                )}
                            </div>

                            {hasRequirements ? (
                                <div className="space-y-4 animate-fade-in">
                                    <div className="bg-purple-50 p-3 rounded text-xs text-purple-800 mb-3 flex justify-between items-start">
                                        <div className="flex-1">
                                            <i className="fa-solid fa-circle-info mr-1"></i>
                                            {assetData.rationale}
                                        </div>
                                        <button
                                            onClick={() => {
                                                const newData: Record<string, number> = {};
                                                assetData.requirements?.forEach(req => {
                                                    if (typeof req.suggestion === 'number') {
                                                        newData[req.key] = req.suggestion;
                                                    } else {
                                                        newData[req.key] = 0;
                                                    }
                                                });
                                                setAssetFinancialData(prev => ({
                                                    ...prev,
                                                    [asset.name]: {
                                                        ...prev[asset.name],
                                                        dynamicData: newData
                                                    }
                                                }));
                                            }}
                                            className="ml-2 px-2 py-1 bg-purple-200 text-purple-800 rounded text-xs font-bold hover:bg-purple-300 whitespace-nowrap transition-colors shadow-sm"
                                        >
                                            <i className="fa-solid fa-bolt mr-1"></i>
                                            一鍵套用
                                        </button>
                                    </div>

                                    {assetData.requirements!.map(req => (
                                        <div key={req.key}>
                                            <div className="flex justify-between mb-1">
                                                <div className="flex items-center">
                                                    <label className="block text-xs font-medium text-gray-700 mr-2">
                                                        {req.label}
                                                    </label>
                                                    <ContextualHelpButton
                                                        step={2}
                                                        field={req.label}
                                                        value={`Description: ${req.description}, Unit: ${req.unit}`}
                                                        label="AI 建議"
                                                        orchestrator={ifrsS2AgentService}
                                                        profile={tcfdData.profile}
                                                    />
                                                    {req.priority === 'High' ? (
                                                        <span className="ml-2 text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded border border-red-200">必要</span>
                                                    ) : (
                                                        <span className="ml-2 text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded border border-gray-200">可選</span>
                                                    )}
                                                </div>
                                                <span className="text-xs text-gray-500">單位: {req.unit}</span>
                                            </div>
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    value={typeof assetData.dynamicData?.[req.key] === 'object' ? '' : assetData.dynamicData?.[req.key] || ''}
                                                    onChange={(e) => setAssetFinancialData(prev => ({
                                                        ...prev,
                                                        [asset.name]: {
                                                            ...prev[asset.name],
                                                            dynamicData: {
                                                                ...prev[asset.name]?.dynamicData,
                                                                [req.key]: Number(e.target.value)
                                                            }
                                                        }
                                                    }))}
                                                    className={`w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors ${req.priority === 'High' && (assetData.dynamicData?.[req.key] === undefined || assetData.dynamicData?.[req.key] === null)
                                                        ? 'border-red-300 bg-red-50/30'
                                                        : 'border-gray-300'
                                                        }`}
                                                    placeholder={`建議值: ${req.suggestion}`}
                                                />
                                            </div>
                                            <p className="text-[10px] text-gray-500 mt-1">{req.description}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <p className="text-sm text-gray-500">點擊上方按鈕，讓 AI 分析此資產所需的財務數據</p>
                                </div>
                            )}
                        </AdaptiveCard>
                    );
                })}
            </div >
        </StepWrapper >
    );
};
