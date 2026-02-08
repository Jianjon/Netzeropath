import React, { useState, useMemo } from 'react';
import { Scope3Category, Scope3EmissionEntry, Scope3Standard } from '../types';
import { Plus, Trash2, Calculator, Wand2, DollarSign, Scale, Sparkles, Check } from 'lucide-react';
import { useScope3 } from '../Scope3Context'; // Need context to get industry
import { detectIndustryProfile, INDUSTRY_ACTIVITY_PRESETS, ActivityPreset } from '../presets/activityPresets';

interface Props {
    standard: Scope3Standard;
    categories: Scope3Category[];
    entries: Scope3EmissionEntry[];
    onUpdateEntries: (entries: Scope3EmissionEntry[]) => void;
    onNext: () => void;
    onBack: () => void;
}

export const DataCollection: React.FC<Props> = ({ standard, categories, entries, onUpdateEntries, onNext, onBack }) => {
    const { sasbIndustry, industryKey } = useScope3();
    const relevantCategories = categories.filter(c => c.isRelevant);
    const [activeCategoryId, setActiveCategoryId] = useState<string>(relevantCategories[0]?.id || '');

    // Detect Industry Profile for AI Suggestions
    const industryProfile = useMemo(() => {
        return detectIndustryProfile(sasbIndustry || industryKey);
    }, [sasbIndustry, industryKey]);

    const suggestions = useMemo(() => {
        if (industryProfile === 'General') return [];
        return INDUSTRY_ACTIVITY_PRESETS[industryProfile]?.[activeCategoryId] || [];
    }, [industryProfile, activeCategoryId]);

    // Add new entry
    const handleAddEntry = (categoryId: string, preset?: ActivityPreset) => {
        const newEntry: Scope3EmissionEntry = {
            id: Date.now().toString(),
            categoryId,
            sourceName: preset?.name || '',
            activityData: 0,
            unit: preset?.unit || 'kg',
            emissionFactor: 0,
            totalEmissions: 0,
            methodology: 'Spend-based', // Default to spend-based
            dataQuality: 'Medium',
            notes: preset ? 'AI 推薦活動來源' : undefined
        };
        onUpdateEntries([...entries, newEntry]);
    };

    const handleUpdateEntry = (id: string, updates: Partial<Scope3EmissionEntry>) => {
        const updated = entries.map(e => {
            if (e.id === id) {
                const newEntry = { ...e, ...updates };
                // Auto calculate
                if (newEntry.methodology === 'Spend-based' && newEntry.spendAmount && newEntry.emissionFactor) {
                    newEntry.totalEmissions = newEntry.spendAmount * newEntry.emissionFactor;
                } else if (newEntry.activityData && newEntry.emissionFactor) {
                    newEntry.totalEmissions = newEntry.activityData * newEntry.emissionFactor;
                }
                return newEntry;
            }
            return e;
        });
        onUpdateEntries(updated);
    };

    const handleDeleteEntry = (id: string) => {
        onUpdateEntries(entries.filter(e => e.id !== id));
    };

    // Feature 2: Supplier Normalization (Auto-Merge)
    const handleNormalizeData = () => {
        const normalizedMap = new Map<string, Scope3EmissionEntry>();
        let mergedCount = 0;

        entries.forEach(entry => {
            // Create a unique key based on Category + Normalized Name + Unit
            const normName = entry.sourceName.trim().toLowerCase()
                .replace(/公司|ltd|inc|corp/g, '') // Remove common suffixes
                .replace(/[.\-_]/g, ' ') // Replace separators with space
                .trim();

            const key = `${entry.categoryId}|${normName}|${entry.unit}`;

            if (normalizedMap.has(key)) {
                const existing = normalizedMap.get(key)!;
                // Merge Logic: Sum amounts
                const mergedEntry: Scope3EmissionEntry = {
                    ...existing,
                    activityData: (existing.activityData || 0) + (entry.activityData || 0),
                    spendAmount: (existing.spendAmount || 0) + (entry.spendAmount || 0),
                    totalEmissions: (existing.totalEmissions || 0) + (entry.totalEmissions || 0),
                    notes: `${existing.notes || ''} (已合併: ${entry.sourceName})`.trim()
                };
                normalizedMap.set(key, mergedEntry);
                mergedCount++;
            } else {
                normalizedMap.set(key, entry);
            }
        });

        if (mergedCount > 0) {
            onUpdateEntries(Array.from(normalizedMap.values()));
            alert(`AI 自動合併了 ${mergedCount} 筆重複的供應商/項目資料！`);
        } else {
            alert('沒有發現需要合併的重複資料。');
        }
    };

    // Feature 3: Smart Mapping (Natural Language Input)
    const [smartInput, setSmartInput] = useState('');

    const handleSmartAdd = () => {
        if (!smartInput.trim()) return;

        // Simple Regex: "Name Amount" (e.g. "Printing 5000")
        // Improving regex to handle "Printing 5000 TWD"
        const match = smartInput.match(/^(.+?)\s+(\d+(\.\d+)?)\s*([a-zA-Z]+)?$/);

        if (match) {
            const name = match[1].trim();
            const amount = parseFloat(match[2]);
            const currency = match[4] || 'TWD'; // Default unit match

            // Smart Classification Mock
            // e.g. "Printing" -> Cat 1, Service
            // e.g. "Taxi" -> Cat 6, Travel
            let detectedCat = activeCategoryId;
            let detectedMethod = 'Spend-based';
            let factor = 0;

            const lowerName = name.toLowerCase();
            if (lowerName.includes('print') || lowerName.includes('paper')) {
                // Try to find Cat 1
                const cat1 = categories.find(c => c.ghgCategory === 'Category 1' || c.isoCategory === 'Category 1');
                if (cat1) detectedCat = cat1.id;
                factor = 0.42; // Mock factor
            } else if (lowerName.includes('taxi') || lowerName.includes('uber') || lowerName.includes('trip')) {
                const cat6 = categories.find(c => c.ghgCategory === 'Category 6' || c.isoCategory === 'Category 6');
                if (cat6) detectedCat = cat6.id;
                factor = 0.8;
            }

            // Create Entry
            const newEntry: Scope3EmissionEntry = {
                id: Date.now().toString(),
                categoryId: detectedCat,
                sourceName: name,
                activityData: 0,
                unit: 'kg', // Placeholder
                spendAmount: amount,
                currency: currency,
                emissionFactor: factor,
                totalEmissions: amount * factor,
                methodology: 'Spend-based',
                dataQuality: 'Medium',
                notes: 'AI Smart Mapping (自動分類)'
            };

            onUpdateEntries([...entries, newEntry]);
            setSmartInput('');
            // If we switched category, notify user? Or auto-switch view?
            if (detectedCat !== activeCategoryId) {
                setActiveCategoryId(detectedCat);
            }
        } else {
            alert('格式無法辨識，請嘗試: "項目名稱 金額" (例如: 印刷費 5000)');
        }
    };

    // Feature 4: Data Imputation (Auto-Fill)
    // Enhancing existing handleAIEstimate to use preset averages if available
    const handleAIEstimate = (entry: Scope3EmissionEntry) => {
        // ... (existing logic or enhanced)
        // See implementation below

        let factor = 0.5;
        let note = 'AI 估算: 基於一般製造業平均';

        // Try to finding specific average for this item name in presets?
        // For now, keep generic logic but mark as "Estimated"
        // TODO: Map presets with "defaultEmissionFactor" if we had that data.

        if (entry.methodology === 'Spend-based') {
            factor = 0.45; // Refined mock average
        } else {
            factor = 2.8;
        }

        handleUpdateEntry(entry.id, {
            emissionFactor: factor,
            isEstimated: true,
            notes: note,
            // Calculate immediately
            totalEmissions: (entry.spendAmount || entry.activityData || 0) * factor
        });
    };


    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Sidebar: AI Data Requirement Checklist (Feature 1) */}
            <div className="col-span-3 space-y-4 max-h-[600px] overflow-y-auto pr-2">
                <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-4">
                    <h3 className="font-bold text-gray-800 text-sm flex items-center mb-3">
                        <Check className="w-4 h-4 mr-2 text-blue-600" />
                        AI 資料完整度檢查
                    </h3>

                    <div className="space-y-6">
                        {relevantCategories.map(cat => {
                            // Check requirements for this category from presets
                            const catSuggestions = INDUSTRY_ACTIVITY_PRESETS[industryProfile]?.[cat.id] || [];
                            const catEntries = entries.filter(e => e.categoryId === cat.id);

                            // Calculate completion for this category
                            // A requirement is met if an entry exists with fuzzy matching name or simply if unit data is provided?
                            // Let's use name matching for specific requirements
                            const requirements = catSuggestions.map(req => {
                                const isMet = catEntries.some(e => e.sourceName.includes(req.name) || (e.sourceName && req.name.includes(e.sourceName)));
                                return { ...req, isMet };
                            });

                            // If no presets, maybe just check if ANY entry exists?
                            const hasGenericEntry = catEntries.length > 0;

                            const isExpanded = activeCategoryId === cat.id;

                            return (
                                <div key={cat.id} className="space-y-2">
                                    <button
                                        onClick={() => setActiveCategoryId(cat.id)}
                                        className={`w-full text-left p-2 rounded-lg text-xs font-bold flex items-center justify-between transition-colors
                                            ${activeCategoryId === cat.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}
                                        `}
                                    >
                                        <span className="truncate flex-1">
                                            {standard === 'GHG' ? cat.ghgCategory : cat.isoCategory} {cat.name}
                                        </span>
                                        {requirements.length > 0 ? (
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded ml-2 ${requirements.every(r => r.isMet) ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-600'}`}>
                                                {requirements.filter(r => r.isMet).length}/{requirements.length}
                                            </span>
                                        ) : (
                                            hasGenericEntry && <Check className="w-3 h-3 text-green-500" />
                                        )}
                                    </button>

                                    {/* Requirement Details (Expand when active) */}
                                    {isExpanded && requirements.length > 0 && (
                                        <div className="pl-2 space-y-1 border-l-2 border-gray-100 ml-2">
                                            {requirements.map((req, idx) => (
                                                <div key={idx} className="flex items-start text-[10px] py-1">
                                                    {req.isMet ? (
                                                        <Check className="w-3 h-3 text-green-500 mr-1.5 mt-0.5 shrink-0" />
                                                    ) : (
                                                        <div className="w-3 h-3 rounded-full border border-red-300 mr-1.5 mt-0.5 shrink-0 bg-red-50 flex items-center justify-center">
                                                            <span className="block w-1 h-1 bg-red-400 rounded-full"></span>
                                                        </div>
                                                    )}
                                                    <div className="flex-1">
                                                        <span className={req.isMet ? 'text-gray-400 line-through' : 'text-gray-700'}>
                                                            {req.name}
                                                        </span>
                                                        {!req.isMet && (
                                                            <div className="text-red-400 text-[9px] mt-0.5">
                                                                缺: {req.unit || '數據'}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Main Content: Data Entry */}
            <div className="col-span-9 space-y-6">

                {/* AI Suggestions Panel */}
                {suggestions.length > 0 && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-5 animate-fade-in">
                        <div className="flex items-center mb-3">
                            <div className="bg-white p-1.5 rounded-lg shadow-sm mr-3">
                                <Sparkles className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-blue-900 text-sm">AI 推薦活動來源 ({industryProfile === 'F&B' ? '餐飲業' : industryProfile})</h3>
                                <p className="text-xs text-blue-600/80">根據您的產業特性，AI 建議您優先盤查以下項目：</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {suggestions.map((preset, idx) => {
                                // Check if already added
                                const isAdded = entries.some(e => e.categoryId === activeCategoryId && e.sourceName === preset.name);
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => !isAdded && handleAddEntry(activeCategoryId, preset)}
                                        disabled={isAdded}
                                        className={`
                                            flex items-center px-3 py-1.5 rounded-full text-xs font-medium border transition-all
                                            ${isAdded
                                                ? 'bg-blue-100 text-blue-700 border-blue-200 cursor-default'
                                                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:text-blue-600 hover:shadow-sm'
                                            }
                                        `}
                                    >
                                        {isAdded ? <Check className="w-3 h-3 mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                                        {preset.name}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Feature 3: Smart Input UI */}
                        <div className="flex items-center bg-white p-2 rounded-lg border border-blue-200">
                            <div className="bg-blue-100 p-1.5 rounded mr-2">
                                <Sparkles className="w-4 h-4 text-blue-600" />
                            </div>
                            <input
                                type="text"
                                className="flex-1 text-sm border-none focus:ring-0 text-gray-700 placeholder-gray-400"
                                placeholder="Smart Add: 輸入「項目 金額」(例如: 印刷費 5000)... AI 自動分類"
                                value={smartInput}
                                onChange={e => setSmartInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSmartAdd()}
                            />
                            <button
                                onClick={handleSmartAdd}
                                className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 font-medium whitespace-nowrap"
                            >
                                AI 識別加入
                            </button>
                        </div>
                    </div>
                )}

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 min-h-[500px]">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900">
                            {relevantCategories.find(c => c.id === activeCategoryId)?.name}
                        </h2>
                        <button
                            onClick={() => handleAddEntry(activeCategoryId)}
                            className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-bold flex items-center transition-colors"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            新增自訂來源
                        </button>
                    </div>

                    {/* Feature 5: Aggregation & Hotspot Analysis */}
                    {entries.filter(e => e.categoryId === activeCategoryId).length > 0 && (
                        <div className="mb-6 p-4 bg-orange-50 rounded-xl border border-orange-100 flex items-start gap-4 animate-fade-in">
                            <div className="bg-orange-100 p-2 rounded-full">
                                <Scale className="w-5 h-5 text-orange-600" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-bold text-orange-800 mb-1">熱點分析 (Hotspot Insight)</h4>
                                <div className="grid grid-cols-2 gap-4 text-xs">
                                    <div>
                                        <span className="text-gray-500 block">類別排放佔比</span>
                                        {(() => {
                                            const catTotal = entries.filter(e => e.categoryId === activeCategoryId).reduce((sum, e) => sum + (e.totalEmissions || 0), 0);
                                            const total = entries.reduce((sum, e) => sum + (e.totalEmissions || 0), 0);
                                            const pct = total > 0 ? (catTotal / total * 100).toFixed(1) : '0.0';
                                            return <span className="font-bold text-gray-900 text-lg">{pct}%</span>;
                                        })()}
                                    </div>
                                    <div>
                                        <span className="text-gray-500 block">最大排放源</span>
                                        {(() => {
                                            const catEntries = entries.filter(e => e.categoryId === activeCategoryId);
                                            if (catEntries.length === 0) return '-';
                                            const max = catEntries.reduce((prev, current) => (prev.totalEmissions || 0) > (current.totalEmissions || 0) ? prev : current);
                                            return (
                                                <div>
                                                    <span className="font-bold text-gray-900">{max.sourceName}</span>
                                                    <span className="text-gray-500 ml-1">({((max.totalEmissions || 0) / 1000).toFixed(2)} t)</span>
                                                </div>
                                            );
                                        })()}
                                    </div>
                                </div>
                                <p className="text-xs text-orange-700 mt-2 flex items-center">
                                    <Sparkles className="w-3 h-3 mr-1" />
                                    AI 建議：您的主要排放來自單一供應商，建議考慮低碳採購策略或更換低碳包材。
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        {entries.filter(e => e.categoryId === activeCategoryId).map(entry => (
                            <div key={entry.id} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:bg-white transition-all shadow-sm">
                                {/* Header Row */}
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1 mr-4">
                                        <label className="block text-xs font-bold text-gray-500 mb-1">排放源 / 供應商名稱</label>
                                        <input
                                            type="text"
                                            className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            placeholder="例如：供應商A、公務車隊..."
                                            value={entry.sourceName}
                                            onChange={e => handleUpdateEntry(entry.id, { sourceName: e.target.value })}
                                        />
                                    </div>
                                    <div className="flex items-center space-x-2 bg-white rounded-lg p-1 border border-gray-200">
                                        <button
                                            onClick={() => handleUpdateEntry(entry.id, { methodology: 'Spend-based' })}
                                            className={`px-3 py-1.5 rounded text-xs font-bold flex items-center transition-colors ${entry.methodology === 'Spend-based' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-100'}`}
                                        >
                                            <DollarSign className="w-3 h-3 mr-1" />
                                            支出法
                                        </button>
                                        <button
                                            onClick={() => handleUpdateEntry(entry.id, { methodology: 'Average-data' })}
                                            className={`px-3 py-1.5 rounded text-xs font-bold flex items-center transition-colors ${entry.methodology !== 'Spend-based' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
                                        >
                                            <Scale className="w-3 h-3 mr-1" />
                                            數據法
                                        </button>
                                    </div>
                                    <button onClick={() => handleDeleteEntry(entry.id)} className="ml-4 text-gray-400 hover:text-red-500 p-1">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Data Row */}
                                <div className="grid grid-cols-12 gap-4 items-end">
                                    {entry.methodology === 'Spend-based' ? (
                                        <>
                                            <div className="col-span-3">
                                                <label className="block text-xs font-medium text-gray-500 mb-1">採購金額 ({entry.currency || 'TWD'})</label>
                                                <input
                                                    type="number"
                                                    className="w-full text-sm border-gray-300 rounded-md"
                                                    value={entry.spendAmount || ''}
                                                    onChange={e => handleUpdateEntry(entry.id, { spendAmount: Number(e.target.value) })}
                                                    placeholder="0.00"
                                                />
                                            </div>
                                            <div className="col-span-3">
                                                <label className="block text-xs font-medium text-gray-500 mb-1">EEIO 係數 (kgCO2e/$)</label>
                                                <div className="flex">
                                                    <input
                                                        type="number"
                                                        className="w-full text-sm border-gray-300 rounded-l-md"
                                                        value={entry.emissionFactor || ''}
                                                        onChange={e => handleUpdateEntry(entry.id, { emissionFactor: Number(e.target.value) })}
                                                        placeholder="係數..."
                                                    />
                                                    <button
                                                        onClick={() => handleAIEstimate(entry)}
                                                        className="bg-purple-100 text-purple-600 px-2 rounded-r-md hover:bg-purple-200 border border-l-0 border-gray-300"
                                                        title="AI 推薦係數"
                                                    >
                                                        <Wand2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="col-span-2">
                                                <label className="block text-xs font-medium text-gray-500 mb-1">活動數據</label>
                                                <input
                                                    type="number"
                                                    className="w-full text-sm border-gray-300 rounded-md"
                                                    value={entry.activityData || ''}
                                                    onChange={e => handleUpdateEntry(entry.id, { activityData: Number(e.target.value) })}
                                                    placeholder="0.00"
                                                />
                                            </div>
                                            <div className="col-span-1">
                                                <label className="block text-xs font-medium text-gray-500 mb-1">單位</label>
                                                <input
                                                    type="text"
                                                    className="w-full text-sm border-gray-300 rounded-md"
                                                    value={entry.unit || 'kg'}
                                                    onChange={e => handleUpdateEntry(entry.id, { unit: e.target.value })}
                                                />
                                            </div>
                                            <div className="col-span-3">
                                                <label className="block text-xs font-medium text-gray-500 mb-1">排放係數 (kgCO2e/單位)</label>
                                                <div className="flex">
                                                    <input
                                                        type="number"
                                                        className="w-full text-sm border-gray-300 rounded-l-md"
                                                        value={entry.emissionFactor || ''}
                                                        onChange={e => handleUpdateEntry(entry.id, { emissionFactor: Number(e.target.value) })}
                                                        placeholder="係數..."
                                                    />
                                                    <button
                                                        onClick={() => handleAIEstimate(entry)}
                                                        className="bg-purple-100 text-purple-600 px-2 rounded-r-md hover:bg-purple-200 border border-l-0 border-gray-300"
                                                        title="AI 推薦係數"
                                                    >
                                                        <Wand2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    <div className="col-span-3 text-right">
                                        <div className="text-xs text-gray-500 mb-1">排放量 (tCO2e)</div>
                                        <div className="text-xl font-bold text-gray-900">
                                            {((entry.totalEmissions || 0) / 1000).toFixed(4)}
                                        </div>
                                    </div>
                                </div>

                                {entry.notes && (
                                    <div className="mt-2 text-xs text-purple-600 bg-purple-50 p-2 rounded flex items-center">
                                        <Sparkles className="w-3 h-3 mr-1" />
                                        {entry.notes}
                                    </div>
                                )}
                            </div>
                        ))}

                        {entries.filter(e => e.categoryId === activeCategoryId).length === 0 && (
                            <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500 mb-4">此類別尚無數據</p>
                                <p className="text-sm text-blue-500 mb-4">您可以從上方選擇「AI 推薦活動來源」快速建立</p>
                                <button
                                    onClick={() => handleAddEntry(activeCategoryId)}
                                    className="bg-white border border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                                >
                                    或新增自訂來源
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <button
                        onClick={handleNormalizeData}
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center px-3 py-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                        title="AI 自動合併重複的供應商名稱與項目"
                    >
                        <Sparkles className="w-3 h-3 mr-1" />
                        清洗與合併資料
                    </button>

                    <div className="flex gap-4">
                        <button
                            onClick={onBack}
                            className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium border border-transparent"
                        >
                            上一步
                        </button>
                        <button
                            onClick={onNext}
                            className="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-bold flex items-center"
                        >
                            產出盤查報告
                            <Calculator className="w-4 h-4 ml-2 opacity-80" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
