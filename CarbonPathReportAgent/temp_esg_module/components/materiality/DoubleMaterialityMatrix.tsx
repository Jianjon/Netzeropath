import React from 'react';
import type { MaterialIssue, ImpactScores, FinancialImpactScores } from '../../types';

interface DoubleMaterialityMatrixProps {
  materialTopics: MaterialIssue[];
  impactScores: ImpactScores;
  financialImpactScores: FinancialImpactScores;
}

export const DoubleMaterialityMatrix: React.FC<DoubleMaterialityMatrixProps> = ({
  materialTopics,
  impactScores,
  financialImpactScores,
}) => {
    const width = 600;
    const height = 600;
    const margin = { top: 40, right: 40, bottom: 60, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const xScale = (v: number) => margin.left + (v - 1) / 4 * innerWidth;
    const yScale = (v: number) => margin.top + innerHeight - (v - 1) / 4 * innerHeight;
    
    const financialThreshold = 3.0;
    const impactThreshold = 3.5;

    const points = materialTopics.map(issue => {
        const impactScore = impactScores[issue.id];
        const financialScore = financialImpactScores[issue.id];

        if (!financialScore && !impactScore) return null;
        
        // Y-axis: Use the greater of the average of positive scores or negative scores for "impact significance"
        const positiveSignificance = ((impactScore?.posI || 0) + (impactScore?.posL || 0)) / 2;
        const negativeSignificance = ((impactScore?.negI || 0) + (impactScore?.negL || 0)) / 2;
        const yValue = Math.max(positiveSignificance, negativeSignificance);

        // X-axis: Use the greater of financial opportunity or risk
        const xValue = Math.max(financialScore?.opportunity || 0, financialScore?.risk || 0);

        if (yValue === 0 || xValue === 0) return null;

        const isDoubleMaterial = xValue >= financialThreshold && yValue >= impactThreshold;

        return { x: xValue, y: yValue, name: issue.name, isDoubleMaterial };
    }).filter(p => p !== null) as { x: number; y: number; name: string; isDoubleMaterial: boolean }[];

    return (
        <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-lg border mt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">雙重重大性矩陣圖</h3>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-w-full font-sans">
                <g>
                    {/* Quadrant Backgrounds */}
                    <rect x={xScale(financialThreshold)} y={margin.top} width={innerWidth - (xScale(financialThreshold) - margin.left)} height={yScale(impactThreshold) - margin.top} fill="#e8f5e9" />
                    
                    {/* Axes */}
                    <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#9ca3af" />
                    <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#9ca3af" />
                    <text x={width / 2} y={height - 15} textAnchor="middle" className="text-sm fill-gray-600">對企業財務的衝擊/機會顯著性</text>
                    <text transform={`rotate(-90) translate(${-height/2}, 20)`} textAnchor="middle" className="text-sm fill-gray-600">對環境與社會的衝擊顯著性</text>

                    {/* Ticks */}
                    {[1, 2, 3, 4, 5].map(tick => (
                        <g key={`x-${tick}`} transform={`translate(${xScale(tick)}, ${height - margin.bottom})`}>
                            <line y2="5" stroke="#9ca3af" />
                            <text y="20" textAnchor="middle" className="text-xs fill-gray-500">{tick}</text>
                        </g>
                    ))}
                     {[1, 2, 3, 4, 5].map(tick => (
                        <g key={`y-${tick}`} transform={`translate(${margin.left}, ${yScale(tick)})`}>
                            <line x2="-5" stroke="#9ca3af" />
                            <text x="-10" dy="0.32em" textAnchor="end" className="text-xs fill-gray-500">{tick}</text>
                        </g>
                    ))}
                    
                    {/* Threshold Lines */}
                    <line x1={xScale(financialThreshold)} y1={margin.top} x2={xScale(financialThreshold)} y2={height - margin.bottom} stroke="#10b981" strokeDasharray="4" />
                    <line x1={margin.left} y1={yScale(impactThreshold)} x2={width - margin.right} y2={yScale(impactThreshold)} stroke="#10b981" strokeDasharray="4" />
                    
                    {/* Points */}
                    {points.map((p, i) => p && (
                        <g key={i} transform={`translate(${xScale(p.x)}, ${yScale(p.y)})`}>
                            <circle r="6" className={p.isDoubleMaterial ? "fill-indigo-600" : "fill-gray-400"} />
                            <text x="10" dy="0.32em" className={`text-xs ${p.isDoubleMaterial ? "fill-indigo-700 font-bold" : "fill-gray-600"}`}>{p.name}</text>
                        </g>
                    ))}
                </g>
            </svg>
        </div>
    );
};