import React, { useState } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import tcfdService from '../../../services/TCFDService';

export const MetricsStep: React.FC = () => {
    const { projectContext, metrics, saveAgentOutput } = useTCFD();
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!projectContext?.projectId) return;

        setIsGenerating(true);
        setError(null);

        try {
            const result = await tcfdService.generateMetrics(projectContext.projectId);
            saveAgentOutput('metrics', result);
        } catch (err: any) {
            console.error('Failed to generate metrics:', err);
            setError(err.message || '生成失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
    };

    const strategies = metrics?.insight_payload?.strategies || [];
    const kpis = metrics?.insight_payload?.kpis || [];
    const resources = metrics?.insight_payload?.resource_needs;

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">指標與目標 (Metrics & Targets)</h2>
                <p className="text-gray-600">
                    AI 將根據情境分析結果，建議具體的應對策略、關鍵績效指標 (KPIs) 及科學基礎減量目標 (SBTs)。
                </p>
            </div>

            {/* Action Area */}
            {!metrics && (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <div className="mb-4 text-gray-500">尚未制定指標與目標</div>
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className={`px-6 py-3 rounded-md text-white font-medium transition-colors ${isGenerating ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {isGenerating ? 'AI 正在規劃策略...' : '生成指標與目標'}
                    </button>
                    {error && <p className="mt-4 text-red-600">{error}</p>}
                </div>
            )}

            {/* Results Display */}
            {metrics && (
                <div className="space-y-8">
                    {/* Strategies Section */}
                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                            <h3 className="font-semibold text-gray-900">應對策略 (Response Strategies)</h3>
                        </div>
                        <div className="p-6">
                            <div className="grid gap-4">
                                {strategies.map((strategy, idx) => (
                                    <div key={idx} className="flex items-start p-4 bg-gray-50 rounded-lg border border-gray-100">
                                        <span className={`
                                            inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-4 mt-1
                                            ${strategy.type === 'Mitigation' ? 'bg-green-100 text-green-800' :
                                                strategy.type === 'Adaptation' ? 'bg-blue-100 text-blue-800' :
                                                    strategy.type === 'Transfer' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-gray-100 text-gray-800'}
                                        `}>
                                            {strategy.type}
                                        </span>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900">{strategy.action}</p>
                                            <p className="text-sm text-gray-500 mt-1">目標: {strategy.target}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* KPIs Section */}
                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                            <h3 className="font-semibold text-gray-900">關鍵績效指標 (KPIs)</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">指標名稱</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">單位</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">基準年數值</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">目標</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SBTi 一致性</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {kpis.map((kpi, idx) => (
                                        <tr key={idx}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{kpi.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{kpi.unit}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{kpi.baseline}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">{kpi.target}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {kpi.sbti_aligned ? (
                                                    <span className="text-green-600 flex items-center">
                                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                                        Yes
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400">No</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Resources Section */}
                    {resources && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                            <h3 className="font-semibold text-blue-900 mb-3">資源需求預估</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-white p-4 rounded border border-blue-100">
                                    <span className="text-sm text-gray-500 block">資本支出 (CapEx)</span>
                                    <span className="text-lg font-medium text-gray-900">{resources.capex || 'N/A'}</span>
                                </div>
                                <div className="bg-white p-4 rounded border border-blue-100">
                                    <span className="text-sm text-gray-500 block">營運支出 (OpEx)</span>
                                    <span className="text-lg font-medium text-gray-900">{resources.opex || 'N/A'}</span>
                                </div>
                            </div>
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
