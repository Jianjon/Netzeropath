import React, { useState, useEffect } from 'react';
import { EmissionSource, ScopeType, Location } from '../types';
import { Plus, Trash2, Zap, Flame, Truck, Wind, Factory, Building2, MapPin, HelpCircle, Info, Lightbulb, Box } from 'lucide-react';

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
    { key: 'Fugitive', label: '逸散排放 (Fugitive)', scope: 'Scope 1', icon: Wind, color: 'text-gray-500 bg-gray-50 border-gray-200', tip: '查看冷氣、冰箱的冷媒填充紀錄或銘牌資訊 (請確認冷媒型號如 R410A)' },
    { key: 'Process', label: '製程排放 (Process)', scope: 'Scope 1', icon: Factory, color: 'text-purple-500 bg-purple-50 border-purple-200', tip: '查看製程原物料投入量或質量平衡計算' },
    { key: 'Electricity', label: '外購電力 (Scope 2)', scope: 'Scope 2', icon: Zap, color: 'text-yellow-500 bg-yellow-50 border-yellow-200', tip: '查看台電電費單上的「經常用電度數」' },
];

const INDUSTRY_RECOMMENDATIONS: Record<IndustryKey, Record<CategoryKey, string[]>> = {
    'Manufacturing': {
        'Stationary': ['重油鍋爐 (Boiler)', '緊急發電機 (Emergency Generator)', '加熱爐 (Furnace)', '焚化爐 (Incinerator)', '烘乾設備 (Dryer)', '燃氣渦輪機 (Gas Turbine)', '熱處理爐 (Heat Treatment)', '塗裝烤爐 (Coating Oven)', '食堂瓦斯爐 (Kitchen Stove)', '熱水器 (Water Heater)'],
        'Mobile': ['堆高機 (Diesel Forklift)', '堆高機 (LPG Forklift)', '公務小客車 (Sedan)', '公務貨車 (Truck)', '廠內運輸車 (Internal Transport)', '吊車/起重機 (Crane)', '挖掘機 (Excavator)', '交通巴士 (Shuttle Bus)', '公務機車 (Scooter)', '高空作業車 (Aerial Lift)'],
        'Fugitive': ['分離式冷氣 (Split AC)', '中央冰水主機 (Chiller)', '家用冰箱 (Refrigerator)', '冷凍櫃 (Freezer)', '飲水機 (Water Dispenser)', '化糞池 (Septic Tank)', 'CO2滅火器', 'FM200滅火器', '高壓開關設備 (SF6)', '焊接保護氣 (Welding Gas)'],
        'Process': ['焊接製程 (Welding)', '乙炔切割 (Acetylene Cutting)', '清洗製程 (Cleaning Solvents)', '蝕刻製程 (Etching)', '塗裝製程 (Painting)', 'CVD/PVD設備', '除油槽 (Degreasing)', '鑄造製程 (Casting)', '發泡製程 (Foaming)', '水泥/石灰使用'],
        'Electricity': ['生產線用電 (Production Line)', '空壓機 (Air Compressor)', '冰水主機用電 (Chiller)', '照明系統 (Lighting)', '辦公室用電', '廢水處理用電', '無塵室 (Clean Room)', '倉儲區用電', '員工宿舍', '電動車充電樁 (EV Charger)']
    },
    'Service': {
        'Stationary': ['緊急發電機 (Diesel Generator)', '天然氣熱水器 (Heater)', '廚房瓦斯爐 (Stove)', '烘衣機 (Dryer)', '烤箱 (Oven)', '蒸烤箱 (Steamer)', '油炸鍋 (Fryer)', '保溫台 (Warmer)', '戶外暖爐 (Patio Heater)', '景觀火炬 (Torch)'],
        'Mobile': ['外送機車 (Delivery Scooter)', '公務房車 (Company Car)', '主管配車 (Executive Car)', '接駁巴士 (Shuttle Bus)', '公務貨車 (Delivery Van)', '冷凍物流車 (Refrigerated Truck)', '堆高機 (Forklift)', '高爾夫球車 (Golf Cart)', '宣傳車 (Ad Truck)', '清潔作業車 (Sweeper)'],
        'Fugitive': ['變頻冷氣 (Inverter AC)', '箱型冷氣 (Package AC)', '開放式冷藏櫃 (Open Showcase)', '展示冰箱 (Display Fridge)', '冷凍庫 (Walk-in Freezer)', '製冰機 (Ice Machine)', '冰淇淋機 (Ice Cream Machine)', '飲水機 (Water Dispenser)', '滅火器 (Fire Extinguisher)', '化糞池 (Septic Tank)'],
        'Process': [],
        'Electricity': ['營業廳照明 (Hall Lighting)', '招牌廣告燈 (Signage)', '空調系統 (HVAC)', '廚房設備用電', '冷藏設備用電', '電梯/手扶梯 (Elevator)', 'POS系統', '自動門', '全熱交換器', '戶外照明']
    },
    'Office': {
        'Stationary': ['大樓緊急發電機 (Emergency Generator)', '員工餐廳瓦斯爐', '熱水鍋爐 (Boiler)', '暖氣設備 (Heater)'],
        'Mobile': ['公務車 (Company Fleet)', '租賃車 (Leased Car)', '公務機車 (Scooter)', '主管座車 (Executive Car)', '接駁車 (Shuttle)'],
        'Fugitive': ['辦公室分離式冷氣', '中央空調主機 (Chiller)', '茶水間冰箱 (Pantry Fridge)', '飲水機 (Water Dispenser)', '自動販賣機 (Vending Machine)', '滅火器 (Fire Extinguisher)', '噴霧殺蟲劑', '化糞池', '伺服器機房冷氣', '車輛冷氣冷媒'],
        'Process': [],
        'Electricity': ['一般照明 (Lighting)', '個人電腦 (PC/Laptop)', '伺服器機房 (Server Room)', '空調系統 (HVAC)', '電梯 (Elevator)', '飲水機', '投影設備', '印表機/影印機', '安防監控', '大廳接待區']
    },
    'Logistics': {
        'Stationary': ['備用發電機 (Generator)', '維修廠清洗台', '員工宿舍熱水器'],
        'Mobile': ['柴油貨車 (Diesel Truck)', '冷凍貨車 (Reefer Truck)', '聯結車 (Trailer)', '柴油堆高機 (Diesel Forklift)', 'LPG堆高機', '電動堆高機 (Electric Forklift)', '公務巡邏車', '港區作業車', '機車隊 (Scooter Fleet)', '船舶 (Ship)'],
        'Fugitive': ['車輛冷氣 (Vehicle AC)', '冷凍車廂冷媒 (Transport Refrigeration)', '倉儲冷氣', '維修廠冷媒回收機', '滅火器', '化糞池', '冷藏倉庫冷媒'],
        'Process': ['包裝填充氣體'],
        'Electricity': ['自動化倉儲 (AS/RS)', '輸送帶系統 (Conveyor)', '電動堆高機充電', '冷凍倉儲用電', '一般照明', '監視系統', '辦公室用電', '分揀機 (Sorter)', '碼頭升降板', '電動車充電站']
    }
};

export const SourceIdentification: React.FC<Props> = ({ locations, onUpdateLocations, sources, onUpdate, onNext, onBack }) => {
    // Simulated Auto-Detection from Project Profile
    const [industry] = useState<IndustryKey>('Manufacturing');
    const [selectedLocationId, setSelectedLocationId] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);

    // Inputs
    const [sourceName, setSourceName] = useState('');
    const [customName, setCustomName] = useState('');
    const [specs, setSpecs] = useState('');
    const [quantity, setQuantity] = useState<number>(1);

    // Location Management
    const [newLocationName, setNewLocationName] = useState('');
    const [isAddingLocation, setIsAddingLocation] = useState(false);

    useEffect(() => {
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

        const newSource: EmissionSource = {
            id: Date.now().toString(),
            locationId: selectedLocationId,
            name: sourceName,
            customName: customName || sourceName,
            scope: categoryDef.scope,
            category: categoryDef.label,
            description: `Industry: ${industry}`,
            specs: specs,
            quantity: quantity > 0 ? quantity : 1
        };
        onUpdate([...sources, newSource]);
        setSourceName('');
        setCustomName('');
        setSpecs('');
        setQuantity(1);
    };

    const handleRemove = (id: string) => {
        onUpdate(sources.filter(s => s.id !== id));
    };

    const activeLocation = locations.find(l => l.id === selectedLocationId);

    return (
        <div className="space-y-6">
            {/* Instructional Banner */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start space-x-3">
                <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <h4 className="font-bold mb-1">如何使用此頁面？</h4>
                    <p className="opacity-90 leading-relaxed">
                        在此步驟，請先建立您的 **場域 (Location)** (例如：台北總部、高雄工廠)，接著針對每個場域加入排放源。<br />
                        系統已根據您的產業類型 (**{industry}**) 提供 AI 推薦的常見設備。
                        <br />
                        <span className="font-bold text-blue-700 mt-1 block">💡 提示：對於冷氣、滅火器等設備，請務必標註「規格/冷媒型號」與「數量」，以便後續精確計算逸散排放。</span>
                    </p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">識別排放源</h2>
                    <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200">
                        <Building2 className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">偵測產業：</span>
                        <span className="text-sm font-bold text-gray-800">{industry}</span>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">
                    {/* LEFTSIDE: Location Management */}
                    <div className="col-span-3 border-r border-gray-200 pr-6 space-y-4">
                        <h3 className="text-sm font-bold text-gray-500 uppercase flex items-center justify-between">
                            場域清單 (Location)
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
                                    className="w-full text-sm border-gray-300 rounded mb-2 px-2 py-1"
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
                                        AI 推薦 ({industry} - {CATEGORIES.find(c => c.key === selectedCategory)?.label.split(' ')[0]})
                                    </h3>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {INDUSTRY_RECOMMENDATIONS[industry][selectedCategory].map(item => (
                                            <button
                                                key={item}
                                                onClick={() => setSourceName(item.split(' (')[0])}
                                                className="px-3 py-1.5 bg-white border border-blue-200 text-blue-700 rounded-full text-sm hover:bg-blue-50 hover:border-blue-300 transition-colors shadow-sm"
                                            >
                                                + {item}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Manual Input Fields */}
                                    <div className="grid grid-cols-12 gap-4">
                                        <div className="col-span-4">
                                            <label className="block text-xs font-bold text-gray-500 mb-1">標準名稱 *</label>
                                            <input
                                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                                placeholder="例如：分離式冷氣"
                                                value={sourceName}
                                                onChange={e => setSourceName(e.target.value)}
                                            />
                                        </div>
                                        <div className="col-span-4">
                                            <label className="block text-xs font-bold text-gray-500 mb-1">辨識名稱 (可選)</label>
                                            <input
                                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                                placeholder="例如：一樓大廳冷氣A"
                                                value={customName}
                                                onChange={e => setCustomName(e.target.value)}
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-500 mb-1">規格/備註</label>
                                            <input
                                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                                placeholder="R410A"
                                                value={specs}
                                                onChange={e => setSpecs(e.target.value)}
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-500 mb-1">數量</label>
                                            <input
                                                type="number"
                                                min="1"
                                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                                value={quantity}
                                                onChange={e => setQuantity(parseInt(e.target.value) || 1)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex justify-end">
                                        <button
                                            onClick={handleAddSource}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition shadow-sm flex items-center"
                                        >
                                            <Plus className="w-4 h-4 mr-1" />
                                            加入清單
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. List of added sources */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-700 block flex items-center">
                                已新增排放源 ({activeLocation?.name})
                                <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                                    共 {sources.filter(s => s.locationId === activeLocation?.id).length} 項
                                </span>
                            </h3>
                            {sources.filter(s => s.locationId === activeLocation?.id).length === 0 ? (
                                <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <Box className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                                    <p className="text-gray-400 text-sm italic">此場域尚未新增排放源。</p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {sources.filter(s => s.locationId === activeLocation?.id).map(source => (
                                        <div key={source.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
                                            <div className="flex items-center space-x-3">
                                                <div className={`p-2 rounded-full bg-gray-50`}>
                                                    {source.scope === 'Scope 1' ? <Flame className="w-4 h-4 text-orange-500" /> : <Zap className="w-4 h-4 text-yellow-500" />}
                                                </div>
                                                <div>
                                                    <div className="flex items-center space-x-2">
                                                        <div className="font-bold text-gray-900 text-sm">{source.customName}</div>
                                                        {source.quantity && source.quantity > 1 && (
                                                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">
                                                                x{source.quantity}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-xs text-gray-500 flex items-center space-x-2">
                                                        <span>{source.name}</span>
                                                        <span>·</span>
                                                        <span>{source.category}</span>
                                                        {source.specs && (
                                                            <>
                                                                <span>·</span>
                                                                <span className="text-gray-600 bg-gray-100 px-1 rounded">{source.specs}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <div className="tooltip" data-tip="如何取得數據？">
                                                    <HelpCircle className="w-4 h-4 text-gray-400 cursor-help hover:text-blue-500" />
                                                </div>
                                                <button onClick={() => handleRemove(source.id)} className="text-gray-400 hover:text-red-500 p-2 hover:bg-red-50 rounded transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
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
                    disabled={sources.length === 0}
                    className={`px-6 py-2 rounded-lg transition-colors font-medium shadow-sm ${sources.length > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                    下一步：收集數據
                </button>
            </div>
        </div>
    );
};
