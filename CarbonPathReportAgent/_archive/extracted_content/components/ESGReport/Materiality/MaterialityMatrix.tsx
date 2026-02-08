import React from 'react';
import type { MaterialIssue, ImpactScores } from '../../../constants/ESGReport/types';

interface MaterialityMatrixProps {
    title: string;
    issues: MaterialIssue[];
    scores: ImpactScores;
    thresholdX: number;
    thresholdY: number;
    xKey: 'posI' | 'negI';
    yKey: 'posL' | 'negL';
    isImpactOnlyMode?: boolean;
}

export const MaterialityMatrix: React.FC<MaterialityMatrixProps> = ({ title, issues, scores, thresholdX, thresholdY, xKey, yKey, isImpactOnlyMode = false }) => {
    const width = 500;
    const height = 500;
    const margin = { top: 30, right: 30, bottom: 50, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const xScale = (v: number) => margin.left + (v - 1) / 4 * innerWidth;
    const yScale = (v: number) => margin.top + innerHeight - (v - 1) / 4 * innerHeight;

    const points = issues.map(issue => {
        const scoreSet = scores[issue.id];
        if (!scoreSet || scoreSet[xKey] === undefined || scoreSet[yKey] === undefined) return null;

        const x = scoreSet[xKey] as number;
        const y = scoreSet[yKey] as number;
        const isMaterial = isImpactOnlyMode
            ? (x >= thresholdX)
            : (x >= thresholdX && y >= thresholdY);

        return { x, y, name: issue.name, isMaterial };
    }).filter(p => p !== null) as { x: number; y: number; name: string; isMaterial: boolean }[];

    return (
        <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md border">
            <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-w-full font-sans">
                <g transform={`translate(${margin.left}, ${margin.top})`}>
                    {/* Axes */}
                    <line x1="0" y1={innerHeight} x2={innerWidth} y2={innerHeight} stroke="#9ca3af" />
                    <line x1="0" y1="0" x2="0" y2={innerHeight} stroke="#9ca3af" />
                    <text x={innerWidth / 2} y={innerHeight + 40} textAnchor="middle" className="text-sm fill-gray-600">衝擊程度</text>
                    <text transform="rotate(-90)" x={-innerHeight / 2} y={-35} textAnchor="middle" className="text-sm fill-gray-600">發生可能性</text>
                    {/* Ticks */}
                    {[1, 2, 3, 4, 5].map(tick => (
                        <g key={`x-${tick}`} transform={`translate(${xScale(tick) - margin.left}, ${innerHeight})`}>
                            <line y2="5" stroke="#9ca3af" />
                            <text y="20" textAnchor="middle" className="text-xs fill-gray-500">{tick}</text>
                        </g>
                    ))}
                    {[1, 2, 3, 4, 5].map(tick => (
                        <g key={`y-${tick}`} transform={`translate(0, ${yScale(tick) - margin.top})`}>
                            <line x2="-5" stroke="#9ca3af" />
                            <text x="-10" dy="0.32em" textAnchor="end" className="text-xs fill-gray-500">{tick}</text>
                        </g>
                    ))}
                    {/* Threshold Lines */}
                    <line x1={xScale(thresholdX) - margin.left} y1="0" x2={xScale(thresholdX) - margin.left} y2={innerHeight} stroke="#f59e0b" strokeDasharray="4" />
                    {!isImpactOnlyMode && <line x1="0" y1={yScale(thresholdY) - margin.top} x2={innerWidth} y2={yScale(thresholdY) - margin.top} stroke="#f59e0b" strokeDasharray="4" />}
                    {/* Points */}
                    {points.map((p, i) => p && (
                        <g key={i} transform={`translate(${xScale(p.x) - margin.left}, ${yScale(p.y) - margin.top})`}>
                            <circle r="5" className={p.isMaterial ? "fill-green-600" : "fill-gray-400"} />
                            <text x="8" dy="0.32em" className={`text-[10px] ${p.isMaterial ? "fill-green-700 font-semibold" : "fill-gray-500"}`}>{p.name}</text>
                        </g>
                    ))}
                </g>
            </svg>
        </div>
    )
};