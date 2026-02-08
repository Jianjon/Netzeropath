import React, { useState } from 'react';
import { useTCFDWizard, NestedRiskSelection } from '../../../contexts/TCFDWizardContext';
import { Accordion } from '../../design-system/Accordion';
import { Tooltip } from '../../design-system/Tooltip';
import { Button } from '../../design-system/Button';
import { CATEGORY_MAP, TCFD_DEFINITIONS } from '../../../constants/tcfdPresets';

export const Step2_RiskIdentification: React.FC = () => {
    const { data, updateData, orchestrator, agentService } = useTCFDWizard();
    const { masterList, userSelection, customInputs } = data;
    const [isLoading, setIsLoading] = useState(false);

    // Handlers
    const handleUserSelectionChange = (mainCat: keyof NestedRiskSelection, subCat: string, value: string) => {
        const currentSelection = userSelection[mainCat] as any;
        const currentSubCatList = currentSelection[subCat] || [];

        let newSubCatList;
        if (currentSubCatList.includes(value)) {
            newSubCatList = currentSubCatList.filter((item: string) => item !== value);
        } else {
            newSubCatList = [...currentSubCatList, value];
        }

        const newSelection = {
            ...userSelection,
            [mainCat]: {
                ...currentSelection,
                [subCat]: newSubCatList
            }
        };
        updateData('userSelection', newSelection);
    };

    const handleCustomInputChange = (subCatKey: string, value: string) => {
        updateData('customInputs', { ...customInputs, [subCatKey]: value });
    };

    const handleAddCustomItem = (mainCat: keyof NestedRiskSelection, subCatKey: string) => {
        const value = customInputs[subCatKey]?.trim();
        if (!value) return;

        // Add to user selection
        handleUserSelectionChange(mainCat, subCatKey, value);

        // Also add to master list so it shows up
        const currentMaster = masterList[mainCat] as any;
        const currentSubCatMaster = currentMaster[subCatKey] || [];
        if (!currentSubCatMaster.includes(value)) {
            const newMaster = {
                ...masterList,
                [mainCat]: {
                    ...currentMaster,
                    [subCatKey]: [...currentSubCatMaster, value]
                }
            };
            updateData('masterList', newMaster);
        }

        // Clear input
        handleCustomInputChange(subCatKey, '');
    };

    const handleGenerateMore = async (mainCat: keyof NestedRiskSelection, subCat: string) => {
        if (!agentService) {
            alert('AI 服務未連接');
            return;
        }

        setIsLoading(true);
        try {
            const subCatName = (CATEGORY_MAP[mainCat].subCategories as any)[subCat];
            const currentList = (masterList[mainCat] as any)[subCat] || [];

            // Use the new TCFDCoreAgent
            const result = await agentService.coreAgent.generateMoreRisks(
                data.profile.industry || 'General',
                subCatName,
                currentList
            );

            if (result && result.length > 0) {
                const newRisks = result;
                const newMaster = {
                    ...masterList,
                    [mainCat]: {
                        ...masterList[mainCat],
                        [subCat]: [...currentList, ...newRisks]
                    }
                };
                updateData('masterList', newMaster);
            } else {
                alert('無法生成更多項目，請稍後再試。');
            }
        } catch (error) {
            console.error('Generation failed', error);
            alert('生成失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGenerateMainCategory = async (mainCat: keyof NestedRiskSelection) => {
        if (!agentService) {
            alert('AI 服務未連接');
            return;
        }

        setIsLoading(true);
        try {
            const result = await agentService.coreAgent.generateMainCategoryRisks(
                data.profile,
                data.profile.riskAnalysis || '',
                mainCat
            );

            if (result.data && result.data[mainCat]) {
                const newItems = result.data[mainCat];

                // Merge with existing masterList
                const currentMaster = masterList[mainCat] as any;
                const updatedMaster = { ...currentMaster };

                Object.keys(newItems).forEach(subKey => {
                    const existing = currentMaster[subKey] || [];
                    const incoming = newItems[subKey] || [];
                    // Avoid duplicates
                    const merged = Array.from(new Set([...existing, ...incoming]));
                    updatedMaster[subKey] = merged;
                });

                const newMasterList = {
                    ...masterList,
                    [mainCat]: updatedMaster
                };

                updateData('masterList', newMasterList);
            }
        } catch (error) {
            console.error('Batch generation failed', error);
            alert('生成失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    const renderSubCategory = (mainCat: keyof NestedRiskSelection, subCatKey: string) => {
        const subCatTitle = (CATEGORY_MAP[mainCat].subCategories as Record<string, string>)[subCatKey];
        const items = (((masterList[mainCat] as unknown) as Record<string, string[]>) || {})[subCatKey] || [];
        const selectedItems = (((userSelection[mainCat] as unknown) as Record<string, string[]>) || {})[subCatKey] || [];

        return (
            <div key={subCatKey} className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                    {subCatTitle}
                    <Tooltip text={(TCFD_DEFINITIONS as any)[subCatKey] || subCatTitle} />
                </h4>
                <div className="space-y-2 p-3 bg-gray-50 rounded-md border max-h-48 overflow-y-auto mb-2">
                    {items.length === 0 && <p className="text-sm text-gray-400 p-2">尚無項目，請使用 AI 生成或自行新增。</p>}
                    {items.map(item => (
                        <label key={item} className="flex items-center p-1.5 rounded-md hover:bg-gray-100 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedItems.includes(item)}
                                onChange={() => handleUserSelectionChange(mainCat, subCatKey, item)}
                                className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                            />
                            <span className="ml-3 text-sm text-gray-800">{item}</span>
                        </label>
                    ))}
                </div>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={customInputs[subCatKey] || ''}
                        onChange={(e) => handleCustomInputChange(subCatKey, e.target.value)}
                        placeholder="自行輸入其他項目..."
                        className="flex-grow p-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCustomItem(mainCat, subCatKey)}
                    />
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleAddCustomItem(mainCat, subCatKey)}
                        disabled={!customInputs[subCatKey]?.trim()}
                    >
                        新增
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleGenerateMore(mainCat, subCatKey)}
                        disabled={isLoading}
                        leftIcon={isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
                    >
                        生成更多
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg">
                <h3 className="font-semibold text-blue-900 flex items-center"><i className="fa-solid fa-circle-info mr-2"></i>操作說明</h3>
                <p className="text-sm text-blue-800 mt-2">
                    請勾選與貴公司相關的風險與機會議題。您可以透過 AI 生成建議，或自行輸入特定項目。
                </p>
            </div>

            {Object.keys(CATEGORY_MAP).map(mainCatKey => {
                const mainCat = mainCatKey as keyof typeof CATEGORY_MAP;
                const hasItems = Object.values(masterList[mainCat] || {}).some((arr: any) => arr.length > 0);

                return (
                    <Accordion
                        key={mainCat}
                        title={CATEGORY_MAP[mainCat].title}
                        icon={CATEGORY_MAP[mainCat].icon}
                        color={CATEGORY_MAP[mainCat].color}
                        tooltip={(TCFD_DEFINITIONS as any)[mainCat]}
                        initialOpen={true}
                    >
                        <div className="mb-6 flex justify-end">
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleGenerateMainCategory(mainCat)}
                                disabled={isLoading}
                                leftIcon={isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-robot"></i>}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg"
                            >
                                {hasItems ? `重新生成 ${CATEGORY_MAP[mainCat].title} 項目` : `AI 生成 ${CATEGORY_MAP[mainCat].title} (約 6-8 項)`}
                            </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.keys(CATEGORY_MAP[mainCat].subCategories).map(subCatKey => renderSubCategory(mainCat, subCatKey))}
                        </div>
                    </Accordion>
                );
            })}
        </div>
    );
};
