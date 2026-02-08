import React, { useState } from 'react';

export const SBTiPathwayPlanner: React.FC = () => {
    const [baselineYear, setBaselineYear] = useState(2023);
    const [targetYear, setTargetYear] = useState(2030);
    const [scope1Emissions, setScope1Emissions] = useState(1000);
    const [scope2Emissions, setScope2Emissions] = useState(500);
    const [reductionRate, setReductionRate] = useState(4.2);

    const calculatePathway = () => {
        const years = targetYear - baselineYear;
        const totalBaseline = scope1Emissions + scope2Emissions;
        const pathway = [];
        
        for (let i = 0; i <= years; i++) {
            const year = baselineYear + i;
            const reduction = Math.pow((1 - reductionRate / 100), i);
            const emissions = totalBaseline * reduction;
            pathway.push({ year, emissions });
        }
        
        return pathway;
    };

    const pathway = calculatePathway();
    const finalEmissions = pathway[pathway.length - 1]?.emissions || 0;
    const totalReduction = ((scope1Emissions + scope2Emissions - finalEmissions) / (scope1Emissions + scope2Emissions) * 100).toFixed(1);

    return (
        <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                    <i className="fa-solid fa-route text-green-700 text-2xl mr-3"></i>
                    <h2 className="text-2xl font-bold text-green-800">淨零路徑規劃功能說明</h2>
                </div>
                <p className="text-slate-700 mb-4">
                    此功能旨在協助企業運用科學方法，規劃出清晰、可行的淨零排放路徑。您可以：
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                    <li><strong className="text-slate-800">輸入排放數據：</strong>提供您企業的範疇一、二排放量、基準年與目標年等基本資料。</li>
                    <li><strong className="text-slate-800">選擇減碳模型：</strong>依據國際標準（如 SBTi）或台灣目標，甚至自訂不同階段的減碳目標。</li>
                    <li><strong className="text-slate-800">生成路徑規劃：</strong>系統將依您選擇的模型，計算出逐年的排放量下降路徑圖與數據表。</li>
                </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                    <i className="fa-solid fa-sliders mr-2 text-blue-600"></i>
                    基本設定
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">基準年</label>
                        <input
                            type="number"
                            value={baselineYear}
                            onChange={(e) => setBaselineYear(parseInt(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">目標年</label>
                        <input
                            type="number"
                            value={targetYear}
                            onChange={(e) => setTargetYear(parseInt(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Scope 1 排放量 (公噸 CO₂e)</label>
                        <input
                            type="number"
                            value={scope1Emissions}
                            onChange={(e) => setScope1Emissions(parseFloat(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Scope 2 排放量 (公噸 CO₂e)</label>
                        <input
                            type="number"
                            value={scope2Emissions}
                            onChange={(e) => setScope2Emissions(parseFloat(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            年減碳率 (%)
                            <span className="ml-2 text-xs text-gray-500">
                                (1.5°C = 4.2%, 2°C = 2.0%)
                            </span>
                        </label>
                        <div className="flex items-center gap-4">
                            <input
                                type="range"
                                min="2.0"
                                max="5.0"
                                step="0.1"
                                value={reductionRate}
                                onChange={(e) => setReductionRate(parseFloat(e.target.value))}
                                className="flex-1"
                            />
                            <span className="text-lg font-bold text-blue-600 w-16">{reductionRate}%</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                    <i className="fa-solid fa-chart-line mr-2 text-green-600"></i>
                    減碳路徑預測
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                        <div className="text-sm text-blue-600 mb-1">基準年排放</div>
                        <div className="text-2xl font-bold text-blue-900">
                            {(scope1Emissions + scope2Emissions).toLocaleString()} 
                            <span className="text-sm font-normal ml-1">公噸 CO₂e</span>
                        </div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                        <div className="text-sm text-green-600 mb-1">目標年排放</div>
                        <div className="text-2xl font-bold text-green-900">
                            {finalEmissions.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                            <span className="text-sm font-normal ml-1">公噸 CO₂e</span>
                        </div>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                        <div className="text-sm text-purple-600 mb-1">總減量</div>
                        <div className="text-2xl font-bold text-purple-900">
                            {totalReduction}%
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left font-semibold text-gray-600">年份</th>
                                <th className="p-3 text-right font-semibold text-gray-600">預估排放量 (公噸 CO₂e)</th>
                                <th className="p-3 text-right font-semibold text-gray-600">較基準年減少</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {pathway.map((point, index) => {
                                const reduction = ((scope1Emissions + scope2Emissions - point.emissions) / (scope1Emissions + scope2Emissions) * 100).toFixed(1);
                                return (
                                    <tr key={point.year} className={index === 0 || index === pathway.length - 1 ? 'bg-blue-50 font-semibold' : ''}>
                                        <td className="p-3">{point.year}</td>
                                        <td className="p-3 text-right">{point.emissions.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                        <td className="p-3 text-right text-green-600">-{reduction}%</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                    <i className="fa-solid fa-flask text-yellow-600 text-xl mr-3 mt-1"></i>
                    <div>
                        <h4 className="font-bold text-yellow-900 mb-1">Beta 版本功能</h4>
                        <p className="text-sm text-yellow-800">
                            此為簡化版的路徑規劃工具。完整版將包含：歷史數據導入、Scope 3 規劃、中期目標設定、再生能源目標、視覺化圖表、以及完整的 PDF 報告匯出功能。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
