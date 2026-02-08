import React, { useState } from 'react';
import { useS1, S1Metric } from '../context/S1Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextInput, SmartTextArea } from '../../../components/shared';
import { Target, Sparkles, RefreshCw, Plus } from 'lucide-react';

const Step6_Metrics: React.FC = () => {
    const { data, addMetric, updateMetric, addUnknownItem } = useS1();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newMetrics: S1Metric[] = [];

        data.risks.filter(r => r.isMaterial).forEach(risk => {
            if (risk.name.includes('隱私') || risk.name.includes('數據')) {
                newMetrics.push({
                    id: `m-${Date.now()}-1`,
                    name: '重大資安事件發生次數',
                    category: '資安管理',
                    unit: '次/年',
                    value: null,
                    target: '0 次',
                    baseline: '2023: 0 次'
                });
            } else if (risk.name.includes('人才')) {
                newMetrics.push({
                    id: `m-${Date.now()}-2`,
                    name: '關鍵職位留任率',
                    category: '人力資本',
                    unit: '%',
                    value: null,
                    target: '> 90%',
                    baseline: '2023: 88%'
                });
            }
        });

        newMetrics.forEach(m => addMetric(m));
        setIsGenerating(false);

        addAssistantMessage(
            `已為重大風險生成 ${newMetrics.length} 個建議指標 (KPIs)。\n\n這些指標應包含歷史數據、當前表現與未來目標，以展示管理成效。`,
            { stepId: state.currentStep, agentName: 'S1MetricsAgent' }
        );
    };

    return (
        <div className="step-6-metrics space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">指標與目標 (Metrics & Targets)</h2>
                <p className="text-slate-600">
                    設定與重大永續風險相關的關鍵績效指標與具體目標。
                </p>
            </div>

            {/* AI Generate */}
            {data.metrics.length === 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
                    <Target className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white
                            ${isGenerating ? 'bg-indigo-300 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'}
                        `}
                    >
                        {isGenerating ? '生成中...' : 'AI 建議指標'}
                    </button>
                </div>
            )}

            {/* Metrics List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.metrics.map((metric) => (
                    <div key={metric.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800">{metric.name}</h3>
                                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                    {metric.category}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <SmartTextInput
                                label="基準年表現 (Baseline)"
                                value={metric.baseline}
                                onChange={(val) => updateMetric(metric.id, { baseline: val })}
                                placeholder="例如 2023: 100"
                            />
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <SmartTextInput
                                        label={`當前數值 (${metric.unit})`}
                                        value={metric.value?.toString() || ''}
                                        onChange={(val) => updateMetric(metric.id, { value: val })}
                                        placeholder="輸入數值"
                                    />
                                </div>
                                <div className="flex-1">
                                    <SmartTextInput
                                        label="長期目標 (Target)"
                                        value={metric.target}
                                        onChange={(val) => updateMetric(metric.id, { target: val })}
                                        placeholder="例如 2030: 50"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Step6_Metrics;
