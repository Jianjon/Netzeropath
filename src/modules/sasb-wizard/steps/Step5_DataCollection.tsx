import React from 'react';
import { useSASB, SASBMetric } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { Table, CheckCircle2, XCircle, AlertCircle, User } from 'lucide-react';

const Step5_DataCollection: React.FC = () => {
    const { data, updateMetric } = useSASB();
    const { state } = useModule();

    // Group metrics by topic for easier viewing
    const metricsByTopic = data.topics.reduce((acc, topic) => {
        const metrics = data.metrics.filter(m => m.topicId === topic.id);
        if (metrics.length > 0) {
            acc.push({ topic, metrics });
        }
        return acc;
    }, [] as { topic: typeof data.topics[0], metrics: typeof data.metrics }[]);

    const handleOwnerChange = (metricId: string, owner: string) => {
        updateMetric(metricId, { owner });
    };

    const handleQualityChange = (metricId: string, quality: 'high' | 'medium' | 'low') => {
        updateMetric(metricId, { dataQuality: quality });
    };

    return (
        <div className="step-5-data-collection space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">數據收集與品質盤點 (Data Collection)</h2>
                <p className="text-slate-600">
                    指派各指標的負責部門，並評估現有數據的可用性與品質。這將協助您識別數據缺口。
                </p>
            </div>

            {data.metrics.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-xl border-dashed border-2 border-slate-200">
                    <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">尚無指標。請先完成「揭露指標」步驟。</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {metricsByTopic.map(({ topic, metrics }) => (
                        <div key={topic.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                            <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
                                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                    <span className="text-xs font-mono bg-white border px-2 py-0.5 rounded">{topic.code}</span>
                                    {topic.name}
                                </h3>
                                <span className="text-xs text-slate-500">{metrics.length} 個指標</span>
                            </div>

                            <div className="divide-y divide-slate-100">
                                {metrics.map(metric => (
                                    <div key={metric.id} className="p-6 hover:bg-slate-50/50 transition-colors grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

                                        {/* Metric Info (Col 1-5) */}
                                        <div className="md:col-span-12 lg:col-span-5">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-xs font-mono text-blue-600 bg-blue-50 px-1.5 rounded">{metric.code}</span>
                                                <span className="text-xs font-bold text-slate-500 uppercase">{metric.category}</span>
                                            </div>
                                            <p className="font-medium text-slate-900 mb-1">{metric.description}</p>
                                            <p className="text-xs text-slate-500">單位: {metric.unit}</p>
                                        </div>

                                        {/* Actions (Col 6-12) */}
                                        <div className="md:col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">

                                            {/* Owner Selection */}
                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                                                    <User className="w-3 h-3" /> 負責部門
                                                </label>
                                                <select
                                                    className="w-full text-sm border-slate-200 rounded-lg focus:ring-blue-500"
                                                    value={metric.owner || ''}
                                                    onChange={(e) => handleOwnerChange(metric.id, e.target.value)}
                                                >
                                                    <option value="">未指派</option>
                                                    <option value="IT">IT 資訊部</option>
                                                    <option value="HR">HR 人資部</option>
                                                    <option value="Finance">財務部</option>
                                                    <option value="Ops">營運/廠務</option>
                                                    <option value="Legal">法務/稽核</option>
                                                    <option value="ESG">永續委員會</option>
                                                </select>
                                            </div>

                                            {/* Quality Rating */}
                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-slate-500">數據品質/可用性</label>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleQualityChange(metric.id, 'high')}
                                                        className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium border transition-all ${metric.dataQuality === 'high'
                                                                ? 'bg-green-50 border-green-200 text-green-700 ring-2 ring-green-500/20'
                                                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                            }`}
                                                    >
                                                        完整
                                                    </button>
                                                    <button
                                                        onClick={() => handleQualityChange(metric.id, 'medium')}
                                                        className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium border transition-all ${metric.dataQuality === 'medium'
                                                                ? 'bg-amber-50 border-amber-200 text-amber-700 ring-2 ring-amber-500/20'
                                                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                            }`}
                                                    >
                                                        部分
                                                    </button>
                                                    <button
                                                        onClick={() => handleQualityChange(metric.id, 'low')}
                                                        className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium border transition-all ${metric.dataQuality === 'low'
                                                                ? 'bg-red-50 border-red-200 text-red-700 ring-2 ring-red-500/20'
                                                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                            }`}
                                                    >
                                                        缺失
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Step5_DataCollection;
