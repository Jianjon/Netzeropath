import React, { useState, useEffect } from 'react';
import { useMateriality } from '../../../contexts/MaterialityContext';
import { INDUSTRIES } from '../../../constants/materialityPresets';

const REGIONS = ['Taiwan', 'China', 'Southeast Asia', 'North America', 'Europe', 'Global'];

export const IndustrySelection: React.FC = () => {
    const {
        projectContext,
        updateProjectContext,
        triggerAgent,
        industryAnalysis,
        isLoading
    } = useMateriality();

    const [localIndustry, setLocalIndustry] = useState(projectContext?.industry || '');
    const [localRegion, setLocalRegion] = useState(projectContext?.region || 'Taiwan');

    // Update local state if context changes (e.g. loaded from save)
    useEffect(() => {
        if (projectContext?.industry) setLocalIndustry(projectContext.industry);
        if (projectContext?.region) setLocalRegion(projectContext.region);
    }, [projectContext]);

    const handleAnalyze = async () => {
        if (!localIndustry) return;

        // 1. Update Context
        updateProjectContext({
            industry: localIndustry,
            region: localRegion,
            companyName: projectContext?.companyName || 'My Company', // Default if not set
            businessModel: projectContext?.businessModel || 'General',
            sustainabilityGoals: projectContext?.sustainabilityGoals || []
        });

        // 2. Trigger Agent
        await triggerAgent('IndustryAnalystAgent', 'AnalyzeIndustry', {
            industry: localIndustry,
            region: localRegion
        });
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Step 1: Industry Analysis</h2>
                <p className="text-gray-600">
                    Select your industry and region to let our AI Analyst identify the most relevant ESG material issues for your company.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                        <select
                            value={localIndustry}
                            onChange={(e) => setLocalIndustry(e.target.value)}
                            className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="" disabled>Select an industry...</option>
                            {INDUSTRIES.map(ind => (
                                <option key={ind.key} value={ind.key}>{ind.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Region</label>
                        <select
                            value={localRegion}
                            onChange={(e) => setLocalRegion(e.target.value)}
                            className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            {REGIONS.map(reg => (
                                <option key={reg} value={reg}>{reg}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-6">
                    <button
                        onClick={handleAnalyze}
                        disabled={isLoading || !localIndustry}
                        className={`
                            px-6 py-3 rounded-md font-medium text-white transition-all
                            flex items-center gap-2
                            ${isLoading || !localIndustry
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                            }
                        `}
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Analyzing Industry Context...
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                                Generate Material Issues
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Results Section */}
            {industryAnalysis && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-slide-up">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-gray-800">Recommended Material Issues</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            {industryAnalysis.recommended_issues.length} Issues Identified
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {industryAnalysis.recommended_issues.map((issue: any) => (
                            <div
                                key={issue.id}
                                className={`
                                    p-4 rounded-lg border transition-all hover:shadow-md
                                    ${issue.is_locked
                                        ? 'bg-red-50 border-red-200'
                                        : issue.is_custom
                                            ? 'bg-purple-50 border-purple-200'
                                            : 'bg-white border-gray-200 hover:border-blue-300'
                                    }
                                `}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-semibold text-gray-900">{issue.name}</h4>
                                    {issue.is_locked && (
                                        <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
                                            Mandatory
                                        </span>
                                    )}
                                    {issue.is_custom && (
                                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                                            Custom
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                    {issue.reason || 'Recommended based on industry standards.'}
                                </p>
                                <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span>{issue.recommendation_level}</span>
                                    {/* Checkbox could go here for selection if we want manual filtering in Step 1 */}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
