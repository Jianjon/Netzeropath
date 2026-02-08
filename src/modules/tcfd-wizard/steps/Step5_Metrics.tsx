import React, { useState } from 'react';
import { useTCFD, ClimateTarget } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextInput } from '../../../components/shared';
import { Target, Gauge, Sparkles, RefreshCw, Plus, X } from 'lucide-react';

const Step5_Metrics: React.FC = () => {
    const { data, updateGHG, addTarget, addUnknownItem } = useTCFD();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [showAddTarget, setShowAddTarget] = useState(false);
    const [newTarget, setNewTarget] = useState({ metric: '', targetValue: '', targetYear: 2030 });

    const handleAISuggestTargets = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        const profile = data.importedProfile;

        const suggestedTargets: ClimateTarget[] = [
            {
                id: `target-${Date.now()}-1`,
                metric: '範疇一 + 二排放',
                targetValue: '減少 42%',
                targetYear: 2030,
                baseline: '以 2021 年為基準年',
                source: 'ai',
            },
            {
                id: `target-${Date.now()}-2`,
                metric: '再生能源使用比例',
                targetValue: '100%',
                targetYear: 2030,
                baseline: '目前約 25%',
                source: 'ai',
            },
            {
                id: `target-${Date.now()}-3`,
                metric: '範疇三排放',
                targetValue: '減少 25%',
                targetYear: 2030,
                baseline: '以 2021 年為基準年',
                source: 'ai',
            },
        ];

        suggestedTargets.forEach(t => addTarget(t));
        setIsGenerating(false);

        addAssistantMessage(
            `已針對「${profile.industry || '製造業'}」建議 ${suggestedTargets.length} 項氣候目標。\n\n這些目標參考 SBTi 1.5°C 路徑要求：\n- 範疇 1+2：每年約減 4.2%\n- 範疇 3：於 2030 年前減 25%\n\n您可以根據實際情況調整。`,
            { stepId: state.currentStep, agentName: 'MetricsAgent' }
        );
    };

    const handleAddTarget = () => {
        if (!newTarget.metric || !newTarget.targetValue) return;
        addTarget({
            id: `target-${Date.now()}`,
            ...newTarget,
            baseline: '',
            source: 'user',
        });
        setNewTarget({ metric: '', targetValue: '', targetYear: 2030 });
        setShowAddTarget(false);
    };

    const handleUnknown = (field: string) => {
        addUnknownItem({
            field,
            stepId: state.currentStep,
            stepName: '指標與目標',
        });
        addAssistantMessage(
            `您標記了「${field}」為不確定。\n\n如果尚未完成溫室氣體盤查，建議先完成盤查再填寫。TCFD 要求揭露範疇 1、2，並鼓勵揭露範疇 3。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    return (
        <div className="step-5-metrics space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">指標與目標</h2>
                <p className="text-slate-600">
                    揭露用於評估氣候相關風險與機會的指標與目標。
                </p>
            </div>

            {/* GHG Emissions */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                    <Gauge className="w-5 h-5 text-teal-600" />
                    <h3 className="font-semibold">溫室氣體排放量</h3>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">範疇一 (tCO2e)</label>
                        <input
                            type="number"
                            value={data.ghgEmissions.scope1 ?? ''}
                            onChange={(e) => updateGHG('scope1', e.target.value ? parseFloat(e.target.value) : null)}
                            placeholder="e.g., 10000"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500"
                        />
                        <button onClick={() => handleUnknown('範疇一排放')} className="text-xs text-slate-500 hover:text-blue-600 mt-1">
                            我不確定
                        </button>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">範疇二 (tCO2e)</label>
                        <input
                            type="number"
                            value={data.ghgEmissions.scope2 ?? ''}
                            onChange={(e) => updateGHG('scope2', e.target.value ? parseFloat(e.target.value) : null)}
                            placeholder="e.g., 50000"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">範疇三 (tCO2e)</label>
                        <input
                            type="number"
                            value={data.ghgEmissions.scope3 ?? ''}
                            onChange={(e) => updateGHG('scope3', e.target.value ? parseFloat(e.target.value) : null)}
                            placeholder="e.g., 200000"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">排放強度 (tCO2e/百萬營收)</label>
                        <input
                            type="number"
                            value={data.ghgEmissions.intensity ?? ''}
                            onChange={(e) => updateGHG('intensity', e.target.value ? parseFloat(e.target.value) : null)}
                            placeholder="e.g., 2.5"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">基準年</label>
                        <input
                            type="number"
                            value={data.ghgEmissions.baseYear ?? ''}
                            onChange={(e) => updateGHG('baseYear', e.target.value ? parseInt(e.target.value) : null)}
                            placeholder="e.g., 2021"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500"
                        />
                    </div>
                </div>
            </div>

            {/* Targets */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-slate-700">
                        <Target className="w-5 h-5 text-orange-600" />
                        <h3 className="font-semibold">氣候目標</h3>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleAISuggestTargets}
                            disabled={isGenerating}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200"
                        >
                            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                            AI 建議
                        </button>
                        <button
                            onClick={() => setShowAddTarget(true)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200"
                        >
                            <Plus className="w-4 h-4" />
                            新增目標
                        </button>
                    </div>
                </div>

                {data.targets.length > 0 ? (
                    <div className="space-y-3">
                        {data.targets.map((target) => (
                            <div key={target.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-100">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-slate-800">{target.metric}</span>
                                        {target.source === 'ai' && (
                                            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded">AI 建議</span>
                                        )}
                                    </div>
                                    <p className="text-sm text-slate-600">
                                        目標：{target.targetValue} by {target.targetYear}
                                        {target.baseline && ` | ${target.baseline}`}
                                    </p>
                                </div>
                                <button className="p-1 text-slate-400 hover:text-red-500">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-slate-400 text-center py-4">尚未設定氣候目標</p>
                )}

                {/* Add Target Form */}
                {showAddTarget && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="grid grid-cols-3 gap-4 mb-3">
                            <input
                                type="text"
                                value={newTarget.metric}
                                onChange={(e) => setNewTarget({ ...newTarget, metric: e.target.value })}
                                placeholder="指標名稱"
                                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                            <input
                                type="text"
                                value={newTarget.targetValue}
                                onChange={(e) => setNewTarget({ ...newTarget, targetValue: e.target.value })}
                                placeholder="目標值 (e.g., 減少 50%)"
                                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                            <input
                                type="number"
                                value={newTarget.targetYear}
                                onChange={(e) => setNewTarget({ ...newTarget, targetYear: parseInt(e.target.value) })}
                                placeholder="目標年"
                                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button onClick={handleAddTarget} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">新增</button>
                            <button onClick={() => setShowAddTarget(false)} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm">取消</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step5_Metrics;
