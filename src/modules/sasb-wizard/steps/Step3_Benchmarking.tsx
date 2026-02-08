import React, { useState, useEffect } from 'react';
import { useSASB } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Users, TrendingUp, AlertTriangle } from 'lucide-react';

const Step3_Benchmarking: React.FC = () => {
    const { data, setBenchmarks: setContextBenchmarks } = useSASB(); // Rename to avoid clash if needed, but here we can just use it.
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { industryBenchmark } = useAgents();
    const [benchmarks, setBenchmarks] = useState<any[]>([]); // Local state for chart
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const loadBenchmarks = async () => {
            // If we already have benchmarks in context (and they match current topics?), use them.
            if (data.benchmarks.length > 0) {
                setBenchmarks(data.benchmarks.map(b => ({
                    name: b.metricCode,
                    topicName: b.metricNameTW || b.metricName,
                    industryAvg: b.statistics?.mean || 0,
                    leaderScore: b.statistics?.p75 || 0,
                    unit: b.unit
                })));
                return;
            }

            if (!data.industryInfo) return;

            const materialTopics = data.topics.filter(t => t.isMaterial);
            if (materialTopics.length === 0) return;

            setIsLoading(true);
            try {
                // Heuristic: map topic codes to potential metric codes or just fetch by industry
                const metricCodes = materialTopics.slice(0, 5).map(t => t.code); // Limit to top 5 to save tokens

                const results = await industryBenchmark.getBenchmarks(
                    data.industryInfo.code,
                    metricCodes
                );

                setContextBenchmarks(results);

                // Update local chart state
                setBenchmarks(formatBenchmarksForChart(results));

                addAssistantMessage(
                    `已為您拉取「${data.industryInfo?.industry}」產業的同業標竿數據。\n\n分析顯示，同業在「${results[0]?.metricNameTW || '相關議題'}」的揭露品質較高，建議優先關注。`,
                    { stepId: 3, agentName: 'IndustryBenchmarkAgent' }
                );
            } catch (error) {
                console.error('Failed to load benchmarks', error);
                addAssistantMessage('無法載入同業數據，請稍後再試。', { stepId: 3 });
            } finally {
                setIsLoading(false);
            }
        };

        loadBenchmarks();
    }, [data.industryInfo, data.topics.length]); // Dependencies

    // Helper to format for Recharts
    const formatBenchmarksForChart = (benchmarks: any[]) => {
        return benchmarks.map(b => ({
            name: b.metricCode,
            topicName: b.metricNameTW || b.metricName,
            industryAvg: b.statistics.mean,
            leaderScore: b.statistics.p75,
            unit: b.unit
        }));
    };

    return (
        <div className="step-3-benchmarking space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">同業對標 (Peer Benchmarking)</h2>
                <p className="text-slate-600">
                    檢視同產業在重大議題上的揭露狀況與績效表現，以設定具競爭力的揭露策略。
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Stats Card */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5 text-blue-600" />
                        產業揭露概況
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                            <span className="text-slate-600">對標企業數量</span>
                            <span className="font-bold text-slate-900">142 家</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                            <span className="text-slate-600">產業平均揭露率</span>
                            <span className="font-bold text-slate-900">68%</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                            <span className="text-slate-600">領先者揭露率</span>
                            <span className="font-bold text-emerald-600">92%</span>
                        </div>
                    </div>
                </div>

                {/* Insight Card */}
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                    <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        AI 洞察
                    </h3>
                    <p className="text-blue-800 text-sm leading-relaxed mb-4">
                        根據分析，貴產業在「氣候變遷 (Target 130a)」與「資安隱私 (Target 230a)」的揭露成熟度最高。建議您優先完善這兩項指標的數據收集，以符合投資人期待。
                    </p>
                    <div className="flex items-start gap-2 text-xs text-blue-700 bg-white/50 p-3 rounded-lg">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        注意：歐盟 CBAM 生效後，供應鏈碳排放數據將成為這兩年的關注重點。
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
                <h3 className="text-lg font-bold text-slate-800 mb-6">重大議題績效分佈</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={benchmarks} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} />
                        <YAxis dataKey="name" type="category" width={80} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="industryAvg" name="產業平均" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={20} />
                        <Bar dataKey="leaderScore" name="領先者" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Step3_Benchmarking;
