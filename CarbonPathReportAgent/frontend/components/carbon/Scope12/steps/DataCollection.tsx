import React, { useState } from 'react';
import { ActivityData, EmissionSource, Location } from '../types';
import { Calendar, FileText, HelpCircle, AlertTriangle, Wand2, Ruler, MapPin } from 'lucide-react';

interface Props {
    locations: Location[];
    sources: EmissionSource[];
    data: ActivityData[];
    onUpdate: (data: ActivityData[]) => void;
    onNext: () => void;
    onBack: () => void;
}

const COMMON_UNITS = [
    { value: 'L', label: '公升 (L)' },
    { value: 'm3', label: '立方米 (m³)' },
    { value: 'kg', label: '公斤 (kg)' },
    { value: 'kWh', label: '度 (kWh)' },
    { value: 'km', label: '公里 (km)' },
    { value: 'tonne', label: '公噸 (tonne)' },
];

export const DataCollection: React.FC<Props> = ({ locations, sources, data, onUpdate, onNext, onBack }) => {
    // Helper to find data for a source
    const getDataForSource = (sourceId: string) => data.find(d => d.sourceId === sourceId);

    const handleDataChange = (sourceId: string, field: keyof ActivityData, value: any) => {
        const existing = getDataForSource(sourceId);
        let newDataList = [...data];

        if (existing) {
            newDataList = newDataList.map(d => d.sourceId === sourceId ? { ...d, [field]: value } : d);
        } else {
            newDataList.push({
                id: Date.now().toString(),
                sourceId,
                date: '2023', // Default to annual
                value: 0,
                unit: 'L', // Default unit
                totalEmissions: 0,
                [field]: value
            });
        }
        onUpdate(newDataList);
    };

    const toggleUnknown = (sourceId: string) => {
        const existing = getDataForSource(sourceId);
        handleDataChange(sourceId, 'isUnknown', !existing?.isUnknown);
    };

    // Simulated AI Estimation
    const handleAIEstimate = (sourceId: string, sourceName: string) => {
        // Mock logic: generate a random realistic value based on name
        let estimate = 0;
        let unit = '';

        if (sourceName.includes('車')) { estimate = 1500; unit = 'L'; } // Annual
        else if (sourceName.includes('電')) { estimate = 50000; unit = 'kWh'; } // Annual
        else if (sourceName.includes('鍋爐')) { estimate = 12000; unit = 'L'; } // Annual
        else { estimate = 1000; unit = 'kg'; }

        const existing = getDataForSource(sourceId);
        let newDataList = [...data];

        if (existing) {
            newDataList = newDataList.map(d => d.sourceId === sourceId ? { ...d, value: estimate, unit: unit, isUnknown: false } : d);
        } else {
            newDataList.push({
                id: Date.now().toString(),
                sourceId,
                date: '2023',
                value: estimate,
                unit: unit,
                totalEmissions: 0,
                isUnknown: false
            });
        }
        onUpdate(newDataList);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">收集活動數據 (年度總量)</h2>
                <p className="text-gray-600 mb-6">
                    請填寫各排放源的 **年度總使用量**。系統已預設常用單位，您可依據實際單據調整。
                </p>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                            <tr>
                                <th className="p-4 w-1/3">排放源</th>
                                <th className="p-4 w-1/3">年度總量 (Activity Data)</th>
                                <th className="p-4 w-1/6">單位</th>
                                <th className="p-4 w-1/6 text-right">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {locations.map(loc => {
                                const locSources = sources.filter(s => s.locationId === loc.id);
                                if (locSources.length === 0) return null;

                                return (
                                    <React.Fragment key={loc.id}>
                                        {/* Location Header Row */}
                                        <tr className="bg-blue-50/50">
                                            <td colSpan={4} className="p-3">
                                                <div className="flex items-center text-blue-800 font-bold text-xs uppercase tracking-wider">
                                                    <MapPin className="w-3 h-3 mr-1" />
                                                    {loc.name}
                                                </div>
                                            </td>
                                        </tr>

                                        {/* Source Rows */}
                                        {locSources.map(source => {
                                            const entry = getDataForSource(source.id) || {} as Partial<ActivityData>;
                                            const isUnknown = entry.isUnknown;

                                            return (
                                                <tr key={source.id} className={`hover:bg-gray-50 ${isUnknown ? 'bg-yellow-50' : ''}`}>
                                                    <td className="p-4 pl-8"> {/* Indent for hierarchy */}
                                                        <div className="font-medium text-gray-900">{source.customName}</div>
                                                        <div className="text-xs text-gray-500">{source.name} · {source.category}</div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center space-x-2">
                                                            <input
                                                                type="number"
                                                                className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${isUnknown ? 'bg-gray-100 text-gray-400 border-gray-200' : 'border-gray-300'}`}
                                                                placeholder="0.00"
                                                                value={entry.value || ''}
                                                                onChange={e => handleDataChange(source.id, 'value', Number(e.target.value))}
                                                                disabled={isUnknown}
                                                            />
                                                            <button
                                                                onClick={() => handleAIEstimate(source.id, source.name)}
                                                                className="p-2 text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                                                                title="AI 估算年度用量"
                                                                disabled={isUnknown}
                                                            >
                                                                <Wand2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="relative">
                                                            <select
                                                                className={`w-full appearance-none border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${isUnknown ? 'bg-gray-100 text-gray-400 border-gray-200' : 'bg-white border-gray-300'}`}
                                                                value={entry.unit || 'L'}
                                                                onChange={e => handleDataChange(source.id, 'unit', e.target.value)}
                                                                disabled={isUnknown}
                                                            >
                                                                {COMMON_UNITS.map(u => (
                                                                    <option key={u.value} value={u.value}>{u.label}</option>
                                                                ))}
                                                            </select>
                                                            <Ruler className="w-4 h-4 text-gray-400 absolute right-3 top-2.5 pointer-events-none" />
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-right">
                                                        <button
                                                            onClick={() => toggleUnknown(source.id)}
                                                            className={`inline-flex items-center text-xs px-3 py-1.5 rounded transition-colors ${isUnknown ? 'bg-yellow-100 text-yellow-700 font-medium' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                                                        >
                                                            {isUnknown ? (
                                                                <>
                                                                    <AlertTriangle className="w-3 h-3 mr-1" />
                                                                    暫缺
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <HelpCircle className="w-3 h-3 mr-1" />
                                                                    標記不明
                                                                </>
                                                            )}
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </React.Fragment>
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
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    下一步：係數與計算
                </button>
            </div>
        </div>
    );
};
