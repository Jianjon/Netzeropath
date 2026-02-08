import React, { useState, useEffect } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import { SuggestionCard, SmartTextInput } from '../../shared';
import tcfdService from '../../../services/TCFDService';

export const GovernanceStep: React.FC = () => {
    const { projectContext, governanceOutput, saveAgentOutput } = useTCFD();
    const [isGenerating, setIsGenerating] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);

    // Generate governance suggestions when component mounts
    useEffect(() => {
        if (!governanceOutput && projectContext) {
            generateGovernanceSuggestions();
        }
    }, [projectContext]);

    const generateGovernanceSuggestions = async () => {
        if (!projectContext?.projectId) return;

        setIsGenerating(true);

        try {
            const result = await tcfdService.generateGovernance(projectContext.projectId);
            saveAgentOutput('governanceOutput', result);

            // Transform result to suggestions format for UI
            const newSuggestions = [
                {
                    id: '1',
                    title: '董事會氣候監督機制',
                    tags: [{ label: '董事會', color: 'blue' as const }],
                    description: result.insight_payload.board_oversight,
                    aiReasoning: '基於貴公司產業特性與 TCFD 建議，董事會需建立明確的監督機制。',
                },
                {
                    id: '2',
                    title: '管理階層執行角色',
                    tags: [{ label: '管理階層', color: 'green' as const }],
                    description: result.insight_payload.management_role,
                    aiReasoning: '明確的執行責任有助於確保氣候策略落地。',
                },
                {
                    id: '3',
                    title: '薪酬連結機制',
                    tags: [{ label: '薪酬', color: 'yellow' as const }],
                    description: result.insight_payload.remuneration_link || '尚未建立薪酬連結機制',
                    aiReasoning: '薪酬連結是展現董事會對氣候議題重視程度的有力證明。',
                },
            ];
            setSuggestions(newSuggestions);

        } catch (error) {
            console.error('Failed to generate governance suggestions:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAccept = (suggestion: any) => {
        console.log('Accepted:', suggestion);
        // In a real app, this would add the suggestion to a list of accepted governance items
        // For now, we just log it as a placeholder for future implementation
    };

    const handleEdit = (suggestion: any) => {
        console.log('Edit:', suggestion);
        // In a real app, this would open a modal to edit the suggestion
    };

    const handleDelete = (suggestionId: string) => {
        setSuggestions((prev) => prev.filter((s) => s.id !== suggestionId));
    };

    return (
        <div className="governance-step space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">治理架構</h2>
                <p className="text-gray-600">
                    定義貴公司的氣候治理架構，包括董事會監督機制與管理階層執行角色。
                </p>
            </div>

            {/* Generate Button (if not generated yet) */}
            {suggestions.length === 0 && !isGenerating && (
                <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                    <svg
                        className="w-16 h-16 mx-auto text-gray-400 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">準備好了嗎？</h3>
                    <p className="text-gray-600 mb-4">
                        AI 將根據貴公司的產業與規模，生成客製化的治理架構建議。
                    </p>
                    <button
                        onClick={generateGovernanceSuggestions}
                        className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                        生成治理建議
                    </button>
                </div>
            )}

            {/* Loading State */}
            {isGenerating && (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
                            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                        </div>
                    ))}
                </div>
            )}

            {/* Suggestions */}
            {suggestions.length > 0 && (
                <div className="space-y-4">
                    {suggestions.map((suggestion) => (
                        <SuggestionCard
                            key={suggestion.id}
                            title={suggestion.title}
                            tags={suggestion.tags}
                            description={suggestion.description}
                            aiReasoning={suggestion.aiReasoning}
                            onAccept={() => handleAccept(suggestion)}
                            onEdit={() => handleEdit(suggestion)}
                            onDelete={() => handleDelete(suggestion.id)}
                        />
                    ))}
                </div>
            )}

            {/* Teaching Block */}
            <div className="bg-purple-50 border border-purple-200 rounded-md p-4">
                <div className="flex items-start gap-3">
                    <svg
                        className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <div>
                        <p className="text-sm font-medium text-purple-900 mb-1">💡 什麼是「監督 vs. 執行」？</p>
                        <p className="text-sm text-purple-700">
                            <strong>監督 (Oversight)</strong>：董事會負責「審視」氣候策略與資本配置決策。<br />
                            <strong>執行 (Execution)</strong>：管理階層負責「評估」風險並「執行」具體行動。<br />
                            兩者分工明確，才能確保氣候議題獲得足夠重視。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
