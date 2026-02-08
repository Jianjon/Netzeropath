import React, { useEffect } from 'react';
import { ActivityData, EmissionSource } from '../types';
import { Calculator, CheckCircle, Leaf } from 'lucide-react';

interface Props {
    sources: EmissionSource[];
    data: ActivityData[];
    onUpdate: (data: ActivityData[]) => void;
    onBack: () => void;
}

export const FactorSelection: React.FC<Props> = ({ sources, data, onUpdate, onBack }) => {
    // Mock Factors
    const FACTORS: Record<string, number> = {
        'Diesel': 2.6, 'Gasoline': 2.3, 'Natural Gas': 1.9, 'LPG': 1.6,
        'Grid (Taiwan 2023)': 0.495, 'Grid (Taiwan 2022)': 0.509
    };

    // Auto-calculate on render/update
    useEffect(() => {
        const newData = data.map(entry => {
            const source = sources.find(s => s.id === entry.sourceId);
            if (!source || entry.isUnknown) return entry;

            let total = 0;
            let marketTotal = 0;

            if (source.scope === 'Scope 1') {
                total = (entry.value * (entry.emissionFactor || 0)) / 1000;
            } else {
                // Scope 2
                total = (entry.value * (entry.emissionFactor || 0)) / 1000; // Location-based
                marketTotal = (entry.value * (entry.marketFactor || 0)) / 1000; // Market-based
            }

            if (total !== entry.totalEmissions || marketTotal !== entry.marketEmissions) {
                return { ...entry, totalEmissions: total, marketEmissions: marketTotal };
            }
            return entry;
        });

        // Only update if changes detected to avoid loop
        if (JSON.stringify(newData) !== JSON.stringify(data)) {
            onUpdate(newData);
        }
    }, [data, sources, onUpdate]);

    const handleFactorChange = (id: string, factor: number, isMarket = false) => {
        const newData = data.map(d => {
            if (d.id === id) {
                return isMarket ? { ...d, marketFactor: factor } : { ...d, emissionFactor: factor };
            }
            return d;
        });
        onUpdate(newData);
    };

    const getTotal = (type: 'Location' | 'Market') => {
        return data.reduce((sum, d) => sum + (type === 'Location' ? d.totalEmissions : (d.marketEmissions || d.totalEmissions)), 0);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">係數與計算</h2>
                <p className="text-gray-600 mb-6">
                    請為每一筆活動數據選擇合適的排放係數。針對範疇二電力，系統支援「地點別 (Location-based)」與「市場別 (Market-based)」雙重報告。
                </p>

                <div className="space-y-6">
                    {sources.map(source => {
                        const entry = data.find(d => d.sourceId === source.id);
                        if (!entry || entry.isUnknown) return null;

                        return (
                            <div key={source.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-gray-900">{source.name}</h3>
                                        <p className="text-sm text-gray-500">{source.category} | 用量: {entry.value} {entry.unit}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-blue-600">{entry.totalEmissions.toFixed(3)} tCO2e</div>
                                        {source.scope === 'Scope 2' && (
                                            <div className="text-sm text-green-600 font-medium">Market: {entry.marketEmissions?.toFixed(3)} tCO2e</div>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">
                                            {source.scope === 'Scope 2' ? '地點別係數 (Grid)' : '排放係數'}
                                        </label>
                                        <select
                                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm"
                                            value={entry.emissionFactor || 0}
                                            onChange={e => handleFactorChange(entry.id, Number(e.target.value))}
                                        >
                                            <option value="0">請選擇係數...</option>
                                            {Object.entries(FACTORS).map(([k, v]) => (
                                                <option key={k} value={v}>{k} ({v})</option>
                                            ))}
                                        </select>
                                    </div>

                                    {source.scope === 'Scope 2' && (
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">
                                                市場別係數 (Market / REC)
                                            </label>
                                            <input
                                                type="number"
                                                className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm"
                                                placeholder="0 (若無綠電則為0)"
                                                value={entry.marketFactor || ''}
                                                onChange={e => handleFactorChange(entry.id, Number(e.target.value), true)}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Summary Card */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <div className="text-sm text-blue-600 mb-1">總排放量 (Location-based)</div>
                    <div className="text-2xl font-bold text-blue-800">{getTotal('Location').toFixed(3)} tCO2e</div>
                </div>
                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <div className="text-sm text-green-600 mb-1 flex items-center">
                        <Leaf className="w-4 h-4 mr-1" />
                        總排放量 (Market-based)
                    </div>
                    <div className="text-2xl font-bold text-green-800">{getTotal('Market').toFixed(3)} tCO2e</div>
                </div>
            </div>

            <div className="flex justify-between">
                <button
                    onClick={onBack}
                    className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                >
                    上一步
                </button>
                <button
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center"
                >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    完成盤查
                </button>
            </div>
        </div>
    );
};
