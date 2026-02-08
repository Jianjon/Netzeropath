import React, { useState } from 'react';
import { useTCFD } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextArea } from '../../../components/shared';
import { Building, Users, FileText, Sparkles, RefreshCw } from 'lucide-react';

const Step1_Governance: React.FC = () => {
    const { data, updateGovernance, addUnknownItem } = useTCFD();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Generate governance content based on imported profile
        const profile = data.importedProfile;

        updateGovernance('boardClimateOversight',
            `${profile.companyName || '本公司'}董事會透過${profile.governance.sustainabilityCommittee || '永續發展委員會'}監督氣候相關議題。委員會每${profile.governance.reportingFrequency || '季'}向董事會報告氣候風險評估結果與減碳進度。`
        );

        updateGovernance('managementClimateRole',
            `${profile.governance.sustainabilityRole || '永續發展處處長'}負責氣候策略的日常執行與監督。定期與營運團隊會議檢視氣候相關績效指標。`
        );

        updateGovernance('climateReportingProcess',
            `氣候相關資訊透過以下流程向董事會報告：\n1. 部門定期盤點氣候風險與機會\n2. 永續委員會彙整並評估重大性\n3. 每${profile.governance.reportingFrequency || '季'}向董事會報告\n4. 年度永續報告書揭露`
        );

        setIsGenerating(false);

        addAssistantMessage(
            `已根據 M0 導入的治理架構生成 TCFD 治理揭露內容。\n\n**TCFD 治理揭露要素：**\n- (a) 董事會對氣候風險的監督\n- (b) 管理層的角色與職責\n\n請檢視並編輯內容以符合實際情況。`,
            { stepId: state.currentStep, agentName: 'GovernanceAgent' }
        );
    };

    const handleUnknown = (field: string) => {
        addUnknownItem({
            field,
            stepId: state.currentStep,
            stepName: '治理架構',
        });
        addAssistantMessage(
            `您標記了「${field}」為不確定。\n\n**為什麼治理揭露很重要？**\nTCFD 將「治理」列為四大支柱之首，因為投資人需要確認企業是否有適當的監督機制來管理氣候風險。建議向公司治理部門確認相關資訊。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    return (
        <div className="step-1-governance space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">治理架構</h2>
                <p className="text-slate-600">
                    說明貴公司董事會與管理層如何監督氣候相關風險與機會。
                </p>
            </div>

            {/* AI Generation */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-5 h-5 text-blue-600" />
                            <h3 className="font-semibold text-blue-900">AI 生成治理揭露</h3>
                        </div>
                        <p className="text-sm text-blue-700">
                            根據 M0 導入的治理架構，自動生成符合 TCFD 要求的揭露內容。
                        </p>
                    </div>
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-blue-200 text-blue-700 cursor-wait'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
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

            {/* Board Oversight */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Building className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">董事會監督</h3>
                </div>

                <SmartTextArea
                    label="董事會如何監督氣候相關風險與機會？"
                    value={data.tcfdGovernance.boardClimateOversight}
                    onChange={(value) => updateGovernance('boardClimateOversight', value)}
                    placeholder="說明董事會如何監督氣候議題，例如：透過哪個委員會？報告頻率？"
                    minRows={4}
                    helpText="TCFD 核心揭露要素：董事會對氣候相關風險與機會的監督"
                    onUnknown={() => handleUnknown('董事會氣候監督')}
                />
            </div>

            {/* Management Role */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Users className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold">管理層角色</h3>
                </div>

                <SmartTextArea
                    label="管理層在評估與管理氣候風險方面扮演什麼角色？"
                    value={data.tcfdGovernance.managementClimateRole}
                    onChange={(value) => updateGovernance('managementClimateRole', value)}
                    placeholder="說明負責氣候議題的主管職稱、職責範圍..."
                    minRows={3}
                    helpText="TCFD 核心揭露要素：管理層評估與管理氣候風險的角色"
                    onUnknown={() => handleUnknown('管理層氣候角色')}
                />
            </div>

            {/* Reporting Process */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <FileText className="w-5 h-5 text-purple-600" />
                    <h3 className="font-semibold">報告流程</h3>
                </div>

                <SmartTextArea
                    label="氣候相關資訊如何向董事會報告？"
                    value={data.tcfdGovernance.climateReportingProcess}
                    onChange={(value) => updateGovernance('climateReportingProcess', value)}
                    placeholder="說明報告流程、頻率、內容範圍..."
                    minRows={4}
                    helpText="說明從識別、評估到報告的完整流程"
                    onUnknown={() => handleUnknown('氣候報告流程')}
                />
            </div>

            {/* Info Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm font-medium text-amber-900 mb-1">📋 TCFD 治理揭露建議</p>
                <p className="text-sm text-amber-700">
                    建議說明：(1) 董事會討論氣候議題的頻率 (2) 是否有專責委員會
                    (3) 氣候目標是否與高管薪酬連結 (4) 董事會成員的氣候議題專業度
                </p>
            </div>
        </div>
    );
};

export default Step1_Governance;
