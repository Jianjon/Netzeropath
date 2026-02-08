import React, { useState } from 'react';
import { useS1 } from '../context/S1Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { SmartTextArea } from '../../../components/shared';
import { Users, Sparkles, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

const Step2_Governance: React.FC = () => {
    const { data, updateGovernance, addUnknownItem } = useS1();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { s1Governance } = useAgents();

    // Draft State for AI suggestions before they are committed
    const [isGenerating, setIsGenerating] = useState(false);
    const [draftContent, setDraftContent] = useState<{ board?: string; management?: string } | null>(null);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        try {
            // Using S1GovernanceAgent to generate content
            const result = await s1Governance.draftDisclosure({
                boardCommittee: '永續發展委員會',
                managementRole: '永續長與跨部門工作小組',
            });

            const govBody = result.disclosure.governanceBody;
            const mgmtRole = result.disclosure.managementRole;

            // Map agent structured output to UI fields
            const boardDraft = `${govBody.name || '董事會'} 負責：\n${govBody.responsibilities?.join('\n') || ''}\n\n監督機制：\n${govBody.oversightMechanism || ''}`;
            const managementDraft = `${mgmtRole.position || '管理階層'} 負責：\n${mgmtRole.responsibilities?.join('\n') || ''}\n\n匯報機制：\n${mgmtRole.reportingLine || ''}`;

            setDraftContent({
                board: boardDraft,
                management: managementDraft
            });

            addAssistantMessage(
                `已為您生成 IFRS S1 治理架構建議草稿。\n\n請檢視「AI 建議草稿」區塊。若內容符合貴公司現況，請點擊「確認並套用」將其寫入正式報告。`,
                { stepId: state.currentStep, agentName: 'S1GovernanceAgent' }
            );

        } catch (error) {
            console.error('Agent Error:', error);
            addAssistantMessage(
                '生成失敗，請稍後再試。',
                { stepId: state.currentStep, agentName: 'System' }
            );
        } finally {
            setIsGenerating(false);
        }
    };

    const applyDraft = () => {
        if (!draftContent) return;

        updateGovernance({
            boardOversight: {
                value: draftContent.board || '',
                source: 'ai_suggest_accepted',
                userVerified: true,
                reasoning: 'AI_DRAFT_ACCEPTED',
                lastUpdated: Date.now()
            },
            managementRole: {
                value: draftContent.management || '',
                source: 'ai_suggest_accepted',
                userVerified: true,
                reasoning: 'AI_DRAFT_ACCEPTED',
                lastUpdated: Date.now()
            }
        });
        setDraftContent(null);
    };

    const handleManualChange = (field: 'boardOversight' | 'managementRole', value: string) => {
        updateGovernance({
            [field]: {
                value,
                source: 'user_input',
                userVerified: true, // Direct editing implies verification
                reasoning: 'USER_EDIT',
                lastUpdated: Date.now()
            }
        });
    };

    const handleUnknown = (field: string) => {
        addUnknownItem({
            field: `治理 - ${field}`,
            stepId: state.currentStep,
            stepName: '治理架構',
        });
    };

    return (
        <div className="step-2-governance space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">治理架構 (Governance)</h2>
                <p className="text-slate-600">
                    揭露企業用於監管、管理永續相關風險與機會的治理流程。所有內容需經確認才可列入報告。
                </p>
            </div>

            {/* AI Generate Section */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-indigo-600" />
                        <div>
                            <h3 className="font-semibold text-indigo-900">AI 治理內容草擬</h3>
                            <p className="text-sm text-indigo-700">AI 可根據最佳實務，為您草擬符合 IFRS S1 要求的治理揭露內容。</p>
                        </div>
                    </div>
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            px-4 py-2 rounded-lg font-medium text-white flex items-center gap-2 transition-colors
                            ${isGenerating ? 'bg-indigo-300 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'}
                        `}
                    >
                        {isGenerating ? <RefreshCw className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                        {isGenerating ? '草擬中...' : '生成草稿'}
                    </button>
                </div>

                {/* Draft Preview (Candidate State) */}
                {draftContent && (
                    <div className="bg-white/80 rounded-lg p-4 border border-indigo-200 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-center gap-2 mb-3 text-indigo-800 font-bold border-b border-indigo-100 pb-2">
                            <AlertCircle className="w-4 h-4" />
                            待確認草稿 (Draft Preview)
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="text-sm">
                                <span className="font-semibold text-slate-700 block mb-1">董事會監督 (草稿):</span>
                                <div className="p-2 bg-indigo-50 rounded text-slate-600 whitespace-pre-wrap h-32 overflow-y-auto text-xs border border-indigo-100">
                                    {draftContent.board}
                                </div>
                            </div>
                            <div className="text-sm">
                                <span className="font-semibold text-slate-700 block mb-1">管理層職責 (草稿):</span>
                                <div className="p-2 bg-indigo-50 rounded text-slate-600 whitespace-pre-wrap h-32 overflow-y-auto text-xs border border-indigo-100">
                                    {draftContent.management}
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={applyDraft}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 flex items-center gap-2 shadow-sm"
                            >
                                <CheckCircle className="w-4 h-4" />
                                確認並套用草稿 (Confirm & Apply)
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Org Chart Visualization Section */}
            {(data.governance.boardOversight.value || data.governance.managementRole.value) && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                <Users className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800">治理組織圖 (Org Chart)</h3>
                                <p className="text-xs text-slate-500">根據上方描述自動生成的組織結構可視化。</p>
                            </div>
                        </div>
                        <button
                            onClick={async () => {
                                setIsGenerating(true);
                                try {
                                    // Dynamically import agent hook (simulated)
                                    // In real app, we use context normally. Here we need to cast or access differently if unknown.
                                    // But since we are inside component, useAgents() is fine.
                                    const { diagramGenerator } = useAgents();
                                    const result = await diagramGenerator.generateDiagram({
                                        type: 'org-chart',
                                        data: {
                                            board: data.governance.boardOversight.value,
                                            management: data.governance.managementRole.value
                                        },
                                        title: 'Governance Structure'
                                    });
                                    if (result.code) {
                                        addAssistantMessage(
                                            `組織圖已為您生成！\n\n\`\`\`mermaid\n${result.code}\n\`\`\`\n\n此圖表將包含在您的最終報告中。`,
                                            { stepId: state.currentStep, agentName: 'DiagramGenerationAgent' }
                                        );
                                    }
                                } catch (e) {
                                    console.error(e);
                                    addAssistantMessage('組織圖生成失敗。', { stepId: state.currentStep, agentName: 'System' });
                                } finally {
                                    setIsGenerating(false);
                                }
                            }}
                            disabled={isGenerating}
                            className="text-sm px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium transition-colors border border-blue-200"
                        >
                            {isGenerating ? '生成中...' : '生成組織圖'}
                        </button>
                    </div>
                </div>
            )}

            {/* Main Forms (Committed State) */}
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-slate-600" />
                            <h3 className="font-bold text-slate-800">董事會監督 (Board Oversight)</h3>
                        </div>
                        {data.governance.boardOversight.userVerified && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                                <CheckCircle className="w-3 h-3" /> 已驗證
                            </span>
                        )}
                    </div>
                    <SmartTextArea
                        label="董事會如何監督永續風險與機會？"
                        value={data.governance.boardOversight.value}
                        onChange={(val) => handleManualChange('boardOversight', val)}
                        placeholder="描述董事會或旗下委員會（如永續委員會）的職責、會議頻率、以及如何考量永續議題對策略的影響..."
                        minRows={4}
                        onUnknown={() => handleUnknown('董事會監督')}
                    />
                    {data.governance.boardOversight.lastUpdated && (
                        <p className="text-xs text-slate-400 mt-2 text-right">
                            最後更新: {new Date(data.governance.boardOversight.lastUpdated).toLocaleString()}
                        </p>
                    )}
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-slate-600" />
                            <h3 className="font-bold text-slate-800">管理層職責 (Management's Role)</h3>
                        </div>
                        {data.governance.managementRole.userVerified && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                                <CheckCircle className="w-3 h-3" /> 已驗證
                            </span>
                        )}
                    </div>
                    <SmartTextArea
                        label="管理階層如何評估與管理永續議題？"
                        value={data.governance.managementRole.value}
                        onChange={(val) => handleManualChange('managementRole', val)}
                        placeholder="描述相關職位（如 CSO、CISO）的職責，以及向董事會報告的機制..."
                        minRows={4}
                        onUnknown={() => handleUnknown('管理層職責')}
                    />
                    {data.governance.managementRole.lastUpdated && (
                        <p className="text-xs text-slate-400 mt-2 text-right">
                            最後更新: {new Date(data.governance.managementRole.lastUpdated).toLocaleString()}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Step2_Governance;
