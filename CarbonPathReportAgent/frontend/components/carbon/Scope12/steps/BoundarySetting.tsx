import React, { useState } from 'react';
import { BoundarySettings, BoundaryType } from '../types';
import { Info, HelpCircle, Bot, CheckCircle } from 'lucide-react';

interface Props {
    data: BoundarySettings;
    onUpdate: (data: BoundarySettings) => void;
    onNext: () => void;
}

export const BoundarySetting: React.FC<Props> = ({ data, onUpdate, onNext }) => {
    const [showAdvice, setShowAdvice] = useState(false);
    const approaches: { type: BoundaryType; title: string; desc: string }[] = [
        {
            type: 'Operational Control',
            title: '營運控制權法 (Operational Control)',
            desc: '適用於大多數企業。只要貴公司對該設施有營運上的控制權（能決定其日常運作），即需納入盤查。'
        },
        {
            type: 'Financial Control',
            title: '財務控制權法 (Financial Control)',
            desc: '適用於控股公司或複雜集團。以財務報表合併範圍為基礎，擁有財務控制權的子公司需 100% 納入。'
        },
        {
            type: 'Equity Share',
            title: '股權比例法 (Equity Share)',
            desc: '適用於合資企業 (JV)。依據持股比例認列排放量，反映經濟利益的分配。'
        }
    ];

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Info className="w-6 h-6 mr-2 text-blue-600" />
                    設定組織邊界
                </h2>
                <p className="text-gray-600 mb-6">
                    請選擇貴公司採用的組織邊界設定方法。這將決定哪些子公司或設施的排放量需要納入計算。
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {approaches.map((app) => (
                        <div
                            key={app.type}
                            onClick={() => onUpdate({ ...data, organizationBoundary: app.type })}
                            className={`
                                cursor-pointer p-6 rounded-xl border-2 transition-all
                                ${data.organizationBoundary === app.type
                                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}
                            `}
                        >
                            <h3 className="font-bold text-gray-900 mb-2">{app.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">{app.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                    <div className="flex items-start">
                        <div className="p-2 bg-white rounded-full shadow-sm mr-4">
                            <Bot className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-blue-900 text-lg mb-2">AI 邊界判定顧問 (InventoryGuide)</h4>
                            <p className="text-sm text-blue-800 mb-4 leading-relaxed">
                                不確定該選擇哪種邊界設定嗎？我可以根據您的公司結構（單一公司、集團子公司、合資企業）為您提供建議。
                            </p>

                            {!showAdvice ? (
                                <button
                                    onClick={() => setShowAdvice(true)}
                                    className="bg-white text-blue-600 px-4 py-2 rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors text-sm font-medium shadow-sm"
                                >
                                    啟動 AI 判定
                                </button>
                            ) : (
                                <div className="bg-white p-4 rounded-lg border border-blue-100 shadow-sm animate-fade-in">
                                    <div className="flex items-center mb-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                                        <span className="text-xs font-bold text-gray-500 uppercase">Analysis Result</span>
                                    </div>
                                    <p className="text-gray-800 text-sm mb-3">
                                        根據系統預設的公司資料分析，貴公司屬於<strong>單一法人實體</strong>，且對主要營運據點擁有完全控制權。
                                    </p>
                                    <div className="flex items-center p-3 bg-green-50 rounded border border-green-100">
                                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                                        <span className="text-sm font-bold text-green-800">建議採用：營運控制權法 (Operational Control)</span>
                                    </div>
                                    <button
                                        onClick={() => onUpdate({ ...data, organizationBoundary: 'Operational Control' })}
                                        className="mt-3 text-xs text-blue-600 hover:underline"
                                    >
                                        立即套用此設定
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    下一步：識別排放源
                </button>
            </div>
        </div>
    );
};
