import React, { useState } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import tcfdService from '../../../services/TCFDService';

export const ScenarioStep: React.FC = () => {
    const { projectContext, scenarios, saveAgentOutput } = useTCFD();
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!projectContext?.projectId) return;

        setIsGenerating(true);
        setError(null);

        try {
            const result = await tcfdService.runScenarios(projectContext.projectId);
            saveAgentOutput('scenarios', result);
        } catch (err: any) {
            console.error('Failed to run scenarios:', err);
            setError(err.message || '分析失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
    };

    const scenarioList = scenarios?.insight_payload?.scenarios || [];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">情境分析 (Scenario Analysis)</h2>
                <p className="text-gray-600">
                    AI 將模擬不同氣候情境（如 1.5°C 轉型情境 vs. &gt;2.7°C 暖化情境）下的財務衝擊與韌性。
                </p>
            </div>

            {/* Action Area */}
            {!scenarios && (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                    <div className="mb-4 text-gray-500">尚未進行情境分析</div>
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className={`px-6 py-3 rounded-md text-white font-medium transition-colors ${isGenerating ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {isGenerating ? 'AI 正在模擬情境...' : '執行情境分析'}
                    </button>
                    {error && <p className="mt-4 text-red-600">{error}</p>}
                </div>
            )}

            {/* Results Display */}
            {scenarios && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {scenarioList.map((scenario, idx) => (
                            <div key={idx} className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                                    <h3 className="font-bold text-lg text-gray-900">{scenario.name}</h3>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {scenario.temperature}
                                    </span>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">財務衝擊預估</h4>
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex justify-between">
                                                <span className="text-gray-600">營收 (Revenue):</span>
                                                <span className="font-medium text-gray-900 text-right w-1/2">{scenario.financial_impacts.revenue}</span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span className="text-gray-600">支出 (Expenditures):</span>
                                                <span className="font-medium text-gray-900 text-right w-1/2">{scenario.financial_impacts.expenditures}</span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span className="text-gray-600">資產 (Assets):</span>
                                                <span className="font-medium text-gray-900 text-right w-1/2">{scenario.financial_impacts.assets}</span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span className="text-gray-600">資本 (Capital):</span>
                                                <span className="font-medium text-gray-900 text-right w-1/2">{scenario.financial_impacts.capital}</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="pt-4 border-t border-gray-100">
                                        <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">韌性評估</h4>
                                        <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 p-3 rounded">
                                            {scenario.resilience_assessment}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleGenerate}
                            className="text-sm text-blue-600 hover:text-blue-800 underline"
                        >
                            重新分析
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
