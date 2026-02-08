import React, { useState } from 'react';
import { useSASB, SASBActivityMetric } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextInput } from '../../../components/shared';
import { Users, Database, Globe, RefreshCw, Sparkles, Activity } from 'lucide-react';

const Step5_Activity: React.FC = () => {
    const { data, setActivityMetrics, updateActivityMetric, addUnknownItem } = useSASB();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAILoad = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock activity metrics for Software & IT Services
        const mockActivities: SASBActivityMetric[] = [
            {
                id: 'act-1',
                code: 'TC-SI-000.A',
                description: '(1) 授權數量或 (2) 註冊用戶數量',
                unit: 'Number',
                value: null,
            },
            {
                id: 'act-2',
                code: 'TC-SI-000.B',
                description: '數據中心使用的總計算能力',
                unit: 'Million Service Units (MSUs)',
                value: null,
            },
            {
                id: 'act-3',
                code: 'TC-SI-000.C',
                description: '數據存儲總量',
                unit: 'Petabytes',
                value: null,
            },
        ];

        setActivityMetrics(mockActivities);
        setIsGenerating(false);

        addAssistantMessage(
            `已載入 3 項 ${data.industryInfo?.industry} 的活動指標。\n\n活動指標用於標準化不同規模公司的數據，使投資人能進行比較。請盡量填寫。`,
            { stepId: state.currentStep }
        );
    };

    const handleUnknown = (metric: SASBActivityMetric) => {
        addUnknownItem({
            field: `${metric.code} ${metric.description}`,
            stepId: state.currentStep,
            stepName: '活動指標',
        });
    };

    return (
        <div className="step-5-activity space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">活動指標</h2>
                <p className="text-slate-600">
                    填寫特定產業的活動指標 (Activity Metrics)，用於數據標準化與比較。
                </p>
            </div>

            {/* AI Load Button */}
            {data.activityMetrics.length === 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
                    <Activity className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-800 mb-2">尚未載入活動指標</h3>
                    <p className="text-slate-500 mb-6">點擊下方按鈕，AI 將載入產業通用的活動指標。</p>
                    <button
                        onClick={handleAILoad}
                        disabled={isGenerating}
                        className={`
                            inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white
                            ${isGenerating ? 'bg-cyan-300 cursor-wait' : 'bg-cyan-600 hover:bg-cyan-700'}
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                載入中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                載入活動指標
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* Default Cards */}
            {data.activityMetrics.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.activityMetrics.map((metric) => (
                        <div key={metric.id} className="bg-white rounded-xl border border-slate-200 p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                                    {metric.code.includes('A') ? <Users className="w-5 h-5" /> :
                                        metric.code.includes('B') ? <Globe className="w-5 h-5" /> :
                                            <Database className="w-5 h-5" />}
                                </div>
                                <div>
                                    <p className="text-xs font-mono text-slate-500">{metric.code}</p>
                                    <h4 className="font-medium text-slate-800">{metric.description}</h4>
                                </div>
                            </div>

                            <SmartTextInput
                                label={metric.description}
                                value={metric.value?.toString() || ''}
                                onChange={(val) => updateActivityMetric(metric.id, { value: parseFloat(val) })}
                                placeholder={`請輸入數值 (單位: ${metric.unit})`}
                                onUnknown={() => handleUnknown(metric)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Step5_Activity;
