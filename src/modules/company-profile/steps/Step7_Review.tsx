import React from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { GapSummaryPanel } from '../../../components/shared';
import { CheckCircle2, FileDown, ArrowRight, AlertTriangle } from 'lucide-react';

const Step7_Review: React.FC = () => {
    const { data } = useProfile();
    const { state, markAsComplete } = useModule();
    const { addAssistantMessage } = useAIAssistant();

    const handleExport = () => {
        // TODO: Implement actual export
        addAssistantMessage(
            `公司輪廓已準備匯出！\n\n此輪廓將作為以下模組的基礎資料：\n- M1 SASB：產業特定議題\n- M2 IFRS S1：一般永續揭露\n- M3 TCFD：氣候揭露\n- M4 IFRS S2：財務量化`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    const handleComplete = () => {
        markAsComplete();
        addAssistantMessage(
            `恭喜！M0 企業背景模組已完成。\n\n您可以繼續前往下一個模組開始永續揭露之旅。建議順序：\n1. M1 SASB（產業特定議題）\n2. M2 IFRS S1（一般永續揭露）\n3. M3 TCFD（氣候揭露）\n4. M4 IFRS S2（財務量化）`,
            { stepId: state.currentStep }
        );
    };

    const handleGapItemClick = (item: any) => {
        addAssistantMessage(
            `關於「${item.field}」的盲點：\n\n這個項目在步驟 ${item.stepId + 1}「${item.stepName}」中被標記。\n\n**建議行動**：\n- 向相關部門索取資料\n- 查閱公司內部文件\n- 與主管確認\n\n完成後您可以回到該步驟補充資訊。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    const completionStats = {
        totalFields: 12,
        filledFields: [
            data.companyName,
            data.industry,
            data.region.length > 0,
            data.revenueScale,
            data.description,
            data.sasbSectors.length > 0,
            data.materialTopics.length > 0,
            data.governance.boardOversight,
            data.governance.sustainabilityRole,
            data.profileFinal,
        ].filter(Boolean).length,
        unknownCount: data.unknownItems.length,
    };

    const completionPercent = Math.round((completionStats.filledFields / completionStats.totalFields) * 100);

    return (
        <div className="step-7-review space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">審閱與確認</h2>
                <p className="text-slate-600">
                    檢視完成狀況，確認盲點項目，並匯出至其他模組。
                </p>
            </div>

            {/* Completion Summary */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-800">完成度概覽</h3>
                    <span className={`
                        px-3 py-1 rounded-full text-sm font-medium
                        ${completionPercent >= 80
                            ? 'bg-green-100 text-green-700'
                            : completionPercent >= 50
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-red-100 text-red-700'
                        }
                    `}>
                        {completionPercent}% 完成
                    </span>
                </div>

                {/* Progress Bar */}
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-4">
                    <div
                        className={`h-full transition-all duration-500 ${completionPercent >= 80 ? 'bg-green-500' :
                                completionPercent >= 50 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                        style={{ width: `${completionPercent}%` }}
                    />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <p className="text-2xl font-bold text-slate-800">{completionStats.filledFields}</p>
                        <p className="text-xs text-slate-500">已填寫欄位</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <p className="text-2xl font-bold text-slate-800">{completionStats.totalFields - completionStats.filledFields}</p>
                        <p className="text-xs text-slate-500">空白欄位</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-lg">
                        <p className="text-2xl font-bold text-amber-700">{completionStats.unknownCount}</p>
                        <p className="text-xs text-amber-600">策略盲點</p>
                    </div>
                </div>
            </div>

            {/* Gap Summary */}
            <GapSummaryPanel
                items={data.unknownItems}
                onItemClick={handleGapItemClick}
                onExport={() => console.log('Export gaps')}
            />

            {/* Final Profile Preview */}
            {data.profileFinal && (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                        <div className="flex items-center gap-2 text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span className="font-medium">最終輪廓</span>
                        </div>
                    </div>
                    <div className="p-6 max-h-64 overflow-y-auto">
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                            {data.profileFinal}
                        </pre>
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <div>
                    <p className="font-medium text-slate-800 mb-1">準備好了嗎？</p>
                    <p className="text-sm text-slate-600">
                        完成後此輪廓將可供其他模組使用。
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        <FileDown className="w-4 h-4" />
                        匯出輪廓
                    </button>
                    <button
                        onClick={handleComplete}
                        className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                        完成模組
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Warning if low completion */}
            {completionPercent < 50 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                        <div>
                            <p className="text-sm font-medium text-amber-900">完成度較低</p>
                            <p className="text-sm text-amber-700">
                                建議在繼續之前補充更多資訊，以確保後續模組能獲得足夠的上下文。
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Step7_Review;
