import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { CompanyProfile } from '../../../types';
import { Wand2, Sparkles, RefreshCw, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const Step6_Refinement: React.FC = () => {
    const { data, updateField } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isRefining, setIsRefining] = useState(false);
    const [editedContent, setEditedContent] = useState(data.profileDraft);

    const agentContext = useAgents();
    const [consistencyResults, setConsistencyResults] = useState<{ consistencyScore: number, issues: any[], suggestions: string[] } | null>(null);
    const [refinementChanges, setRefinementChanges] = useState<{ field: string, before: string, after: string, reason: string }[]>([]);

    const handleRefine = async () => {
        setIsRefining(true);
        try {
            // 1. Construct Structured Profile from Context Data
            const currentProfile: Partial<CompanyProfile> = {
                basicInfo: {
                    name: data.companyName,
                    industry: data.industry,
                    industryDescription: data.description,
                    revenueRange: 'under-100m', // placeholder
                    employeeCount: 'under-50', // placeholder
                    operatingRegions: data.region,
                    headquarters: 'TW', // placeholder
                },
                operationalInfo: {
                    // productLines etc not fully in basic Step 0, but maybe in description?
                    // For now, pass what we have
                } as any,
                sasbClassification: {
                    sector: data.sasbSectors[0],
                    industry: data.sasbIndustries[0],
                    materialTopics: data.materialTopics.map(t => ({
                        id: t.id,
                        name: t.topic,
                        relevance: t.relevance,
                        category: 'environment' // default or map
                    }))
                } as any,
                // data.governance maps to?
            };

            // 2. Call Profile Refiner
            // Note: ProfileRefinerAgent expects CompanyProfile, but we might pass partial.
            // Let's assume the agent can handle partial or we cast it. 
            // The agent implementation viewed earlier: refine(profile: CompanyProfile)
            // It might key off specific fields.

            // As a workaround for strict types/mocking, we can pass what we have.
            const refineResult = await agentContext.profileRefiner.refine(currentProfile as CompanyProfile);

            setRefinementChanges(refineResult.changes);

            // 3. Call Consistency Validator
            const validationResult = await agentContext.consistencyValidator.validate(refineResult.refinedProfile);
            setConsistencyResults(validationResult);

            // 4. Update UI with Refined Text (re-generating or using a field from refinedProfile)
            // If refinedProfile is structured, we might need to "flatten" it back to the text view or just show the structured view.
            // For this UI using a text area `profileFinal`, let's construct a text representation of the refined profile

            const refinedText = `
## 公司概況 (AI 精煉版)
**${refineResult.refinedProfile.basicInfo.name}**
${refineResult.refinedProfile.basicInfo.industryDescription || ''}

### 產業定位
${refineResult.refinedProfile.basicInfo.industry} (SASB: ${refineResult.refinedProfile.sasbClassification.industry})

### 關鍵永續議題
${refineResult.refinedProfile.sasbClassification.materialTopics.map(t => `- ${t.name}`).join('\n')}

---
*一致性評分: ${validationResult.consistencyScore}/100*
            `.trim();

            updateField('profileFinal', refinedText);

            addAssistantMessage(
                `已完成輪廓精煉與一致性檢查。\n\n**修正項目**：${refineResult.changes.length} 項\n**一致性評分**：${validationResult.consistencyScore} 分\n\n詳細建議已列在下方。`,
                { stepId: state.currentStep, agentName: 'ProfileRefinerAgent' }
            );

        } catch (error: any) {
            console.error('Refinement failed:', error);
            addAssistantMessage(
                `抱歉，優化過程發生錯誤。請稍後再試。`,
                { stepId: state.currentStep }
            );
        } finally {
            setIsRefining(false);
        }
    };

    return (
        <div className="step-6-refinement space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">輪廓精煉</h2>
                <p className="text-slate-600">
                    在此編輯輪廓內容，AI 將協助您提升專業度與一致性。
                </p>
            </div>

            {/* Editor */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                    <div className="flex items-center gap-2 text-slate-700">
                        <Wand2 className="w-4 h-4" />
                        <span className="font-medium">編輯輪廓</span>
                    </div>
                    <button
                        onClick={handleRefine}
                        disabled={isRefining || !editedContent}
                        className={`
                            flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-sm
                            ${isRefining
                                ? 'bg-purple-200 text-purple-700 cursor-wait'
                                : 'bg-purple-600 text-white hover:bg-purple-700'
                            }
                        `}
                    >
                        {isRefining ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                精煉中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 精煉
                            </>
                        )}
                    </button>
                </div>

                <textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="w-full p-6 min-h-[400px] text-sm text-slate-700 leading-relaxed focus:outline-none resize-none font-mono"
                    placeholder="在此編輯公司輪廓..."
                />
            </div>

            {/* Refined Preview */}
            {data.profileFinal && (
                <div className="bg-green-50 border border-green-200 rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-green-100 bg-green-100/50">
                        <div className="flex items-center gap-2 text-green-800">
                            <Sparkles className="w-4 h-4" />
                            <span className="font-medium">精煉後版本</span>
                        </div>
                    </div>
                    <div className="p-6">
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                            {data.profileFinal}
                        </pre>
                    </div>
                </div>
            )}

            {/* Validation Results */}
            {consistencyResults && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-2 text-amber-900 font-medium">
                        <AlertTriangle className="w-5 h-5" />
                        <h3>一致性檢查報告 (評分: {consistencyResults.consistencyScore})</h3>
                    </div>
                    {consistencyResults.issues.length > 0 ? (
                        <ul className="space-y-2">
                            {consistencyResults.issues.map((issue, idx) => (
                                <li key={idx} className="flex gap-2 text-sm text-amber-800 bg-amber-100/50 p-2 rounded">
                                    <span className="font-bold flex-shrink-0">[{issue.field}]</span>
                                    <span>{issue.issue}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-amber-700">未發現明顯的一致性問題。</p>
                    )}
                </div>
            )}

            {/* Changes List */}
            {refinementChanges.length > 0 && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h3 className="font-medium text-purple-900 mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        本次精煉修改項目
                    </h3>
                    <div className="space-y-3">
                        {refinementChanges.map((change, idx) => (
                            <div key={idx} className="text-sm bg-white p-3 rounded border border-purple-100">
                                <div className="font-medium text-purple-800 mb-1">{change.field}</div>
                                <div className="grid grid-cols-[1fr,auto,1fr] gap-2 items-center text-slate-600">
                                    <div className="bg-red-50 p-1 rounded line-through text-red-700 opacity-70 text-xs">{change.before}</div>
                                    <ArrowRight className="w-4 h-4 text-purple-400" />
                                    <div className="bg-green-50 p-1 rounded text-green-700 font-medium text-xs">{change.after}</div>
                                </div>
                                <div className="mt-1 text-xs text-slate-500 italic">理由: {change.reason}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-900 mb-2">💡 精煉建議</p>
                <ul className="text-sm text-blue-700 space-y-1">
                    <li>• 確認公司名稱、產業分類是否正確</li>
                    <li>• 補充「待補充」或「待確認」的欄位</li>
                    <li>• 檢查治理架構描述是否符合實際</li>
                    <li>• 移除不需要揭露的敏感資訊</li>
                </ul>
            </div>
        </div>
    );
};

export default Step6_Refinement;
