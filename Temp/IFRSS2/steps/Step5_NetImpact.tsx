import React, { useEffect } from 'react';
import { useIFRSS2 } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';

export const Step5_NetImpact: React.FC = () => {
    const {
        tcfdData,
        selectedRisks,
        financialImpacts,
        strategyCosts,
        netImpacts,
        setNetImpacts,
        setCurrentStep
    } = useIFRSS2();

    useEffect(() => {
        calculateNetImpacts();
    }, [financialImpacts, strategyCosts]);

    const calculateNetImpacts = () => {
        const results = selectedRisks.map(riskId => {
            const impact = financialImpacts[riskId];
            const costs = strategyCosts[riskId];

            if (!impact || !costs) return null;

            // Simple calculation logic for demo
            const originalImpact = impact.scenarios.baseline;
            const totalOneTimeCost = costs.reduce((sum, c) => sum + c.oneTimeCost, 0);
            const totalAnnualCost = costs.reduce((sum, c) => sum + c.annualCost, 0);

            // Assume strategies mitigate 50% of risk for now (can be made dynamic)
            const mitigationRate = 0.5;
            const netImpact = originalImpact * (1 - mitigationRate);
            const avoidedLoss = originalImpact - netImpact;
            const roi = (avoidedLoss - (totalOneTimeCost + totalAnnualCost * 5)) / (totalOneTimeCost + totalAnnualCost * 5) * 100;

            return {
                riskId,
                originalImpact,
                mitigatedImpact: netImpact,
                netImpact, // Same as mitigated for now
                costBenefitRatio: roi,
                roi
            };
        }).filter(Boolean) as any[];

        setNetImpacts(results);
    };

    return (
        <StepWrapper
            title="淨影響計算"
            description="計算策略實施前後的淨財務影響，並進行 ROI 分析。"
            currentStep={5}
            totalSteps={7}
            onPrev={() => setCurrentStep(4)}
            onNext={() => setCurrentStep(6)}
        >
            <div className="space-y-6">
                {netImpacts.map((item) => {
                    const risk = tcfdData.significantItems.find((i: any) => i.id === item.riskId);

                    return (
                        <AdaptiveCard key={item.riskId}>
                            <h3 className="font-bold text-gray-900 mb-4">{risk?.text}</h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 mb-1">原始財務影響</p>
                                    <p className="text-xl font-bold text-gray-900">{Math.round(item.originalImpact)} 萬</p>
                                </div>
                                <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                                    <p className="text-xs text-purple-600 mb-1">策略後淨影響</p>
                                    <p className="text-xl font-bold text-purple-700">{Math.round(item.netImpact)} 萬</p>
                                    <span className="text-xs text-purple-500">
                                        <i className="fa-solid fa-arrow-down mr-1"></i>
                                        降低 {Math.round((1 - item.netImpact / item.originalImpact) * 100)}%
                                    </span>
                                </div>
                                <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                    <p className="text-xs text-green-600 mb-1">投資回報率 (ROI)</p>
                                    <p className={`text-xl font-bold ${item.roi >= 0 ? 'text-green-700' : 'text-red-600'}`}>
                                        {item.roi.toFixed(1)}%
                                    </p>
                                </div>
                            </div>

                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden flex">
                                <div
                                    className="h-full bg-purple-600"
                                    style={{ width: `${(item.netImpact / item.originalImpact) * 100}%` }}
                                    title="剩餘風險"
                                ></div>
                                <div
                                    className="h-full bg-green-400"
                                    style={{ width: `${(1 - item.netImpact / item.originalImpact) * 100}%` }}
                                    title="已減緩"
                                ></div>
                            </div>
                            <div className="flex justify-between text-xs text-gray-500 mt-2">
                                <span>剩餘風險</span>
                                <span>已減緩</span>
                            </div>
                        </AdaptiveCard>
                    );
                })}

                {netImpacts.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        需先完成 Step 3 (影響量化) 與 Step 4 (策略成本) 才能計算淨影響。
                    </div>
                )}
            </div>
        </StepWrapper>
    );
};
