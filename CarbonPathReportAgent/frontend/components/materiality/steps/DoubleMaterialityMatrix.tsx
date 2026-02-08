import React from 'react';
import { useMateriality } from '../../../contexts/MaterialityContext';

export const DoubleMaterialityMatrix: React.FC = () => {
    const {
        doubleMateriality,
        impactAssessment,
        triggerAgent,
        isLoading
    } = useMateriality();

    const handleGenerateMatrix = async () => {
        if (!impactAssessment?.impact_assessment) {
            alert('Please complete Impact Assessment first.');
            return;
        }

        // Mock impact matrix structure for agent
        const mockImpactMatrix = impactAssessment.impact_assessment.map((item: any) => ({
            issueId: item.issue_id,
            impactScore: item.score,
            financialScore: Math.random() * 5 // Mock financial score for now
        }));

        await triggerAgent('DoubleMaterialityAgent', 'AssessDoubleMateriality', {
            impactMatrix: mockImpactMatrix
        });
    };

    // Simple Scatter Plot Component
    const MatrixPlot = ({ data }: { data: any[] }) => {
        const size = 500;
        const padding = 50;
        const plotSize = size - padding * 2;

        return (
            <svg width={size} height={size} className="bg-white border border-gray-200 rounded-lg shadow-sm">
                {/* Background Quadrants */}
                <rect x={padding} y={padding} width={plotSize / 2} height={plotSize / 2} fill="#f3f4f6" /> {/* Low/High */}
                <rect x={padding + plotSize / 2} y={padding} width={plotSize / 2} height={plotSize / 2} fill="#fee2e2" /> {/* High/High - Critical */}
                <rect x={padding} y={padding + plotSize / 2} width={plotSize / 2} height={plotSize / 2} fill="#f9fafb" /> {/* Low/Low */}
                <rect x={padding + plotSize / 2} y={padding + plotSize / 2} width={plotSize / 2} height={plotSize / 2} fill="#f3f4f6" /> {/* High/Low */}

                {/* Axes */}
                <line x1={padding} y1={size - padding} x2={size - padding} y2={size - padding} stroke="#374151" strokeWidth="2" />
                <line x1={padding} y1={padding} x2={padding} y2={size - padding} stroke="#374151" strokeWidth="2" />

                {/* Labels */}
                <text x={size / 2} y={size - 10} textAnchor="middle" className="text-sm font-bold fill-gray-700">Financial Materiality (Outside-In)</text>
                <text x={15} y={size / 2} textAnchor="middle" transform={`rotate(-90, 15, ${size / 2})`} className="text-sm font-bold fill-gray-700">Impact Materiality (Inside-Out)</text>

                {/* Threshold Lines */}
                <line x1={padding + plotSize / 2} y1={padding} x2={padding + plotSize / 2} y2={size - padding} stroke="#9ca3af" strokeDasharray="4" />
                <line x1={padding} y1={padding + plotSize / 2} x2={size - padding} y2={padding + plotSize / 2} stroke="#9ca3af" strokeDasharray="4" />

                {/* Points */}
                {data.map((point, i) => {
                    const x = padding + (point.financial_score / 5) * plotSize;
                    const y = (size - padding) - (point.impact_score / 5) * plotSize;

                    return (
                        <g key={i} className="group cursor-pointer">
                            <circle cx={x} cy={y} r="6" fill={point.is_material ? "#ef4444" : "#3b82f6"} opacity="0.8" />
                            <text x={x + 10} y={y} className="text-xs fill-gray-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                {point.issue_name}
                            </text>
                        </g>
                    );
                })}
            </svg>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Step 4: Double Materiality Matrix</h2>
                <p className="text-gray-600">
                    Visualize the intersection of Impact Materiality and Financial Materiality to identify critical issues.
                </p>

                <div className="mt-6">
                    <button
                        onClick={handleGenerateMatrix}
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
                        {isLoading ? 'Generating Matrix...' : 'Generate Double Materiality Matrix'}
                    </button>
                </div>
            </div>

            {/* Matrix Visualization */}
            {doubleMateriality?.double_materiality_matrix && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex justify-center">
                        <MatrixPlot data={doubleMateriality.double_materiality_matrix} />
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Material Issues List</h3>
                        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                            {doubleMateriality.double_materiality_matrix
                                .sort((a: any, b: any) => (b.impact_score + b.financial_score) - (a.impact_score + a.financial_score))
                                .map((item: any) => (
                                    <div
                                        key={item.issue_id}
                                        className={`p-3 rounded border ${item.is_material ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}
                                    >
                                        <div className="flex justify-between items-center">
                                            <span className={`font-semibold ${item.is_material ? 'text-red-800' : 'text-gray-700'}`}>
                                                {item.issue_name}
                                            </span>
                                            {item.is_material && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">Material</span>}
                                        </div>
                                        <div className="flex gap-4 mt-1 text-xs text-gray-500">
                                            <span>Impact: {item.impact_score.toFixed(1)}</span>
                                            <span>Financial: {item.financial_score.toFixed(1)}</span>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
