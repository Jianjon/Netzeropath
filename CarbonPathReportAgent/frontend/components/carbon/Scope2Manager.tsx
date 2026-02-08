import React, { useState, useEffect } from 'react';
import { TOPIC_CARBON } from '../../constants/carbon_inventory';

interface Scope2Entry {
    id: string;
    locationName: string;
    energyType: 'electricity' | 'steam' | 'heat' | 'cooling';
    consumption: number; // kWh
    gridFactor: number; // kgCO2e/kWh (Location-based)
    marketFactor: number; // kgCO2e/kWh (Market-based)
    locationEmissions: number; // tCO2e
    marketEmissions: number; // tCO2e
    notes: string;
}

// Mock Grid Factors (kgCO2e/kWh)
const GRID_FACTORS: Record<string, number> = {
    'Taiwan (2023)': 0.495,
    'Taiwan (2022)': 0.509,
    'US (Average)': 0.386,
    'Japan': 0.434,
};

export const Scope2Manager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [entries, setEntries] = useState<Scope2Entry[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [newEntry, setNewEntry] = useState<Partial<Scope2Entry>>({
        energyType: 'electricity',
        gridFactor: 0.495, // Default to Taiwan 2023
        marketFactor: 0,
    });

    const moduleInfo = TOPIC_CARBON.modules.find(m => m.id === 'C2');

    const handleCalculate = () => {
        if (newEntry.consumption) {
            const locTotal = (newEntry.consumption * (newEntry.gridFactor || 0)) / 1000;
            const mktTotal = (newEntry.consumption * (newEntry.marketFactor || 0)) / 1000;
            setNewEntry({
                ...newEntry,
                locationEmissions: locTotal,
                marketEmissions: mktTotal
            });
        }
    };

    useEffect(() => {
        handleCalculate();
    }, [newEntry.consumption, newEntry.gridFactor, newEntry.marketFactor]);

    const handleSubmit = () => {
        if (newEntry.locationName && newEntry.consumption) {
            const entry: Scope2Entry = {
                id: Date.now().toString(),
                locationName: newEntry.locationName || '',
                energyType: newEntry.energyType as any,
                consumption: Number(newEntry.consumption),
                gridFactor: Number(newEntry.gridFactor),
                marketFactor: Number(newEntry.marketFactor),
                locationEmissions: newEntry.locationEmissions || 0,
                marketEmissions: newEntry.marketEmissions || 0,
                notes: newEntry.notes || '',
            };
            setEntries([...entries, entry]);
            setShowForm(false);
            setNewEntry({
                energyType: 'electricity',
                gridFactor: 0.495,
                marketFactor: 0
            });
        }
    };

    const totalLocationEmissions = entries.reduce((sum, entry) => sum + entry.locationEmissions, 0);
    const totalMarketEmissions = entries.reduce((sum, entry) => sum + entry.marketEmissions, 0);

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
                        <p className="text-gray-500 mt-1">管理外購能源排放 (雙重報告：地點別 vs. 市場別)</p>
                    </div>
                </div>
                <div className="flex space-x-4">
                    <div className="bg-gray-50 px-6 py-3 rounded-xl border border-gray-200">
                        <span className="text-sm text-gray-600 block">地點別 (Location-based)</span>
                        <span className="text-2xl font-bold text-gray-800">{totalLocationEmissions.toFixed(2)} <span className="text-sm font-normal">tCO2e</span></span>
                    </div>
                    <div className="bg-green-50 px-6 py-3 rounded-xl border border-green-100">
                        <span className="text-sm text-green-600 block">市場別 (Market-based)</span>
                        <span className="text-2xl font-bold text-green-800">{totalMarketEmissions.toFixed(2)} <span className="text-sm font-normal">tCO2e</span></span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Data Entry List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-900">用電據點清冊</h2>
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm"
                            >
                                <i className="fa-solid fa-plus mr-2"></i>
                                新增據點
                            </button>
                        </div>

                        {entries.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                <i className="fa-solid fa-plug-circle-bolt text-4xl mb-4 text-gray-300"></i>
                                <p>尚無數據，請點擊右上角新增</p>
                            </div>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-600 font-medium">
                                    <tr>
                                        <th className="p-4">據點名稱</th>
                                        <th className="p-4">用電量 (kWh)</th>
                                        <th className="p-4 text-right">地點別排放 (tCO2e)</th>
                                        <th className="p-4 text-right">市場別排放 (tCO2e)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {entries.map(entry => (
                                        <tr key={entry.id} className="hover:bg-gray-50">
                                            <td className="p-4 font-medium text-gray-900">{entry.locationName}</td>
                                            <td className="p-4">{entry.consumption.toLocaleString()}</td>
                                            <td className="p-4 text-right font-bold text-gray-700">{entry.locationEmissions.toFixed(3)}</td>
                                            <td className="p-4 text-right font-bold text-green-700">{entry.marketEmissions.toFixed(3)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                {/* Right: AI Assistant & Guide */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                        <div className="flex items-center mb-4">
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white mr-3">
                                <i className="fa-solid fa-robot"></i>
                            </div>
                            <h3 className="font-bold text-green-900">AI 綠電顧問</h3>
                        </div>
                        <p className="text-sm text-green-800 mb-4">
                            我可以協助您：
                        </p>
                        <ul className="text-sm text-green-700 space-y-2 mb-4">
                            <li className="flex items-start">
                                <i className="fa-solid fa-check mt-1 mr-2 text-green-500"></i>
                                自動辨識電費單 (OCR)
                            </li>
                            <li className="flex items-start">
                                <i className="fa-solid fa-check mt-1 mr-2 text-green-500"></i>
                                模擬購買綠電後的減碳效益
                            </li>
                            <li className="flex items-start">
                                <i className="fa-solid fa-check mt-1 mr-2 text-green-500"></i>
                                分析各據點用電強度
                            </li>
                        </ul>
                        <button className="w-full bg-white text-green-600 border border-green-200 py-2 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium">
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
                        <h3 className="text-xl font-bold text-gray-900 mb-4">新增用電據點</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">據點名稱</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="例如：台北總部"
                                    value={newEntry.locationName || ''}
                                    onChange={e => setNewEntry({ ...newEntry, locationName: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">能源類型</label>
                                    <select
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newEntry.energyType}
                                        onChange={e => setNewEntry({ ...newEntry, energyType: e.target.value as any })}
                                    >
                                        <option value="electricity">外購電力</option>
                                        <option value="steam">外購蒸氣</option>
                                        <option value="heat">外購熱能</option>
                                        <option value="cooling">外購冷能</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">用量 (kWh)</label>
                                    <input
                                        type="number"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newEntry.consumption || ''}
                                        onChange={e => setNewEntry({ ...newEntry, consumption: Number(e.target.value) })}
                                    />
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <h4 className="text-sm font-bold text-gray-900 mb-3">排放係數設定</h4>

                                <div className="grid grid-cols-2 gap-4 mb-3">
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">電網係數 (地點別)</label>
                                        <select
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                                            value={newEntry.gridFactor}
                                            onChange={e => setNewEntry({ ...newEntry, gridFactor: Number(e.target.value) })}
                                        >
                                            {Object.entries(GRID_FACTORS).map(([key, val]) => (
                                                <option key={key} value={val}>{key} ({val})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">供應商係數 (市場別)</label>
                                        <input
                                            type="number"
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                                            placeholder="0 (若無綠電則為0)"
                                            value={newEntry.marketFactor || ''}
                                            onChange={e => setNewEntry({ ...newEntry, marketFactor: Number(e.target.value) })}
                                        />
                                        <p className="text-xs text-gray-400 mt-1">購買綠電時通常為 0</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <span className="text-xs text-gray-500 block">預估排放 (地點別)</span>
                                    <span className="text-lg font-bold text-gray-700">
                                        {newEntry.locationEmissions?.toFixed(3)} <span className="text-xs">tCO2e</span>
                                    </span>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs text-green-600 block">預估排放 (市場別)</span>
                                    <span className="text-lg font-bold text-green-700">
                                        {newEntry.marketEmissions?.toFixed(3)} <span className="text-xs">tCO2e</span>
                                    </span>
                                </div>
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
                                disabled={!newEntry.locationName || !newEntry.consumption}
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
