import React, { useState, useEffect } from 'react';
import { ActivityData, EmissionSource, EmissionFactor } from '../types';
import { Calculator, ArrowRight, CheckCircle, AlertCircle, Wand2, Edit2 } from 'lucide-react';
import { EMISSION_FACTORS } from '../../../../data/emissionFactors';

interface Props {
    sources: EmissionSource[];
    data: ActivityData[];
    onUpdate: (data: ActivityData[]) => void;
    onNext: () => void;
    onBack: () => void;
}

// Group factors by category for easier selection
const FACTORS_BY_CATEGORY = EMISSION_FACTORS.reduce((acc, factor) => {
    if (!acc[factor.category]) acc[factor.category] = [];
    acc[factor.category].push(factor);
    return acc;
}, {} as Record<string, EmissionFactor[]>);

export const FactorSelection: React.FC<Props> = ({ sources, data, onUpdate, onNext, onBack }) => {
    const [calculating, setCalculating] = useState(false);

    // Auto-calculate emissions whenever factor or activity data changes
    useEffect(() => {
        const newData = data.map(entry => {
            if (entry.emissionFactor && entry.value) {
                const total = entry.value * entry.emissionFactor;
                return { ...entry, totalEmissions: Number(total.toFixed(4)) };
            }
            return entry;
        });

        // Only update if values actually changed to avoid infinite loop
        const hasChanges = JSON.stringify(newData) !== JSON.stringify(data);
        if (hasChanges) {
            onUpdate(newData);
        }
    }, [data, onUpdate]);

    const handleFactorChange = (sourceId: string, factorValue: number, factorName?: string) => {
        const existing = data.find(d => d.sourceId === sourceId);
        let newDataList = [...data];

        if (existing) {
            newDataList = newDataList.map(d => d.sourceId === sourceId ? { ...d, emissionFactor: factorValue, factorName: factorName || 'Custom' } : d);
        } else {
            // Should not happen if previous step is done correctly
            newDataList.push({
                id: Date.now().toString(),
                sourceId,
                date: '2023',
                value: 0,
                unit: '',
                totalEmissions: 0,
                emissionFactor: factorValue,
                factorName: factorName || 'Custom'
            });
        }
        onUpdate(newDataList);
    };

    const handleCalculate = () => {
        setCalculating(true);
        setTimeout(() => {
            setCalculating(false);
            onNext();
        }, 800);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">選擇排放係數與計算</h2>
                <p className="text-gray-600 mb-6">
                    系統已自動匹配建議的排放係數。您可以從選單中更換，或直接 **手動修改數值** (如您有自訂熱值)。
                </p>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                            <tr>
                                <th className="p-4 w-1/4">排放源</th>
                                <th className="p-4 w-1/6">活動數據</th>
                                <th className="p-4 w-1/3">排放係數 (kgCO2e/單位)</th>
                                <th className="p-4 w-1/4 text-right">排放量 (tCO2e)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {sources.map(source => {
                                const entry = data.find(d => d.sourceId === source.id) || {} as Partial<ActivityData>;
                                const currentFactorValue = entry.emissionFactor || 0;

                                return (
                                    <tr key={source.id} className="hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{source.name}</div>
                                            <div className="text-xs text-gray-500">{source.category}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="font-mono text-gray-700">
                                                {entry.value?.toLocaleString()} <span className="text-xs text-gray-400">{entry.unit}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="space-y-2">
                                                {/* Editable Factor Input */}
                                                <div className="flex items-center space-x-2">
                                                    <div className="relative flex-1">
                                                        <input
                                                            type="number"
                                                            step="0.0001"
                                                            className="w-full pl-8 pr-3 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-blue-700 font-bold bg-blue-50"
                                                            value={currentFactorValue}
                                                            onChange={(e) => handleFactorChange(source.id, parseFloat(e.target.value))}
                                                        />
                                                        <Edit2 className="w-4 h-4 text-blue-400 absolute left-2.5 top-2.5 pointer-events-none" />
                                                    </div>

                                                    {/* AI Auto-Match Button */}
                                                    <button
                                                        onClick={() => {
                                                            // Simulated AI Logic
                                                            let bestFactor: EmissionFactor | undefined;
                                                            const name = source.name.toLowerCase();
                                                            const factors = EMISSION_FACTORS; // Use full list

                                                            if (name.includes('diesel') || name.includes('柴油')) bestFactor = factors.find(f => f.name.includes('Diesel'));
                                                            else if (name.includes('gas') || name.includes('汽油')) bestFactor = factors.find(f => f.name.includes('Gasoline'));
                                                            else if (name.includes('natural') || name.includes('天然氣')) bestFactor = factors.find(f => f.name.includes('Natural Gas'));
                                                            else if (source.scope === 'Scope 2') bestFactor = factors.find(f => f.name.includes('Electricity'));

                                                            if (bestFactor) handleFactorChange(source.id, bestFactor.factor, bestFactor.name);
                                                        }}
                                                        className="p-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                                                        title="AI 自動匹配係數"
                                                    >
                                                        <Wand2 className="w-4 h-4" />
                                                    </button>
                                                </div>

                                                {/* Factor Selector (Quick Fill) */}
                                                <select
                                                    className="w-full text-xs border-gray-200 rounded-md text-gray-500 focus:ring-blue-500 focus:border-blue-500"
                                                    onChange={(e) => {
                                                        const factor = EMISSION_FACTORS.find(f => f.id === e.target.value);
                                                        if (factor) handleFactorChange(source.id, factor.factor, factor.name);
                                                    }}
                                                    value="" // Always reset to allow re-selecting same category if needed, or manage state better
                                                >
                                                    <option value="" disabled>從清單選擇標準係數...</option>
                                                    {Object.entries(FACTORS_BY_CATEGORY).map(([category, factors]) => (
                                                        <optgroup key={category} label={category}>
                                                            {factors.map(f => (
                                                                <option key={f.id} value={f.id}>
                                                                    {f.name} ({f.factor} {f.unit})
                                                                </option>
                                                            ))}
                                                        </optgroup>
                                                    ))}
                                                </select>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="font-bold text-gray-900 text-lg">
                                                {((entry.totalEmissions || 0) / 1000).toFixed(4)}
                                            </div>
                                            <div className="text-xs text-gray-400">tCO2e</div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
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
                    onClick={handleCalculate}
                    disabled={calculating}
                    className="bg-green-600 text-white px-8 py-2 rounded-lg hover:bg-green-700 transition-all font-bold shadow-lg shadow-green-200 flex items-center"
                >
                    {calculating ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            計算中...
                        </>
                    ) : (
                        <>
                            <Calculator className="w-4 h-4 mr-2" />
                            完成盤查並產出報告
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};
