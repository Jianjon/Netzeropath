import React from 'react';
import { CompanyProfile } from '../../services/TCFDAgentService';

interface Layer1_Step4Props {
    profile: CompanyProfile;
    data: {
        config: any; // Step 1
        inventory: any; // Step 2
        scope3: any; // Step 3
    };
    onComplete: () => void;
    onBack: () => void;
}

export const Layer1_Step4: React.FC<Layer1_Step4Props> = ({ profile = {} as CompanyProfile, data, onComplete, onBack }) => {
    const { config, inventory, scope3 } = data;

    const s1 = inventory?.scope1 || 0;
    const s2 = inventory?.scope2 || 0;
    const s3 = scope3?.scope3 || 0;
    const total = s1 + s2 + s3;

    const s1Percent = total > 0 ? (s1 / total) * 100 : 0;
    const s2Percent = total > 0 ? (s2 / total) * 100 : 0;
    const s3Percent = total > 0 ? (s3 / total) * 100 : 0;

    return (
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between print:hidden">
                <div>
                    <button onClick={onBack} className="text-gray-500 hover:text-blue-600 mb-2 flex items-center transition-colors">
                        <i className="fa-solid fa-arrow-left mr-2"></i> 上一步
                    </button>
                    <h2 className="text-3xl font-bold text-gray-900">Step 4: 盤查報告書 (Inventory Report)</h2>
                    <p className="text-gray-600 mt-1">
                        恭喜完成！以下是貴公司的溫室氣體盤查結果摘要。
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center">
                        <i className="fa-solid fa-print mr-2"></i> 列印
                    </button>
                    <button
                        onClick={onComplete}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-md flex items-center"
                    >
                        <i className="fa-solid fa-check mr-2"></i> 完成盤查
                    </button>
                </div>
            </div>

            {/* Report Content (A4 Style) */}
            <div className="bg-white shadow-xl rounded-none md:rounded-lg overflow-hidden max-w-[210mm] mx-auto min-h-[297mm] relative">
                {/* Report Header */}
                <div className="bg-gray-900 text-white p-12">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">2024 溫室氣體盤查報告書</h1>
                            <p className="text-gray-400 text-lg">Greenhouse Gas Inventory Report</p>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-bold">{profile.name || '範例公司'}</div>
                            <div className="text-gray-400">{config?.baseYear} 年度</div>
                        </div>
                    </div>
                </div>

                <div className="p-12 space-y-12">
                    {/* 1. Executive Summary */}
                    <section>
                        <h3 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2 mb-6">
                            1. 排放總結 (Executive Summary)
                        </h3>
                        <div className="grid grid-cols-4 gap-6 mb-8">
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-center">
                                <div className="text-sm text-gray-500 mb-1">總排放量 (Total)</div>
                                <div className="text-3xl font-bold text-gray-900">{total.toFixed(2)}</div>
                                <div className="text-xs text-gray-400">tCO2e</div>
                            </div>
                            <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 text-center">
                                <div className="text-sm text-orange-600 mb-1">範疇一 (Scope 1)</div>
                                <div className="text-2xl font-bold text-orange-700">{s1.toFixed(2)}</div>
                                <div className="text-xs text-orange-400">{s1Percent.toFixed(1)}%</div>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-center">
                                <div className="text-sm text-blue-600 mb-1">範疇二 (Scope 2)</div>
                                <div className="text-2xl font-bold text-blue-700">{s2.toFixed(2)}</div>
                                <div className="text-xs text-blue-400">{s2Percent.toFixed(1)}%</div>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100 text-center">
                                <div className="text-sm text-purple-600 mb-1">範疇三 (Scope 3)</div>
                                <div className="text-2xl font-bold text-purple-700">{s3.toFixed(2)}</div>
                                <div className="text-xs text-purple-400">{s3Percent.toFixed(1)}%</div>
                            </div>
                        </div>

                        {/* Visualization */}
                        <div className="mb-4">
                            <div className="text-sm font-bold text-gray-600 mb-2">排放佔比分析</div>
                            <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden flex">
                                {s1 > 0 && <div style={{ width: `${s1Percent}%` }} className="h-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">S1</div>}
                                {s2 > 0 && <div style={{ width: `${s2Percent}%` }} className="h-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">S2</div>}
                                {s3 > 0 && <div style={{ width: `${s3Percent}%` }} className="h-full bg-purple-500 flex items-center justify-center text-white text-xs font-bold">S3</div>}
                            </div>
                            <div className="flex justify-between text-xs text-gray-500 mt-2">
                                <span>0%</span>
                                <span>50%</span>
                                <span>100%</span>
                            </div>
                        </div>
                    </section>

                    {/* 2. Methodology */}
                    <section>
                        <h3 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2 mb-6">
                            2. 盤查方法學 (Methodology)
                        </h3>
                        <div className="grid grid-cols-2 gap-8 text-sm">
                            <div>
                                <div className="flex justify-between py-2 border-b border-gray-100">
                                    <span className="text-gray-500">盤查標準</span>
                                    <span className="font-medium">{config?.standard === 'iso14064' ? 'ISO 14064-1:2018' : 'GHG Protocol'}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-gray-100">
                                    <span className="text-gray-500">組織邊界</span>
                                    <span className="font-medium">{config?.boundary === 'operational' ? '營運控制權法' : '股權比例法'}</span>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between py-2 border-b border-gray-100">
                                    <span className="text-gray-500">基準年</span>
                                    <span className="font-medium">{config?.baseYear}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-gray-100">
                                    <span className="text-gray-500">盤查期間</span>
                                    <span className="font-medium">Jan 1 - Dec 31, {config?.baseYear}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. Detailed Breakdown */}
                    <section>
                        <h3 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2 mb-6">
                            3. 詳細排放清單 (Detailed Breakdown)
                        </h3>

                        {/* Scope 1 & 2 Table */}
                        <div className="mb-6">
                            <h4 className="font-bold text-gray-700 mb-3">範疇一與範疇二 (Scope 1 & 2)</h4>
                            <table className="w-full text-sm text-left border border-gray-200">
                                <thead className="bg-gray-50 text-gray-700">
                                    <tr>
                                        <th className="p-3 border-b">排放源</th>
                                        <th className="p-3 border-b">類別</th>
                                        <th className="p-3 border-b text-right">排放量 (tCO2e)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {inventory?.entries?.map((e: any) => (
                                        <tr key={e.id}>
                                            <td className="p-3">{e.name}</td>
                                            <td className="p-3 text-gray-500 capitalize">{e.category}</td>
                                            <td className="p-3 text-right font-mono">{e.emission.toFixed(4)}</td>
                                        </tr>
                                    ))}
                                    {(!inventory?.entries || inventory.entries.length === 0) && (
                                        <tr><td colSpan={3} className="p-3 text-center text-gray-400">無數據</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Scope 3 Table */}
                        <div>
                            <h4 className="font-bold text-gray-700 mb-3">範疇三 (Scope 3) - 重大性類別</h4>
                            <table className="w-full text-sm text-left border border-gray-200">
                                <thead className="bg-gray-50 text-gray-700">
                                    <tr>
                                        <th className="p-3 border-b">類別</th>
                                        <th className="p-3 border-b text-right">估算排放量 (tCO2e)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {scope3?.categories?.map((c: any) => (
                                        <tr key={c.id}>
                                            <td className="p-3">
                                                <span className="font-medium text-gray-900">{c.name}</span>
                                                <div className="text-xs text-gray-500">{c.description}</div>
                                            </td>
                                            <td className="p-3 text-right font-mono">{(c.data?.emission || 0).toFixed(4)}</td>
                                        </tr>
                                    ))}
                                    {(!scope3?.categories || scope3.categories.length === 0) && (
                                        <tr><td colSpan={2} className="p-3 text-center text-gray-400">無重大性類別</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Footer */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-center text-xs text-gray-400 border-t border-gray-100">
                        Generated by NetZeroPath AI Agent • {new Date().toLocaleDateString()}
                    </div>
                </div>
            </div>
        </div>
    );
};
