import React, { useState } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import tcfdService from '../../../services/TCFDService';

export const RiskManagementStep: React.FC = () => {
    const { projectContext, riskProcess, saveAgentOutput } = useTCFD();
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!projectContext?.projectId) return;

        setIsGenerating(true);
        setError(null);

        try {
            const result = await tcfdService.defineRiskProcess(projectContext.projectId);
            saveAgentOutput('riskProcess', result);
        } catch (err: any) {
            console.error('Failed to define risk process:', err);
            setError(err.message || '定義失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">風險管理 (Risk Management)</h2>
                <p className="text-gray-600">
                    AI 將協助定義氣候風險的識別、評估與管理流程，並說明如何將其整合至現有的企業風險管理 (ERM) 架構中。
                </p>
            </div>

            {/* Action Area */}
            {!riskProcess && (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <div className="mb-4 text-gray-500">尚未定義風險管理流程</div>
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className={`px-6 py-3 rounded-md text-white font-medium transition-colors ${isGenerating ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {isGenerating ? 'AI 正在定義流程...' : '定義風險管理流程'}
                    </button>
                    {error && <p className="mt-4 text-red-600">{error}</p>}
                </div>
            )}

            {/* Results Display */}
            {riskProcess && (
                <div className="space-y-6">
                    {/* Process Flow */}
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                            <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                            風險管理流程 (Process Flow)
                        </h3>
                        <div className="prose prose-sm max-w-none text-gray-700 bg-gray-50 p-4 rounded-md">
                            <p className="whitespace-pre-wrap">{riskProcess.insight_payload.process_flow}</p>
                        </div>
                    </div>

                    {/* ERM Integration */}
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                            <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                            ERM 整合 (Integration)
                        </h3>
                        <div className="prose prose-sm max-w-none text-gray-700 bg-gray-50 p-4 rounded-md">
                            <p className="whitespace-pre-wrap">{riskProcess.insight_payload.erm_integration}</p>
                        </div>
                    </div>

                    {/* Monitoring */}
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                            監控與報告 (Monitoring)
                        </h3>
                        <div className="prose prose-sm max-w-none text-gray-700 bg-gray-50 p-4 rounded-md">
                            <p className="whitespace-pre-wrap">{riskProcess.insight_payload.monitoring}</p>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleGenerate}
                            className="text-sm text-blue-600 hover:text-blue-800 underline"
                        >
                            重新定義
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
