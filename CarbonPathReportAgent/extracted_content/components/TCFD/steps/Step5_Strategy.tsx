import React, { useState, useMemo } from 'react';
import { useTCFDWizard, NestedRiskSelection } from '../../../contexts/TCFDWizardContext';
import { Card } from '../../design-system/Card';
import { Button } from '../../design-system/Button';
import { Input } from '../../design-system/Input';
import { H2, H3, Label } from '../../design-system/Typography';
import { CATEGORY_MAP } from '../../../constants/tcfdPresets';

interface SelectedItem {
    text: string;
    mainCat: keyof NestedRiskSelection;
    subCat: string;
}

interface StrategyItem {
    id: string;
    riskOrOpportunity: string;
    strategyText: string;
    timeHorizon: '短期' | '中期' | '長期';
    category: '減緩 (Mitigation)' | '調適 (Adaptation)' | '轉移 (Transfer)' | '機會捕捉 (Capture)';
}

export const Step5_Strategy: React.FC = () => {
    const { data, updateData, orchestrator } = useTCFDWizard();
    const { userSelection, analysisScores, riskThresholds, opportunityThresholds } = data;

    const [strategies, setStrategies] = useState<StrategyItem[]>(data.strategies || []);
    const [editingStrategy, setEditingStrategy] = useState<StrategyItem | null>(null);

    // Extract high priority items
    const highPriorityItems = useMemo(() => {
        const items: SelectedItem[] = [];
        Object.keys(userSelection).forEach(mainCatKey => {
            const mainCat = mainCatKey as keyof NestedRiskSelection;
            const mainCatData = userSelection[mainCat] as any;
            Object.keys(mainCatData).forEach(subCatKey => {
                const subCatItems = mainCatData[subCatKey] as string[];
                subCatItems.forEach(text => {
                    const score = analysisScores[text];
                    if (score && score.likelihood !== undefined && score.impact !== undefined) {
                        const thresholds = mainCat === 'opportunities' ? opportunityThresholds : riskThresholds;
                        if (score.likelihood >= thresholds.likelihood && score.impact >= thresholds.impact) {
                            items.push({ text, mainCat, subCat: subCatKey });
                        }
                    }
                });
            });
        });
        return items;
    }, [userSelection, analysisScores, riskThresholds, opportunityThresholds]);

    const handleAddStrategy = () => {
        const newStrategy: StrategyItem = {
            id: Date.now().toString(),
            riskOrOpportunity: '',
            strategyText: '',
            timeHorizon: '中期',
            category: '減緩 (Mitigation)'
        };
        setEditingStrategy(newStrategy);
    };

    const handleSaveStrategy = () => {
        if (!editingStrategy || !editingStrategy.riskOrOpportunity || !editingStrategy.strategyText) {
            alert('請填寫完整資訊');
            return;
        }

        const updatedStrategies = strategies.some(s => s.id === editingStrategy.id)
            ? strategies.map(s => s.id === editingStrategy.id ? editingStrategy : s)
            : [...strategies, editingStrategy];

        setStrategies(updatedStrategies);
        updateData('strategies', updatedStrategies);
        setEditingStrategy(null);
    };

    const handleDeleteStrategy = (id: string) => {
        const updatedStrategies = strategies.filter(s => s.id !== id);
        setStrategies(updatedStrategies);
        updateData('strategies', updatedStrategies);
    };

    const getCategoryColor = (category: string) => {
        if (category.includes('減緩')) return 'bg-blue-50 text-blue-700 border-blue-200';
        if (category.includes('調適')) return 'bg-green-50 text-green-700 border-green-200';
        if (category.includes('轉移')) return 'bg-orange-50 text-orange-700 border-orange-200';
        return 'bg-purple-50 text-purple-700 border-purple-200';
    };

    return (
        <div className="space-y-6">
            <Card>
                <H2 className="mb-4">應對策略說明</H2>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900 mb-2">
                        請為高優先級風險與機會制定具體的應對策略。策略類型包括：
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
                        <li><strong>減緩 (Mitigation)</strong>：降低風險發生的可能性或影響</li>
                        <li><strong>調適 (Adaptation)</strong>：調整營運模式以適應氣候變遷</li>
                        <li><strong>轉移 (Transfer)</strong>：透過保險或合約轉移風險</li>
                        <li><strong>機會捕捉 (Capture)</strong>：積極把握氣候相關機會</li>
                    </ul>
                </div>
            </Card>

            <Card>
                <div className="flex justify-between items-center mb-4">
                    <H2>策略清單 ({strategies.length})</H2>
                    <Button
                        variant="primary"
                        onClick={handleAddStrategy}
                        leftIcon={<i className="fa-solid fa-plus"></i>}
                    >
                        新增策略
                    </Button>
                </div>

                {strategies.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <i className="fa-solid fa-clipboard-list text-4xl mb-3"></i>
                        <p>尚未新增任何策略</p>
                        <p className="text-sm mt-2">點擊「新增策略」開始制定應對計畫</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {strategies.map((strategy) => (
                            <div key={strategy.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`text-xs px-2 py-1 rounded border ${getCategoryColor(strategy.category)}`}>
                                                {strategy.category}
                                            </span>
                                            <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">
                                                {strategy.timeHorizon}
                                            </span>
                                        </div>
                                        <h4 className="font-semibold text-gray-800 mb-1">
                                            針對：{strategy.riskOrOpportunity}
                                        </h4>
                                        <p className="text-sm text-gray-600">{strategy.strategyText}</p>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <button
                                            onClick={() => setEditingStrategy(strategy)}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <i className="fa-solid fa-edit"></i>
                                        </button>
                                        <button
                                            onClick={() => handleDeleteStrategy(strategy.id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {editingStrategy && (
                <Card className="border-2 border-blue-500">
                    <H2 className="mb-4">{strategies.some(s => s.id === editingStrategy.id) ? '編輯策略' : '新增策略'}</H2>
                    <div className="space-y-4">
                        <div>
                            <Label>針對風險/機會</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                value={editingStrategy.riskOrOpportunity}
                                onChange={(e) => setEditingStrategy({ ...editingStrategy, riskOrOpportunity: e.target.value })}
                            >
                                <option value="">請選擇...</option>
                                {highPriorityItems.map((item, idx) => (
                                    <option key={idx} value={item.text}>{item.text}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <Label>策略描述</Label>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={async () => {
                                        if (!orchestrator || !editingStrategy.riskOrOpportunity) {
                                            alert('請先選擇風險/機會項目，並確保 AI 服務已連接');
                                            return;
                                        }

                                        // Determine category based on risk/opportunity type (simplified logic)
                                        // Ideally, we should know if it's a transition risk, physical risk, or opportunity
                                        // For now, we can default to 'transition' or infer from the text if possible
                                        // Or just pass 'transition' as a generic fallback, the prompt handles it well.
                                        const type = editingStrategy.riskOrOpportunity.includes('機會') ? 'opportunity' : 'transition';

                                        try {
                                            const result = await orchestrator.riskDetective.suggestStrategies(
                                                data.profile,
                                                editingStrategy.riskOrOpportunity,
                                                type
                                            );

                                            if (result.success && result.data && result.data.length > 0) {
                                                // Pick the first suggestion for now, or could show a modal to choose
                                                const suggestion = result.data[0];
                                                setEditingStrategy({
                                                    ...editingStrategy,
                                                    strategyText: suggestion.strategyText,
                                                    timeHorizon: suggestion.timeHorizon,
                                                    category: suggestion.category
                                                });
                                            } else {
                                                alert('無法生成策略建議');
                                            }
                                        } catch (e) {
                                            console.error(e);
                                            alert('生成失敗');
                                        }
                                    }}
                                    leftIcon={<i className="fa-solid fa-wand-magic-sparkles"></i>}
                                >
                                    AI 建議
                                </Button>
                            </div>
                            <textarea
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                rows={4}
                                placeholder="請描述具體的應對策略..."
                                value={editingStrategy.strategyText}
                                onChange={(e) => setEditingStrategy({ ...editingStrategy, strategyText: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>時間範圍</Label>
                                <select
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                    value={editingStrategy.timeHorizon}
                                    onChange={(e) => setEditingStrategy({ ...editingStrategy, timeHorizon: e.target.value as any })}
                                >
                                    <option value="短期">短期 (1-3年)</option>
                                    <option value="中期">中期 (3-5年)</option>
                                    <option value="長期">長期 (5年以上)</option>
                                </select>
                            </div>

                            <div>
                                <Label>策略類型</Label>
                                <select
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                    value={editingStrategy.category}
                                    onChange={(e) => setEditingStrategy({ ...editingStrategy, category: e.target.value as any })}
                                >
                                    <option value="減緩 (Mitigation)">減緩 (Mitigation)</option>
                                    <option value="調適 (Adaptation)">調適 (Adaptation)</option>
                                    <option value="轉移 (Transfer)">轉移 (Transfer)</option>
                                    <option value="機會捕捉 (Capture)">機會捕捉 (Capture)</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="primary" onClick={handleSaveStrategy}>
                                <i className="fa-solid fa-save mr-2"></i>
                                儲存
                            </Button>
                            <Button variant="secondary" onClick={() => setEditingStrategy(null)}>
                                取消
                            </Button>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};
