import React, { useState } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import tcfdService from '../../../services/TCFDService';

export const ReportStep: React.FC = () => {
    const { projectContext, report, saveAgentOutput } = useTCFD();
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!projectContext?.projectId) return;

        setIsGenerating(true);
        setError(null);

        try {
            const result = await tcfdService.generateReport(projectContext.projectId);
            saveAgentOutput('report', result);
        } catch (err: any) {
            console.error('Failed to generate report:', err);
            setError(err.message || '生成失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
    };

    const completeness = report?.insight_payload?.completeness;

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">報告生成 (Final Report)</h2>
                <p className="text-gray-600">
                    AI 將整合前述所有步驟的產出，編寫符合 TCFD 建議架構的最終報告草稿，並進行邏輯一致性檢查。
                </p>
            </div>

            {/* Action Area */}
            {!report && (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <div className="mb-4 text-gray-500">尚未生成報告</div>
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className={`px-6 py-3 rounded-md text-white font-medium transition-colors ${isGenerating ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {isGenerating ? 'AI 正在撰寫報告...' : '生成 TCFD 報告'}
                    </button>
                    {error && <p className="mt-4 text-red-600">{error}</p>}
                </div>
            )}

            {/* Results Display */}
            {report && (
                <div className="space-y-6">
                    {/* Completeness Check */}
                    {completeness && (
                        <div className="bg-white rounded-lg border border-gray-200 p-4">
                            <h3 className="font-semibold text-gray-900 mb-3">完整性檢查 (Completeness Check)</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className={`flex items-center ${completeness.governance ? 'text-green-600' : 'text-red-500'}`}>
                                    <span className="mr-2">{completeness.governance ? '✅' : '❌'}</span> 治理
                                </div>
                                <div className={`flex items-center ${completeness.strategy ? 'text-green-600' : 'text-red-500'}`}>
                                    <span className="mr-2">{completeness.strategy ? '✅' : '❌'}</span> 策略
                                </div>
                                <div className={`flex items-center ${completeness.risk_management ? 'text-green-600' : 'text-red-500'}`}>
                                    <span className="mr-2">{completeness.risk_management ? '✅' : '❌'}</span> 風險管理
                                </div>
                                <div className={`flex items-center ${completeness.metrics ? 'text-green-600' : 'text-red-500'}`}>
                                    <span className="mr-2">{completeness.metrics ? '✅' : '❌'}</span> 指標與目標
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Report Draft */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-900">TCFD 報告草稿</h3>
                            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                                下載 PDF
                            </button>
                        </div>
                        <div className="p-8 prose prose-blue max-w-none">
                            <div className="whitespace-pre-wrap font-serif text-gray-800 leading-relaxed">
                                {report.insight_payload.report_draft}
                            </div>
                        </div>
                    </div>

                    {/* Logic Check */}
                    {report.insight_payload.logic_check && report.insight_payload.logic_check.length > 0 && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                            <h3 className="font-semibold text-yellow-900 mb-3">邏輯檢查建議 (Logic Check)</h3>
                            <ul className="list-disc list-inside space-y-1 text-yellow-800 text-sm">
                                {report.insight_payload.logic_check.map((check, idx) => (
                                    <li key={idx}>{check}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex justify-end">
                        <button
                            onClick={handleGenerate}
                            className="text-sm text-blue-600 hover:text-blue-800 underline"
                        >
                            重新生成
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
