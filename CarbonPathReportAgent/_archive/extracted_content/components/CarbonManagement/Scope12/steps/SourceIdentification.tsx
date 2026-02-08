import React, { useState } from 'react';
import { EmissionSource, ScopeType } from '../types';
import { Search, Plus, Trash2, Zap, Flame, Truck, Wind } from 'lucide-react';

interface Props {
    sources: EmissionSource[];
    onUpdate: (sources: EmissionSource[]) => void;
    onNext: () => void;
    onBack: () => void;
}

export const SourceIdentification: React.FC<Props> = ({ sources, onUpdate, onNext, onBack }) => {
    const [inputValue, setInputValue] = useState('');

    // Simulated AI Analysis
    const analyzeAsset = (asset: string): Partial<EmissionSource> => {
        const lower = asset.toLowerCase();
        if (lower.includes('boiler') || lower.includes('鍋爐')) return { scope: 'Scope 1', category: '固定燃燒 (Stationary Combustion)' };
        if (lower.includes('car') || lower.includes('truck') || lower.includes('車')) return { scope: 'Scope 1', category: '移動燃燒 (Mobile Combustion)' };
        if (lower.includes('ac') || lower.includes('air') || lower.includes('冷氣') || lower.includes('空調')) return { scope: 'Scope 1', category: '逸散排放 (Fugitive Emissions)' };
        if (lower.includes('electric') || lower.includes('office') || lower.includes('電') || lower.includes('辦公室')) return { scope: 'Scope 2', category: '外購電力 (Purchased Electricity)' };
        return { scope: 'Scope 1', category: '其他 (Other)' }; // Default
    };

    const handleAdd = () => {
        if (!inputValue.trim()) return;
        const analysis = analyzeAsset(inputValue);
        const newSource: EmissionSource = {
            id: Date.now().toString(),
            name: inputValue,
            scope: analysis.scope as ScopeType,
            category: analysis.category || '',
            description: 'AI 自動識別',
        };
        onUpdate([...sources, newSource]);
        setInputValue('');
    };

    const handleRemove = (id: string) => {
        onUpdate(sources.filter(s => s.id !== id));
    };

    const getIcon = (category: string) => {
        if (category.includes('固定')) return <Flame className="w-5 h-5 text-orange-500" />;
        if (category.includes('移動')) return <Truck className="w-5 h-5 text-blue-500" />;
        if (category.includes('逸散')) return <Wind className="w-5 h-5 text-gray-500" />;
        if (category.includes('電力')) return <Zap className="w-5 h-5 text-yellow-500" />;
        return <Search className="w-5 h-5 text-gray-400" />;
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">識別排放源</h2>
                <p className="text-gray-600 mb-6">
                    請輸入貴公司擁有的設施或資產（例如：一號鍋爐、公務車隊、台北辦公室），AI 將自動協助分類。
                </p>

                <div className="flex space-x-4 mb-8">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                        placeholder="輸入資產名稱，例如：備用發電機..."
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                    <button
                        onClick={handleAdd}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        新增
                    </button>
                </div>

                <div className="space-y-3">
                    {sources.map(source => (
                        <div key={source.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-white rounded-full shadow-sm">
                                    {getIcon(source.category)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{source.name}</h3>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${source.scope === 'Scope 1' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {source.scope}
                                        </span>
                                        <span className="text-xs text-gray-500">{source.category}</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => handleRemove(source.id)} className="text-gray-400 hover:text-red-500 p-2">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                    {sources.length === 0 && (
                        <div className="text-center py-12 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                            尚未新增任何排放源
                        </div>
                    )}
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
