import React, { useState, useEffect } from 'react';
import { EmissionSource, ActivityData, Location } from '../types';
import { Lightbulb, Info, FileText } from 'lucide-react';

interface Props {
    locations: Location[];
    sources: EmissionSource[];
    data: Record<string, ActivityData[]>; // sourceId -> Data[]
    onUpdate: (data: Record<string, ActivityData[]>) => void;
    onNext: () => void;
    onBack: () => void;
}

export const DataCollection: React.FC<Props> = ({ locations, sources, data, onNext, onBack, onUpdate }) => {

    // Smart Unit Suggestion Logic
    const getSuggestedUnits = (source: EmissionSource) => {
        const name = (source.name + source.customName + source.category).toLowerCase();

        // 1. Electricity (Scope 2)
        if (source.category === 'Purchased Electricity' || name.includes('電力') || name.includes('electricity') || source.specs?.includes('電')) {
            return [{ value: 'kWh', label: '度 (kWh)' }];
        }

        // 2. Stationary Combustion (Boilers, Furnaces, Generators)
        if (source.category === 'Stationary Combustion' || name.includes('爐') || name.includes('boiler') || name.includes('generator') || name.includes('發電機')) {
            // Fuel type detection could be enhanced, but general fuel units:
            return [
                { value: 'm3', label: '立方公尺 (m³/Nm³)' }, // Natural Gas
                { value: 'L', label: '公升 (L)' },       // Diesel/Oil
                { value: 'kg', label: '公斤 (kg)' },      // LPG/Solid
                { value: 'KL', label: '公秉 (KL)' },      // Heavy industries
            ];
        }

        // 3. Mobile Combustion (Vehicles)
        if (source.category === 'Mobile Combustion' || name.includes('車') || name.includes('truck') || name.includes('car') || name.includes('vehicle')) {
            return [
                { value: 'L', label: '公升 (L)' },       // Fuel
                { value: 'km', label: '公里 (km)' },      // Distance based
                { value: 'm3', label: '立方公尺 (m³)' },  // CNG
            ];
        }

        // 4. Fugitive Emissions (Refrigerants, AC, Fire Suppression)
        if (source.category === 'Fugitive Emissions' || name.includes('冷氣') || name.includes('空調') || name.includes('ac') || name.includes('refrigerant') || name.includes('滅火')) {
            return [
                { value: 'kg', label: '公斤 (kg)' },
                { value: 'g', label: '公克 (g)' },
                { value: 't', label: '公噸 (t)' },
            ];
        }

        // Default Fallback
        return [
            { value: 'units', label: '單位' },
            { value: 'kg', label: '公斤 (kg)' },
            { value: 'L', label: '公升 (L)' },
            { value: 'm3', label: '立方米 (m3)' },
            { value: 'kWh', label: '度 (kWh)' },
            { value: 'km', label: '公里 (km)' },
            { value: 't', label: '公噸 (t)' },
        ];
    };

    // Initialize empty data entries with SMART default unit
    useEffect(() => {
        const newData = { ...data };
        let hasChanges = false;
        sources.forEach(source => {
            if (!newData[source.id] || newData[source.id].length === 0) {
                const suggestedUnits = getSuggestedUnits(source);
                newData[source.id] = [{
                    id: Date.now().toString() + Math.random(),
                    sourceId: source.id,
                    date: new Date().getFullYear().toString(),
                    value: 0,
                    unit: suggestedUnits[0].value, // Use the first suggested unit as default
                }];
                hasChanges = true;
            }
        });
        if (hasChanges) {
            onUpdate(newData);
        }
    }, [sources]);

    const handleValueChange = (sourceId: string, index: number, value: number) => {
        const currentEntries = [...(data[sourceId] || [])];
        if (currentEntries[index]) {
            currentEntries[index] = { ...currentEntries[index], value };
            onUpdate({ ...data, [sourceId]: currentEntries });
        }
    };

    const handleUnitChange = (sourceId: string, index: number, unit: string) => {
        const currentEntries = [...(data[sourceId] || [])];
        if (currentEntries[index]) {
            currentEntries[index] = { ...currentEntries[index], unit };
            onUpdate({ ...data, [sourceId]: currentEntries });
        }
    };

    // Group sources by Location
    const sourcesByLocation = locations.reduce((acc, loc) => {
        const locSources = sources.filter(s => s.locationId === loc.id);
        if (locSources.length > 0) {
            acc.push({ location: loc, sources: locSources });
        }
        return acc;
    }, [] as { location: Location, sources: EmissionSource[] }[]);

    return (
        <div className="space-y-6">
            {/* Instructional Banner */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start space-x-3">
                <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <h4 className="font-bold mb-1">準備收集數據</h4>
                    <p className="opacity-90 leading-relaxed">
                        請依據下方整理的場域與設備清單，填入對應的活動數據 (例如：用油量、用電量、冷媒填充量)。<br />
                        若同一設備有多個月份的數據，目前請先加總填入年度總量。<br />
                        <span className="font-bold text-blue-700 mt-1 block">💡 提示：逸散排放 (冷氣/冷媒) 請填入「冷媒回充量」而非設備總容量，除非是新安裝設備。</span>
                    </p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    輸入活動數據
                </h2>

                <div className="space-y-8">
                    {sourcesByLocation.map(({ location, sources }) => (
                        <div key={location.id} className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                                <h3 className="font-bold text-gray-700 flex items-center">
                                    <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
                                    {location.name}
                                </h3>
                                <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-500">
                                    {sources.length} 個排放源
                                </span>
                            </div>

                            <div className="divide-y divide-gray-100">
                                {sources.map(source => {
                                    const entries = data[source.id] || [];
                                    const entry = entries[0]; // Assuming single entry per source for now
                                    const unitOptions = getSuggestedUnits(source);

                                    return (
                                        <div key={source.id} className="p-4 hover:bg-gray-50 transition-colors grid grid-cols-12 gap-4 items-center">
                                            {/* Source Info */}
                                            <div className="col-span-5">
                                                <div className="flex items-center space-x-2">
                                                    <span className="font-bold text-gray-800 text-sm">{source.customName}</span>
                                                    <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                                                        {source.category}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-gray-500 mt-1 flex items-center space-x-2">
                                                    <span>{source.name}</span>
                                                    {source.specs && (
                                                        <>
                                                            <span>•</span>
                                                            <span className="text-gray-600 font-medium">{source.specs}</span>
                                                        </>
                                                    )}
                                                    {source.quantity && source.quantity > 1 && (
                                                        <>
                                                            <span>•</span>
                                                            <span className="bg-blue-100 text-blue-700 px-1.5 rounded-full font-bold">x{source.quantity}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Input Area */}
                                            <div className="col-span-7 flex space-x-2">
                                                <div className="flex-1">
                                                    <div className="relative">
                                                        <input
                                                            type="number"
                                                            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none pr-10"
                                                            placeholder="0.00"
                                                            value={entry?.value || ''}
                                                            onChange={e => handleValueChange(source.id, 0, parseFloat(e.target.value))}
                                                        />
                                                        <span className="absolute right-3 top-2 text-gray-400 text-sm">Value</span>
                                                    </div>
                                                </div>
                                                <div className="w-40">
                                                    <select
                                                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                                        value={entry?.unit || unitOptions[0].value}
                                                        onChange={e => handleUnitChange(source.id, 0, e.target.value)}
                                                    >
                                                        {unitOptions.map(opt => (
                                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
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
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                >
                    下一步：係數計算
                </button>
            </div>
        </div >
    );
};
