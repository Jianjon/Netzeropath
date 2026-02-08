import React, { useState, useEffect } from 'react';
import { TOPIC_CARBON } from '../../../constants/carbon_inventory';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';

// --- Types ---
interface EmissionEntry {
    id: string;
    scope: 'Scope 1' | 'Scope 2';
    sourceName: string;
    category: string; // S1: stationary/mobile..., S2: electricity/steam...
    fuelType?: string; // S1 only
    quantity: number;
    unit: string;
    emissionFactor: number; // S1: factor, S2: grid factor
    marketFactor?: number; // S2 only
    totalEmissions: number; // S1: total, S2: location-based
    marketEmissions?: number; // S2 only
    notes: string;
}

// --- Mock Data ---
const S1_FACTORS: Record<string, number> = {
    'Diesel': 2.6, 'Gasoline': 2.3, 'Natural Gas': 1.9, 'LPG': 1.6, 'Coal': 2.4, 'R-410a': 2088
};
const S2_GRID_FACTORS: Record<string, number> = {
    'Taiwan (2023)': 0.495, 'Taiwan (2022)': 0.509, 'US (Average)': 0.386
};

export const Scope12Manager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState<'Scope 1' | 'Scope 2'>('Scope 1');
    const [entries, setEntries] = useState<EmissionEntry[]>([]);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [newEntry, setNewEntry] = useState<Partial<EmissionEntry>>({
        scope: 'Scope 1',
        category: 'stationary',
        unit: 'L',
        emissionFactor: 0,
        marketFactor: 0,
    });

    const moduleInfo = TOPIC_CARBON.modules.find(m => m.id === 'C1_2');

    // --- Calculations ---
    useEffect(() => {
        if (newEntry.quantity) {
            if (newEntry.scope === 'Scope 1') {
                const total = (newEntry.quantity * (newEntry.emissionFactor || 0)) / 1000;
                setNewEntry(prev => ({ ...prev, totalEmissions: total }));
            } else {
                const locTotal = (newEntry.quantity * (newEntry.emissionFactor || 0)) / 1000;
                const mktTotal = (newEntry.quantity * (newEntry.marketFactor || 0)) / 1000;
                setNewEntry(prev => ({ ...prev, totalEmissions: locTotal, marketEmissions: mktTotal }));
            }
        }
    }, [newEntry.quantity, newEntry.emissionFactor, newEntry.marketFactor, newEntry.scope]);

    // --- Handlers ---
    const handleTabChange = (tab: 'Scope 1' | 'Scope 2') => {
        setActiveTab(tab);
        setNewEntry({
            scope: tab,
            category: tab === 'Scope 1' ? 'stationary' : 'electricity',
            unit: tab === 'Scope 1' ? 'L' : 'kWh',
            emissionFactor: tab === 'Scope 2' ? 0.495 : 0,
            marketFactor: 0,
        });
    };

    const handleFuelChange = (fuel: string) => {
        const factor = S1_FACTORS[fuel] || 0;
        setNewEntry(prev => ({ ...prev, fuelType: fuel, emissionFactor: factor }));
    };

    const handleSubmit = () => {
        if (newEntry.sourceName && newEntry.quantity) {
            const entry: EmissionEntry = {
                id: Date.now().toString(),
                scope: newEntry.scope as any,
                sourceName: newEntry.sourceName || '',
                category: newEntry.category || '',
                fuelType: newEntry.fuelType,
                quantity: Number(newEntry.quantity),
                unit: newEntry.unit || '',
                emissionFactor: Number(newEntry.emissionFactor),
                marketFactor: Number(newEntry.marketFactor),
                totalEmissions: newEntry.totalEmissions || 0,
                marketEmissions: newEntry.marketEmissions || 0,
                notes: newEntry.notes || '',
            };
            setEntries([...entries, entry]);
            setShowForm(false);
            // Reset form but keep scope
            setNewEntry({
                scope: activeTab,
                category: activeTab === 'Scope 1' ? 'stationary' : 'electricity',
                unit: activeTab === 'Scope 1' ? 'L' : 'kWh',
                emissionFactor: activeTab === 'Scope 2' ? 0.495 : 0,
                marketFactor: 0,
            });
        }
    };

    // --- Totals ---
    const s1Total = entries.filter(e => e.scope === 'Scope 1').reduce((sum, e) => sum + e.totalEmissions, 0);
    const s2LocTotal = entries.filter(e => e.scope === 'Scope 2').reduce((sum, e) => sum + e.totalEmissions, 0);
    const s2MktTotal = entries.filter(e => e.scope === 'Scope 2').reduce((sum, e) => sum + (e.marketEmissions || 0), 0);

    // Prepare data for AI context
    const contextData = {
        scope1Total: s1Total,
        scope2LocationTotal: s2LocTotal,
        scope2MarketTotal: s2MktTotal,
        entries: entries
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_1_2"
            moduleName="碳盤查範疇一與二"
            initialData={contextData}
        >
            <div className="max-w-7xl mx-auto p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                        <button onClick={onBack} className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <i className="fa-solid fa-arrow-left text-gray-600"></i>
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                                <i className={`${moduleInfo?.icon} mr-3 text-blue-600`}></i>
                                {moduleInfo?.title}
                            </h1>
                            <p className="text-gray-500 mt-1">整合管理範疇一與範疇二排放數據</p>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <div className="bg-blue-50 px-6 py-3 rounded-xl border border-blue-100">
                            <span className="text-sm text-blue-600 block">總排放 (Location)</span>
                            <span className="text-2xl font-bold text-blue-800">{(s1Total + s2LocTotal).toFixed(2)} <span className="text-sm font-normal">tCO2e</span></span>
                        </div>
                        <div className="bg-green-50 px-6 py-3 rounded-xl border border-green-100">
                            <span className="text-sm text-green-600 block">總排放 (Market)</span>
                            <span className="text-2xl font-bold text-green-800">{(s1Total + s2MktTotal).toFixed(2)} <span className="text-sm font-normal">tCO2e</span></span>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
                    {(['Scope 1', 'Scope 2'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => handleTabChange(tab)}
                            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 gap-8">
                    {/* List - Full Width */}
                    <div className="w-full space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                                <h2 className="text-lg font-bold text-gray-900">{activeTab} 排放源清冊</h2>
                                <button
                                    onClick={() => setShowForm(true)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm"
                                >
                                    <i className="fa-solid fa-plus mr-2"></i>
                                    新增排放源
                                </button>
                            </div>

                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-600 font-medium">
                                    <tr>
                                        <th className="p-4">名稱</th>
                                        <th className="p-4">類別</th>
                                        <th className="p-4">用量</th>
                                        <th className="p-4 text-right">排放量 (tCO2e)</th>
                                        {activeTab === 'Scope 2' && <th className="p-4 text-right">市場別 (tCO2e)</th>}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {entries.filter(e => e.scope === activeTab).map(entry => (
                                        <tr key={entry.id} className="hover:bg-gray-50">
                                            <td className="p-4 font-medium text-gray-900">{entry.sourceName}</td>
                                            <td className="p-4">
                                                <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                                                    {entry.category}
                                                </span>
                                            </td>
                                            <td className="p-4">{entry.quantity} {entry.unit}</td>
                                            <td className="p-4 text-right font-bold text-gray-700">{entry.totalEmissions.toFixed(3)}</td>
                                            {activeTab === 'Scope 2' && (
                                                <td className="p-4 text-right font-bold text-green-700">{entry.marketEmissions?.toFixed(3)}</td>
                                            )}
                                        </tr>
                                    ))}
                                    {entries.filter(e => e.scope === activeTab).length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="p-8 text-center text-gray-400">
                                                尚無數據
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Modal */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">新增 {activeTab} 排放源</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">名稱</label>
                                    <input
                                        type="text"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        placeholder={activeTab === 'Scope 1' ? "例如：一號鍋爐" : "例如：台北總部"}
                                        value={newEntry.sourceName || ''}
                                        onChange={e => setNewEntry({ ...newEntry, sourceName: e.target.value })}
                                    />
                                </div>

                                {/* Scope 1 Fields */}
                                {activeTab === 'Scope 1' && (
                                    <>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">類別</label>
                                                <select
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                                    value={newEntry.category}
                                                    onChange={e => setNewEntry({ ...newEntry, category: e.target.value })}
                                                >
                                                    <option value="stationary">固定燃燒</option>
                                                    <option value="mobile">移動燃燒</option>
                                                    <option value="process">製程排放</option>
                                                    <option value="fugitive">逸散排放</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">燃料</label>
                                                <select
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                                    value={newEntry.fuelType || ''}
                                                    onChange={e => handleFuelChange(e.target.value)}
                                                >
                                                    <option value="">請選擇</option>
                                                    {Object.keys(S1_FACTORS).map(f => <option key={f} value={f}>{f}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">排放係數 (kgCO2e/單位)</label>
                                            <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50" value={newEntry.emissionFactor} readOnly />
                                        </div>
                                    </>
                                )}

                                {/* Scope 2 Fields */}
                                {activeTab === 'Scope 2' && (
                                    <>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">類別</label>
                                                <select
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                                    value={newEntry.category}
                                                    onChange={e => setNewEntry({ ...newEntry, category: e.target.value })}
                                                >
                                                    <option value="electricity">外購電力</option>
                                                    <option value="steam">外購蒸氣</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">電網係數</label>
                                                <select
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                                    value={newEntry.emissionFactor}
                                                    onChange={e => setNewEntry({ ...newEntry, emissionFactor: Number(e.target.value) })}
                                                >
                                                    {Object.entries(S2_GRID_FACTORS).map(([k, v]) => <option key={k} value={v}>{k} ({v})</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">供應商係數 (市場別)</label>
                                            <input
                                                type="number"
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                                placeholder="0 (若無綠電則為0)"
                                                value={newEntry.marketFactor || ''}
                                                onChange={e => setNewEntry({ ...newEntry, marketFactor: Number(e.target.value) })}
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Common Fields */}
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

                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm text-gray-600">預估排放 (Location)</span>
                                        <span className="font-bold text-gray-800">{newEntry.totalEmissions?.toFixed(3)} tCO2e</span>
                                    </div>
                                    {activeTab === 'Scope 2' && (
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-green-600">預估排放 (Market)</span>
                                            <span className="font-bold text-green-700">{newEntry.marketEmissions?.toFixed(3)} tCO2e</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end space-x-3">
                                <button onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">取消</button>
                                <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" disabled={!newEntry.sourceName || !newEntry.quantity}>確認新增</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </BaseModuleWrapper>
    );
};
