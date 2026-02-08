import React, { useState } from 'react';

export const CarbonFeeSimulator: React.FC = () => {
    const [scope1Emissions, setScope1Emissions] = useState(1000);
    const [scope2Emissions, setScope2Emissions] = useState(500);
    const [feeRate, setFeeRate] = useState(300);
    const [year, setYear] = useState(2025);

    const feeSchedule: Record<number, number> = {
        2024: 300,
        2025: 300,
        2026: 500,
        2027: 700,
        2028: 900,
        2029: 1100,
        2030: 1300,
    };

    const totalEmissions = scope1Emissions + scope2Emissions;
    const annualFee = totalEmissions * feeRate;
    const fiveYearTotal = Array.from({ length: 5 }).map((_, i) => {
        const futureYear = year + i;
        const rate = feeSchedule[futureYear] || feeRate;
        return totalEmissions * rate;
    }).reduce((a, b) => a + b, 0);

    return (
        <div className="space-y-6">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                    <i className="fa-solid fa-coins text-orange-700 text-2xl mr-3"></i>
                    <h2 className="text-2xl font-bold text-orange-800">碳費模擬器功能說明</h2>
                </div>
                <p className="text-slate-700 mb-4">
                    此功能協助企業預估未來碳費支出，提前規劃減碳策略與財務預算。您可以：
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                    <li><strong className="text-slate-800">輸入排放數據：</strong>提供 Scope 1 和 Scope 2 的年排放量。</li>
                    <li><strong className="text-slate-800">選擇費率情境：</strong>依據台灣碳費政策或自訂費率進行模擬。</li>
                    <li><strong className="text-slate-800">預估財務衝擊：</strong>計算年度碳費支出與未來 5 年累計成本。</li>
                </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                    <i className="fa-solid fa-sliders mr-2 text-blue-600"></i>
                    基本設定
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Scope 1 排放量 (公噸 CO₂e/年)
                        </label>
                        <input
                            type="number"
                            value={scope1Emissions}
                            onChange={(e) => setScope1Emissions(parseFloat(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">直接排放（燃料燃燒、製程排放等）</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Scope 2 排放量 (公噸 CO₂e/年)
                        </label>
                        <input
                            type="number"
                            value={scope2Emissions}
                            onChange={(e) => setScope2Emissions(parseFloat(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">能源間接排放（外購電力）</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            碳費費率 (NT$/公噸 CO₂e)
                        </label>
                        <select
                            value={feeRate}
                            onChange={(e) => setFeeRate(parseFloat(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        >
                            <option value={300}>NT$ 300 (2024-2025 預估)</option>
                            <option value={500}>NT$ 500 (2026 預估)</option>
                            <option value={700}>NT$ 700 (2027 預估)</option>
                            <option value={1000}>NT$ 1,000 (中期目標)</option>
                            <option value={1500}>NT$ 1,500 (長期目標)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            起始年份
                        </label>
                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(parseInt(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                    <i className="fa-solid fa-calculator mr-2 text-green-600"></i>
                    碳費試算結果
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                        <div className="text-sm text-blue-600 mb-1">總排放量</div>
                        <div className="text-2xl font-bold text-blue-900">
                            {totalEmissions.toLocaleString()} 
                            <span className="text-sm font-normal ml-1">公噸 CO₂e</span>
                        </div>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                        <div className="text-sm text-orange-600 mb-1">年度碳費</div>
                        <div className="text-2xl font-bold text-orange-900">
                            NT$ {annualFee.toLocaleString()}
                        </div>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                        <div className="text-sm text-red-600 mb-1">5 年累計</div>
                        <div className="text-2xl font-bold text-red-900">
                            NT$ {fiveYearTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left font-semibold text-gray-600">排放源</th>
                                <th className="p-3 text-right font-semibold text-gray-600">排放量 (公噸 CO₂e)</th>
                                <th className="p-3 text-right font-semibold text-gray-600">碳費 (NT$)</th>
                                <th className="p-3 text-right font-semibold text-gray-600">佔比</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr>
                                <td className="p-3">Scope 1 (直接排放)</td>
                                <td className="p-3 text-right">{scope1Emissions.toLocaleString()}</td>
                                <td className="p-3 text-right">{(scope1Emissions * feeRate).toLocaleString()}</td>
                                <td className="p-3 text-right">{((scope1Emissions / totalEmissions) * 100).toFixed(1)}%</td>
                            </tr>
                            <tr>
                                <td className="p-3">Scope 2 (能源間接)</td>
                                <td className="p-3 text-right">{scope2Emissions.toLocaleString()}</td>
                                <td className="p-3 text-right">{(scope2Emissions * feeRate).toLocaleString()}</td>
                                <td className="p-3 text-right">{((scope2Emissions / totalEmissions) * 100).toFixed(1)}%</td>
                            </tr>
                            <tr className="bg-blue-50 font-semibold">
                                <td className="p-3">總計</td>
                                <td className="p-3 text-right">{totalEmissions.toLocaleString()}</td>
                                <td className="p-3 text-right">{annualFee.toLocaleString()}</td>
                                <td className="p-3 text-right">100%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="mt-6">
                    <h4 className="font-bold text-gray-800 mb-3">未來 5 年碳費預估（假設排放量不變）</h4>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-3 text-left font-semibold text-gray-600">年份</th>
                                    <th className="p-3 text-right font-semibold text-gray-600">預估費率 (NT$/噸)</th>
                                    <th className="p-3 text-right font-semibold text-gray-600">年度碳費 (NT$)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {Array.from({ length: 5 }).map((_, i) => {
                                    const futureYear = year + i;
                                    const rate = feeSchedule[futureYear] || feeRate;
                                    const fee = totalEmissions * rate;
                                    return (
                                        <tr key={futureYear}>
                                            <td className="p-3">{futureYear}</td>
                                            <td className="p-3 text-right">{rate.toLocaleString()}</td>
                                            <td className="p-3 text-right font-semibold">{fee.toLocaleString()}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h4 className="font-bold text-green-900 mb-3 flex items-center">
                    <i className="fa-solid fa-lightbulb mr-2"></i>
                    減碳建議
                </h4>
                <ul className="text-sm text-green-800 space-y-2">
                    <li>• <strong>能源效率提升：</strong>更換高效率設備可減少 10-30% 的能源消耗</li>
                    <li>• <strong>再生能源採購：</strong>購買綠電可直接減少 Scope 2 排放</li>
                    <li>• <strong>製程優化：</strong>改善生產流程可降低 Scope 1 排放</li>
                    <li>• <strong>碳權抵換：</strong>購買碳權可部分抵減碳費負擔（需符合規定）</li>
                </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                    <i className="fa-solid fa-flask text-yellow-600 text-xl mr-3 mt-1"></i>
                    <div>
                        <h4 className="font-bold text-yellow-900 mb-1">Beta 版本功能</h4>
                        <p className="text-sm text-yellow-800">
                            此為簡化版的碳費模擬器。完整版將包含：產業別費率、減量抵減機制、碳權抵換試算、多情境比較、以及詳細的減碳成本效益分析。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
