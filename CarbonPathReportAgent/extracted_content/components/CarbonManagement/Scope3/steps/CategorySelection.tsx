import React, { useEffect } from 'react';
import { Scope3Category, Scope3Standard, IndustryKey } from '../types';
import { useScope3 } from '../Scope3Context';
import { CheckCircle, Info, Sparkles, AlertCircle } from 'lucide-react';

interface Props {
    standard: Scope3Standard;
    categories: Scope3Category[];
    onUpdate: (categories: Scope3Category[]) => void;
    onNext: () => void;
}

// AI Recommendation Logic Mapping
const INDUSTRY_RECOMMENDATIONS: Record<IndustryKey, string[]> = {
    'Manufacturing': ['cat1', 'cat4', 'cat5', 'cat9', 'cat10', 'cat11', 'cat12'], // Purchased Goods, Transport, Waste, Processing, Use, End-of-life
    'Service': ['cat1', 'cat2', 'cat3', 'cat6', 'cat7'], // Goods, Capital, Energy, Travel, Commuting
    'Office': ['cat2', 'cat3', 'cat6', 'cat15'], // Capital, Energy, Travel, Investments
    'Logistics': ['cat3', 'cat4', 'cat9', 'iso_cat3'], // Energy, Upstream/Downstream Transport
    'IT': ['cat1', 'cat2', 'cat3', 'cat7', 'iso_cat4'], // Goods (Cloud), Capital (Servers), Energy
};

export const CategorySelection: React.FC<Props> = ({ standard, categories, onUpdate, onNext }) => {
    // Use industryKey (broad category) for AI logic
    const { industryKey, sasbIndustry } = useScope3();

    // Auto-tag categories with AI relevance when component mounts or industry changes
    useEffect(() => {
        // Map broad category to AI recommendations
        const recommendedIds = INDUSTRY_RECOMMENDATIONS[industryKey] || [];

        const updated = categories.map(c => ({
            ...c,
            // If already high, keep it. If not, check recommendation.
            // Or strictly follow recommendation? Usually helpful to just mark high.
            industryRelevance: recommendedIds.includes(c.id) ? 'High' : 'Low' as 'High' | 'Low'
        }));

        // Deep compare to avoid infinite loop
        if (JSON.stringify(updated) !== JSON.stringify(categories)) {
            onUpdate(updated);
        }
    }, [industryKey, categories, onUpdate]); // Added categories and onUpdate to dependency array for correctness

    const handleToggle = (id: string, current: boolean) => {
        const updated = categories.map(c =>
            c.id === id ? { ...c, isRelevant: !current } : c
        );
        onUpdate(updated);
    };

    const handleJustificationChange = (id: string, text: string) => {
        const updated = categories.map(c =>
            c.id === id ? { ...c, justification: text } : c
        );
        onUpdate(updated);
    };

    // ... (useEffect logic from previous step, assuming I am replacing lines around 63-65 now)

    // Wait, I can't easily replace just the text if I don't see the context variable destructuring.
    // I added `industryKey` destructuring in the previous step but I didn't add `sasbIndustry`.
    // I should probably just update the render part now.

    // ...

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center">
                            <Sparkles className="w-5 h-5 text-blue-600 mr-2" />
                            {standard === 'GHG' ? '類別篩選 (Category Screening)' : '間接排放鑑別'}
                        </h2>
                        <p className="text-gray-500 mt-1">
                            AI 已根據 <span className="font-bold text-blue-700">{sasbIndustry || industryKey}</span> 產業特性，為您預先標記高顯著性項目。
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex items-center text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                            AI 推薦納入
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {categories.map(category => {
                        const isHighRelevance = category.industryRelevance === 'High';
                        return (
                            <div
                                key={category.id}
                                className={`
                                    relative p-5 rounded-xl border-2 transition-all cursor-pointer group
                                    ${category.isRelevant
                                        ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                                        : 'border-gray-100 bg-white hover:border-gray-300'
                                    }
                                `}
                                onClick={() => handleToggle(category.id, category.isRelevant)}
                            >
                                {/* Relevance Badge */}
                                {isHighRelevance && (
                                    <div className="absolute -top-3 left-4 bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full border border-orange-200 flex items-center shadow-sm z-10">
                                        <Sparkles className="w-3 h-3 mr-1" />
                                        同業高度相關
                                    </div>
                                )}

                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={`font-bold pr-2 ${category.isRelevant ? 'text-blue-900' : 'text-gray-700'}`}>
                                        {standard === 'GHG' ? category.ghgCategory : category.isoCategory}
                                    </h3>
                                    <div className={`
                                        w-6 h-6 rounded-full flex items-center justify-center border transition-colors
                                        ${category.isRelevant
                                            ? 'bg-blue-600 border-blue-600 text-white'
                                            : 'bg-white border-gray-300 text-transparent group-hover:border-blue-400'
                                        }
                                    `}>
                                        <CheckCircle className="w-4 h-4" />
                                    </div>
                                </div>

                                <h4 className={`font-medium mb-2 ${category.isRelevant ? 'text-blue-800' : 'text-gray-900'}`}>
                                    {category.name}
                                </h4>
                                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2" title={category.description}>
                                    {category.description}
                                </p>

                                {/* Justification / Exclusion Logic */}
                                <div onClick={e => e.stopPropagation()}>
                                    {category.isRelevant ? (
                                        <div className="text-xs text-blue-600 bg-blue-100/50 px-2 py-1 rounded inline-block">
                                            已納入盤查邊界
                                        </div>
                                    ) : (
                                        <div className="mt-2">
                                            <input
                                                type="text"
                                                className="w-full text-xs border border-gray-200 bg-gray-50 rounded px-2 py-1.5 focus:bg-white focus:border-blue-300 transition-colors"
                                                placeholder="排除理由 (選填)..."
                                                value={category.justification || ''}
                                                onChange={(e) => handleJustificationChange(category.id, e.target.value)}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                    已選擇 <span className="font-bold text-gray-900">{categories.filter(c => c.isRelevant).length}</span> 個類別
                </div>
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-8 py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium flex items-center"
                >
                    下一步
                    <i className="fa-solid fa-arrow-right ml-2 opacity-80"></i>
                </button>
            </div>
        </div>
    );
};
