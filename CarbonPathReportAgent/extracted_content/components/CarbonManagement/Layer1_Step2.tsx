import React, { useState, useEffect } from 'react';
import { CompanyProfile } from '../../services/TCFDAgentService';

interface Layer1_Step2Props {
    profile: CompanyProfile;
    config: any;
    onNext: (data: any) => void;
    onBack: () => void;
}

interface EmissionEntry {
    id: string;
    scope: 'scope1' | 'scope2';
    category: string; // e.g., 'stationary', 'mobile', 'process', 'fugitive', 'electricity', 'steam'
    subCategory: string; // e.g., 'Boiler', 'Passenger Car', 'Cement Production'
    name: string;
    fuelType: string;
    quantity: number;
    unit: string;
    factor: number;
    factorSource: string;
    gwp?: number; // For fugitive
    emission: number; // tCO2e
    notes?: string;
}

// --- Mock Database of Emission Factors (Expanded) ---
const EMISSION_FACTORS: Record<string, any> = {
    // Stationary Combustion
    'diesel_stationary': { factor: 2.606, unit: 'kgCO2e/L', source: 'EPA 6.0.4', category: 'stationary', label: '柴油 (Diesel)' },
    'fuel_oil': { factor: 3.111, unit: 'kgCO2e/L', source: 'EPA 6.0.4', category: 'stationary', label: '燃料油 (Fuel Oil)' },
    'natural_gas': { factor: 1.879, unit: 'kgCO2e/m3', source: 'EPA 6.0.4', category: 'stationary', label: '天然氣 (Natural Gas)' },
    'lpg': { factor: 1.753, unit: 'kgCO2e/kg', source: 'EPA 6.0.4', category: 'stationary', label: '液化石油氣 (LPG)' },
    'coal_bituminous': { factor: 2.412, unit: 'kgCO2e/kg', source: 'IPCC 2006', category: 'stationary', label: '煙煤 (Bituminous Coal)' },

    // Mobile Combustion
    'gasoline_92': { factor: 2.262, unit: 'kgCO2e/L', source: '能源局 112', category: 'mobile', label: '92 無鉛汽油' },
    'gasoline_95': { factor: 2.360, unit: 'kgCO2e/L', source: '能源局 112', category: 'mobile', label: '95 無鉛汽油' },
    'gasoline_98': { factor: 2.450, unit: 'kgCO2e/L', source: '能源局 112', category: 'mobile', label: '98 無鉛汽油' },
    'diesel_mobile': { factor: 2.606, unit: 'kgCO2e/L', source: '能源局 112', category: 'mobile', label: '柴油 (車用)' },
    'jet_fuel': { factor: 2.520, unit: 'kgCO2e/L', source: 'IPCC 2006', category: 'mobile', label: '航空燃油 (Jet Fuel)' },

    // Fugitive (Refrigerants - GWP values from IPCC AR6)
    'r410a': { factor: 2088, unit: 'kgCO2e/kg', source: 'IPCC AR4', category: 'fugitive', label: 'R-410A' },
    'r134a': { factor: 1430, unit: 'kgCO2e/kg', source: 'IPCC AR4', category: 'fugitive', label: 'R-134a' },
    'r32': { factor: 675, unit: 'kgCO2e/kg', source: 'IPCC AR4', category: 'fugitive', label: 'R-32' },
    'r404a': { factor: 3922, unit: 'kgCO2e/kg', source: 'IPCC AR4', category: 'fugitive', label: 'R-404A' },
    'sf6': { factor: 22800, unit: 'kgCO2e/kg', source: 'IPCC AR4', category: 'fugitive', label: '六氟化硫 (SF6)' },
    'septic_tank': { factor: 0.6, unit: 'kgCO2e/人-年', source: 'EPA 參數', category: 'fugitive', label: '化糞池 (人均排放)' },

    // Process Emissions (Simplified)
    'cement_clinker': { factor: 0.52, unit: 'tCO2e/t', source: 'WBCSD CSI', category: 'process', label: '水泥熟料 (Clinker)' },
    'steel_arc': { factor: 0.08, unit: 'tCO2e/t', source: 'World Steel', category: 'process', label: '電弧爐煉鋼 (EAF)' },

    // Scope 2
    'electricity_tw_112': { factor: 0.495, unit: 'kgCO2e/kWh', source: '能源局 112年', category: 'electricity', label: '台灣電力 (112年)' },
    'electricity_tw_111': { factor: 0.495, unit: 'kgCO2e/kWh', source: '能源局 111年', category: 'electricity', label: '台灣電力 (111年)' },
    'steam_purchased': { factor: 0.250, unit: 'kgCO2e/kg', source: '自訂係數', category: 'steam', label: '外購蒸氣' },
};

const SUB_CATEGORIES: Record<string, string[]> = {
    'stationary': ['發電機 (Generator)', '鍋爐 (Boiler)', '加熱爐 (Heater)', '焚化爐 (Incinerator)', '渦輪機 (Turbine)', '其他燃燒設備'],
    'mobile': ['公務小客車 (Passenger Car)', '公務機車 (Motorcycle)', '貨車/卡車 (Truck)', '堆高機 (Forklift)', '船舶 (Ship)', '航空器 (Aircraft)'],
    'process': ['水泥製造', '鋼鐵製程', '半導體製程', '化工製程', '其他製程'],
    'fugitive': ['空調/冷氣 (AC)', '冰水主機 (Chiller)', '消防設備 (Fire Suppression)', '化糞池 (Septic Tank)', '高壓設備 (SF6)'],
    'electricity': ['一般用電', '綠電 (RE100)'],
    'steam': ['製程蒸氣', '暖氣']
};

export const Layer1_Step2: React.FC<Layer1_Step2Props> = ({ profile = {} as CompanyProfile, config, onNext, onBack }) => {
    const [activeCategory, setActiveCategory] = useState<string>('stationary');
    const [entries, setEntries] = useState<EmissionEntry[]>([]);

    // Form State
    const [subCategory, setSubCategory] = useState('');
    const [name, setName] = useState('');
    const [fuelKey, setFuelKey] = useState('');
    const [quantity, setQuantity] = useState('');
    const [notes, setNotes] = useState('');

    // AI Message
    const getAiMessage = (cat: string) => {
        switch (cat) {
            case 'stationary': return `🏭 **固定燃燒源**：\n請盤查廠內所有使用燃料的固定設備。常見如緊急發電機（柴油）、鍋爐（天然氣/重油）。\n\n💡 **提示**：請依據「燃料採購單」或「流量計讀數」填寫年度總用量。`;
            case 'mobile': return `🚗 **移動燃燒源**：\n包含公司擁有或租賃的交通工具。請區分汽油、柴油車輛。\n\n💡 **提示**：若無加油單據，可依據「行駛里程」x「平均油耗」進行估算。`;
            case 'process': return `⚙️ **製程排放**：\n這是製造業特有的排放（如水泥業的熟料煅燒、半導體的含氟氣體）。\n\n💡 **提示**：若非特定產業，此項通常為 0。`;
            case 'fugitive': return `💨 **逸散排放**：\n最常被遺漏的項目！包含冷氣/冰箱的冷媒填充、消防滅火器、化糞池。\n\n💡 **提示**：冷媒排放量 = 原始填充量 x 逸散率，或依據維修填充紀錄 (最準確)。`;
            case 'electricity': return `⚡ **外購電力 (Scope 2)**：\n請輸入台電電費單上的「經常用電度數」。\n\n💡 **提示**：若有不同廠區/電號，請分開列示。112年係數為 0.495。`;
            case 'steam': return `♨️ **外購蒸氣/熱能**：\n若貴公司位於工業區，可能有購買汽電共生廠的蒸氣。\n\n💡 **提示**：請依據蒸氣購買噸數計算。`;
            default: return '';
        }
    };

    const handleAddEntry = () => {
        if (!name || !quantity || !fuelKey) return;

        const factorData = EMISSION_FACTORS[fuelKey];
        const qty = parseFloat(quantity);
        const emission = (qty * factorData.factor) / 1000; // Convert kgCO2e to tCO2e (assuming factor unit is kg based)
        // Note: If factor unit is tCO2e (like process), logic needs adjustment. 
        // For simplicity in this mock, most are kgCO2e. Process ones are tCO2e.

        let finalEmission = emission;
        if (factorData.unit.startsWith('tCO2e')) {
            finalEmission = qty * factorData.factor;
        } else if (factorData.unit === 'kgCO2e/人-年') {
            finalEmission = (qty * factorData.factor) / 1000;
        }

        const newEntry: EmissionEntry = {
            id: Date.now().toString(),
            scope: (activeCategory === 'electricity' || activeCategory === 'steam') ? 'scope2' : 'scope1',
            category: activeCategory,
            subCategory,
            name,
            fuelType: factorData.label,
            quantity: qty,
            unit: factorData.unit.split('/')[1] || 'unit',
            factor: factorData.factor,
            factorSource: factorData.source,
            emission: finalEmission,
            notes
        };

        setEntries([...entries, newEntry]);
        // Reset partial form
        setName('');
        setQuantity('');
        setNotes('');
    };

    const handleDelete = (id: string) => {
        setEntries(entries.filter(e => e.id !== id));
    };

    const totalScope1 = entries.filter(e => e.scope === 'scope1').reduce((sum, e) => sum + e.emission, 0);
    const totalScope2 = entries.filter(e => e.scope === 'scope2').reduce((sum, e) => sum + e.emission, 0);

    // Filter factors based on active category
    const availableFactors = Object.entries(EMISSION_FACTORS).filter(([key, data]) => data.category === activeCategory);

    return (
        <div className="max-w-7xl mx-auto pb-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <button onClick={onBack} className="text-gray-500 hover:text-blue-600 mb-2 flex items-center transition-colors">
                        <i className="fa-solid fa-arrow-left mr-2"></i> 上一步
                    </button>
                    <h2 className="text-3xl font-bold text-gray-900">Step 2: 排放源鑑別與數據收集</h2>
                    <p className="text-gray-600 mt-1">
                        請依據 ISO 14064-1 分類，逐項輸入貴公司的活動數據。
                    </p>
                </div>
                <div className="flex gap-6">
                    <div className="text-right">
                        <div className="text-xs text-gray-500 uppercase font-bold">Scope 1 總量</div>
                        <div className="text-2xl font-bold text-orange-600">{totalScope1.toFixed(3)} <span className="text-sm text-gray-400">tCO2e</span></div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-gray-500 uppercase font-bold">Scope 2 總量</div>
                        <div className="text-2xl font-bold text-blue-600">{totalScope2.toFixed(3)} <span className="text-sm text-gray-400">tCO2e</span></div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Sidebar Navigation */}
                <div className="col-span-12 md:col-span-3 space-y-1">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-3">範疇一：直接排放</div>
                    {[
                        { id: 'stationary', icon: 'fa-industry', label: '固定燃燒源' },
                        { id: 'mobile', icon: 'fa-truck-fast', label: '移動燃燒源' },
                        { id: 'process', icon: 'fa-flask', label: '製程排放' },
                        { id: 'fugitive', icon: 'fa-wind', label: '逸散排放' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveCategory(item.id)}
                            className={`w-full flex items-center px-4 py-3 rounded-lg transition-all ${activeCategory === item.id
                                ? 'bg-orange-50 text-orange-700 shadow-sm ring-1 ring-orange-200'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${activeCategory === item.id ? 'bg-orange-200 text-orange-800' : 'bg-gray-100 text-gray-500'
                                }`}>
                                <i className={`fa-solid ${item.icon} text-sm`}></i>
                            </div>
                            <span className="font-medium">{item.label}</span>
                            {entries.filter(e => e.category === item.id).length > 0 && (
                                <span className="ml-auto bg-orange-200 text-orange-800 text-xs font-bold px-2 py-0.5 rounded-full">
                                    {entries.filter(e => e.category === item.id).length}
                                </span>
                            )}
                        </button>
                    ))}

                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-3 px-3">範疇二：能源間接</div>
                    {[
                        { id: 'electricity', icon: 'fa-bolt', label: '外購電力' },
                        { id: 'steam', icon: 'fa-fire-burner', label: '外購蒸氣/熱能' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveCategory(item.id)}
                            className={`w-full flex items-center px-4 py-3 rounded-lg transition-all ${activeCategory === item.id
                                ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-200'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${activeCategory === item.id ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-500'
                                }`}>
                                <i className={`fa-solid ${item.icon} text-sm`}></i>
                            </div>
                            <span className="font-medium">{item.label}</span>
                            {entries.filter(e => e.category === item.id).length > 0 && (
                                <span className="ml-auto bg-blue-200 text-blue-800 text-xs font-bold px-2 py-0.5 rounded-full">
                                    {entries.filter(e => e.category === item.id).length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="col-span-12 md:col-span-9 space-y-6">
                    {/* AI Helper Card */}
                    <div className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
                        <div className="bg-white p-2 rounded-full shadow-sm border border-gray-100 shrink-0">
                            <i className="fa-solid fa-robot text-blue-600 text-xl"></i>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-gray-900 mb-1">碳會計師指引</h4>
                            <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                                {getAiMessage(activeCategory)}
                            </div>
                        </div>
                    </div>

                    {/* Input Form */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center">
                            <span className="bg-gray-900 text-white w-6 h-6 rounded flex items-center justify-center text-xs mr-2">
                                <i className="fa-solid fa-plus"></i>
                            </span>
                            新增排放源數據
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">子類別 / 設備類型</label>
                                <select
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    value={subCategory}
                                    onChange={e => setSubCategory(e.target.value)}
                                >
                                    <option value="">請選擇...</option>
                                    {SUB_CATEGORIES[activeCategory]?.map(sub => (
                                        <option key={sub} value={sub}>{sub}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">設備名稱 / 識別碼</label>
                                <input
                                    type="text"
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="例如：一廠緊急發電機 A-01"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {activeCategory === 'electricity' ? '能源類型' : '燃料 / 物質'}
                                </label>
                                <select
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    value={fuelKey}
                                    onChange={e => setFuelKey(e.target.value)}
                                >
                                    <option value="">請選擇...</option>
                                    {availableFactors.map(([key, data]) => (
                                        <option key={key} value={key}>{data.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    使用量 / 活動數據
                                    {fuelKey && <span className="text-gray-500 font-normal ml-1">({EMISSION_FACTORS[fuelKey].unit.split('/')[1]})</span>}
                                </label>
                                <div className="flex">
                                    <input
                                        type="number"
                                        className="w-full border-gray-300 rounded-l-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="0.00"
                                        value={quantity}
                                        onChange={e => setQuantity(e.target.value)}
                                    />
                                    <span className="inline-flex items-center px-3 rounded-r-lg border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                                        {fuelKey ? EMISSION_FACTORS[fuelKey].unit.split('/')[1] : '單位'}
                                    </span>
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">備註 (選填)</label>
                                <input
                                    type="text"
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="例如：單據編號 INV-2024-001"
                                    value={notes}
                                    onChange={e => setNotes(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                            <div className="text-sm text-gray-500">
                                {fuelKey && (
                                    <span>
                                        <i className="fa-solid fa-calculator mr-1"></i>
                                        引用係數：{EMISSION_FACTORS[fuelKey].factor} {EMISSION_FACTORS[fuelKey].unit}
                                        <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-xs ml-2">
                                            {EMISSION_FACTORS[fuelKey].source}
                                        </span>
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={handleAddEntry}
                                disabled={!name || !quantity || !fuelKey}
                                className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center"
                            >
                                <i className="fa-solid fa-plus mr-2"></i>
                                加入清單
                            </button>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                            <h3 className="font-bold text-gray-700">已登錄數據 ({activeCategory})</h3>
                            <span className="text-sm text-gray-500">
                                小計：
                                <span className="font-bold text-gray-900 ml-1">
                                    {entries.filter(e => e.category === activeCategory).reduce((sum, e) => sum + e.emission, 0).toFixed(4)} tCO2e
                                </span>
                            </span>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-3 font-medium">名稱/識別</th>
                                    <th className="px-6 py-3 font-medium">燃料/能源</th>
                                    <th className="px-6 py-3 font-medium text-right">用量</th>
                                    <th className="px-6 py-3 font-medium text-right">排放量 (tCO2e)</th>
                                    <th className="px-6 py-3 font-medium text-center">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {entries.filter(e => e.category === activeCategory).length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                                            <i className="fa-regular fa-folder-open text-3xl mb-2 block opacity-20"></i>
                                            尚無此類別數據
                                        </td>
                                    </tr>
                                ) : (
                                    entries.filter(e => e.category === activeCategory).map(entry => (
                                        <tr key={entry.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">{entry.name}</div>
                                                <div className="text-xs text-gray-500">{entry.subCategory}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-700">{entry.fuelType}</div>
                                                <div className="text-xs text-gray-400">{entry.factorSource}</div>
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono text-gray-600">
                                                {entry.quantity.toLocaleString()} {entry.unit}
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-gray-900">
                                                {entry.emission.toFixed(4)}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <button
                                                    onClick={() => handleDelete(entry.id)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <i className="fa-solid fa-trash-can"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Navigation Footer */}
                    <div className="flex justify-end pt-6 border-t border-gray-200">
                        <button
                            onClick={() => onNext({ scope1: totalScope1, scope2: totalScope2, entries })}
                            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-bold shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all flex items-center"
                        >
                            下一步：範疇三盤查
                            <i className="fa-solid fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
