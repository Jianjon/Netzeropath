import React, { useState } from 'react';
import { useTCFD, ClimateRisk } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { IdentifierRiskResult } from '../../../agents/m3/RiskIdentifierAgent';
import { Sparkles, RefreshCw, Plus, X, CheckCircle } from 'lucide-react';

const TRANSITION_CATEGORIES = [
    { id: 'policy', name: '政策與法規', icon: '📜' },
    { id: 'market', name: '市場', icon: '📈' },
    { id: 'technology', name: '技術', icon: '⚙️' },
    { id: 'reputation', name: '聲譽', icon: '🎯' },
];

const PHYSICAL_CATEGORIES = [
    { id: 'acute', name: '急性風險', icon: '🌪️', description: '極端天氣事件' },
    { id: 'chronic', name: '慢性風險', icon: '🌡️', description: '長期氣候變化' },
];

const Step2_RiskIdentify: React.FC = () => {
    const { data, addRisk, removeRisk } = useTCFD();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { riskIdentifier, industryBenchmark } = useAgents();

    const [isGenerating, setIsGenerating] = useState(false);
    const [activeTab, setActiveTab] = useState<'transition' | 'physical' | 'opportunity'>('transition');
    const [candidateRisks, setCandidateRisks] = useState<IdentifierRiskResult[]>([]);

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        try {
            const industry = data.importedProfile.industry || 'Manufacturing';

            // 1. Prepare Context (Agent Chain)
            // Get SASB Topics (already in M0 context ideally, or purely from profile)
            const sasbTopics = data.importedProfile.materialTopics?.map(t => t.topic) || [];

            // Get Industry Benchmarks (Call M1 Agent)
            // Ideally we'd have a specific code, but using name for now
            let benchmarksStr = '';
            try {
                const benchmarks = await industryBenchmark.getBenchmarks(industry);
                benchmarksStr = benchmarks.map(b =>
                    `- ${b.metricName} (${b.unit}): Avg ${b.statistics.mean}, Trend ${b.trend.direction}`
                ).join('\n');
            } catch (e) {
                console.warn('Failed to fetch benchmarks', e);
            }

            // 2. Call Risk Agent with Injected Context
            const result = await riskIdentifier.identifyRisks({
                industry: industry,
                operations: ['Production', 'Logistics'], // Mock, theoretically from M0
                location: data.importedProfile.region?.[0] || 'Taiwan',
                sasbTopics: sasbTopics,
                benchmarks: benchmarksStr
            });

            setCandidateRisks(result.risks);

            addAssistantMessage(
                `識別完成！\n\n我已參考了 **SASB ${sasbTopics.length} 項重大主題** 與 **${benchmarksStr ? '產業標竿數據' : '產業通用標準'}**，為您識別出 ${result.risks.length} 個潛在氣候風險。\n\n請在上方「AI 建議候選清單」中檢視，並將適用項目加入您的風險庫。`,
                { stepId: state.currentStep, agentName: 'RiskIdentifierAgent' }
            );
        } catch (error) {
            console.error(error);
            addAssistantMessage('風險識別發生錯誤，請稍後再試。', { stepId: state.currentStep });
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAcceptRisk = (candidate: IdentifierRiskResult) => {
        const newRisk: ClimateRisk = {
            id: `risk-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            type: candidate.type,
            category: candidate.category,
            name: candidate.name,
            description: candidate.description,
            likelihood: candidate.likelihood,
            impact: candidate.impact,
            timeHorizon: candidate.timeHorizon,
            source: 'ai',
            userVerified: true,
            reasoning: 'AI_SUGGEST_ACCEPTED'
        };
        addRisk(newRisk);
        setCandidateRisks(prev => prev.filter(r => r.name !== candidate.name)); // Remove from candidates
    };

    const getRisksByCategory = (type: 'transition' | 'physical', category: string) => {
        const risks = type === 'transition' ? data.transitionRisks : data.physicalRisks;
        return risks.filter(r => r.category === category);
    };

    return (
        <div className="step-2-risk-identify space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">風險與機會識別 (Risk & Opportunity)</h2>
                <p className="text-slate-600">
                    請依據 AI 建議的候選清單，選取並確認對貴公司有實質影響的氣候風險。所有選擇將留存稽核紀錄。
                </p>
            </div>

            {/* AI Generation Section */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-5 h-5 text-purple-600" />
                            <h3 className="font-semibold text-purple-900">AI 智慧識別</h3>
                        </div>
                        <p className="text-sm text-purple-700">
                            AI 將分析產業標竿與地理資訊，提供潛在風險清單供您篩選。
                        </p>
                    </div>
                    <button
                        onClick={handleAIGenerate}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors
                            ${isGenerating
                                ? 'bg-purple-200 text-purple-700 cursor-wait'
                                : 'bg-purple-600 text-white hover:bg-purple-700'
                            }
                        `}
                    >
                        {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        {isGenerating ? '識別分析中...' : '啟動識別程序'}
                    </button>
                </div>

                {/* Candidate List (New Traceability Feature) */}
                {candidateRisks.length > 0 && (
                    <div className="bg-white/80 rounded-lg p-4 border border-purple-100">
                        <h4 className="text-sm font-bold text-purple-800 mb-3 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" />
                            AI 建議候選清單 (待確認: {candidateRisks.length})
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {candidateRisks.map((risk, idx) => (
                                <div key={idx} className="bg-white border border-purple-100 p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow relative group">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`text-xs px-1.5 py-0.5 rounded ${risk.type === 'transition' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                                                    {risk.type === 'transition' ? '轉型' : '實體'}
                                                </span>
                                                <span className="text-sm font-bold text-slate-800">{risk.name}</span>
                                            </div>
                                            <p className="text-xs text-slate-600 line-clamp-2">{risk.description}</p>
                                        </div>
                                        <button
                                            onClick={() => handleAcceptRisk(risk)}
                                            className="p-1.5 bg-purple-50 text-purple-600 rounded-md hover:bg-purple-100 flex items-center gap-1 text-xs font-bold"
                                        >
                                            <Plus className="w-3 h-3" /> 加入
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Confirmed Risks (Main UI) */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 border-l-4 border-slate-800 pl-3">已確認風險庫 (Verified Risks)</h3>

                {/* Tabs */}
                <div className="flex border-b border-slate-200">
                    <button
                        onClick={() => setActiveTab('transition')}
                        className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${activeTab === 'transition'
                            ? 'border-orange-500 text-orange-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        轉型風險 ({data.transitionRisks.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('physical')}
                        className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${activeTab === 'physical'
                            ? 'border-red-500 text-red-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        實體風險 ({data.physicalRisks.length})
                    </button>
                </div>

                {/* Risk Content */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 min-h-[300px]">
                    {activeTab === 'transition' && (
                        <div className="space-y-6">
                            {TRANSITION_CATEGORIES.map(cat => (
                                <div key={cat.id}>
                                    <h4 className="font-medium text-slate-700 mb-2 flex items-center gap-2 text-sm bg-slate-50 p-2 rounded">
                                        {cat.icon} {cat.name}
                                    </h4>
                                    <div className="space-y-2">
                                        {getRisksByCategory('transition', cat.id).map(risk => (
                                            <div key={risk.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-orange-300 transition-colors">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-bold text-slate-800">{risk.name}</p>
                                                        {risk.userVerified && <span className="text-[10px] bg-green-100 text-green-700 px-1 rounded flex items-center"><CheckCircle className="w-3 h-3 mr-0.5" /> 已驗證</span>}
                                                    </div>
                                                    <p className="text-sm text-slate-600 mt-1">{risk.description}</p>
                                                </div>
                                                <button onClick={() => removeRisk(risk.id)} className="text-slate-400 hover:text-red-500 p-1">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'physical' && (
                        <div className="space-y-6">
                            {PHYSICAL_CATEGORIES.map(cat => (
                                <div key={cat.id}>
                                    <h4 className="font-medium text-slate-700 mb-2 flex items-center gap-2 text-sm bg-slate-50 p-2 rounded">
                                        {cat.icon} {cat.name}
                                    </h4>
                                    <div className="space-y-2">
                                        {getRisksByCategory('physical', cat.id).map(risk => (
                                            <div key={risk.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-red-300 transition-colors">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-bold text-slate-800">{risk.name}</p>
                                                        {risk.userVerified && <span className="text-[10px] bg-green-100 text-green-700 px-1 rounded flex items-center"><CheckCircle className="w-3 h-3 mr-0.5" /> 已驗證</span>}
                                                    </div>
                                                    <p className="text-sm text-slate-600 mt-1">{risk.description}</p>
                                                </div>
                                                <button onClick={() => removeRisk(risk.id)} className="text-slate-400 hover:text-red-500 p-1">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Step2_RiskIdentify;


