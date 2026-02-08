import React, { useState } from 'react';
import { useSASB, SASBTopic } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { List, CheckSquare, Sparkles, RefreshCw, Info, Plus, X, CheckCircle } from 'lucide-react';

const Step2_Topics: React.FC = () => {
    const { data, addTopic, updateTopic, removeTopic } = useSASB();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { topicIdentifier } = useAgents();

    // Candidate State
    const [isGenerating, setIsGenerating] = useState(false);
    const [candidateTopics, setCandidateTopics] = useState<SASBTopic[]>([]);

    const handleAILoad = async () => {
        setIsGenerating(true);
        try {
            // Get data from context/input
            const industryCode = data.industryInfo?.code || 'TC-SI';

            // In the future, we can inject more context here (e.g. from M0) to refine suggestions
            const result = await topicIdentifier.suggestTopics(industryCode); // Note: Agent method is suggestTopics, not identifyTopics (checked file)

            // Map Agent response to SASBTopic structure
            const newCandidates: SASBTopic[] = result.sasbTopics.flatMap((dim, dimIdx) =>
                dim.topics.map((t, index) => ({
                    id: `topic-candidate-${dimIdx}-${index}`,
                    code: t.code,
                    name: t.nameTW || t.name,
                    description: t.relevance || `${t.name} (Recommended by AI)`,
                    isMaterial: true, // Default to true for candidates
                    priority: 'high',
                    source: 'ai_suggest_accepted',
                    userVerified: true, // Will be verified upon addition
                    reasoning: 'AI_SUGGEST_ACCEPTED'
                }))
            );

            setCandidateTopics(newCandidates);

            addAssistantMessage(
                `已為您識別出 **${newCandidates.length}** 項 SASB 重大議題候選項目。\n\n請檢視「AI 建議候選清單」，將適用的議題加入您的正式報告中。`,
                { stepId: state.currentStep, agentName: 'TopicSuggesterAgent' }
            );
        } catch (error) {
            console.error('Agent Error:', error);
            addAssistantMessage(
                `抱歉，議題載入失敗。請稍後再試。`,
                { stepId: state.currentStep, agentName: 'System' }
            );
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAddCandidate = (topic: SASBTopic) => {
        const newTopic = {
            ...topic,
            id: `topic-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            userVerified: true,
            reasoning: 'AI_SUGGEST_ACCEPTED'
        };
        addTopic(newTopic);
        setCandidateTopics(prev => prev.filter(t => t.code !== topic.code));
    };

    return (
        <div className="step-2-topics space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">重大議題清單 (Material Topics)</h2>
                <p className="text-slate-600">
                    根據 SASB 產業標準，識別並確認對貴公司具重大性的永續議題。
                </p>
            </div>

            {/* AI Generator Section */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-indigo-600" />
                        <div>
                            <h3 className="font-semibold text-indigo-900">AI 議題識別</h3>
                            <p className="text-sm text-indigo-700">根據產業分類，自動建議 SASB 標準重大議題。</p>
                        </div>
                    </div>
                    <button
                        onClick={handleAILoad}
                        disabled={isGenerating}
                        className={`
                            inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white transition-colors
                            ${isGenerating ? 'bg-indigo-300 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'}
                        `}
                    >
                        {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        {isGenerating ? '識別中...' : '啟動識別'}
                    </button>
                </div>

                {/* Candidate List */}
                {candidateTopics.length > 0 && (
                    <div className="bg-white/80 rounded-lg p-4 border border-indigo-200 animate-in fade-in slide-in-from-top-2">
                        <h4 className="text-sm font-bold text-indigo-800 mb-3 flex items-center gap-2">
                            <List className="w-4 h-4" />
                            AI 建議候選清單 (待確認: {candidateTopics.length})
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                            {candidateTopics.map((topic, idx) => (
                                <div key={idx} className="bg-white border border-indigo-100 p-3 rounded-lg shadow-sm flex items-center justify-between group hover:border-indigo-300 transition-colors">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-mono bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-100">
                                                {topic.code}
                                            </span>
                                            <span className="font-bold text-slate-800">{topic.name}</span>
                                        </div>
                                        <p className="text-xs text-slate-600">{topic.description}</p>
                                    </div>
                                    <button
                                        onClick={() => handleAddCandidate(topic)}
                                        className="ml-4 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 flex items-center gap-1 text-sm font-bold transition-colors"
                                    >
                                        <Plus className="w-4 h-4" /> 加入
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Confirmed Topics List */}
            <div>
                <h3 className="text-lg font-bold text-slate-800 border-l-4 border-slate-800 pl-3 mb-4">
                    已確認重大議題 ({data.topics.length})
                </h3>

                {data.topics.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                        <List className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-slate-500">尚未確認任何議題。請使用上方 AI 工具識別或手動新增。</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {data.topics.map((topic) => (
                            <div
                                key={topic.id}
                                className={`
                                    p-4 rounded-xl border border-slate-200 bg-white transition-all hover:shadow-md
                                `}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                                    {topic.code}
                                                </span>
                                                <h3 className="font-bold text-slate-800 text-lg">
                                                    {topic.name}
                                                </h3>
                                            </div>
                                            {topic.userVerified && (
                                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                    <CheckCircle className="w-3 h-3" /> 已驗證
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-slate-600 text-sm mb-3">
                                            {topic.description}
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <div className={`
                                                    w-5 h-5 rounded border flex items-center justify-center transition-colors
                                                    ${topic.isMaterial ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300'}
                                                `}>
                                                    {topic.isMaterial && <CheckSquare className="w-3.5 h-3.5" />}
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={topic.isMaterial}
                                                    onChange={() => updateTopic(topic.id, { isMaterial: !topic.isMaterial })}
                                                />
                                                <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                                                    標記為重大 (Material)
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeTopic(topic.id)}
                                        className="text-slate-400 hover:text-red-500 p-2 transition-colors"
                                        title="移除議題"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step2_Topics;
