import React, { useState, useEffect } from 'react';
import { TOPIC_CARBON } from '../../constants/carbon_inventory';

interface EmissionEntry {
    id: string;
    sourceName: string;
    category: 'stationary' | 'mobile' | 'process' | 'fugitive';
    fuelType: string;
    quantity: number;
    unit: string;
    emissionFactor: number;
    totalEmissions: number; // tCO2e
    notes: string;
}

// Mock Emission Factors (kgCO2e per unit)
const EMISSION_FACTORS: Record<string, number> = {
    'Diesel': 2.6, // kgCO2e/L
    'Gasoline': 2.3, // kgCO2e/L
    'Natural Gas': 1.9, // kgCO2e/m3
    'LPG': 1.6, // kgCO2e/L
    'Coal': 2.4, // kgCO2e/kg
    'R-410a': 2088, // GWP
    'R-134a': 1430, // GWP
};

export const Scope1Manager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [entries, setEntries] = useState<EmissionEntry[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [newEntry, setNewEntry] = useState<Partial<EmissionEntry>>({
        category: 'stationary',
        unit: 'L',
        emissionFactor: 0,
    });

    const moduleInfo = TOPIC_CARBON.modules.find(m => m.id === 'C1');

    const handleCalculate = () => {
        if (newEntry.quantity && newEntry.emissionFactor) {
            // quantity * factor / 1000 to get tonnes
            const total = (newEntry.quantity * newEntry.emissionFactor) / 1000;
            setNewEntry({ ...newEntry, totalEmissions: total });
        }
    };

    const handleFuelChange = (fuel: string) => {
        const factor = EMISSION_FACTORS[fuel] || 0;
        setNewEntry({ ...newEntry, fuelType: fuel, emissionFactor: factor });
    };

    useEffect(() => {
        handleCalculate();
    }, [newEntry.quantity, newEntry.emissionFactor]);

    const handleSubmit = () => {
        if (newEntry.sourceName && newEntry.quantity) {
            const entry: EmissionEntry = {
                id: Date.now().toString(),
                sourceName: newEntry.sourceName || '',
                category: newEntry.category as any,
                fuelType: newEntry.fuelType || '',
                quantity: Number(newEntry.quantity),
                unit: newEntry.unit || '',
                emissionFactor: Number(newEntry.emissionFactor),
                totalEmissions: newEntry.totalEmissions || 0,
                notes: newEntry.notes || '',
            };
            setEntries([...entries, entry]);
            setShowForm(false);
            setNewEntry({ category: 'stationary', unit: 'L', emissionFactor: 0 });
        }
    };

    const totalEmissions = entries.reduce((sum, entry) => sum + entry.totalEmissions, 0);

    return (
        <div className="max-w-7xl mx-auto p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                    <button
                        onClick={onBack}
                        className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <i className="fa-solid fa-arrow-left text-gray-600"></i>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                            <i className={`${moduleInfo?.icon} mr-3 text-blue-600`}></i>
                            {moduleInfo?.title}
                        </h1>
                        <p className="text-gray-500 mt-1">管理與計算您的直接排放數據</p>
                    </div>
                </div>
                <div className="bg-blue-50 px-6 py-3 rounded-xl border border-blue-100">
                    <span className="text-sm text-blue-600 block">總排放量</span>
                    <span className="text-2xl font-bold text-blue-800">{totalEmissions.toFixed(2)} <span className="text-sm font-normal">tCO2e</span></span>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Data Entry List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-900">排放源清冊</h2>
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm"
                            >
                                <i className="fa-solid fa-plus mr-2"></i>
                                新增排放源
                            </button>
                        </div>

                        {entries.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                <i className="fa-solid fa-clipboard-list text-4xl mb-4 text-gray-300"></i>
                                <p>尚無數據，請點擊右上角新增</p>
                            </div>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-600 font-medium">
                                    <tr>
                                        <th className="p-4">排放源</th>
                                        <th className="p-4">類別</th>
                                        <th className="p-4">燃料/物質</th>
                                        <th className="p-4">用量</th>
                                        <th className="p-4 text-right">排放量 (tCO2e)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {entries.map(entry => (
                                        <tr key={entry.id} className="hover:bg-gray-50">
                                            <td className="p-4 font-medium text-gray-900">{entry.sourceName}</td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-xs ${entry.category === 'stationary' ? 'bg-green-100 text-green-700' :
                                                        entry.category === 'mobile' ? 'bg-blue-100 text-blue-700' :
                                                            'bg-gray-100 text-gray-700'
                                                    }`}>
                                                    {entry.category === 'stationary' ? '固定燃燒' :
                                                        entry.category === 'mobile' ? '移動燃燒' :
                                                            entry.category === 'process' ? '製程排放' : '逸散排放'}
                                                </span>
                                            </td>
                                            <td className="p-4">{entry.fuelType}</td>
                                            <td className="p-4">{entry.quantity} {entry.unit}</td>
                                            <td className="p-4 text-right font-bold text-gray-900">{entry.totalEmissions.toFixed(3)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                {/* Right: AI Assistant & Guide */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                        <div className="flex items-center mb-4">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white mr-3">
                                <i className="fa-solid fa-robot"></i>
                            </div>
                            <h3 className="font-bold text-blue-900">AI 盤查助理</h3>
                        </div>
                        <p className="text-sm text-blue-800 mb-4">
                            我可以協助您：
                        </p>
                        <ul className="text-sm text-blue-700 space-y-2 mb-4">
                            <li className="flex items-start">
                                <i className="fa-solid fa-check mt-1 mr-2 text-blue-500"></i>
                                識別被遺漏的逸散排放源
                            </li>
                            <li className="flex items-start">
                                <i className="fa-solid fa-check mt-1 mr-2 text-blue-500"></i>
                                建議正確的 IPCC 排放係數
                            </li>
                            <li className="flex items-start">
                                <i className="fa-solid fa-check mt-1 mr-2 text-blue-500"></i>
                                檢查數據異常波動
                            </li>
                        </ul>
                        <button className="w-full bg-white text-blue-600 border border-blue-200 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium">
                            啟動 AI 協助
                        </button>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-900 mb-4">資料收集指引</h3>
                        <div className="space-y-4">
                            {moduleInfo?.dataRequirements?.requiredFields.map((field, idx) => (
                                <div key={idx} className="flex items-start">
                                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs text-gray-500 mr-3 mt-0.5 flex-shrink-0">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{field.name}</p>
                                        <p className="text-xs text-gray-500">{field.definition}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Entry Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">新增排放源</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">排放源名稱</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="例如：一號鍋爐"
                                    value={newEntry.sourceName || ''}
                                    onChange={e => setNewEntry({ ...newEntry, sourceName: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">類別</label>
                                    <select
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newEntry.category}
                                        onChange={e => setNewEntry({ ...newEntry, category: e.target.value as any })}
                                    >
                                        <option value="stationary">固定燃燒</option>
                                        <option value="mobile">移動燃燒</option>
                                        <option value="process">製程排放</option>
                                        <option value="fugitive">逸散排放</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">燃料/物質</label>
                                    <select
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newEntry.fuelType}
                                        onChange={e => handleFuelChange(e.target.value)}
                                    >
                                        <option value="">請選擇</option>
                                        {Object.keys(EMISSION_FACTORS).map(f => (
                                            <option key={f} value={f}>{f}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">用量</label>
                                    <input
                                        type="number"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newEntry.quantity || ''}
                                        onChange={e => setNewEntry({ ...newEntry, quantity: Number(e.target.value) })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">單位</label>
                                    <input
                                        type="text"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newEntry.unit || ''}
                                        onChange={e => setNewEntry({ ...newEntry, unit: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">排放係數 (kgCO2e/單位)</label>
                                <input
                                    type="number"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
                                    value={newEntry.emissionFactor || 0}
                                    readOnly
                                />
                            </div>

                            <div className="bg-blue-50 p-4 rounded-lg flex justify-between items-center">
                                <span className="text-sm font-medium text-blue-900">預估排放量</span>
                                <span className="text-xl font-bold text-blue-700">
                                    {newEntry.totalEmissions?.toFixed(4)} <span className="text-xs">tCO2e</span>
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end space-x-3">
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                取消
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                disabled={!newEntry.sourceName || !newEntry.quantity}
                            >
                                確認新增
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
