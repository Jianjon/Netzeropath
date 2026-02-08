import React, { useState, useEffect } from 'react';
import { EmissionSource, ScopeType, Location } from '../types';
import { Search, Plus, Trash2, Zap, Flame, Truck, Wind, Factory, Building2, Bot, ArrowRight, MapPin, HelpCircle, Info } from 'lucide-react';

interface Props {
    locations: Location[];
    onUpdateLocations: (locations: Location[]) => void;
    sources: EmissionSource[];
    onUpdate: (sources: EmissionSource[]) => void;
    onNext: () => void;
    onBack: () => void;
}

type CategoryKey = 'Stationary' | 'Mobile' | 'Fugitive' | 'Process' | 'Electricity';
type IndustryKey = 'Manufacturing' | 'Service' | 'Office' | 'Logistics';

const CATEGORIES: { key: CategoryKey; label: string; scope: ScopeType; icon: any; color: string; tip: string }[] = [
    { key: 'Stationary', label: '固定燃燒 (Stationary)', scope: 'Scope 1', icon: Flame, color: 'text-orange-500 bg-orange-50 border-orange-200', tip: '查看鍋爐、發電機的燃料購買單據或流量計數據' },
    { key: 'Mobile', label: '移動燃燒 (Mobile)', scope: 'Scope 1', icon: Truck, color: 'text-blue-500 bg-blue-50 border-blue-200', tip: '查看公務車加油單據或里程紀錄' },
    { key: 'Fugitive', label: '逸散排放 (Fugitive)', scope: 'Scope 1', icon: Wind, color: 'text-gray-500 bg-gray-50 border-gray-200', tip: '查看冷氣、冰箱的冷媒填充紀錄或銘牌資訊' },
    { key: 'Process', label: '製程排放 (Process)', scope: 'Scope 1', icon: Factory, color: 'text-purple-500 bg-purple-50 border-purple-200', tip: '查看製程原物料投入量或質量平衡計算' },
    { key: 'Electricity', label: '外購電力 (Scope 2)', scope: 'Scope 2', icon: Zap, color: 'text-yellow-500 bg-yellow-50 border-yellow-200', tip: '查看台電電費單上的「經常用電度數」' },
];

const INDUSTRY_RECOMMENDATIONS: Record<IndustryKey, Record<CategoryKey, string[]>> = {
    'Manufacturing': {
        'Stationary': ['鍋爐 (Boiler)', '緊急發電機 (Emergency Generator)', '加熱爐 (Furnace)'],
        'Mobile': ['堆高機 (Forklift)', '公務貨車 (Trucks)', '公務車 (Company Cars)'],
        'Fugitive': ['化糞池 (Septic Tank)', '冷氣/冰水主機 (Chillers)', '滅火器 (Fire Extinguisher)'],
        'Process': ['焊接設備 (Welding)', '清洗製程 (Cleaning)', '蝕刻製程 (Etching)'],
        'Electricity': ['工廠用電 (Factory Grid)', '辦公室用電 (Office Grid)']
    },
    'Service': {
        'Stationary': ['緊急發電機 (Emergency Generator)', '瓦斯爐 (Kitchen Stove)'],
        'Mobile': ['公務機車 (Scooters)', '公務車 (Company Cars)'],
        'Fugitive': ['冷氣 (AC Units)', '冰箱 (Refrigerators)', '化糞池 (Septic Tank)'],
        'Process': [],
        'Electricity': ['營運據點用電 (Store Grid)', '辦公室用電 (Office Grid)']
    },
    'Office': {
        'Stationary': ['緊急發電機 (Emergency Generator)'],
        'Mobile': ['公務車 (Company Cars)'],
        'Fugitive': ['辦公室冷氣 (Office AC)', '飲水機 (Water Dispenser)', '滅火器'],
        'Process': [],
        'Electricity': ['辦公室用電 (Office Grid)', '伺服器機房 (Server Room)']
    },
    'Logistics': {
        'Stationary': ['發電機 (Generator)'],
        'Mobile': ['貨運車隊 (Fleet)', '堆高機 (Forklift)', '公務車'],
        'Fugitive': ['冷藏車冷媒 (Refrigerant)', '維修廠清洗劑'],
        'Process': [],
        'Electricity': ['倉儲用電 (Warehouse Grid)', '辦公室用電']
    }
};

export const SourceIdentification: React.FC<Props> = ({ locations, onUpdateLocations, sources, onUpdate, onNext, onBack }) => {
    // Simulated Auto-Detection from Project Profile
    const [industry, setIndustry] = useState<IndustryKey>('Manufacturing');
    const [selectedLocationId, setSelectedLocationId] = useState<string>(locations[0]?.id || '');
    const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);

    // Inputs
    const [sourceName, setSourceName] = useState('');
    const [customName, setCustomName] = useState('');
    const [newLocationName, setNewLocationName] = useState('');
    const [isAddingLocation, setIsAddingLocation] = useState(false);

    useEffect(() => {
        // In a real app, this would fetch from ProjectContext or API
        console.log('Auto-detected Industry:', industry);
        if (locations.length > 0 && !selectedLocationId) {
            setSelectedLocationId(locations[0].id);
        }
    }, [locations]);

    const handleAddLocation = () => {
        if (!newLocationName.trim()) return;
        const newLoc: Location = {
            id: Date.now().toString(),
            name: newLocationName
        };
        const updated = [...locations, newLoc];
        onUpdateLocations(updated);
        setSelectedLocationId(newLoc.id);
        setNewLocationName('');
        setIsAddingLocation(false);
    };

    const handleAddSource = () => {
        if (!sourceName.trim() || !selectedCategory || !selectedLocationId) return;

        const categoryDef = CATEGORIES.find(c => c.key === selectedCategory)!;
        // Use custom name if provided, otherwise default source name
        // actually we want "Standard Name" + "Custom Tag" maybe?
        // Let's keep it simple: Name is standard type, CustomName is user identifier.

        const newSource: EmissionSource = {
            id: Date.now().toString(),
            locationId: selectedLocationId,
            name: sourceName,
            customName: customName || sourceName, // Use standard name as default custom name
            scope: categoryDef.scope,
            category: categoryDef.label,
            description: `Industry: ${industry}`,
        };
        onUpdate([...sources, newSource]);
        setSourceName('');
        setCustomName('');
    };

    const handleRemove = (id: string) => {
        onUpdate(sources.filter(s => s.id !== id));
    };

    const activeLocation = locations.find(l => l.id === selectedLocationId);

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">識別排放源</h2>
                    <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                        <Building2 className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-gray-600">偵測產業：</span>
                        <span className="text-sm font-bold text-blue-800">製造業 (Manufacturing)</span>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">
                    {/* LEFTSIDE: Location Management */}
                    <div className="col-span-3 border-r border-gray-200 pr-6 space-y-4">
                        <h3 className="text-sm font-bold text-gray-500 uppercase flex items-center justify-between">
                            場域清單
                            <button
                                onClick={() => setIsAddingLocation(true)}
                                className="text-blue-600 hover:bg-blue-50 p-1 rounded transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </h3>

                        <div className="space-y-2">
                            {locations.map(loc => (
                                <button
                                    key={loc.id}
                                    onClick={() => setSelectedLocationId(loc.id)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center transition-colors ${selectedLocationId === loc.id
                                            ? 'bg-blue-50 text-blue-700 font-medium'
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <MapPin className={`w-4 h-4 mr-2 ${selectedLocationId === loc.id ? 'text-blue-500' : 'text-gray-400'}`} />
                                    {loc.name}
                                </button>
                            ))}
                        </div>

                        {isAddingLocation && (
                            <div className="mt-2 p-2 bg-gray-50 rounded-lg border border-gray-200 animate-fade-in">
                                <input
                                    autoFocus
                                    className="w-full text-sm border-gray-300 rounded mb-2"
                                    placeholder="輸入場域名稱..."
                                    value={newLocationName}
                                    onChange={e => setNewLocationName(e.target.value)}
                                />
                                <div className="flex justify-end space-x-2">
                                    <button onClick={() => setIsAddingLocation(false)} className="text-xs text-gray-500">取消</button>
                                    <button onClick={handleAddLocation} className="text-xs bg-blue-600 text-white px-2 py-1 rounded">確認</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* CENTER: Category & AI */}
                    <div className="col-span-9 space-y-6">
                        {/* 1. Category Selection */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-3 block">Step 1: 選擇排放類別</h3>
                            <div className="flex space-x-2 overflow-x-auto pb-2">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat.key}
                                        onClick={() => setSelectedCategory(cat.key)}
                                        className={`flex flex-col items-center p-3 rounded-lg border min-w-[100px] transition-all
                                            ${selectedCategory === cat.key
                                                ? `${cat.color} ring-2 ring-offset-1 ring-blue-300`
                                                : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                            }
                                        `}
                                    >
                                        <cat.icon className={`w-6 h-6 mb-2 ${selectedCategory === cat.key ? 'text-current' : 'text-gray-400'}`} />
                                        <div className="font-bold text-xs">{cat.label.split(' ')[0]}</div>
                                    </button>
                                ))}
                            </div>
                            {selectedCategory && (
                                <div className="mt-2 flex items-start text-xs text-blue-600 bg-blue-50 p-2 rounded border border-blue-100">
                                    <Info className="w-4 h-4 mr-1 flex-shrink-0" />
                                    {CATEGORIES.find(c => c.key === selectedCategory)?.tip}
                                </div>
                            )}
                        </div>

                        {/* 2. Source Selection & Input */}
                        {selectedCategory && activeLocation && (
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 animate-fade-in">
                                <div className="mb-4">
                                    <h3 className="text-sm font-bold text-blue-800 flex items-center mb-3">
                                        <Bot className="w-4 h-4 mr-2" />
                                        AI 推薦 ({industry})
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {INDUSTRY_RECOMMENDATIONS[industry][selectedCategory].map(item => (
                                            <button
                                                key={item}
                                                onClick={() => setSourceName(item.split(' (')[0])}
                                                className="px-3 py-1.5 bg-white border border-blue-200 text-blue-700 rounded-full text-sm hover:bg-blue-50 transition-colors shadow-sm"
                                            >
                                                + {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-1">標準名稱 (類別)</label>
                                        <input
                                            value={sourceName}
                                            onChange={e => setSourceName(e.target.value)}
                                            placeholder="如：冷氣機"
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-1">自訂識別名稱 (選填)</label>
                                        <input
                                            value={customName}
                                            onChange={e => setCustomName(e.target.value)}
                                            placeholder="如：會議室 A 冷氣"
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="mt-4 flex justify-end">
                                    <button
                                        onClick={handleAddSource}
                                        disabled={!sourceName.trim()}
                                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors text-sm font-bold flex items-center"
                                    >
                                        <Plus className="w-4 h-4 mr-1" />
                                        新增至 {activeLocation.name}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* List of Added Sources Grouped by Location */}
                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h3 className="font-bold text-gray-900 mb-4">已新增排放源</h3>
                    {locations.map(loc => {
                        const locSources = sources.filter(s => s.locationId === loc.id);
                        if (locSources.length === 0) return null;

                        return (
                            <div key={loc.id} className="mb-6">
                                <h4 className="flex items-center text-sm font-bold text-gray-700 mb-2">
                                    <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                                    {loc.name}
                                </h4>
                                <div className="space-y-2 pl-5">
                                    {locSources.map(source => (
                                        <div key={source.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:border-blue-300 transition-colors">
                                            <div className="flex items-center space-x-3">
                                                <div className={`p-2 rounded-full bg-gray-50`}>
                                                    {source.scope === 'Scope 1' ? <Flame className="w-4 h-4 text-orange-500" /> : <Zap className="w-4 h-4 text-yellow-500" />}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-gray-900 text-sm">{source.customName}</div>
                                                    <div className="text-xs text-gray-500">{source.name} · {source.category}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <div className="tooltip" data-tip="如何取得數據？">
                                                    <HelpCircle className="w-4 h-4 text-gray-400 cursor-help hover:text-blue-500" />
                                                </div>
                                                <button onClick={() => handleRemove(source.id)} className="text-gray-400 hover:text-red-500 p-1">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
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
                    disabled={sources.length === 0}
                    className={`px-6 py-2 rounded-lg transition-colors font-medium ${sources.length > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                    下一步：收集數據
                </button>
            </div>
        </div>
    );
};
