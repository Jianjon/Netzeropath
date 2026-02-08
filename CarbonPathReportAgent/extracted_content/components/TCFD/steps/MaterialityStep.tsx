import React, { useState, useEffect } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import tcfdService from '../../../services/TCFDService';
import { MaterialityAssessment } from '../../../services/types';

export const MaterialityStep: React.FC = () => {
    const { projectContext, materiality, saveAgentOutput } = useTCFD();
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Auto-generate if not present (optional, maybe better to let user click)
    // For now, let's stick to manual trigger to avoid accidental costs/waits

    const handleGenerate = async () => {
        if (!projectContext?.projectId) return;

        setIsGenerating(true);
        setError(null);

        try {
            const result = await tcfdService.assessMateriality(projectContext.projectId);
            saveAgentOutput('materiality', result);
        } catch (err: any) {
            console.error('Failed to assess materiality:', err);
            setError(err.message || '生成失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
    };

    const highPriorityRisks = materiality?.insight_payload?.high_priority_risks || [];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">重大性評估 (Materiality Assessment)</h2>
                <p className="text-gray-600">
                    AI 將分析風險庫與資產清單，評估每個風險的「發生機率」與「財務衝擊」，並篩選出高優先級風險。
                </p>
            </div>

            {/* Action Area */}
            {!materiality && (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <div className="mb-4 text-gray-500">尚未進行評估</div>
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className={`px-6 py-3 rounded-md text-white font-medium transition-colors ${isGenerating ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {isGenerating ? 'AI 正在評估中...' : '開始重大性評估'}
                    </button>
                    {error && <p className="mt-4 text-red-600">{error}</p>}
                </div>
            )}

            {/* Results Display */}
            {materiality && (
                <div className="space-y-6">
                    {/* High Priority Risks Table */}
                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                            <h3 className="font-semibold text-gray-900">高優先級風險清單</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">機率 (1-5)</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">衝擊 (1-5)</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">重大性分數</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">受影響資產</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {highPriorityRisks.map((risk, idx) => (
                                        <tr key={idx}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{risk.risk_id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{risk.likelihood}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{risk.impact}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">{risk.materiality_score}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                <div className="flex flex-wrap gap-1">
                                                    {risk.affected_assets.map((asset, i) => (
                                                        <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                                            {asset}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Matrix Placeholder (Visual) */}
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <h3 className="font-semibold text-gray-900 mb-4">重大性矩陣 (Materiality Matrix)</h3>
                        <div className="relative w-full max-w-md mx-auto aspect-square bg-gray-50 border border-gray-300 rounded-lg p-4">
                            {/* Axis Labels */}
                            <div className="absolute bottom-[-24px] left-0 right-0 text-center text-sm text-gray-500">財務衝擊 (Impact) →</div>
                            <div className="absolute left-[-24px] top-0 bottom-0 flex items-center justify-center">
                                <span className="transform -rotate-90 text-sm text-gray-500">發生機率 (Likelihood) →</span>
                            </div>

                            {/* Grid Lines */}
                            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                                <div className="border-r border-b border-gray-200 bg-green-50/50"></div>
                                <div className="border-b border-gray-200 bg-yellow-50/50"></div>
                                <div className="border-r border-gray-200 bg-yellow-50/50"></div>
                                <div className="bg-red-50/50"></div>
                            </div>

                            {/* Points */}
                            {highPriorityRisks.map((risk, idx) => (
                                <div
                                    key={idx}
                                    className="absolute w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center shadow-sm transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform cursor-pointer"
                                    style={{
                                        left: `${(risk.impact / 5) * 100}%`,
                                        bottom: `${(risk.likelihood / 5) * 100}%`,
                                    }}
                                    title={`Risk: ${risk.risk_id} (L:${risk.likelihood}, I:${risk.impact})`}
                                >
                                    {idx + 1}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleGenerate}
                            className="text-sm text-blue-600 hover:text-blue-800 underline"
                        >
                            重新評估
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
