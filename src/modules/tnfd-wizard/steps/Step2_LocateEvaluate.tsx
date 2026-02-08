import React, { useState } from 'react';
import { useTNFD, NatureLocation, ImpactDependency } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext';
import { useAgents } from '@/contexts/AgentContext';
import { MapPin, Activity, Leaf, Droplets, Plus, Trash2, ArrowRight, Loader2 } from 'lucide-react';

const Step2_LocateEvaluate: React.FC = () => {
    const { data, addLocation, updateLocation, setImpacts, setNexusAnalysis } = useTNFD();
    const { state } = useModule();
    const agents = useAgents();

    const [activeTab, setActiveTab] = useState<'locate' | 'evaluate'>('locate');
    const [newLocationName, setNewLocationName] = useState('');
    const [isAnalyzingLoc, setIsAnalyzingLoc] = useState(false);
    const [isAnalyzingEval, setIsAnalyzingEval] = useState(false);

    // Locate Handler
    const handleAddLocation = async () => {
        if (!newLocationName) return;
        setIsAnalyzingLoc(true);
        try {
            // Simulate AI lookup for biome/priority
            const input = {
                locations: [{ id: 'temp', name: newLocationName, activityType: 'Operation' }],
                sector: data.importedProfile.sasbSectors[0] || 'Unknown'
            };
            const result = await agents.natureLocation.analyzeLocations(input);

            if (result.screenedLocations && result.screenedLocations.length > 0) {
                result.screenedLocations.forEach(loc => {
                    addLocation({
                        id: crypto.randomUUID(),
                        siteName: loc.siteName,
                        biomes: loc.biomes,
                        priority: loc.priority,
                        justification: loc.justification,
                        nearbyAssets: loc.nearbyAssets
                    });
                });
            }
            setNewLocationName('');
        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzingLoc(false);
        }
    };

    // Evaluate Handler
    const handleEvaluate = async () => {
        if (data.locations.length === 0) return;
        setIsAnalyzingEval(true);
        try {
            const allBiomes = Array.from(new Set(data.locations.flatMap(l => l.biomes)));
            const input = {
                locationId: 'aggregated',
                biomes: allBiomes,
                sector: data.importedProfile.sasbSectors[0] || 'Technology'
            };

            const output = await agents.impactDependency.analyzeImpactDependencies(input);

            const deps: ImpactDependency[] = output.dependencies.map(d => ({
                id: crypto.randomUUID(),
                category: 'dependency',
                description: d.description,
                relatedAssets: [d.asset],
                magnitude: d.magnitude
            }));
            const imps: ImpactDependency[] = output.impacts.map(i => ({
                id: crypto.randomUUID(),
                category: 'impact',
                description: i.description,
                relatedAssets: [i.driver],
                magnitude: i.magnitude
            }));

            setImpacts([...deps, ...imps]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzingEval(false);
        }
    };

    return (
        <div className="step-2-le space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">定位與評價 (Locate & Evaluate)</h2>
                <p className="text-slate-600">
                    識別企業營運據點的生態敏感性 (Locate)，並評估其對自然的依賴與衝擊 (Evaluate)。
                </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-slate-200">
                <button
                    onClick={() => setActiveTab('locate')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'locate'
                        ? 'text-emerald-600 border-b-2 border-emerald-600'
                        : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    1. 據點定位 (Locate)
                </button>
                <button
                    onClick={() => setActiveTab('evaluate')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'evaluate'
                        ? 'text-emerald-600 border-b-2 border-emerald-600'
                        : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    2. 依賴與衝擊 (Evaluate)
                </button>
            </div>

            {/* Content */}
            {activeTab === 'locate' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            value={newLocationName}
                            onChange={(e) => setNewLocationName(e.target.value)}
                            placeholder="輸入據點名稱 (例如：台中廠, 越南廠)"
                            className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                            onKeyDown={(e) => e.key === 'Enter' && handleAddLocation()}
                        />
                        <button
                            onClick={handleAddLocation}
                            disabled={isAnalyzingLoc || !newLocationName}
                            className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${isAnalyzingLoc ? 'bg-slate-100 text-slate-400' : 'bg-emerald-600 text-white hover:bg-emerald-700'
                                }`}
                        >
                            {isAnalyzingLoc ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                            AI 分析加入
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {data.locations.map((loc) => (
                            <div key={loc.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative group">
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="text-slate-400 hover:text-red-500">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2 font-bold text-slate-800">
                                        <MapPin className="w-4 h-4 text-emerald-500" />
                                        {loc.siteName}
                                    </div>
                                    <span className={`text-[10px] px-2 py-0.5 rounded border capitalize ${loc.priority === 'high' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
                                        }`}>
                                        {loc.priority} Priority
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 mb-2 line-clamp-2">{loc.justification}</p>
                                <div className="flex flex-wrap gap-1">
                                    {loc.biomes.map(b => (
                                        <span key={b} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{b}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {data.locations.length === 0 && (
                            <div className="col-span-full py-12 text-center text-slate-400 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-20" />
                                <p>尚未新增據點</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'evaluate' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold text-blue-900">ENCORE 模型評估</h3>
                            <p className="text-sm text-blue-700">根據您輸入的 {data.locations.length} 個據點與其生物群系，分析對自然的依賴與衝擊。</p>
                        </div>
                        <button
                            onClick={handleEvaluate}
                            disabled={isAnalyzingEval || data.locations.length === 0}
                            className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${isAnalyzingEval || data.locations.length === 0
                                ? 'bg-blue-200 text-blue-700 cursor-not-allowed'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                                }`}
                        >
                            {isAnalyzingEval ? <Loader2 className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
                            執行評估
                        </button>
                    </div>

                    {data.impacts.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-4 rounded-xl border border-slate-200">
                                <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4 pb-2 border-b">
                                    <Leaf className="w-5 h-5 text-emerald-500" />
                                    自然依賴 (Dependencies)
                                </h4>
                                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                                    {data.impacts.filter(i => i.category === 'dependency').map(dep => (
                                        <div key={dep.id} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="font-semibold text-slate-700">{dep.relatedAssets.join(', ')}</span>
                                                <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${dep.magnitude === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                                                    }`}>{dep.magnitude}</span>
                                            </div>
                                            <p className="text-xs text-slate-500">{dep.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-200">
                                <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4 pb-2 border-b">
                                    <Droplets className="w-5 h-5 text-rose-500" />
                                    自然衝擊 (Impacts)
                                </h4>
                                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                                    {data.impacts.filter(i => i.category === 'impact').map(imp => (
                                        <div key={imp.id} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="font-semibold text-slate-700">{imp.relatedAssets.join(', ')}</span>
                                                <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${imp.magnitude === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                                                    }`}>{imp.magnitude}</span>
                                            </div>
                                            <p className="text-xs text-slate-500">{imp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Step2_LocateEvaluate;
