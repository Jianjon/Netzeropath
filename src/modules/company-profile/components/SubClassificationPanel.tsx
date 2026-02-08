/**
 * Sub-Classification Panel Component (Multi-Select + AI-Generated + Custom Input)
 * 
 * Displays after user confirms a SASB industry, showing AI-generated sub-categories
 * with multi-select support and the ability to add custom sub-categories.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useProfile } from '../context/ProfileContext';
import { Sparkles, Check, Plus, X, Layers, RefreshCw, Tag } from 'lucide-react';
import { subClassifierAgent, GeneratedSubCategory, SubClassificationGenerationResult } from '../../../agents/m0/SubClassifierAgent';

interface SubClassificationPanelProps {
    industryCode: string;
    industryNameTW: string;
    onComplete?: () => void;
}

const SubClassificationPanel: React.FC<SubClassificationPanelProps> = ({
    industryCode,
    industryNameTW,
    onComplete
}) => {
    const { data, updateField } = useProfile();
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationResult, setGenerationResult] = useState<SubClassificationGenerationResult | null>(null);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [customInput, setCustomInput] = useState('');
    const [showCustomInput, setShowCustomInput] = useState(false);

    // Get or initialize sub-classification data for this industry
    const getIndustryData = useCallback(() => {
        return data.sasbSubClassifications.find(s => s.industryCode === industryCode);
    }, [data.sasbSubClassifications, industryCode]);

    // Load existing selections
    useEffect(() => {
        const existing = getIndustryData();
        if (existing) {
            setSelectedIds(new Set(existing.selectedSubCategoryIds));
            if (existing.availableSubCategories.length > 0) {
                setGenerationResult({
                    industryCode,
                    industryNameTW,
                    suggestedSubCategories: existing.availableSubCategories,
                    reasoning: '使用已儲存的子分類選項'
                });
            }
        }
    }, [industryCode, getIndustryData, industryNameTW]);

    // Generate sub-categories using AI
    const generateSubCategories = useCallback(async () => {
        setIsGenerating(true);
        try {
            const result = await subClassifierAgent.generateSubCategories({
                industryCode,
                companyName: data.companyName,
                companyDescription: data.description,
                uploadedDocsSummary: data.uploadedDocuments.map(d => d.extractedInfo).join('; '),
                websiteUrl: data.websiteUrl
            });

            if (result) {
                setGenerationResult(result);

                // Auto-select high-confidence items
                const autoSelectIds = result.suggestedSubCategories
                    .filter(sub => sub.confidence >= 80)
                    .map(sub => sub.id);
                setSelectedIds(new Set(autoSelectIds));

                // Save to profile
                updateSubClassifications(result.suggestedSubCategories, autoSelectIds);
            }
        } catch (error) {
            console.error('Sub-classification generation failed:', error);
        } finally {
            setIsGenerating(false);
        }
    }, [industryCode, data]);

    // Update profile with current selections
    const updateSubClassifications = (
        availableSubCategories: GeneratedSubCategory[],
        selectedSubCategoryIds: string[]
    ) => {
        const newSubClassifications = [
            ...data.sasbSubClassifications.filter(s => s.industryCode !== industryCode),
            {
                industryCode,
                availableSubCategories,
                selectedSubCategoryIds
            }
        ];
        updateField('sasbSubClassifications', newSubClassifications);
    };

    // Toggle selection
    const toggleSelection = (id: string) => {
        const newSelectedIds = new Set(selectedIds);
        if (newSelectedIds.has(id)) {
            newSelectedIds.delete(id);
        } else {
            newSelectedIds.add(id);
        }
        setSelectedIds(newSelectedIds);

        // Update profile
        if (generationResult) {
            updateSubClassifications(generationResult.suggestedSubCategories, Array.from(newSelectedIds));
        }
    };

    // Add custom sub-category
    const addCustomSubCategory = () => {
        if (!customInput.trim()) return;

        const newCustom = subClassifierAgent.createCustomSubCategory(customInput.trim());

        const updatedSubCategories = [
            ...(generationResult?.suggestedSubCategories || []),
            newCustom
        ];

        const newSelectedIds = new Set(selectedIds);
        newSelectedIds.add(newCustom.id);
        setSelectedIds(newSelectedIds);

        setGenerationResult({
            industryCode,
            industryNameTW,
            suggestedSubCategories: updatedSubCategories,
            reasoning: generationResult?.reasoning || ''
        });

        updateSubClassifications(updatedSubCategories, Array.from(newSelectedIds));

        setCustomInput('');
        setShowCustomInput(false);
    };

    // Auto-generate on mount if no existing data
    useEffect(() => {
        const existing = getIndustryData();
        if (!existing && data.description && !isGenerating && !generationResult) {
            generateSubCategories();
        }
    }, [data.description, getIndustryData, generateSubCategories, isGenerating, generationResult]);

    if (isGenerating) {
        return (
            <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 border border-slate-200 rounded-xl p-6 mt-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                        <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">AI 正在分析業務範疇...</h3>
                        <p className="text-sm text-slate-500">
                            根據您的公司描述，為「{industryNameTW}」產業生成精細的子分類選項
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 border border-slate-200 rounded-xl p-6 mt-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                        <Layers className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">進階業務分類</h3>
                        <p className="text-sm text-slate-500">
                            {industryNameTW} 可細分為以下類型，請選擇所有適用的項目（可複選）
                        </p>
                    </div>
                </div>
                <button
                    onClick={generateSubCategories}
                    disabled={isGenerating}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                    <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                    重新生成
                </button>
            </div>

            {/* AI Reasoning */}
            {generationResult?.reasoning && (
                <div className="mb-4 p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-700">
                    <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>{generationResult.reasoning}</span>
                    </div>
                </div>
            )}

            {/* Sub-Category Options (Multi-Select) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                {generationResult?.suggestedSubCategories.map((sub) => {
                    const isSelected = selectedIds.has(sub.id);

                    return (
                        <button
                            key={sub.id}
                            onClick={() => toggleSelection(sub.id)}
                            className={`
                                group relative p-3 rounded-xl border-2 text-left transition-all
                                ${isSelected
                                    ? 'bg-indigo-50 border-indigo-500 shadow-sm'
                                    : 'bg-white border-slate-200 hover:border-indigo-300'
                                }
                            `}
                        >
                            {/* Selection Indicator */}
                            <div className={`
                                absolute top-2 right-2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                                ${isSelected
                                    ? 'bg-indigo-600 border-indigo-600'
                                    : 'border-slate-300 group-hover:border-indigo-400'
                                }
                            `}>
                                {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>

                            {/* Custom Badge */}
                            {sub.isCustom && (
                                <span className="inline-block mb-1 px-1.5 py-0.5 text-xs bg-amber-100 text-amber-700 rounded">
                                    自訂
                                </span>
                            )}

                            {/* Confidence Badge */}
                            {!sub.isCustom && sub.confidence >= 70 && (
                                <span className="inline-block mb-1 px-1.5 py-0.5 text-xs bg-emerald-100 text-emerald-700 rounded">
                                    推薦 {sub.confidence}%
                                </span>
                            )}

                            <div className="font-medium text-slate-800 pr-6 mb-1">
                                {sub.nameTW}
                            </div>
                            <div className="text-xs text-slate-500 font-mono mb-1">
                                {sub.nameEN}
                            </div>
                            <p className="text-xs text-slate-600 line-clamp-2">
                                {sub.description}
                            </p>
                        </button>
                    );
                })}

                {/* Add Custom Button */}
                {!showCustomInput && (
                    <button
                        onClick={() => setShowCustomInput(true)}
                        className="p-3 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 transition-all flex flex-col items-center justify-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        <span className="text-sm">新增自訂分類</span>
                    </button>
                )}
            </div>

            {/* Custom Input */}
            {showCustomInput && (
                <div className="mb-4 p-4 bg-white border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                        <Tag className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700">新增自訂子分類</span>
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={customInput}
                            onChange={(e) => setCustomInput(e.target.value)}
                            placeholder="輸入子分類名稱，例如：晶圓清洗設備"
                            className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') addCustomSubCategory();
                            }}
                        />
                        <button
                            onClick={addCustomSubCategory}
                            disabled={!customInput.trim()}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            新增
                        </button>
                        <button
                            onClick={() => {
                                setShowCustomInput(false);
                                setCustomInput('');
                            }}
                            className="p-2 text-slate-400 hover:text-slate-600"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {/* Selected Summary */}
            {selectedIds.size > 0 && (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-emerald-700">
                        <Check className="w-4 h-4" />
                        <span>已選擇 <strong>{selectedIds.size}</strong> 個子分類</span>
                    </div>
                    {onComplete && (
                        <button
                            onClick={onComplete}
                            className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg text-sm hover:bg-emerald-700 transition-colors"
                        >
                            確認並繼續
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default SubClassificationPanel;
