import React, { useMemo } from 'react';
import { useTCFDWizard, NestedRiskSelection } from '../../../contexts/TCFDWizardContext';
import { Card } from '../../design-system/Card';
import { H2, H3, Label } from '../../design-system/Typography';
import { CATEGORY_MAP } from '../../../constants/tcfdPresets';
import { ContextualHelpButton } from '../ContextualHelpButton';

// Helper to extract selected items from userSelection
interface SelectedItem {
    text: string;
    mainCat: keyof NestedRiskSelection;
    subCat: string;
}

export const Step3_RiskPrioritization: React.FC = () => {
    const { data, updateData } = useTCFDWizard();
    const { userSelection } = data;

    // Extract all selected items
    const selectedItems = useMemo(() => {
        const items: SelectedItem[] = [];
        Object.keys(userSelection).forEach(mainCatKey => {
            const mainCat = mainCatKey as keyof NestedRiskSelection;
            const mainCatData = userSelection[mainCat] as any;
            Object.keys(mainCatData).forEach(subCatKey => {
                const subCatItems = mainCatData[subCatKey] as string[];
                subCatItems.forEach(text => {
                    items.push({ text, mainCat, subCat: subCatKey });
                });
            });
        });
        return items;
    }, [userSelection]);

    // Initialize scores if not present
    const scores = data.analysisScores || {};

    const handleScoreChange = (itemText: string, type: 'likelihood' | 'impact', value: number) => {
        const clampedValue = Math.max(1, Math.min(5, value));
        const newScores = {
            ...scores,
            [itemText]: {
                ...scores[itemText],
                [type]: clampedValue
            }
        };
        updateData('analysisScores', newScores);
    };

    // Calculate high priority items based on thresholds
    const riskThresholds = data.riskThresholds || { likelihood: 3, impact: 3 };
    const opportunityThresholds = data.opportunityThresholds || { likelihood: 3, impact: 3 };

    const highPriorityItems = useMemo(() => {
        return selectedItems.filter(item => {
            const score = scores[item.text];
            if (!score || score.likelihood === undefined || score.impact === undefined) return false;

            const thresholds = item.mainCat === 'opportunities' ? opportunityThresholds : riskThresholds;
            return score.likelihood >= thresholds.likelihood && score.impact >= thresholds.impact;
        });
    }, [selectedItems, scores, riskThresholds, opportunityThresholds]);

    const handleThresholdChange = (type: 'risk' | 'opportunity', field: 'likelihood' | 'impact', value: number) => {
        const clampedValue = Math.max(1, Math.min(5, value));
        if (type === 'risk') {
            updateData('riskThresholds', { ...riskThresholds, [field]: clampedValue });
        } else {
            updateData('opportunityThresholds', { ...opportunityThresholds, [field]: clampedValue });
        }
    };

    return (
        <div className="space-y-6">
            import {ContextualHelpButton} from '../ContextualHelpButton';

            // ... (existing imports)

            // ... (inside Step3_RiskPrioritization)

            <Card>
                <div className="flex items-center mb-4">
                    <H2 className="mb-0 mr-2">評分說明</H2>
                    <ContextualHelpButton
                        step={3}
                        field="風險評分標準"
                        value="Likelihood (1-5), Impact (1-5)"
                        label="如何評估風險分數？"
                    />
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900 mb-2">
                        請為每個風險/機會項目評估其<strong>可能性 (Likelihood)</strong> 和 <strong>衝擊程度 (Impact)</strong>，評分範圍為 1-5 分：
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
                        <li><strong>1 分</strong>：極低可能性/衝擊</li>
                        <li><strong>3 分</strong>：中等可能性/衝擊</li>
                        <li><strong>5 分</strong>：極高可能性/衝擊</li>
                    </ul>
                </div>
            </Card>

            <Card>
                <H2 className="mb-4">風險與機會評分</H2>
                {selectedItems.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">尚未選擇任何風險或機會項目</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm border-collapse">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-3 text-left border">項目</th>
                                    <th className="p-3 text-center border w-32">可能性 (1-5)</th>
                                    <th className="p-3 text-center border w-32">衝擊 (1-5)</th>
                                    <th className="p-3 text-center border w-24">分數</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {selectedItems.map((item, idx) => {
                                    const score = scores[item.text] || { likelihood: 3, impact: 3 };
                                    const totalScore = ((score.likelihood || 0) * (score.impact || 0)).toFixed(2);
                                    const isHighPriority = highPriorityItems.some(hp => hp.text === item.text);

                                    return (
                                        <tr key={idx} className={`hover:bg-gray-50 ${isHighPriority ? 'bg-yellow-50' : ''}`}>
                                            <td className="p-3 border">
                                                <div className="flex items-center gap-2">
                                                    <i className={`${CATEGORY_MAP[item.mainCat].icon} ${CATEGORY_MAP[item.mainCat].color} text-sm`}></i>
                                                    <span>{item.text}</span>
                                                </div>
                                            </td>
                                            <td className="p-2 border text-center">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max="5"
                                                    step="0.1"
                                                    value={score.likelihood || 3}
                                                    onChange={(e) => handleScoreChange(item.text, 'likelihood', parseFloat(e.target.value))}
                                                    className="w-20 p-1 border rounded text-center focus:ring-2 focus:ring-blue-500"
                                                />
                                            </td>
                                            <td className="p-2 border text-center">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max="5"
                                                    step="0.1"
                                                    value={score.impact || 3}
                                                    onChange={(e) => handleScoreChange(item.text, 'impact', parseFloat(e.target.value))}
                                                    className="w-20 p-1 border rounded text-center focus:ring-2 focus:ring-blue-500"
                                                />
                                            </td>
                                            <td className="p-3 border text-center font-bold">{totalScore}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            <Card>
                <H2 className="mb-4">優先級門檻設定</H2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <H3 className="mb-3 text-orange-700">風險門檻</H3>
                        <div className="space-y-3">
                            <div>
                                <Label>可能性門檻</Label>
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    step="0.1"
                                    value={riskThresholds.likelihood}
                                    onChange={(e) => handleThresholdChange('risk', 'likelihood', parseFloat(e.target.value))}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <Label>衝擊門檻</Label>
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    step="0.1"
                                    value={riskThresholds.impact}
                                    onChange={(e) => handleThresholdChange('risk', 'impact', parseFloat(e.target.value))}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <H3 className="mb-3 text-green-700">機會門檻</H3>
                        <div className="space-y-3">
                            <div>
                                <Label>可能性門檻</Label>
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    step="0.1"
                                    value={opportunityThresholds.likelihood}
                                    onChange={(e) => handleThresholdChange('opportunity', 'likelihood', parseFloat(e.target.value))}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <Label>衝擊門檻</Label>
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    step="0.1"
                                    value={opportunityThresholds.impact}
                                    onChange={(e) => handleThresholdChange('opportunity', 'impact', parseFloat(e.target.value))}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <Card>
                <H2 className="mb-4">高優先級項目 ({highPriorityItems.length})</H2>
                {highPriorityItems.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">尚無項目達到優先級門檻</p>
                ) : (
                    <div className="space-y-2">
                        {highPriorityItems.map((item, idx) => {
                            const score = scores[item.text];
                            const totalScore = ((score?.likelihood || 0) * (score?.impact || 0)).toFixed(2);
                            return (
                                <div key={idx} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <i className={`${CATEGORY_MAP[item.mainCat].icon} ${CATEGORY_MAP[item.mainCat].color}`}></i>
                                        <span className="font-medium">{item.text}</span>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        L: {score?.likelihood} | I: {score?.impact} | 分數: <strong>{totalScore}</strong>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </Card>
        </div>
    );
};
