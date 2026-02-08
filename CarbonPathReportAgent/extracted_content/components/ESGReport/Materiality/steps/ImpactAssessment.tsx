import React from 'react';
import { useMateriality } from '../../../contexts/MaterialityContext';

export const ImpactAssessment: React.FC = () => {
    const {
        impactAssessment,
        industryAnalysis,
        triggerAgent,
        isLoading
    } = useMateriality();

    const handleAnalyzeImpact = async () => {
        if (!industryAnalysis?.recommended_issues) {
            alert('Please complete Industry Analysis first.');
            return;
        }

        // Mock survey results and weights for now
        const mockSurveyResults = industryAnalysis.recommended_issues.map((issue: any) => ({
            issueId: issue.id,
            scores: [4, 5, 3, 4] // Mock scores from stakeholders
        }));

        const mockWeights = {
            'Employees': 0.3,
            'Customers': 0.4,
            'Investors': 0.3
        };

        await triggerAgent('ImpactAnalyzerAgent', 'CalculateImpact', {
            surveyResults: mockSurveyResults,
            stakeholderWeights: mockWeights
        });
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Step 3: Impact Assessment</h2>
                <p className="text-gray-600">
                    Analyze the survey results to determine the "Impact Materiality" score for each issue.
                </p>

                <div className="mt-6">
                    <button
                        onClick={handleAnalyzeImpact}
                        disabled={isLoading}
                        className={`
                            px-6 py-3 rounded-md font-medium text-white transition-all
                            flex items-center gap-2
                            ${isLoading
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
                            }
                        `}
                    >
                        {isLoading ? 'Analyzing Impact...' : 'Calculate Impact Scores'}
                    </button>
                </div>
            </div>

            {/* Results */}
            {impactAssessment?.impact_assessment && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-slide-up">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Impact Analysis Results</h3>

                    <div className="space-y-4">
                        {impactAssessment.impact_assessment.map((item: any) => (
                            <div key={item.issue_id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                                <div className="w-1/3 font-semibold text-gray-800">{item.issue_name}</div>
                                <div className="flex-1">
                                    <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500 transition-all duration-1000 ease-out"
                                            style={{ width: `${(item.score / 5) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="w-16 text-right font-bold text-blue-700">
                                    {item.score.toFixed(1)} / 5.0
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
