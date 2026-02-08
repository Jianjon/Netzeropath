import React, { useState } from 'react';
import { useTNFD } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext';
import { useAIAssistant } from '@/contexts/AIAssistantContext';
import { SmartTextArea } from '@/components/shared';
import { Building, Users, FileText, Sparkles, RefreshCw, ScrollText, HeartHandshake } from 'lucide-react';

const Step1_Governance: React.FC = () => {
    const { data, updateGovernance } = useTNFD();
    const { state } = useModule();
    // const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Generate governance content based on imported profile
        const profile = data.importedProfile;

        updateGovernance('boardOversight',
            `${profile.companyName || '本公司'}董事會已將自然相關風險（Dependencies & Impacts）納入永續委員會的定期議程。每${profile.governance.reportingFrequency || '季'}檢視營運地點的生物多樣性風險評估與因應策略。`
        );

        updateGovernance('managementRole',
            `${profile.governance.sustainabilityRole || '永續長'}負責協調跨部門（如採購、營運、環安衛）的自然風險管理。由環境管理小組定期監控關鍵績效指標（如用水量、棲地影響）。`
        );

        updateGovernance('humanRightsPolicy',
            `本公司承諾遵守《聯合國工商企業與人權指導原則》，在營運與供應鏈中尊重人權，特別是在開發新據點時進行人權盡職調查。`
        );

        updateGovernance('indigenousPeoplesPolicy',
            `對於涉及原住民傳統領域的營運活動，本公司遵循 FPIC (自由、事先、知情同意) 原則，並積極與當地社群建立溝通機制以保護其文化與自然資源權利。`
        );

        setIsGenerating(false);

        // addAssistantMessage(
        //     `已根據 TNFD 框架要求生成治理揭露草稿。\n\n**特別注意：** TNFD 特別強調人權與原住民權益的治理，這是與 TCFD 的主要差異之一。`,
        //     { stepId: state.currentStep, agentName: 'GovernanceAgent' }
        // );
    };

    return (
        <div className="step-1-governance space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">治理架構 (Governance)</h2>
                <p className="text-slate-600">
                    揭露組織治理自然相關依賴、衝擊、風險與機會的監督機制。
                </p>
            </div>

            {/* AI Generation */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-5 h-5 text-emerald-600" />
                            <h3 className="font-semibold text-emerald-900">AI 生成治理揭露</h3>
                        </div>
                        <p className="text-sm text-emerald-700">
                            根據導入的公司背景，自動生成符合 TNFD 四項建議揭露 (Gov A-C) 的內容。
                        </p>
                    </div>
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-emerald-200 text-emerald-700 cursor-wait'
                                : 'bg-emerald-600 text-white hover:bg-emerald-700'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                生成中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 生成
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Gov A: Board Oversight */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Building className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-semibold">董事會監督 (Gov A)</h3>
                </div>

                <SmartTextArea
                    label="董事會如何監督自然相關依賴、衝擊、風險與機會？"
                    value={data.governance.boardOversight}
                    onChange={(value) => updateGovernance('boardOversight', value)}
                    placeholder="說明董事會或其委員會（如永續委員會）的監督職責、討論頻率與決策流程..."
                    minRows={4}
                    helpText="TNFD Gov A: Describe the board's oversight of nature-related dependencies, impacts, risks and opportunities."
                />
            </div>

            {/* Gov B: Management Role */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Users className="w-5 h-5 text-teal-600" />
                    <h3 className="font-semibold">管理層角色 (Gov B)</h3>
                </div>

                <SmartTextArea
                    label="管理層在評估與管理自然相關議題的角色？"
                    value={data.governance.managementRole}
                    onChange={(value) => updateGovernance('managementRole', value)}
                    placeholder="說明負責自然議題的最高管理階層職位、跨部門協調機制..."
                    minRows={3}
                    helpText="TNFD Gov B: Describe management's role in assessing and managing nature-related dependencies, impacts, risks and opportunities."
                />
            </div>

            {/* Gov C: Human Rights & Indigenous Peoples */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <HeartHandshake className="w-5 h-5 text-rose-600" />
                    <h3 className="font-semibold">人權與原住民權益 (Gov C)</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SmartTextArea
                        label="人權政策聲明"
                        value={data.governance.humanRightsPolicy}
                        onChange={(value) => updateGovernance('humanRightsPolicy', value)}
                        placeholder="說明組織對尊重人權的承諾與盡職調查流程..."
                        minRows={4}
                        helpText="TNFD Gov C: Describe the organization's oversight of human rights policies and engagement activities."
                    />
                    <SmartTextArea
                        label="原住民權益與在地社群"
                        value={data.governance.indigenousPeoplesPolicy}
                        onChange={(value) => updateGovernance('indigenousPeoplesPolicy', value)}
                        placeholder="說明與原住民及受影響社群的議合機制 (FPIC)..."
                        minRows={4}
                        helpText="TNFD Gov C: Describe the organization's oversight of Indigenous Peoples and Local Communities engagement."
                    />
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <p className="text-sm font-medium text-emerald-900 mb-1">📋 TNFD 治理核心</p>
                <p className="text-sm text-emerald-700">
                    除了傳統治理，TNFD 特別重視企業如何將「自然」納入決策核心，以及如何處理與「人」（人權、原住民）的關係。
                </p>
            </div>
        </div>
    );
};

export default Step1_Governance;
