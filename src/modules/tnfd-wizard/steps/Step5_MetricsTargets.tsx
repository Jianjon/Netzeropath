import React, { useState } from 'react';
import { useTNFD, NatureMetric } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext';
import { useAIAssistant } from '@/contexts/AIAssistantContext';
import { Target, Ruler, Sparkles, RefreshCw, Plus, X, Globe } from 'lucide-react';

const Step5_MetricsTargets: React.FC = () => {
    const { data, addMetric } = useTNFD();
    const { state } = useModule();
    // const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [showAddMetric, setShowAddMetric] = useState(false);
    const [newMetric, setNewMetric] = useState<Partial<NatureMetric>>({
        name: '',
        category: 'impact_driver',
        value: '',
        unit: '',
        target: '',
        targetYear: 2030
    });

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Suggested Core Global Metrics based on sector (Technology/Manufacturing)
        const suggestions: NatureMetric[] = [
            { id: crypto.randomUUID(), category: 'impact_driver', name: '淡水取用量 (Water Withdrawal)', value: '1,500,000', unit: 'm3/year', target: '減少 20%', targetYear: 2030, baseline: '2021' },
            { id: crypto.randomUUID(), category: 'impact_driver', name: '陸域生態系轉變 (Land Use Change)', value: '0', unit: 'ha', target: '零毀林 (Zero Deforestation)', targetYear: 2025, baseline: '2021' },
            { id: crypto.randomUUID(), category: 'impact_driver', name: '塑膠廢棄物產生量', value: '500', unit: 'tonnes', target: '100% 可回收設計', targetYear: 2030, baseline: '2021' },
            { id: crypto.randomUUID(), category: 'state_of_nature', name: '營運據點平均物種豐富度', value: 'Unknown', unit: 'index', target: 'Net Positive Impact', targetYear: 2040, baseline: '2023' }
        ];

        suggestions.forEach(m => addMetric(m));
        setIsGenerating(false);
    };

    const handleAdd = () => {
        if (newMetric.name && newMetric.value) {
            addMetric({
                id: crypto.randomUUID(),
                category: newMetric.category || 'risk',
                name: newMetric.name,
                value: newMetric.value,
                unit: newMetric.unit || '',
                target: newMetric.target,
                targetYear: newMetric.targetYear,
                baseline: newMetric.baseline
            } as NatureMetric);
            setNewMetric({ name: '', category: 'impact_driver', value: '', unit: '', target: '', targetYear: 2030 });
            setShowAddMetric(false);
        }
    };

    return (
        <div className="step-5-metrics space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">指標與目標 (Metrics & Targets)</h2>
                <p className="text-slate-600">
                    揭露與自然相關的風險與機會評估指標，並設定符合 SBTN (科學基礎目標網絡) 的目標。
                </p>
            </div>

            {/* Core Metrics */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-700">
                        <Globe className="w-5 h-5 text-indigo-600" />
                        <h3 className="font-semibold">核心全球指標 (Core Global Metrics)</h3>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleAIGenerate}
                            disabled={isGenerating}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200"
                        >
                            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                            AI 建議
                        </button>
                        <button
                            onClick={() => setShowAddMetric(true)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200"
                        >
                            <Plus className="w-4 h-4" />
                            新增指標
                        </button>
                    </div>
                </div>

                {data.metrics.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-4 py-3">類別</th>
                                    <th className="px-4 py-3">指標名稱 (Metric)</th>
                                    <th className="px-4 py-3">當前數值</th>
                                    <th className="px-4 py-3">目標 (Target)</th>
                                    <th className="px-4 py-3">目標年</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.metrics.map((metric) => (
                                    <tr key={metric.id} className="border-b border-slate-100 hover:bg-slate-50">
                                        <td className="px-4 py-3">
                                            <span className={`text-[10px] px-2 py-0.5 rounded capitalize ${metric.category === 'impact_driver' ? 'bg-orange-100 text-orange-700' :
                                                metric.category === 'state_of_nature' ? 'bg-green-100 text-green-700' :
                                                    'bg-blue-100 text-blue-700'
                                                }`}>
                                                {metric.category.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 font-medium text-slate-700">{metric.name}</td>
                                        <td className="px-4 py-3 font-mono text-slate-600">{metric.value} <span className="text-xs text-slate-400">{metric.unit}</span></td>
                                        <td className="px-4 py-3 text-emerald-600 font-medium">{metric.target || '-'}</td>
                                        <td className="px-4 py-3 text-slate-500">{metric.targetYear || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                        <Ruler className="w-10 h-10 mx-auto mb-2 opacity-20" />
                        <p>尚未設定指標</p>
                    </div>
                )}

                {/* Add Metric Form */}
                {showAddMetric && (
                    <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200 animate-in slide-in-from-top-2">
                        <h4 className="text-sm font-bold text-slate-700 mb-3">新增指標</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
                            <select
                                className="px-3 py-2 rounded border text-sm"
                                value={newMetric.category}
                                onChange={e => setNewMetric({ ...newMetric, category: e.target.value as any })}
                            >
                                <option value="impact_driver">Impact Driver (衝擊驅動因子)</option>
                                <option value="state_of_nature">State of Nature (自然狀態)</option>
                                <option value="ecosystem_service">Ecosystem Service (生態系服務)</option>
                                <option value="risk">Risk & Opportunity (風險與機會)</option>
                                <option value="response">Response (回應)</option>
                            </select>
                            <input
                                placeholder="指標名稱"
                                className="px-3 py-2 rounded border text-sm"
                                value={newMetric.name}
                                onChange={e => setNewMetric({ ...newMetric, name: e.target.value })}
                            />
                            <div className="flex gap-2">
                                <input
                                    placeholder="數值"
                                    className="px-3 py-2 rounded border text-sm flex-1"
                                    value={newMetric.value}
                                    onChange={e => setNewMetric({ ...newMetric, value: e.target.value })}
                                />
                                <input
                                    placeholder="單位"
                                    className="px-3 py-2 rounded border text-sm w-20"
                                    value={newMetric.unit}
                                    onChange={e => setNewMetric({ ...newMetric, unit: e.target.value })}
                                />
                            </div>
                            <input
                                placeholder="目標 (Target)"
                                className="px-3 py-2 rounded border text-sm"
                                value={newMetric.target}
                                onChange={e => setNewMetric({ ...newMetric, target: e.target.value })}
                            />
                            <input
                                placeholder="目標年"
                                type="number"
                                className="px-3 py-2 rounded border text-sm"
                                value={newMetric.targetYear}
                                onChange={e => setNewMetric({ ...newMetric, targetYear: parseInt(e.target.value) })}
                            />
                        </div>
                        <div className="flex gap-2 justify-end">
                            <button onClick={() => setShowAddMetric(false)} className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-200 rounded">取消</button>
                            <button onClick={handleAdd} className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700">新增</button>
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-900 mb-1">📘 參考標準</p>
                <p className="text-sm text-blue-700">
                    建議參考 TNFD 核心全球揭露指標附件 1，以及 SBTN (Science Based Targets Network) 方法學設定目標。
                </p>
            </div>
        </div>
    );
};

export default Step5_MetricsTargets;
