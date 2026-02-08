import React from 'react';
import { useTCFD } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { Grid3X3, Sliders } from 'lucide-react';

const Step3_Materiality: React.FC = () => {
    const { data, updateRiskThreshold, addUnknownItem } = useTCFD();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();

    const allRisks = [...data.transitionRisks, ...data.physicalRisks];

    const getHighPriorityRisks = () => {
        return allRisks.filter(
            r => r.likelihood >= data.riskThreshold.likelihood && r.impact >= data.riskThreshold.impact
        );
    };

    const getHighPriorityOpportunities = () => {
        return data.opportunities.filter(
            o => o.likelihood >= data.opportunityThreshold.likelihood && o.impact >= data.opportunityThreshold.impact
        );
    };

    const handleUnknown = () => {
        addUnknownItem({
            field: '重大性評估',
            stepId: state.currentStep,
            stepName: '重大性評估',
        });
        addAssistantMessage(
            `您標記了「重大性評估」為不確定。\n\n重大性評估決定哪些風險需要優先揭露。TCFD 建議聚焦於高可能性且高影響度的風險。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    return (
        <div className="step-3-materiality space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">重大性評估</h2>
                <p className="text-slate-600">
                    透過風險矩陣評估並篩選高優先級的氣候風險與機會。
                </p>
            </div>

            {/* Threshold Controls */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Sliders className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">重大性閾值設定</h3>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            風險閾值 - 可能性 (目前: {data.riskThreshold.likelihood})
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            step="0.5"
                            value={data.riskThreshold.likelihood}
                            onChange={(e) => updateRiskThreshold({ ...data.riskThreshold, likelihood: parseFloat(e.target.value) })}
                            className="w-full accent-orange-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            風險閾值 - 影響度 (目前: {data.riskThreshold.impact})
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            step="0.5"
                            value={data.riskThreshold.impact}
                            onChange={(e) => updateRiskThreshold({ ...data.riskThreshold, impact: parseFloat(e.target.value) })}
                            className="w-full accent-orange-500"
                        />
                    </div>
                </div>
            </div>

            {/* Risk Matrix Visual */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Grid3X3 className="w-5 h-5 text-orange-600" />
                    <h3 className="font-semibold">風險矩陣</h3>
                    <span className="ml-auto text-sm text-slate-500">
                        高優先級風險：{getHighPriorityRisks().length} 項
                    </span>
                </div>

                {/* Simple Matrix Grid */}
                <div className="relative w-full h-64 bg-gradient-to-tr from-green-50 via-yellow-50 to-red-50 rounded-lg border border-slate-200">
                    {/* Axis Labels */}
                    <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-slate-500">
                        影響度 →
                    </div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 text-xs text-slate-500">
                        可能性 →
                    </div>

                    {/* Threshold Lines */}
                    <div
                        className="absolute border-l-2 border-dashed border-orange-400 h-full"
                        style={{ left: `${(data.riskThreshold.likelihood / 5) * 100}%` }}
                    />
                    <div
                        className="absolute border-t-2 border-dashed border-orange-400 w-full"
                        style={{ bottom: `${(data.riskThreshold.impact / 5) * 100}%` }}
                    />

                    {/* Risk Points */}
                    {allRisks.map((risk) => (
                        <div
                            key={risk.id}
                            className={`
                                absolute w-4 h-4 rounded-full cursor-pointer
                                transform -translate-x-1/2 -translate-y-1/2
                                ${risk.likelihood >= data.riskThreshold.likelihood && risk.impact >= data.riskThreshold.impact
                                    ? 'bg-red-500 ring-2 ring-red-200'
                                    : 'bg-orange-400'
                                }
                            `}
                            style={{
                                left: `${(risk.likelihood / 5) * 100}%`,
                                bottom: `${(risk.impact / 5) * 100}%`,
                            }}
                            title={risk.name}
                        />
                    ))}

                    {/* High Priority Zone Label */}
                    <div className="absolute top-2 right-2 text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                        高優先級區域
                    </div>
                </div>
            </div>

            {/* High Priority List */}
            <div className="bg-orange-50 rounded-xl border border-orange-200 p-6">
                <h3 className="font-semibold text-orange-900 mb-4">
                    高優先級風險 ({getHighPriorityRisks().length})
                </h3>
                <div className="space-y-2">
                    {getHighPriorityRisks().map((risk) => (
                        <div key={risk.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                            <div>
                                <p className="font-medium text-slate-800">{risk.name}</p>
                                <p className="text-xs text-slate-500">
                                    {risk.type === 'transition' ? '轉型風險' : '實體風險'} | {risk.category}
                                </p>
                            </div>
                            <div className="text-sm text-orange-700">
                                L:{risk.likelihood} × I:{risk.impact}
                            </div>
                        </div>
                    ))}
                    {getHighPriorityRisks().length === 0 && (
                        <p className="text-sm text-orange-700 text-center py-4">
                            目前沒有超過閾值的風險。請調整閾值或新增風險。
                        </p>
                    )}
                </div>
            </div>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                    💡 高優先級風險將在情境分析中進行深入模擬，並納入最終 TCFD 報告揭露。
                </p>
            </div>
        </div>
    );
};

export default Step3_Materiality;
