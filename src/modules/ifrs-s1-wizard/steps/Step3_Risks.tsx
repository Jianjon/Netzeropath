import React, { useState } from 'react';
import { useS1, S1Risk } from '../context/S1Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { ShieldAlert, Sparkles, RefreshCw, Plus, Trash2 } from 'lucide-react';

const Step3_Risks: React.FC = () => {
    const { data, addRisk, removeRisk, addUnknownItem } = useS1();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newRisks: S1Risk[] = [];

        // Suggest risks based on imported topics (M1)
        data.importedTopics.filter(t => t.source === 'M1').forEach(topic => {
            if (topic.topic.includes('隱私') || topic.topic.includes('安全')) {
                newRisks.push({
                    id: `risk-${Date.now()}-1`,
                    topicId: topic.id,
                    type: 'risk',
                    name: '大規模數據洩露事件',
                    description: '因網路攻擊或內部疏失導致客戶敏感資料外洩，引發鉅額罰款與聲譽損失。',
                    timeHorizon: 'short',
                    likelihood: 4,
                    impact: 5,
                    isMaterial: true,
                });
            } else if (topic.topic.includes('人才')) {
                newRisks.push({
                    id: `risk-${Date.now()}-2`,
                    topicId: topic.id,
                    type: 'risk',
                    name: '關鍵技術人才短缺',
                    description: 'AI 與資安領域人才競爭激烈，流失率高導致研發進度延遲。',
                    timeHorizon: 'medium',
                    likelihood: 3,
                    impact: 4,
                    isMaterial: true,
                });
            }
        });

        newRisks.forEach(r => addRisk(r));
        setIsGenerating(false);

        addAssistantMessage(
            `已識別 ${newRisks.length} 項非氣候相關的永續風險。\n\n這些風險直接對應到您在 SASB 選擇的重大議題。請檢視並評估其發生機率與衝擊。`,
            { stepId: state.currentStep, agentName: 'S1RiskAgent' }
        );
    };

    return (
        <div className="step-3-risks space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">風險與機會識別</h2>
                <p className="text-slate-600">
                    識別可能影響公司財務狀況的永續相關風險與機會（不含氣候，氣候風險詳見 S2）。
                </p>
            </div>

            {/* AI Generate */}
            <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <ShieldAlert className="w-5 h-5 text-teal-600" />
                            <h3 className="font-semibold text-teal-900">AI 風險識別</h3>
                        </div>
                        <p className="text-sm text-teal-700">
                            根據 M1 導入的重大議題，自動生成潛在風險情境。
                        </p>
                    </div>
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-teal-200 text-teal-700 cursor-wait'
                                : 'bg-teal-600 text-white hover:bg-teal-700'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                識別中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 識別風險
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Risk List */}
            <div className="space-y-4">
                {data.risks.map((risk) => (
                    <div key={risk.id} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-xs px-2 py-0.5 rounded font-medium ${risk.type === 'risk' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                    }`}>
                                    {risk.type === 'risk' ? '風險' : '機會'}
                                </span>
                                <h3 className="font-bold text-slate-800">{risk.name}</h3>
                            </div>
                            <p className="text-slate-600 text-sm mb-2">{risk.description}</p>
                            <div className="flex gap-4 text-xs text-slate-500">
                                <span>時程: {risk.timeHorizon}</span>
                                <span>機率: {risk.likelihood}/5</span>
                                <span>衝擊: {risk.impact}/5</span>
                            </div>
                        </div>
                        <button
                            onClick={() => removeRisk(risk.id)}
                            className="text-slate-400 hover:text-red-500 p-1"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>

            {data.risks.length === 0 && (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    <p className="text-slate-400">尚未識別風險。請使用 AI 識別或手動新增。</p>
                </div>
            )}
        </div>
    );
};

export default Step3_Risks;
