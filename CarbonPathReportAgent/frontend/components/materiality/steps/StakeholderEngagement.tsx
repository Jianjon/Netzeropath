import React, { useState } from 'react';
import { useMateriality } from '../../../contexts/MaterialityContext';

export const StakeholderEngagement: React.FC = () => {
    const {
        stakeholderEngagement,
        industryAnalysis,
        triggerAgent,
        isLoading
    } = useMateriality();

    const [activeTab, setActiveTab] = useState<'stakeholders' | 'survey'>('stakeholders');

    const handleIdentifyStakeholders = async () => {
        await triggerAgent('StakeholderAgent', 'IdentifyStakeholders');
    };

    const handleDesignSurvey = async () => {
        if (!industryAnalysis?.recommended_issues) {
            alert('Please complete Industry Analysis first.');
            return;
        }
        await triggerAgent('StakeholderAgent', 'DesignAssessment', {
            potentialIssues: { insight_payload: industryAnalysis } // Pass the artifact structure expected by agent
        });
        setActiveTab('survey');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Step 2: Stakeholder Engagement</h2>
                <p className="text-gray-600">
                    Identify key stakeholders and design the engagement survey to gather their feedback on material issues.
                </p>

                {/* Tabs */}
                <div className="flex gap-4 mt-6 border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('stakeholders')}
                        className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'stakeholders'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        1. Stakeholder Identification
                    </button>
                    <button
                        onClick={() => setActiveTab('survey')}
                        disabled={!stakeholderEngagement?.stakeholder_groups}
                        className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'survey'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
                            }`}
                    >
                        2. Survey Design
                    </button>
                </div>
            </div>

            {/* Content: Stakeholder Identification */}
            {activeTab === 'stakeholders' && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Stakeholder Groups</h3>
                        <button
                            onClick={handleIdentifyStakeholders}
                            disabled={isLoading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 text-sm font-medium"
                        >
                            {isLoading ? 'Identifying...' : 'Identify Stakeholders'}
                        </button>
                    </div>

                    {stakeholderEngagement?.stakeholder_groups ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {stakeholderEngagement.stakeholder_groups.map((group: any) => (
                                <div key={group.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                                    <h4 className="font-bold text-gray-800">{group.name}</h4>
                                    <div className="mt-2 flex gap-4 text-sm text-gray-600">
                                        <div>
                                            <span className="font-medium">Dependency:</span> {group.default_scores?.dependency || 'N/A'}
                                        </div>
                                        <div>
                                            <span className="font-medium">Influence:</span> {group.default_scores?.influence || 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            Click "Identify Stakeholders" to generate a list of key stakeholder groups.
                        </div>
                    )}

                    {stakeholderEngagement?.stakeholder_groups && (
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleDesignSurvey}
                                disabled={isLoading}
                                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium flex items-center gap-2"
                            >
                                Proceed to Survey Design
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Content: Survey Design */}
            {activeTab === 'survey' && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Engagement Survey</h3>
                        <button
                            onClick={handleDesignSurvey}
                            disabled={isLoading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 text-sm font-medium"
                        >
                            {isLoading ? 'Generating...' : 'Regenerate Questions'}
                        </button>
                    </div>

                    {stakeholderEngagement?.question_bank ? (
                        <div className="space-y-6">
                            {/* Mock display of questions - assuming structure based on agent output */}
                            {/* In real app, we would map over question_bank */}
                            <div className="p-4 border border-blue-100 bg-blue-50 rounded-lg">
                                <h4 className="font-bold text-blue-900 mb-2">Survey Preview</h4>
                                <p className="text-sm text-blue-800">
                                    The AI has generated specific survey questions for each material issue to assess stakeholder concerns.
                                </p>
                            </div>

                            {/* Placeholder for question list */}
                            <div className="border border-gray-200 rounded-lg divide-y divide-gray-200">
                                {industryAnalysis?.recommended_issues?.slice(0, 3).map((issue: any, index: number) => (
                                    <div key={issue.id} className="p-4">
                                        <h5 className="font-semibold text-gray-800 mb-2">{issue.name}</h5>
                                        <p className="text-sm text-gray-600 mb-2">Q: How significant do you consider the impact of {issue.name} on our long-term sustainability?</p>
                                        <div className="flex gap-2 text-xs text-gray-500">
                                            <span className="bg-gray-100 px-2 py-1 rounded">Positive Scenario: Improved brand reputation</span>
                                            <span className="bg-gray-100 px-2 py-1 rounded">Negative Scenario: Regulatory fines</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            Click "Generate Questions" to create the survey based on identified stakeholders and issues.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
