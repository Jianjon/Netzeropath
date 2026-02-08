import React from 'react';
import { ProcedureFramework } from '../types';

interface Props {
    data: ProcedureFramework;
    onUpdate: (data: ProcedureFramework) => void;
    onNext: () => void;
}

export const ProcedureFrameworkStep: React.FC<Props> = ({ data, onUpdate, onNext }) => {
    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">程序架構設定 (Framework Setup)</h2>
                <p className="text-gray-500 mb-6">
                    定義溫室氣體盤查管理程序的基礎架構，包含邊界設定與基準年政策。
                </p>

                <div className="space-y-6">
                    {/* Organization Boundary */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">組織邊界設定 (Organizational Boundary)</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => onUpdate({ ...data, organizationBoundary: 'Operational Control' })}
                                className={`p-4 border rounded-lg text-left transition-all ${data.organizationBoundary === 'Operational Control'
                                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="font-bold text-gray-900">營運控制權法 (Operational Control)</div>
                                <div className="text-sm text-gray-500 mt-1">
                                    適用於大多數企業，以是否擁有營運控制權作為納入標準。
                                </div>
                            </button>
                            <button
                                onClick={() => onUpdate({ ...data, organizationBoundary: 'Equity Share' })}
                                className={`p-4 border rounded-lg text-left transition-all ${data.organizationBoundary === 'Equity Share'
                                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="font-bold text-gray-900">股權比例法 (Equity Share)</div>
                                <div className="text-sm text-gray-500 mt-1">
                                    依據持股比例認列排放量，適用於複雜投資架構。
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Base Year */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">基準年 (Base Year)</label>
                            <input
                                type="text"
                                value={data.baseYear}
                                onChange={(e) => onUpdate({ ...data, baseYear: e.target.value })}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                placeholder="e.g., 2023"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">重新計算門檻 (%)</label>
                            <input
                                type="number"
                                value={data.recalculationThreshold}
                                onChange={(e) => onUpdate({ ...data, recalculationThreshold: Number(e.target.value) })}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                placeholder="e.g., 5"
                            />
                            <p className="text-xs text-gray-500 mt-1">當累積變更超過此比例時，需重新計算基準年排放量。</p>
                        </div>
                    </div>

                    {/* Rationale */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">基準年選擇理由</label>
                        <textarea
                            value={data.baseYearRationale}
                            onChange={(e) => onUpdate({ ...data, baseYearRationale: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24"
                            placeholder="說明為何選擇此年份作為基準年..."
                        />
                    </div>

                    {/* Methodology Policy (New) */}
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                        <h3 className="font-bold text-purple-900 mb-2">量化方法政策 (Quantification Methodology)</h3>
                        <p className="text-sm text-purple-800 mb-2">
                            本系統依據 **ISO 14064-1:2018** 採用 **混合方法 (Hybrid Methodology)**：
                        </p>
                        <ul className="list-disc list-inside text-sm text-purple-700 space-y-1">
                            <li>**Scope 1 & 2**: 主要採用 **活動數據法 (Activity-based)** (e.g., 電費單 × 係數)。</li>
                            <li>**Scope 3**: 針對主要原物料採用 **供應商特定法**，其餘採用 **支出法 (Spend-based)** 或 **平均數據法**。</li>
                            <li>**AI 輔助**: 針對缺失數據啟用 **AI 自動補值 (Imputation)**，並於報告中標註。</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    下一步：權責設定
                    <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
            </div>
        </div>
    );
};
