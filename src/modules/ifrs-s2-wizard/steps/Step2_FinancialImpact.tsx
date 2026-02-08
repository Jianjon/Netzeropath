import React, { useState } from 'react';
import { useS2, FinancialImpact } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { Calculator, Sparkles, RefreshCw, Plus, Trash2 } from 'lucide-react';

const IMPACT_TYPES = [
    { id: 'revenue_loss', name: '營收損失', color: 'text-red-600' },
    { id: 'cost_increase', name: '成本增加', color: 'text-orange-600' },
    { id: 'asset_impairment', name: '資產減損', color: 'text-purple-600' },
];

const TIME_HORIZONS = [
    { id: 'short', name: '短期 (1-3年)' },
    { id: 'medium', name: '中期 (3-5年)' },
    { id: 'long', name: '長期 (5-10年)' },
];

const Step2_FinancialImpact: React.FC = () => {
    const { data, addFinancialImpact, removeFinancialImpact, addUnknownItem } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isCalculating, setIsCalculating] = useState(false);
    const [selectedScenario, setSelectedScenario] = useState<'lowCarbon' | 'highCarbon'>('lowCarbon');

    const allRisks = [...data.importedTCFD.transitionRisks, ...data.importedTCFD.physicalRisks];

    const { financialImpact } = useAgents();

    const handleAICalculate = async () => {
        setIsCalculating(true);
        addAssistantMessage(
            `正在啟動 **IFRS S2 財務影響精算師**... \n` +
            `將針對 ${allRisks.length} 項風險進行 ${selectedScenario === 'lowCarbon' ? '1.5°C' : '>2.7°C'} 情境模擬。`,
            { stepId: state.currentStep }
        );

        const newImpacts: FinancialImpact[] = [];
        const { annualRevenue, ebitda } = data.companyFinancials;

        try {
            // Process risks sequentially to avoid rate limits and better UX updating
            for (const risk of allRisks) {
                const exposedAssets = data.assets.filter(a => a.exposedRiskIds.includes(risk.id));
                const totalExposedValue = exposedAssets.reduce((sum, a) => sum + a.bookValue, 0);

                // Only calculate if there are exposed assets or if it's a general risk
                // For this MVP, we focus on risks with asset exposure to be precise
                if (totalExposedValue > 0) {
                    const result = await financialImpact.calculateImpact({
                        riskId: risk.id,
                        riskDescription: risk.description || risk.name, // Fallback if description missing
                        affectedAssets: exposedAssets.map(a => ({
                            name: a.assetName,
                            value: a.bookValue,
                            currency: 'TWD'
                        })),
                        scenario: selectedScenario === 'lowCarbon' ? '1.5°C' : '>2°C'
                    });

                    // Parse Agent Result
                    // The agent returns a string like "-5%" or "-$1M". We need to parse this for the chart.
                    // For safety, we will also use the deterministic logic as a fallback boundary or multiplier if needed,
                    // but here we trust the Agent's "Amount" if it can he parsed.

                    // Simple parsing logic for MVP:
                    let calculatedImpact = 0;
                    const amountStr = result.financialImpact.amount.replace(/,/g, '');
                    if (amountStr.includes('%')) {
                        const percent = parseFloat(amountStr) / 100;
                        if (!isNaN(percent)) {
                            // Apply to Revenue or Asset Value based on type? 
                            // Agent context implies impact on the asset/operation.
                            // Let's assume % of Asset Value for straightforwardness unless specified.
                            calculatedImpact = Math.round(totalExposedValue * Math.abs(percent));
                        }
                    } else {
                        // Assume absolute number parsing
                        const num = parseFloat(amountStr.replace(/[^0-9.-]/g, ''));
                        if (!isNaN(num)) {
                            calculatedImpact = Math.round(Math.abs(num));
                        }
                    }

                    // Fallback to deterministic if Agent returns 0 or fails to parse (Safety net)
                    if (calculatedImpact === 0) {
                        const probFactor = (Number(risk.likelihood) || 2) / 5;
                        const severityFactor = (Number(risk.impact) || 2) / 5;
                        calculatedImpact = Math.round(totalExposedValue * probFactor * severityFactor * 0.2);
                    }

                    newImpacts.push({
                        id: `impact-${Date.now()}-${risk.id}`,
                        riskId: risk.id,
                        riskName: risk.name,
                        impactType: result.financialImpact.type === 'revenue' ? 'revenue_loss' :
                            result.financialImpact.type === 'cost' ? 'cost_increase' : 'asset_impairment',
                        annualImpact: calculatedImpact,
                        cumulativeImpact: calculatedImpact * (result.financialImpact.timeHorizon === 'long' ? 10 : result.financialImpact.timeHorizon === 'medium' ? 5 : 3),
                        timeHorizon: result.financialImpact.timeHorizon,
                        scenarioType: selectedScenario,
                        assumptions: `情境: ${selectedScenario === 'lowCarbon' ? '1.5°C' : '>2.7°C'} | 準則: ${result.accountingReference.standard}`,
                    });
                }
            }

            newImpacts.forEach(i => addFinancialImpact(i));

            const totalImpact = newImpacts.reduce((s, i) => s + i.annualImpact, 0);
            const revenueRisk = annualRevenue > 0 ? (totalImpact / annualRevenue) * 100 : 0;
            const ebitdaImpact = ebitda > 0 ? (totalImpact / ebitda) * 100 : 0;

            addAssistantMessage(
                `財務影響精算完成。\n\n` +
                `**IFRS S2 財務體質分析**：\n` +
                `- 年度財務衝擊: $${totalImpact.toLocaleString()}\n` +
                `- 營收曝險 (Revenue at Risk): ${revenueRisk.toFixed(1)}%\n` +
                `- 潛在獲利衝擊 (EBITDA Impact): ${ebitdaImpact.toFixed(1)}%\n\n` +
                `會計準則註記：多數風險涉及 ${newImpacts[0]?.assumptions.split('|')[1] || 'IAS 36 資產減損'}。`,
                { stepId: state.currentStep, agentName: 'FinancialImpactAgent' }
            );

        } catch (error) {
            console.error(error);
            addAssistantMessage("財務計算發生錯誤，請稍後再試。", { stepId: state.currentStep });
        } finally {
            setIsCalculating(false);
        }
    };

    const filteredImpacts = data.financialImpacts.filter(i => i.scenarioType === selectedScenario);
    const totalAnnualImpact = filteredImpacts.reduce((sum, i) => sum + i.annualImpact, 0);

    return (
        <div className="step-2-financial-impact space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">財務影響量化</h2>
                <p className="text-slate-600">
                    計算每項氣候風險對資產的財務衝擊。
                </p>
            </div>

            {/* Scenario Toggle */}
            <div className="flex gap-4">
                <button
                    onClick={() => setSelectedScenario('lowCarbon')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${selectedScenario === 'lowCarbon'
                        ? 'border-green-500 bg-green-50'
                        : 'border-slate-200'
                        }`}
                >
                    <p className="font-semibold text-slate-800">1.5°C 低碳情境</p>
                    <p className="text-sm text-slate-500">轉型成本較高</p>
                </button>
                <button
                    onClick={() => setSelectedScenario('highCarbon')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${selectedScenario === 'highCarbon'
                        ? 'border-red-500 bg-red-50'
                        : 'border-slate-200'
                        }`}
                >
                    <p className="font-semibold text-slate-800">{'>'}2.7°C 高碳情境</p>
                    <p className="text-sm text-slate-500">實體風險較高</p>
                </button>
            </div>

            {/* AI Calculate */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Calculator className="w-5 h-5 text-yellow-600" />
                            <h3 className="font-semibold text-yellow-900">AI 財務影響計算</h3>
                        </div>
                        <p className="text-sm text-yellow-700">
                            根據資產暴露與風險評分，自動計算財務衝擊。
                        </p>
                    </div>
                    <button
                        onClick={handleAICalculate}
                        disabled={isCalculating || data.assets.length === 0}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isCalculating
                                ? 'bg-yellow-200 text-yellow-700 cursor-wait'
                                : 'bg-yellow-600 text-white hover:bg-yellow-700'
                            }
                        `}
                    >
                        {isCalculating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                計算中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 計算
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Impact Summary */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-800">
                        {selectedScenario === 'lowCarbon' ? '1.5°C' : '>2.7°C'} 情境影響
                    </h3>
                    <span className="text-lg font-bold text-red-600">
                        年度總影響: ${totalAnnualImpact.toLocaleString()}
                    </span>
                </div>

                {filteredImpacts.length > 0 ? (
                    <div className="space-y-3">
                        {filteredImpacts.map((impact) => (
                            <div key={impact.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-slate-800">{impact.riskName}</span>
                                        <span className={`text-xs px-2 py-0.5 rounded ${IMPACT_TYPES.find(t => t.id === impact.impactType)?.color
                                            } bg-opacity-10`}>
                                            {IMPACT_TYPES.find(t => t.id === impact.impactType)?.name}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500">{impact.assumptions}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-600">${impact.annualImpact.toLocaleString()}/年</p>
                                    <p className="text-xs text-slate-500">
                                        累積: ${impact.cumulativeImpact.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-slate-500 py-4">尚無財務影響計算</p>
                )}
            </div>

            {/* Warning if no assets */}
            {data.assets.length === 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm text-amber-700">
                        ⚠️ 尚未設定資產財務數據。請先回到上一步新增資產。
                    </p>
                </div>
            )}
        </div>
    );
};

export default Step2_FinancialImpact;
