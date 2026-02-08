import React, { useState } from 'react';
import { TCFDAgentService, RiskAssetMapping } from '../services/TCFDAgentService';

interface CompanyProfile {
    industry: string;
    revenue: string;
    regions: string[];
    valueChain: string[];
    description?: string;
    website?: string;
}

interface SelectedItem {
    text: string;
    mainCat: string;
    subCat: string;
}

interface AssetMappingDialogProps {
    isOpen: boolean;
    onClose: () => void;
    riskItem: SelectedItem;
    currentMapping?: RiskAssetMapping;
    availableAssets: {
        productLines: string[];
        facilities: string[];
        suppliers: string[];
    };
    onSave: (mapping: RiskAssetMapping) => void;
    agentService: TCFDAgentService;
    companyProfile: CompanyProfile;
}

export const AssetMappingDialog: React.FC<AssetMappingDialogProps> = ({
    isOpen,
    onClose,
    riskItem,
    currentMapping,
    availableAssets,
    onSave,
    agentService,
    companyProfile
}) => {
    const [mapping, setMapping] = useState<RiskAssetMapping>(currentMapping || {
        productLines: [],
        facilities: [],
        suppliers: [],
        markets: [],
        qualitativeContext: ''
    });
    const [aiSuggestion, setAiSuggestion] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [customInput, setCustomInput] = useState({ type: '', value: '' });

    const handleAISuggest = async () => {
        setIsLoading(true);
        try {
            const result = await agentService.riskAssetMappingAgent.suggestAssetMapping(
                riskItem.text,
                companyProfile,
                availableAssets,
                mapping
            );
            setAiSuggestion(result);
        } catch (e) {
            console.error(e);
            alert('AI 建議生成失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    const handleApplySuggestion = () => {
        if (aiSuggestion?.data?.suggestedMapping) {
            setMapping(aiSuggestion.data.suggestedMapping);
        }
    };

    const toggleSelection = (type: 'productLines' | 'facilities' | 'suppliers' | 'markets', value: string) => {
        setMapping(m => ({
            ...m,
            [type]: m[type].includes(value)
                ? m[type].filter(v => v !== value)
                : [...m[type], value]
        }));
    };

    const addCustomItem = (type: 'productLines' | 'facilities' | 'suppliers' | 'markets') => {
        if (customInput.value.trim()) {
            setMapping(m => ({
                ...m,
                [type]: [...m[type], customInput.value.trim()]
            }));
            setCustomInput({ type: '', value: '' });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b sticky top-0 bg-white z-10">
                    <h2 className="text-2xl font-bold text-gray-800">資產標的綁定</h2>
                    <p className="text-sm text-gray-600 mt-1">風險項目：<span className="font-semibold">{riskItem.text}</span></p>
                </div>

                <div className="p-6 space-y-6">
                    {/* AI Suggestion Section */}
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="font-bold text-blue-900 flex items-center">
                                    <i className="fa-solid fa-robot mr-2"></i>
                                    AI 建議
                                </h3>
                                <p className="text-xs text-blue-600 mt-1">AI 會根據產業特性與風險類型，建議可能受影響的資產</p>
                            </div>
                            <button
                                onClick={handleAISuggest}
                                disabled={isLoading}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-semibold disabled:bg-gray-400 flex items-center"
                            >
                                {isLoading ? (
                                    <>
                                        <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                                        分析中...
                                    </>
                                ) : (
                                    <>
                                        <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                                        取得 AI 建議
                                    </>
                                )}
                            </button>
                        </div>

                        {aiSuggestion && (
                            <div className="space-y-3 animate-fade-in">
                                <p className="text-sm text-blue-800">{aiSuggestion.message}</p>
                                <div className="bg-white p-4 rounded border">
                                    <p className="text-xs font-semibold text-gray-600 mb-3">建議的受影響標的：</p>
                                    <div className="space-y-2 text-sm">
                                        {aiSuggestion.data.suggestedMapping.productLines.length > 0 && (
                                            <div>
                                                <span className="font-semibold text-gray-700">產品線：</span>
                                                <span className="ml-2">{aiSuggestion.data.suggestedMapping.productLines.join(', ')}</span>
                                            </div>
                                        )}
                                        {aiSuggestion.data.suggestedMapping.facilities.length > 0 && (
                                            <div>
                                                <span className="font-semibold text-gray-700">工廠/地點：</span>
                                                <span className="ml-2">{aiSuggestion.data.suggestedMapping.facilities.join(', ')}</span>
                                            </div>
                                        )}
                                        {aiSuggestion.data.suggestedMapping.suppliers.length > 0 && (
                                            <div>
                                                <span className="font-semibold text-gray-700">供應商/原料：</span>
                                                <span className="ml-2">{aiSuggestion.data.suggestedMapping.suppliers.join(', ')}</span>
                                            </div>
                                        )}
                                        {aiSuggestion.data.suggestedMapping.qualitativeContext && (
                                            <div className="mt-3 pt-3 border-t">
                                                <span className="font-semibold text-gray-700">影響說明：</span>
                                                <p className="ml-2 text-gray-600 mt-1">{aiSuggestion.data.suggestedMapping.qualitativeContext}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <button
                                    onClick={handleApplySuggestion}
                                    className="text-sm text-blue-600 hover:text-blue-800 underline font-semibold"
                                >
                                    <i className="fa-solid fa-check mr-1"></i>
                                    套用此建議
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Product Lines */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                            <i className="fa-solid fa-box mr-2 text-blue-600"></i>
                            受影響的產品線 (可複選)
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {availableAssets.productLines.map(pl => (
                                <label key={pl} className="flex items-center p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={mapping.productLines.includes(pl)}
                                        onChange={() => toggleSelection('productLines', pl)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                                    />
                                    <span className="ml-2 text-sm">{pl}</span>
                                </label>
                            ))}
                        </div>
                        <div className="mt-2 flex gap-2">
                            <input
                                type="text"
                                placeholder="新增其他產品線..."
                                value={customInput.type === 'productLine' ? customInput.value : ''}
                                onChange={(e) => setCustomInput({ type: 'productLine', value: e.target.value })}
                                onKeyPress={(e) => e.key === 'Enter' && addCustomItem('productLines')}
                                className="flex-1 p-2 border rounded text-sm"
                            />
                            <button
                                onClick={() => addCustomItem('productLines')}
                                className="px-3 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm"
                            >
                                新增
                            </button>
                        </div>
                    </div>

                    {/* Facilities */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                            <i className="fa-solid fa-industry mr-2 text-orange-600"></i>
                            受影響的工廠/地點 (可複選)
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {availableAssets.facilities.map(f => (
                                <label key={f} className="flex items-center p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={mapping.facilities.includes(f)}
                                        onChange={() => toggleSelection('facilities', f)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                                    />
                                    <span className="ml-2 text-sm">{f}</span>
                                </label>
                            ))}
                        </div>
                        <div className="mt-2 flex gap-2">
                            <input
                                type="text"
                                placeholder="新增其他工廠/地點..."
                                value={customInput.type === 'facility' ? customInput.value : ''}
                                onChange={(e) => setCustomInput({ type: 'facility', value: e.target.value })}
                                onKeyPress={(e) => e.key === 'Enter' && addCustomItem('facilities')}
                                className="flex-1 p-2 border rounded text-sm"
                            />
                            <button
                                onClick={() => addCustomItem('facilities')}
                                className="px-3 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm"
                            >
                                新增
                            </button>
                        </div>
                    </div>

                    {/* Suppliers */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                            <i className="fa-solid fa-truck mr-2 text-green-600"></i>
                            受影響的供應商/原料 (可複選)
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {availableAssets.suppliers.map(s => (
                                <label key={s} className="flex items-center p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={mapping.suppliers.includes(s)}
                                        onChange={() => toggleSelection('suppliers', s)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                                    />
                                    <span className="ml-2 text-sm">{s}</span>
                                </label>
                            ))}
                        </div>
                        <div className="mt-2 flex gap-2">
                            <input
                                type="text"
                                placeholder="新增供應商/原料..."
                                value={customInput.type === 'supplier' ? customInput.value : ''}
                                onChange={(e) => setCustomInput({ type: 'supplier', value: e.target.value })}
                                onKeyPress={(e) => e.key === 'Enter' && addCustomItem('suppliers')}
                                className="flex-1 p-2 border rounded text-sm"
                            />
                            <button
                                onClick={() => addCustomItem('suppliers')}
                                className="px-3 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm"
                            >
                                新增
                            </button>
                        </div>
                    </div>

                    {/* Qualitative Context */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                            <i className="fa-solid fa-comment-dots mr-2 text-purple-600"></i>
                            影響說明 (選填)
                        </label>
                        <textarea
                            value={mapping.qualitativeContext || ''}
                            onChange={(e) => setMapping(m => ({ ...m, qualitativeContext: e.target.value }))}
                            className="w-full p-3 border rounded-md h-24 text-sm"
                            placeholder="簡述此風險如何影響上述資產（例如：影響生產效率、增加營運成本、供應鏈中斷風險等）"
                        />
                    </div>
                </div>

                <div className="p-6 border-t flex justify-end gap-3 sticky bottom-0 bg-white">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-semibold"
                    >
                        取消
                    </button>
                    <button
                        onClick={() => {
                            onSave(mapping);
                            onClose();
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold flex items-center"
                    >
                        <i className="fa-solid fa-save mr-2"></i>
                        儲存綁定
                    </button>
                </div>
            </div>
        </div>
    );
};
