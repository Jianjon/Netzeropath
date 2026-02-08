import React, { useState, useEffect } from 'react';
import { EmissionSource, ActivityData, EmissionFactor, Location } from '../types';
import { Search, Calculator, CheckCircle2, AlertCircle, RefreshCw, Lightbulb, ArrowRight } from 'lucide-react';

interface Props {
    sources: EmissionSource[];
    data: Record<string, ActivityData[]>;
    onUpdate: (data: Record<string, ActivityData[]>) => void;
    onBack: () => void;
    onComplete: () => void;
}

// Simulated Factor Database
const MOCK_FACTORS: EmissionFactor[] = [
    // Scope 1 - Stationary
    { id: 'f1', name: '柴油 (固定汙染源)', category: '固定燃燒 (Stationary)', factor: 2.6060, unit: 'kgCO2e/L', source: 'EPA 6.0.4', year: '2023' },
    { id: 'f2', name: '天然氣 (固定汙染源)', category: '固定燃燒 (Stationary)', factor: 1.8790, unit: 'kgCO2e/m3', source: 'EPA 6.0.4', year: '2023' },
    { id: 'f8', name: '重油 (固定汙染源)', category: '固定燃燒 (Stationary)', factor: 3.111, unit: 'kgCO2e/L', source: 'EPA', year: '2023' }, // Added Heavy Oil

    // Scope 2 - Electricity
    { id: 'f3', name: '電力 (一般)', category: '外購電力 (Scope 2)', factor: 0.495, unit: 'kgCO2e/kWh', source: 'MOE 2023', year: '2023' },

    // Scope 1 - Fugitive
    { id: 'f4', name: 'R410A 冷媒', category: '逸散排放 (Fugitive)', factor: 2088, unit: 'kgCO2e/kg', source: 'IPCC AR4', year: '2007' },
    { id: 'f5', name: 'R32 冷媒', category: '逸散排放 (Fugitive)', factor: 675, unit: 'kgCO2e/kg', source: 'IPCC AR4', year: '2007' },

    // Scope 1 - Mobile
    { id: 'f6', name: '汽油 (移動汙染源)', category: '移動燃燒 (Mobile)', factor: 2.2631, unit: 'kgCO2e/L', source: 'EPA 6.0.4', year: '2023' },
    { id: 'f7', name: '柴油 (移動汙染源)', category: '移動燃燒 (Mobile)', factor: 2.6060, unit: 'kgCO2e/L', source: 'EPA 6.0.4', year: '2023' },
];

export const FactorSelection: React.FC<Props> = ({ sources, data, onUpdate, onBack, onComplete }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // Auto-match logic
    useEffect(() => {
        const newData = { ...data };
        let hasChanges = false;

        sources.forEach(source => {
            const entries = newData[source.id] || [];
            entries.forEach((entry, idx) => {
                if (!entry.emissionFactor && !entry.factorName) {
                    // Enhanced Matching Logic
                    const match = MOCK_FACTORS.find(f => {
                        const sName = (source.name + source.customName).toLowerCase();
                        const sSpecs = (source.specs || '').toLowerCase();

                        // 1. Exact Category Match is mandatory
                        if (f.category !== source.category) return false;

                        // 2. Specific Logic by Category
                        // Electricity
                        if (source.category === '外購電力 (Scope 2)') return true;

                        // Mobile Combustion
                        if (source.category === '移動燃燒 (Mobile)') {
                            if (f.name.includes('柴油') && (sName.includes('truck') || sName.includes('貨車') || sName.includes('大巴'))) return true;
                            if (f.name.includes('汽油') && (sName.includes('car') || sName.includes('轎車') || sName.includes('機車'))) return true;
                            return idx === 0; // Fallback
                        }

                        // Stationary Combustion
                        if (source.category === '固定燃燒 (Stationary)') {
                            if (f.name.includes('天然氣') && (sName.includes('gas') || sName.includes('天然氣'))) return true;
                            if (f.name.includes('柴油') && (sName.includes('diesel') || sName.includes('柴油'))) return true;
                            if (f.name.includes('重油') && (sName.includes('heavy oil') || sName.includes('重油'))) return true;
                        }

                        // Fugitive
                        if (source.category === '逸散排放 (Fugitive)') {
                            if (sSpecs.includes('r410a') && f.name.includes('R410A')) return true;
                            if (sSpecs.includes('r32') && f.name.includes('R32')) return true;
                            if (f.name.includes(sName)) return true;
                        }

                        // Last Resort
                        return f.name.includes(source.name);
                    });

                    // Fallback
                    const fallbackMatch = !match ? MOCK_FACTORS.find(f => f.category === source.category) : null;
                    const finalMatch = match || fallbackMatch;

                    if (finalMatch) {
                        entries[idx] = {
                            ...entry,
                            emissionFactor: finalMatch.factor,
                            factorName: finalMatch.name,
                            totalEmissions: (entry.value || 0) * finalMatch.factor
                        };
                        hasChanges = true;
                    }
                }
            });
            newData[source.id] = entries;
        });

        if (hasChanges) {
            onUpdate(newData);
        }
    }, [sources]); // Depend on sources to re-run if sources added

    const handleFactorChange = (sourceId: string, index: number, factor: EmissionFactor) => {
        const currentEntries = [...(data[sourceId] || [])];
        const entry = currentEntries[index];
        if (entry) {
            currentEntries[index] = {
                ...entry,
                emissionFactor: factor.factor,
                factorName: factor.name,
                totalEmissions: (entry.value || 0) * factor.factor
            };
            onUpdate({ ...data, [sourceId]: currentEntries });
        }
    };

    const calculateTotal = () => {
        let total = 0;
        Object.values(data).flat().forEach(d => {
            total += d.totalEmissions || 0;
        });
        return total;
    };

    return (
        <div className="space-y-6">
            {/* Instructional Banner */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start space-x-3">
                <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <h4 className="font-bold mb-1">係數匹配與計算</h4>
                    <p className="opacity-90 leading-relaxed">
                        系統已根據您的設備名稱與規格，自動匹配最合適的排放係數。<br />
                        請檢查匹配結果是否正確，若有誤請手動搜尋並更換係數。確認無誤後點擊「完成盤查」即可生成報告數據。
                    </p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center">
                        <Calculator className="w-5 h-5 mr-2 text-blue-600" />
                        計算結果預覽
                    </h2>
                    <div className="text-right">
                        <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">總排放量估算</div>
                        <div className="text-2xl font-bold text-blue-600">{calculateTotal().toFixed(2)} <span className="text-sm text-gray-500 font-normal">tCO2e</span></div>
                    </div>
                </div>

                <div className="space-y-4">
                    {sources.map(source => {
                        const entry = data[source.id]?.[0]; // Single entry assumption
                        if (!entry) return null;

                        return (
                            <div key={source.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between">
                                    {/* Source Details */}
                                    <div className="w-1/3">
                                        <div className="flex items-center space-x-2">
                                            <span className="font-bold text-gray-900">{source.customName}</span>
                                            {source.quantity && source.quantity > 1 && (
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-bold">x{source.quantity}</span>
                                            )}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1 flex flex-wrap gap-1">
                                            <span>{source.name}</span>
                                            <span>•</span>
                                            <span>{source.category}</span>
                                            {source.specs && (
                                                <>
                                                    <span>•</span>
                                                    <span className="font-medium text-gray-700 bg-gray-100 px-1 rounded">{source.specs}</span>
                                                </>
                                            )}
                                        </div>
                                        <div className="mt-2 text-sm font-medium text-gray-700">
                                            活動數據: <span className="text-blue-600">{entry.value} {entry.unit}</span>
                                        </div>
                                    </div>

                                    {/* Arrow */}
                                    <div className="flex items-center justify-center px-4 self-center">
                                        <ArrowRight className="w-5 h-5 text-gray-300" />
                                    </div>

                                    {/* Factor Selection */}
                                    <div className="w-1/3">
                                        <label className="block text-xs font-bold text-gray-500 mb-1">排放係數</label>
                                        {entry.emissionFactor ? (
                                            <div className="bg-green-50 border border-green-200 rounded p-2 text-sm">
                                                <div className="font-bold text-green-800">{entry.factorName}</div>
                                                <div className="text-xs text-green-600 mt-0.5">
                                                    {entry.emissionFactor} {entry.unit?.includes('kWh') ? 'kgCO2e/kWh' : 'kgCO2e/unit'}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="bg-red-50 border border-red-200 rounded p-2 text-sm flex items-center text-red-700">
                                                <AlertCircle className="w-4 h-4 mr-1" />
                                                未匹配係數
                                            </div>
                                        )}
                                        <button className="text-xs text-blue-600 mt-1 hover:underline flex items-center">
                                            <RefreshCw className="w-3 h-3 mr-1" /> 更換係數
                                        </button>
                                    </div>

                                    {/* Result */}
                                    <div className="w-1/4 text-right self-center pl-4 border-l border-gray-100">
                                        <div className="text-xs text-gray-500 uppercase">排放量</div>
                                        <div className="text-xl font-bold text-gray-800">
                                            {(entry.totalEmissions || 0).toFixed(4)}
                                        </div>
                                        <div className="text-xs text-gray-400">tCO2e</div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="flex justify-between">
                <button
                    onClick={onBack}
                    className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium border border-gray-300"
                >
                    上一步
                </button>
                <button
                    onClick={onComplete}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium shadow-sm flex items-center"
                >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    完成盤查
                </button>
            </div>
        </div>
    );
};
