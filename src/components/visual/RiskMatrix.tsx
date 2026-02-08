import React from 'react';

export interface RiskPoint {
    id: string;
    name: string;
    likelihood: number; // 1-5
    impact: number;     // 1-5
}

interface RiskMatrixProps {
    data: RiskPoint[];
    title?: string;
    className?: string;
}

export const RiskMatrix: React.FC<RiskMatrixProps> = ({ data, title, className = '' }) => {
    // 5x5 Grid Definition
    const gridSize = 5;
    const cellSize = 100; // px
    const padding = 40;   // px
    const width = cellSize * gridSize + padding * 2;
    const height = cellSize * gridSize + padding * 2;

    // Heatmap Colors (Bottom-Left Green -> Top-Right Red)
    // We can map cells (x,y) to colors.
    // L=1, I=1 (Low Risk) -> Green
    // L=5, I=5 (High Risk) -> Red

    const getCellColor = (x: number, y: number) => {
        // x=1..5 (Likelihood), y=1..5 (Impact)
        // Score = x * y (1..25)
        const score = x * y;
        if (score <= 4) return '#dcfce7'; // green-100
        if (score <= 9) return '#fef9c3'; // yellow-100
        if (score <= 16) return '#fed7aa'; // orange-200
        return '#fee2e2'; // red-100
    };

    return (
        <div className={`border rounded-xl bg-white shadow-sm p-6 flex flex-col items-center ${className}`}>
            {title && (
                <h3 className="text-sm font-semibold text-slate-700 mb-4 w-full text-left uppercase tracking-wider">
                    {title}
                </h3>
            )}

            <div className="relative">
                {/* Y-Axis Label */}
                <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Impact (財務衝擊)
                </div>

                <svg width={width} height={height} className="rounded-lg overflow-visible">
                    <g transform={`translate(${padding}, ${padding})`}>
                        {/* Grid Cells */}
                        {Array.from({ length: 5 }).map((_, yIndex) => {
                            const y = 5 - yIndex; // 5 at top, 1 at bottom
                            return Array.from({ length: 5 }).map((_, xIndex) => {
                                const x = xIndex + 1; // 1 at left, 5 at right
                                return (
                                    <rect
                                        key={`cell-${x}-${y}`}
                                        x={xIndex * cellSize}
                                        y={yIndex * cellSize}
                                        width={cellSize}
                                        height={cellSize}
                                        fill={getCellColor(x, y)}
                                        stroke="white"
                                        strokeWidth={2}
                                        className="transition-opacity hover:opacity-80"
                                    />
                                );
                            });
                        })}

                        {/* Axis Labels (Inner) */}
                        <g className="text-xs text-slate-400 font-medium">
                            <text x={cellSize * 2.5} y={height - padding - 10} textAnchor="middle">Likelihood (發生機率)</text>
                        </g>

                        {/* Data Points */}
                        {data.map((point) => {
                            // Map likelihood (1-5) to x
                            // Map impact (1-5) to y
                            const cx = (point.likelihood - 1) * cellSize + cellSize / 2;
                            const cy = (5 - point.impact) * cellSize + cellSize / 2; // Invert Y because SVG 0 is top

                            return (
                                <g key={point.id} className="cursor-pointer hover:scale-110 transition-transform group">
                                    <circle
                                        cx={cx}
                                        cy={cy}
                                        r={18}
                                        fill="#3b82f6"
                                        fillOpacity={0.8}
                                        stroke="white"
                                        strokeWidth={2}
                                    />
                                    <text
                                        x={cx}
                                        y={cy}
                                        dy={4}
                                        textAnchor="middle"
                                        fill="white"
                                        fontSize={10}
                                        fontWeight="bold"
                                    >
                                        {point.id}
                                    </text>

                                    {/* Tooltip on Hover (SVG simple implementation) */}
                                    <title>{`${point.name} (L:${point.likelihood}, I:${point.impact})`}</title>
                                </g>
                            );
                        })}
                    </g>
                </svg>
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-4 text-xs text-slate-500">
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-100 border border-slate-200"></div> Critical</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-orange-200 border border-slate-200"></div> High</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-100 border border-slate-200"></div> Moderate</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-100 border border-slate-200"></div> Low</div>
            </div>
        </div>
    );
};
