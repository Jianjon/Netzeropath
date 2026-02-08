import React, { useState } from 'react';
import { useTCFD } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextArea, SmartTextInput } from '../../../components/shared';
import { Shield, Sparkles, RefreshCw, GitMerge, Calendar } from 'lucide-react';

const REVIEW_FREQUENCY_OPTIONS = ['每月', '每季', '每半年', '每年'];

const Step6_RiskMgmt: React.FC = () => {
    const { data, updateRiskManagement, addUnknownItem } = useTCFD();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        const profile = data.importedProfile;

        updateRiskManagement('ermIntegration', true);
        updateRiskManagement('reviewFrequency', '每季');
        updateRiskManagement('materialityThreshold', '財務影響大於年營收 1% 或聲譽影響高於 3 級');
        updateRiskManagement('identificationProcess',
            `${profile.companyName || '本公司'}之氣候風險識別流程如下：\n\n` +
            `1. **風險盤點**：永續部門每季彙整內外部氣候風險資訊\n` +
            `2. **評估分級**：以可能性-影響度矩陣評估風險等級\n` +
            `3. **整合 ERM**：重大氣候風險納入企業風險管理系統\n` +
            `4. **報告機制**：每季向永續委員會報告，重大風險即時上報董事會\n` +
            `5. **追蹤改善**：設定 KPI 追蹤風險控管成效`
        );

        setIsGenerating(false);

        addAssistantMessage(
            `已生成風險管理流程建議。\n\n**TCFD 風險管理揭露要點**：\n- (a) 識別與評估氣候風險的流程\n- (b) 管理氣候風險的流程\n- (c) 氣候風險如何整合入整體風險管理\n\n請根據實際流程調整內容。`,
            { stepId: state.currentStep, agentName: 'RiskManagementAgent' }
        );
    };

    const handleUnknown = (field: string) => {
        addUnknownItem({
            field,
            stepId: state.currentStep,
            stepName: '風險管理',
        });
    };

    return (
        <div className="step-6-risk-mgmt space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">風險管理</h2>
                <p className="text-slate-600">
                    說明貴公司識別、評估與管理氣候相關風險的流程。
                </p>
            </div>

            {/* AI Generation */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Shield className="w-5 h-5 text-slate-600" />
                            <h3 className="font-semibold text-slate-900">AI 生成風險管理流程</h3>
                        </div>
                        <p className="text-sm text-slate-600">
                            根據公司規模和產業特性，建議符合最佳實踐的風險管理流程。
                        </p>
                    </div>
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-slate-200 text-slate-700 cursor-wait'
                                : 'bg-slate-700 text-white hover:bg-slate-800'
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

            {/* ERM Integration */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <GitMerge className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">ERM 整合</h3>
                </div>

                <div className="flex items-center gap-4 mb-4">
                    <label className="text-sm text-slate-700">氣候風險是否已整合入企業風險管理 (ERM) 系統？</label>
                    <div className="flex gap-2">
                        <button
                            onClick={() => updateRiskManagement('ermIntegration', true)}
                            className={`px-4 py-2 rounded-lg text-sm ${data.riskManagement.ermIntegration
                                    ? 'bg-green-100 text-green-700 border-2 border-green-500'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                        >
                            是
                        </button>
                        <button
                            onClick={() => updateRiskManagement('ermIntegration', false)}
                            className={`px-4 py-2 rounded-lg text-sm ${!data.riskManagement.ermIntegration
                                    ? 'bg-red-100 text-red-700 border-2 border-red-500'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                        >
                            否
                        </button>
                    </div>
                </div>
            </div>

            {/* Review Frequency */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold">審查頻率</h3>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {REVIEW_FREQUENCY_OPTIONS.map((freq) => (
                        <button
                            key={freq}
                            onClick={() => updateRiskManagement('reviewFrequency', freq)}
                            className={`px-4 py-2 rounded-lg text-sm ${data.riskManagement.reviewFrequency === freq
                                    ? 'bg-green-100 text-green-700 border-2 border-green-500'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                        >
                            {freq}
                        </button>
                    ))}
                </div>

                <SmartTextInput
                    label="重大性閾值"
                    value={data.riskManagement.materialityThreshold}
                    onChange={(v) => updateRiskManagement('materialityThreshold', v)}
                    placeholder="e.g., 財務影響大於年營收 1%"
                    helpText="定義何時將氣候風險視為重大風險"
                    onUnknown={() => handleUnknown('重大性閾值')}
                />
            </div>

            {/* Identification Process */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <SmartTextArea
                    label="氣候風險識別與管理流程"
                    value={data.riskManagement.identificationProcess}
                    onChange={(v) => updateRiskManagement('identificationProcess', v)}
                    placeholder="說明貴公司如何識別、評估和管理氣候風險..."
                    minRows={6}
                    helpText="TCFD 核心揭露：識別、評估、管理氣候風險的流程"
                    onUnknown={() => handleUnknown('風險管理流程')}
                />
            </div>
        </div>
    );
};

export default Step6_RiskMgmt;
