import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { FileText, Sparkles, RefreshCw, Edit3 } from 'lucide-react';

const Step5_ProfileDraft: React.FC = () => {
    const { data, updateField } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const agentContext = useAgents();

    const handleGenerateProfile = async () => {
        setIsGenerating(true);
        try {
            const result = await agentContext.profileWriter.generateProfile({
                userInputs: {
                    name: data.companyName,
                    industry: data.industry,
                    region: data.region,
                    description: data.description,
                    revenueScale: data.revenueScale,
                    governance: data.governance,
                    materialTopics: data.materialTopics,
                },
                sasbClassification: data.sasbResponse?.[0], // Pass top recommendation
                // webData: ... (Integrate if Step3 results are available)
            });

            // Convert structured profile to text (or update context to store structured profile)
            // For now, let's keep it as text in profileDraft, but ideally we should store structured data
            // ProfileWriterAgent returns Partial<CompanyProfile> (JSON)
            // But UI expects string in profileDraft?
            // "updateField('profileDraft', profile);"

            const profile = result as any;

            // Let's format the JSON result into markdown for the draft view
            const formattedProfile = `
## 公司概況
**${result.basicInfo?.name || data.companyName}** ${result.basicInfo?.industry ? `是一家專注於 ${result.basicInfo.industry} 的企業` : ''}。

### 業務範圍
${result.operationalInfo?.productLines ? `- 產品線：${result.operationalInfo.productLines.join('、')}` : ''}
${result.operationalInfo?.valueChainStages ? `- 價值鏈階段：${result.operationalInfo.valueChainStages.join('、')}` : ''}

### 永續治理
- **董事會監督**：${data.governance.boardOversight || '待補充'}

### 數據完整性評估
- 評分：${profile.dataCompleteness?.score || 0}/100
- 缺失欄位：${profile.dataCompleteness?.missingFields?.join('、') || '無'}
            `.trim();

            updateField('profileDraft', formattedProfile);

            // Also identify missing items
            if (profile.dataCompleteness?.missingFields) {
                profile.dataCompleteness.missingFields.forEach((field: string) => {
                    // Check if already exists to avoid dupes
                    // logic to add unknown item
                });
            }

            addAssistantMessage(
                `已為您生成公司輪廓初稿。\n\n**資料完整性評分**: ${profile.dataCompleteness?.score || 0}/100\n\n我發現了一些缺失的資訊，已標記在下方。`,
                { stepId: state.currentStep, agentName: 'ProfileWriterAgent' }
            );

        } catch (error) {
            console.error('Profile generation failed:', error);
            addAssistantMessage(
                `輪廓生成失敗，請稍後再試。`,
                { stepId: state.currentStep }
            );
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="step-5-profile-draft space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">公司輪廓初稿</h2>
                <p className="text-slate-600">
                    AI 將根據您在前幾步提供的資訊，生成一份結構化的公司輪廓草稿。
                </p>
            </div>

            {/* Generation Controls */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <FileText className="w-5 h-5 text-indigo-600" />
                            <h3 className="font-semibold text-indigo-900">AI 輪廓生成</h3>
                        </div>
                        <p className="text-sm text-indigo-700">
                            整合所有已收集的資訊，生成專業的公司永續輪廓。
                        </p>
                    </div>
                    <button
                        onClick={handleGenerateProfile}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-indigo-200 text-indigo-700 cursor-wait'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                生成中...
                            </>
                        ) : data.profileDraft ? (
                            <>
                                <RefreshCw className="w-4 h-4" />
                                重新生成
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                生成輪廓
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Profile Preview */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                    <div className="flex items-center gap-2 text-slate-700">
                        <Edit3 className="w-4 h-4" />
                        <span className="font-medium">輪廓預覽</span>
                    </div>
                    {data.profileDraft && (
                        <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
                            已生成
                        </span>
                    )}
                </div>

                <div className="p-6">
                    {data.profileDraft ? (
                        <div className="prose prose-slate prose-sm max-w-none">
                            <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                                {data.profileDraft}
                            </pre>
                        </div>
                    ) : (
                        <div className="text-center py-12 text-slate-500">
                            <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                            <p>尚未生成輪廓</p>
                            <p className="text-sm">點擊「生成輪廓」開始</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Missing Items Warning */}
            {data.profileDraft && data.unknownItems.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm font-medium text-amber-900 mb-2">
                        ⚠️ 發現 {data.unknownItems.length} 個待補充項目
                    </p>
                    <ul className="text-sm text-amber-700 list-disc list-inside">
                        {data.unknownItems.slice(0, 3).map((item, idx) => (
                            <li key={idx}>{item.field}</li>
                        ))}
                        {data.unknownItems.length > 3 && (
                            <li>...還有 {data.unknownItems.length - 3} 項</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Step5_ProfileDraft;
