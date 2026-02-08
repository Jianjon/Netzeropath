import React from 'react';
import { Scope3Category } from '../types';
import { AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';

interface Props {
    categories: Scope3Category[];
    onUpdate: (categories: Scope3Category[]) => void;
    onNext: () => void;
    onBack: () => void;
}

const CRITERIA = [
    { key: 'magnitude', label: '排放規模 (Magnitude)', desc: '該類別排放量佔總排放量的比重' },
    { key: 'influence', label: '影響力 (Influence)', desc: '公司對該排放源的控制或減量能力' },
    { key: 'risk', label: '風險 (Risk)', desc: '相關的法規、財務或聲譽風險' },
    { key: 'stakeholder', label: '利害關係 (Stakeholder)', desc: '利害關係人對此議題的關注程度' },
] as const;

export const SignificanceAssessment: React.FC<Props> = ({ categories, onUpdate, onNext, onBack }) => {
    // Only show relevant categories
    const relevantCategories = categories.filter(c => c.isRelevant);

    const handleScoreChange = (id: string, field: string, value: number) => {
        const updated = categories.map(c => {
            if (c.id === id) {
                const scores = c.significanceScores || { magnitude: 0, influence: 0, risk: 0, stakeholder: 0 };
                const newScores = { ...scores, [field]: value };
                const total = Object.values(newScores).reduce((a, b) => a + b, 0);
                return { ...c, significanceScores: newScores, significanceTotal: total };
            }
            return c;
        });
        onUpdate(updated);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">重大性評估 (Significance Assessment)</h2>
                        <p className="text-gray-500 mt-1">
                            針對鑑別出的間接排放類別進行評分。總分 <span className="font-bold text-red-600">≥ 12分</span> 將被列為重大間接排放源。
                        </p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-sm text-blue-800 max-w-sm">
                        <div className="flex items-center font-bold mb-1">
                            <HelpCircle className="w-4 h-4 mr-2" />
                            評分準則 (1-5分)
                        </div>
                        <ul className="list-disc pl-5 space-y-1 text-xs">
                            <li>1分：極低 / 不相關</li>
                            <li>3分：中等 / 部分相關</li>
                            <li>5分：極高 / 關鍵核心</li>
                        </ul>
                    </div>
                </div>

                <div className="space-y-4">
                    {relevantCategories.map(category => {
                        const scores = category.significanceScores || { magnitude: 0, influence: 0, risk: 0, stakeholder: 0 };
                        const total = category.significanceTotal || 0;
                        const isSignificant = total >= 12;

                        return (
                            <div key={category.id} className={`p-5 rounded-xl border-2 transition-all ${isSignificant ? 'border-red-200 bg-red-50/30' : 'border-gray-100 bg-white'}`}>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    {/* Category Info */}
                                    <div className="w-full md:w-1/4">
                                        <h3 className="font-bold text-gray-900 text-lg mb-1">
                                            {category.isoCategory}
                                        </h3>
                                        <div className="text-gray-700 font-medium">{category.name}</div>
                                        {isSignificant && (
                                            <span className="mt-2 inline-flex items-center bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">
                                                <AlertTriangle className="w-3 h-3 mr-1" />
                                                重大關注
                                            </span>
                                        )}
                                    </div>

                                    {/* Scoring Grid */}
                                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {CRITERIA.map(criterion => (
                                            <div key={criterion.key}>
                                                <div className="text-xs font-bold text-gray-500 mb-2 truncate" title={criterion.desc}>
                                                    {criterion.label.split(' ')[0]}
                                                </div>
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4, 5].map(v => (
                                                        <button
                                                            key={v}
                                                            onClick={() => handleScoreChange(category.id, criterion.key, v)}
                                                            className={`
                                                                w-7 h-7 rounded text-xs font-bold transition-all
                                                                ${scores[criterion.key as keyof typeof scores] === v
                                                                    ? 'bg-blue-600 text-white shadow-md scale-110'
                                                                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                                                                }
                                                            `}
                                                        >
                                                            {v}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Total Score */}
                                    <div className="w-full md:w-24 text-center border-l border-gray-200 pl-6 flex flex-col justify-center">
                                        <div className="text-xs text-gray-500 mb-1">總分</div>
                                        <div className={`text-3xl font-bold ${isSignificant ? 'text-red-600' : 'text-gray-400'}`}>
                                            {total}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="flex justify-between">
                <button onClick={onBack} className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                    上一步
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-bold flex items-center"
                >
                    下一步：數據收集
                    <CheckCircle className="w-4 h-4 ml-2 opacity-80" />
                </button>
            </div>
        </div>
    );
};
