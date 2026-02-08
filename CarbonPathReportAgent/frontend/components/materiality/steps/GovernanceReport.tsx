import React, { useState } from 'react';
import { useMateriality } from '../../../contexts/MaterialityContext';

export const GovernanceReport: React.FC = () => {
    const {
        governanceReview,
        finalReport,
        doubleMateriality,
        triggerAgent,
        isLoading
    } = useMateriality();

    const [activeTab, setActiveTab] = useState<'governance' | 'report'>('governance');

    const handleGovernanceReview = async () => {
        if (!doubleMateriality?.double_materiality_matrix) {
            alert('Please complete Double Materiality Assessment first.');
            return;
        }

        await triggerAgent('GovernanceAgent', 'ReviewAndLock', {
            doubleMaterialityMatrix: doubleMateriality.double_materiality_matrix
        });
    };

    const handleGenerateReport = async () => {
        if (!governanceReview?.locked_material_topics) {
            alert('Please complete Governance Review first.');
            return;
        }

        await triggerAgent('ReportRefinerAgent', 'GenerateReportData', {
            lockedMaterialTopics: governanceReview.locked_material_topics,
            doubleMaterialityMatrix: doubleMateriality?.double_materiality_matrix
        });
        setActiveTab('report');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Step 5: Governance & Reporting</h2>
                <p className="text-gray-600">
                    Finalize the material topics with Board oversight and generate the ESG report data.
                </p>

                {/* Tabs */}
                <div className="flex gap-4 mt-6 border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('governance')}
                        className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'governance'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        1. Governance Review
                    </button>
                    <button
                        onClick={() => setActiveTab('report')}
                        disabled={!finalReport}
                        className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'report'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
                            }`}
                    >
                        2. Final Report
                    </button>
                </div>
            </div>

            {/* Content: Governance Review */}
            {activeTab === 'governance' && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Board Oversight & Compliance</h3>
                        <button
                            onClick={handleGovernanceReview}
                            disabled={isLoading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 text-sm font-medium"
                        >
                            {isLoading ? 'Reviewing...' : 'Start Governance Review'}
                        </button>
                    </div>

                    {governanceReview ? (
                        <div className="space-y-6">
                            {/* Board Briefing */}
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <h4 className="font-bold text-gray-900 mb-2">Board Briefing Summary</h4>
                                <div className="prose prose-sm max-w-none text-gray-700">
                                    {/* Mock content rendering */}
                                    <p>{governanceReview.board_briefing?.summary || 'The Board has reviewed the materiality assessment process and confirmed alignment with AA1000 principles.'}</p>

                                    <h5 className="font-semibold mt-4">Key Risks & Opportunities</h5>
                                    <ul className="list-disc pl-5">
                                        {governanceReview.board_briefing?.risks?.map((risk: string, i: number) => (
                                            <li key={i}>{risk}</li>
                                        )) || <li>Data Privacy regulations emerging in EU.</li>}
                                    </ul>
                                </div>
                            </div>

                            {/* Locked Topics */}
                            <div>
                                <h4 className="font-bold text-gray-900 mb-3">Locked Material Topics</h4>
                                <div className="flex flex-wrap gap-2">
                                    {governanceReview.locked_material_topics.map((topic: any) => (
                                        <span key={topic.id} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-200">
                                            {topic.name}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t border-gray-100">
                                <button
                                    onClick={handleGenerateReport}
                                    disabled={isLoading}
                                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium flex items-center gap-2"
                                >
                                    Generate Final Report
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            Click "Start Governance Review" to validate the assessment and lock material topics.
                        </div>
                    )}
                </div>
            )}

            {/* Content: Final Report */}
            {activeTab === 'report' && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Unified ESG Data Model</h3>
                        <div className="flex gap-2">
                            <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50">
                                Export JSON
                            </button>
                            <button className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                                Download PDF
                            </button>
                        </div>
                    </div>

                    {finalReport ? (
                        <div className="space-y-6">
                            {/* Metadata */}
                            <div className="grid grid-cols-3 gap-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                                <div>
                                    <span className="text-xs text-blue-600 font-semibold uppercase">Company</span>
                                    <div className="font-bold text-blue-900">{finalReport.report_metadata?.company_name || 'TechCorp'}</div>
                                </div>
                                <div>
                                    <span className="text-xs text-blue-600 font-semibold uppercase">Year</span>
                                    <div className="font-bold text-blue-900">{finalReport.report_metadata?.reporting_year || '2024'}</div>
                                </div>
                                <div>
                                    <span className="text-xs text-blue-600 font-semibold uppercase">Frameworks</span>
                                    <div className="font-bold text-blue-900">GRI, SASB</div>
                                </div>
                            </div>

                            {/* Material Topics Disclosure Preview */}
                            <div className="border border-gray-200 rounded-lg overflow-hidden">
                                <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 font-semibold text-gray-700">
                                    GRI 3-3 Management Approach Preview
                                </div>
                                <div className="divide-y divide-gray-200">
                                    {finalReport.material_topics?.map((topic: any) => (
                                        <div key={topic.topic_id} className="p-4 hover:bg-gray-50 transition-colors">
                                            <h5 className="font-bold text-gray-800 mb-2">{topic.topic_name}</h5>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                                <div>
                                                    <span className="font-semibold text-gray-600 block mb-1">Policy</span>
                                                    <p className="text-gray-600 line-clamp-3">{topic.management_approach?.policy?.description || 'Policy description...'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-semibold text-gray-600 block mb-1">Actions</span>
                                                    <p className="text-gray-600 line-clamp-3">{topic.management_approach?.actions?.description || 'Actions description...'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-semibold text-gray-600 block mb-1">Evaluation</span>
                                                    <p className="text-gray-600 line-clamp-3">{topic.management_approach?.evaluation?.description || 'Evaluation description...'}</p>
                                                </div>
                                            </div>

                                            <div className="mt-3 pt-3 border-t border-gray-100 flex gap-4">
                                                <div className="text-xs">
                                                    <span className="font-semibold text-gray-500">Metric:</span>
                                                    <span className="ml-1 bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">
                                                        {topic.metrics?.[0]?.name || 'KPI-1'}
                                                    </span>
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-semibold text-gray-500">Target:</span>
                                                    <span className="ml-1 bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">
                                                        {topic.targets?.[0]?.description || 'Target-1'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            Report data will appear here after generation.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
