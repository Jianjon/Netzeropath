import React from 'react';
import { BoundarySettings, BoundaryType } from '../types';
import { Info, HelpCircle } from 'lucide-react';

interface Props {
    data: BoundarySettings;
    onUpdate: (data: BoundarySettings) => void;
    onNext: () => void;
}

export const BoundarySetting: React.FC<Props> = ({ data, onUpdate, onNext }) => {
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

                <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-100 flex items-start">
                    <HelpCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-yellow-800 text-sm">我不確定該選哪一個？</h4>
                        <p className="text-sm text-yellow-700 mt-1">
                            如果您是單一公司且擁有自己的廠房與辦公室，通常選擇 <strong>營運控制權法</strong> 即可。
                            若您有租賃資產或複雜的轉投資關係，請參考右側 AI 顧問的建議。
                        </p>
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
