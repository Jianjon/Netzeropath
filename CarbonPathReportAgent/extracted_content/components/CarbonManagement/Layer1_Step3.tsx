import React, { useState, useEffect } from 'react';
import { CompanyProfile } from '../../services/TCFDAgentService';

interface Layer1_Step3Props {
    profile: CompanyProfile;
    onNext: (data: any) => void;
    onBack: () => void;
}

interface Scope3Entry {
    id: string;
    name: string; // e.g., "Steel Purchase", "Business Trip to Tokyo"
    method: 'spend' | 'weight' | 'distance' | 'fuel' | 'average_data';
    quantity: number;
    unit: string;
    factor: number;
    emission: number;
    notes?: string;
}

interface Scope3Category {
    id: string;
    name: string;
    description: string;
    isRelevant: boolean;
    entries: Scope3Entry[];
    aiGuidance: string;
}

const SCOPE_3_CATEGORIES_DATA = [
    { id: '1', name: 'C1: 購買的商品與服務', description: 'Purchased Goods and Services' },
    { id: '2', name: 'C2: 資本財', description: 'Capital Goods' },
    { id: '3', name: 'C3: 燃料與能源相關活動', description: 'Fuel- and Energy-Related Activities' },
    { id: '4', name: 'C4: 上游運輸與配送', description: 'Upstream Transportation and Distribution' },
    { id: '5', name: 'C5: 營運產生的廢棄物', description: 'Waste Generated in Operations' },
    { id: '6', name: 'C6: 商務旅行', description: 'Business Travel' },
    { id: '7', name: 'C7: 員工通勤', description: 'Employee Commuting' },
    { id: '8', name: 'C8: 上游租賃資產', description: 'Upstream Leased Assets' },
    { id: '9', name: 'C9: 下游運輸與配送', description: 'Downstream Transportation and Distribution' },
    { id: '10', name: 'C10: 售出產品的加工', description: 'Processing of Sold Products' },
    { id: '11', name: 'C11: 售出產品的使用', description: 'Use of Sold Products' },
    { id: '12', name: 'C12: 售出產品的廢棄處理', description: 'End-of-Life Treatment of Sold Products' },
    { id: '13', name: 'C13: 下游租賃資產', description: 'Downstream Leased Assets' },
    { id: '14', name: 'C14: 加盟', description: 'Franchises' },
    { id: '15', name: 'C15: 投資', description: 'Investments' },
];

export const Layer1_Step3: React.FC<Layer1_Step3Props> = ({ profile = {} as CompanyProfile, onNext, onBack }) => {
    const [activeCategory, setActiveCategory] = useState<string>('1');
    const [categories, setCategories] = useState<Scope3Category[]>(
        SCOPE_3_CATEGORIES_DATA.map(c => ({ ...c, isRelevant: false, entries: [], aiGuidance: '' }))
    );

    // Form State for adding entries
    const [entryName, setEntryName] = useState('');
    const [entryMethod, setEntryMethod] = useState<'spend' | 'weight' | 'distance'>('spend');
    const [entryQuantity, setEntryQuantity] = useState('');
    const [entryFactor, setEntryFactor] = useState('');

    // AI Analysis Effect
    useEffect(() => {
        const industry = profile.industry || '';
        const newCategories = [...categories];

        // 1. Reset Relevance
        newCategories.forEach(c => c.isRelevant = false);

        // 2. Apply Industry Logic
        if (industry.includes('製造') || industry.includes('電子')) {
            // Manufacturing
            ['1', '2', '4', '5', '9', '11', '12'].forEach(id => {
                const cat = newCategories.find(c => c.id === id);
                if (cat) cat.isRelevant = true;
            });
            // Specific Guidance
            const c1 = newCategories.find(c => c.id === '1');
            if (c1) c1.aiGuidance = `🏭 **製造業重點**：\nC1 通常是排放熱點。請匯出 ERP 的原物料採購清單 (BOM)。\n\n建議計算方式：\n1. **重量法 (Weight-based)**：適用於鋼鐵、塑膠等大宗原物料 (噸數 x 係數)。\n2. **支出法 (Spend-based)**：適用於包材、雜項採購 (金額 x EEIO 係數)。`;

            const c11 = newCategories.find(c => c.id === '11');
            if (c11) c11.aiGuidance = `🔌 **產品使用階段**：\n若貴公司生產電子產品，此項目極為關鍵。\n\n計算公式：\n(產品生命週期耗電量 x 銷售數量 x 當地電力係數)`;

        } else if (industry.includes('軟體') || industry.includes('服務')) {
            // Services
            ['1', '3', '6', '7'].forEach(id => {
                const cat = newCategories.find(c => c.id === id);
                if (cat) cat.isRelevant = true;
            });
            const c1 = newCategories.find(c => c.id === '1');
            if (c1) c1.aiGuidance = `☁️ **服務業重點**：\n主要排放來自雲端服務 (AWS/GCP/Azure) 與辦公室採購。\n\n建議：直接詢問雲端供應商提供碳排放數據，或使用支出法估算。`;

            const c6 = newCategories.find(c => c.id === '6');
            if (c6) c6.aiGuidance = `✈️ **商務旅行**：\n請彙整差旅報表。\n\n計算方式：\n飛行里程 x 艙等係數 (經濟艙/商務艙) + 住宿天數 x 飯店係數。`;

        } else {
            // Default
            ['1', '3', '5', '6', '7'].forEach(id => {
                const cat = newCategories.find(c => c.id === id);
                if (cat) cat.isRelevant = true;
            });
        }

        setCategories(newCategories);
    }, [profile]);

    const handleAddEntry = () => {
        if (!entryName || !entryQuantity || !entryFactor) return;

        const qty = parseFloat(entryQuantity);
        const factor = parseFloat(entryFactor);
        const emission = (qty * factor) / 1000; // Assuming factor is kgCO2e/unit, result in tCO2e

        const newEntry: Scope3Entry = {
            id: Date.now().toString(),
            name: entryName,
            method: entryMethod,
            quantity: qty,
            unit: entryMethod === 'spend' ? 'TWD' : (entryMethod === 'weight' ? 'kg' : 'km'),
            factor: factor,
            emission: emission
        };

        setCategories(categories.map(c => {
            if (c.id === activeCategory) {
                return { ...c, entries: [...c.entries, newEntry] };
            }
            return c;
        }));

        setEntryName('');
        setEntryQuantity('');
    };

    const handleDeleteEntry = (catId: string, entryId: string) => {
        setCategories(categories.map(c => {
            if (c.id === catId) {
                return { ...c, entries: c.entries.filter(e => e.id !== entryId) };
            }
            return c;
        }));
    };

    const currentCategory = categories.find(c => c.id === activeCategory);
    const totalScope3 = categories.reduce((sum, c) => sum + c.entries.reduce((s, e) => s + e.emission, 0), 0);

    return (
        <div className="max-w-7xl mx-auto pb-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <button onClick={onBack} className="text-gray-500 hover:text-blue-600 mb-2 flex items-center transition-colors">
                        <i className="fa-solid fa-arrow-left mr-2"></i> 上一步
                    </button>
                    <h2 className="text-3xl font-bold text-gray-900">Step 3: 範疇三 (Scope 3) 價值鏈盤查</h2>
                    <p className="text-gray-600 mt-1">
                        依據 GHG Protocol 分類，鑑別並計算價值鏈上下游排放。
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-xs text-gray-500 uppercase font-bold">Scope 3 總量</div>
                    <div className="text-3xl font-bold text-purple-600">{totalScope3.toFixed(3)} <span className="text-sm text-gray-400">tCO2e</span></div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Sidebar: 15 Categories */}
                <div className="col-span-12 md:col-span-3 h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    <div className="space-y-1">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`w-full text-left px-4 py-3 rounded-lg transition-all border-l-4 ${activeCategory === cat.id
                                    ? 'bg-purple-50 border-purple-600 text-purple-900 shadow-sm'
                                    : 'bg-white border-transparent text-gray-600 hover:bg-gray-50'
                                    } ${cat.isRelevant ? '' : 'opacity-60'}`}
                            >
                                <div className="flex justify-between items-start">
                                    <span className="font-bold text-sm">{cat.name.split(':')[0]}</span>
                                    {cat.isRelevant && <span className="bg-purple-100 text-purple-700 text-[10px] px-1.5 py-0.5 rounded">重大</span>}
                                </div>
                                <div className="text-xs mt-1 truncate">{cat.name.split(':')[1]}</div>
                                {cat.entries.length > 0 && (
                                    <div className="mt-2 text-xs font-mono text-gray-500">
                                        {cat.entries.reduce((s, e) => s + e.emission, 0).toFixed(2)} tCO2e
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-span-12 md:col-span-9">
                    {currentCategory && (
                        <div className="space-y-6">
                            {/* AI Guidance Card */}
                            <div className="bg-gradient-to-r from-purple-50 to-white border border-purple-100 rounded-xl p-6 shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-2 rounded-full shadow-sm border border-purple-100 shrink-0">
                                        <i className="fa-solid fa-robot text-purple-600 text-xl"></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className="font-bold text-gray-900 text-lg">{currentCategory.name}</h3>
                                            <label className="flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={currentCategory.isRelevant}
                                                    onChange={() => {
                                                        const newCats = [...categories];
                                                        const c = newCats.find(x => x.id === currentCategory.id);
                                                        if (c) c.isRelevant = !c.isRelevant;
                                                        setCategories(newCats);
                                                    }}
                                                    className="sr-only peer"
                                                />
                                                <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                                <span className="ms-3 text-sm font-medium text-gray-700">標記為重大類別</span>
                                            </label>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-3">{currentCategory.description}</p>

                                        {currentCategory.aiGuidance ? (
                                            <div className="text-sm text-gray-700 bg-white/50 p-3 rounded border border-purple-100 whitespace-pre-wrap">
                                                {currentCategory.aiGuidance}
                                            </div>
                                        ) : (
                                            <div className="text-sm text-gray-500 italic">
                                                此類別對於貴產業通常非主要排放源，但仍建議檢視是否有特殊活動。
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Calculation Form */}
                            {currentCategory.isRelevant && (
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                                        <i className="fa-solid fa-calculator text-purple-600 mr-2"></i>
                                        新增計算項目
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                                        <div className="md:col-span-1">
                                            <label className="block text-xs font-medium text-gray-700 mb-1">計算方法</label>
                                            <select
                                                value={entryMethod}
                                                onChange={(e) => setEntryMethod(e.target.value as any)}
                                                className="w-full p-2 border border-gray-300 rounded text-sm"
                                            >
                                                <option value="spend">支出法 (Spend)</option>
                                                <option value="weight">重量法 (Weight)</option>
                                                <option value="distance">距離法 (Distance)</option>
                                            </select>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-medium text-gray-700 mb-1">項目名稱</label>
                                            <input
                                                type="text"
                                                placeholder="例如：鋼鐵採購、台北-東京差旅"
                                                value={entryName}
                                                onChange={(e) => setEntryName(e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded text-sm"
                                            />
                                        </div>
                                        <div className="md:col-span-1">
                                            <label className="block text-xs font-medium text-gray-700 mb-1">
                                                數量 ({entryMethod === 'spend' ? 'TWD' : (entryMethod === 'weight' ? 'kg' : 'km')})
                                            </label>
                                            <input
                                                type="number"
                                                placeholder="0"
                                                value={entryQuantity}
                                                onChange={(e) => setEntryQuantity(e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded text-sm"
                                            />
                                        </div>
                                        <div className="md:col-span-1">
                                            <label className="block text-xs font-medium text-gray-700 mb-1">排放係數 (kgCO2e/單位)</label>
                                            <input
                                                type="number"
                                                placeholder="0.00"
                                                value={entryFactor}
                                                onChange={(e) => setEntryFactor(e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded text-sm"
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex justify-end">
                                        <button
                                            onClick={handleAddEntry}
                                            className="bg-gray-900 text-white px-4 py-2 rounded text-sm font-medium hover:bg-gray-800"
                                        >
                                            <i className="fa-solid fa-plus mr-1"></i> 加入清單
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Data Table */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                                        <tr>
                                            <th className="p-4">項目名稱</th>
                                            <th className="p-4">方法</th>
                                            <th className="p-4 text-right">活動數據</th>
                                            <th className="p-4 text-right">係數</th>
                                            <th className="p-4 text-right">排放量 (tCO2e)</th>
                                            <th className="p-4 text-center">操作</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {currentCategory.entries.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="p-8 text-center text-gray-400">
                                                    尚無數據
                                                </td>
                                            </tr>
                                        ) : (
                                            currentCategory.entries.map(entry => (
                                                <tr key={entry.id}>
                                                    <td className="p-4 font-medium">{entry.name}</td>
                                                    <td className="p-4 text-gray-500 capitalize">{entry.method}</td>
                                                    <td className="p-4 text-right font-mono">
                                                        {entry.quantity.toLocaleString()} <span className="text-xs text-gray-400">{entry.unit}</span>
                                                    </td>
                                                    <td className="p-4 text-right text-gray-500">{entry.factor}</td>
                                                    <td className="p-4 text-right font-bold text-gray-900">{entry.emission.toFixed(4)}</td>
                                                    <td className="p-4 text-center">
                                                        <button
                                                            onClick={() => handleDeleteEntry(currentCategory.id, entry.id)}
                                                            className="text-gray-400 hover:text-red-500"
                                                        >
                                                            <i className="fa-solid fa-trash-can"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                    {currentCategory.entries.length > 0 && (
                                        <tfoot className="bg-gray-50 border-t border-gray-200">
                                            <tr>
                                                <td colSpan={4} className="p-4 text-right font-bold text-gray-700">類別小計：</td>
                                                <td className="p-4 text-right font-bold text-purple-600 text-lg">
                                                    {currentCategory.entries.reduce((s, e) => s + e.emission, 0).toFixed(4)}
                                                </td>
                                                <td></td>
                                            </tr>
                                        </tfoot>
                                    )}
                                </table>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end pt-8">
                        <button
                            onClick={() => onNext({ scope3: totalScope3, categories: categories.filter(c => c.entries.length > 0) })}
                            className="px-8 py-3 bg-purple-600 text-white rounded-lg font-bold shadow-lg hover:bg-purple-700 hover:shadow-xl transition-all flex items-center"
                        >
                            下一步：生成盤查報告
                            <i className="fa-solid fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
