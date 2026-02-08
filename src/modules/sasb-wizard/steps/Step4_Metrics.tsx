import React, { useState } from 'react';
import { useSASB, SASBMetric } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextInput, SmartTextArea } from '../../../components/shared';
import { Table2, Sparkles, RefreshCw } from 'lucide-react';

const Step4_Metrics: React.FC = () => {
    const { data, addTopic, setMetrics, updateMetric, addUnknownItem } = useSASB();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

    const handleAILoadMetrics = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock metrics mapping for topics
        const mockMetrics: SASBMetric[] = [];

        data.topics.filter(t => t.isMaterial).forEach(topic => {
            if (topic.code.includes('130a')) { // Energy
                mockMetrics.push({
                    id: `m-${topic.id}-1`, topicId: topic.id, code: `${topic.code}.1`,
                    description: '總能源消耗量 (Total Energy Consumed)',
                    category: 'quantitative', unit: 'Gigajoules (GJ)', value: null, year: 2023
                });
                mockMetrics.push({
                    id: `m-${topic.id}-2`, topicId: topic.id, code: `${topic.code}.2`,
                    description: '再生能源使用比例 (Percentage Grid Electricity)',
                    category: 'quantitative', unit: 'Percentage (%)', value: null, year: 2023
                });
            } else if (topic.code.includes('220a')) { // Privacy
                mockMetrics.push({
                    id: `m-${topic.id}-1`, topicId: topic.id, code: `${topic.code}.1`,
                    description: '與用戶隱私有關的法律訴訟數量',
                    category: 'quantitative', unit: 'Number', value: null, year: 2023
                });
                mockMetrics.push({
                    id: `m-${topic.id}-2`, topicId: topic.id, code: `${topic.code}.2`,
                    description: '用戶隱私保護政策與實踐說明',
                    category: 'qualitative', unit: 'Text', value: '', year: 2023
                });
            } else {
                // Generic mock
                mockMetrics.push({
                    id: `m-${topic.id}-1`, topicId: topic.id, code: `${topic.code}.1`,
                    description: `${topic.name} 相關指標 1`,
                    category: 'quantitative', unit: 'Unit', value: null, year: 2023
                });
            }
        });

        setMetrics(mockMetrics);
        setIsGenerating(false);
        if (mockMetrics.length > 0) setExpandedTopic(data.topics.find(t => t.isMaterial)?.id || null);

        addAssistantMessage(
            `已為 ${data.topics.filter(t => t.isMaterial).length} 項重大議題載入 ${mockMetrics.length} 個 SASB 對應指標。\n\n請依序填寫數據或說明。若數據尚未收集，可使用「我不確定」標記。`,
            { stepId: state.currentStep, agentName: 'SASBMetricAgent' }
        );
    };

    const handleUnknown = (metric: SASBMetric) => {
        addUnknownItem({
            field: `${metric.code} ${metric.description}`,
            stepId: state.currentStep,
            stepName: '揭露指標',
        });
        addAssistantMessage(
            `您將「${metric.description}」標記為不確定。\n\nSASB 指標通常需要精確的營運數據。建議向相關部門（如 IT、法務、人資）發出數據收集需求。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    return (
        <div className="step-4-metrics space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">揭露指標</h2>
                <p className="text-slate-600">
                    填寫 SASB 規範的會計指標 (Accounting Metrics)。包含定量數據與定性說明。
                </p>
            </div>

            {/* AI Load Button */}
            {data.metrics.length === 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
                    <Table2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-800 mb-2">尚未載入指標</h3>
                    <p className="text-slate-500 mb-6">點擊下方按鈕，AI 將根據您的重大議題產生對應的 SASB 指標。</p>
                    <button
                        onClick={handleAILoadMetrics}
                        disabled={isGenerating}
                        className={`
                            inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white
                            ${isGenerating ? 'bg-indigo-300 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'}
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                產生中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                產生指標
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* Metrics Form (Grouped by Topic) */}
            {data.metrics.length > 0 && (
                <div className="space-y-6">
                    {data.topics.filter(t => t.isMaterial).map(topic => {
                        const topicMetrics = data.metrics.filter(m => m.topicId === topic.id);
                        if (topicMetrics.length === 0) return null;

                        const isExpanded = expandedTopic === topic.id;

                        return (
                            <div key={topic.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                                <button
                                    className="w-full px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between hover:bg-slate-100 transition-colors"
                                    onClick={() => setExpandedTopic(isExpanded ? null : topic.id)}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`w-2 h-2 rounded-full ${topic.priority === 'high' ? 'bg-red-500' :
                                            topic.priority === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                                            }`} />
                                        <span className="font-bold text-slate-800">{topic.name}</span>
                                        <span className="text-xs font-mono text-slate-500">{topic.code}</span>
                                    </div>
                                    <span className="text-slate-400 text-sm">
                                        {topicMetrics.length} 個指標 {isExpanded ? '▲' : '▼'}
                                    </span>
                                </button>

                                {isExpanded && (
                                    <div className="p-6 space-y-6">
                                        {topicMetrics.map(metric => (
                                            <div key={metric.id} className="pl-4 border-l-2 border-slate-100">
                                                <div className="mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs font-mono bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                                                            {metric.code}
                                                        </span>
                                                        <span className="font-medium text-slate-800">
                                                            {metric.description}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-slate-500 mt-1">單位: {metric.unit}</p>
                                                </div>

                                                {metric.category === 'quantitative' ? (
                                                    <SmartTextInput
                                                        label={metric.description}
                                                        value={metric.value?.toString() || ''}
                                                        onChange={(val) => updateMetric(metric.id, { value: val })}
                                                        placeholder={`請輸入數值`}
                                                        onUnknown={() => handleUnknown(metric)}
                                                        className="max-w-md"
                                                    />
                                                ) : (
                                                    <SmartTextArea
                                                        label={metric.description}
                                                        value={(metric.value as string) || ''}
                                                        onChange={(val) => updateMetric(metric.id, { value: val })}
                                                        placeholder={`請說明...`}
                                                        onUnknown={() => handleUnknown(metric)}
                                                        minRows={3}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Step4_Metrics;
