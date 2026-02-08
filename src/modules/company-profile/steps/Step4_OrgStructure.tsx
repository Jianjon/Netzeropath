import React from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextInput, SmartTextArea } from '../../../components/shared';
import { Building, Users, Calendar } from 'lucide-react';

const REPORTING_FREQUENCY_OPTIONS = [
    '每季',
    '每半年',
    '每年',
    '每兩年',
];

const Step4_OrgStructure: React.FC = () => {
    const { data, updateNestedField, addUnknownItem } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();

    const handleUnknown = (field: string) => {
        addUnknownItem({
            field,
            stepId: state.currentStep,
            stepName: '組織架構',
        });
        addAssistantMessage(
            `您標記了「${field}」為不確定。\n\n**為什麼這很重要？**\n治理架構是 TCFD 和 IFRS S1/S2 揭露的核心要素之一。投資人關注：\n- 董事會是否監督永續/氣候議題\n- 是否有專責單位或角色\n- 報告頻率是否足夠\n\n建議您向公司治理或法務部門確認相關資訊。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    return (
        <div className="step-4-org-structure space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">組織架構</h2>
                <p className="text-slate-600">
                    說明貴公司的永續治理架構，這將作為後續 TCFD/S1/S2 揭露的基礎。
                </p>
            </div>

            {/* Board Oversight */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Building className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">董事會監督</h3>
                </div>

                <SmartTextArea
                    label="董事會如何監督永續/氣候相關議題？"
                    value={data.governance.boardOversight}
                    onChange={(value) => updateNestedField('governance', 'boardOversight', value)}
                    placeholder="例如：董事會下設永續發展委員會，每季審議氣候相關風險報告..."
                    aiSuggestion="董事會透過永續發展委員會監督氣候相關議題，委員會每季向董事會報告重大氣候風險與機會。"
                    minRows={3}
                    helpText="說明董事會對永續議題的監督機制"
                    onUnknown={() => handleUnknown('董事會監督機制')}
                />
            </div>

            {/* Sustainability Committee */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Users className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold">永續委員會/專責單位</h3>
                </div>

                <SmartTextInput
                    label="永續委員會名稱（如有）"
                    value={data.governance.sustainabilityCommittee}
                    onChange={(value) => updateNestedField('governance', 'sustainabilityCommittee', value)}
                    placeholder="例如：永續發展委員會、ESG 委員會..."
                    aiSuggestion="永續發展委員會"
                    autoComplete={['永續發展委員會', 'ESG 委員會', '企業社會責任委員會', '風險管理委員會']}
                    onUnknown={() => handleUnknown('永續委員會')}
                />

                <SmartTextInput
                    label="永續負責主管職稱"
                    value={data.governance.sustainabilityRole}
                    onChange={(value) => updateNestedField('governance', 'sustainabilityRole', value)}
                    placeholder="例如：永續長 (CSO)、永續發展處處長..."
                    aiSuggestion="永續發展處處長"
                    autoComplete={['永續長 (CSO)', '永續發展處處長', '企業社會責任部門主管', '總經理室', '風險長']}
                    helpText="負責推動永續策略的最高階主管"
                    onUnknown={() => handleUnknown('永續負責主管')}
                />
            </div>

            {/* Reporting Frequency */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    <h3 className="font-semibold">報告頻率</h3>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                        向董事會報告永續進展的頻率
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {REPORTING_FREQUENCY_OPTIONS.map((freq) => (
                            <button
                                key={freq}
                                onClick={() => updateNestedField('governance', 'reportingFrequency', freq)}
                                className={`
                                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                                    ${data.governance.reportingFrequency === freq
                                        ? 'bg-amber-100 text-amber-700 border-2 border-amber-500'
                                        : 'bg-slate-100 text-slate-600 border-2 border-transparent hover:bg-slate-200'
                                    }
                                `}
                            >
                                {freq}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => handleUnknown('報告頻率')}
                        className="text-xs text-slate-500 hover:text-blue-600 mt-2"
                    >
                        我不確定
                    </button>
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <div className="p-1.5 bg-blue-100 rounded-full">
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">TCFD 治理揭露要素</p>
                        <p className="text-sm text-blue-700">
                            TCFD 建議企業揭露：(a) 董事會對氣候相關風險與機會的監督
                            (b) 管理層在評估和管理氣候相關風險與機會方面的角色
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step4_OrgStructure;
