import React, { useState } from 'react';
import { useProfile, MaterialTopic } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { Lightbulb, Sparkles, Plus, X, RefreshCw } from 'lucide-react';



const Step2_Topics: React.FC = () => {
    const { data, addMaterialTopic, removeMaterialTopic, addUnknownItem } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [newTopicName, setNewTopicName] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);

    const agentContext = useAgents();

    const handleGenerateSuggestions = async () => {
        setIsGenerating(true);
        try {
            // Get industry code from SASB response if available, otherwise use name
            const industryCode = data.sasbResponse?.[0]?.classification.industry.code ||
                data.sasbIndustries[0] ||
                data.industry;

            const result = await agentContext.topicSuggester.suggestTopics(industryCode);

            // Flatten suggested topics
            const newTopics: MaterialTopic[] = [];

            result.sasbTopics.forEach(group => {
                group.topics.forEach(t => {
                    // Check if already exists
                    if (!data.materialTopics.find(existing => existing.topic === t.nameTW)) {
                        newTopics.push({
                            id: `sasb-${t.code}-${Date.now()}`,
                            topic: t.nameTW,
                            relevance: t.relevance as 'high' | 'medium' | 'low', // Cast or map if needed
                            source: 'ai',
                            description: `${t.name} (${group.dimension})`
                        });
                    }
                });
            });

            // Add new topics
            newTopics.forEach(t => addMaterialTopic(t));

            addAssistantMessage(
                `已為產業「${industryCode}」識別出的重大議題：\n${result.prioritization.map(p => `- **${p.topicCode}**: ${p.rationale}`).join('\n')}`,
                { stepId: state.currentStep, agentName: 'TopicSuggesterAgent' }
            );

        } catch (error) {
            console.error('Topic suggestion failed:', error);
            addAssistantMessage(
                `無法生成議題建議，請稍後再試。`,
                { stepId: state.currentStep }
            );
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAddCustomTopic = () => {
        if (!newTopicName.trim()) return;

        const newTopic: MaterialTopic = {
            id: `custom-${Date.now()}`,
            topic: newTopicName.trim(),
            relevance: 'medium',
            source: 'user',
        };
        addMaterialTopic(newTopic);
        setNewTopicName('');
        setShowAddForm(false);
    };

    const handleUnknown = () => {
        addUnknownItem({
            field: '重大議題識別',
            stepId: state.currentStep,
            stepName: '重大議題識別',
        });
        addAssistantMessage(
            `您標記了「重大議題識別」為不確定。\n\n**為什麼這很重要？**\n重大議題決定了您的永續報告應聚焦的領域。選錯議題可能導致：\n- 漏掉利害關係人關心的重點\n- 浪費資源在非重大事項\n\n建議先使用 AI 建議，再根據實際情況調整。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    const relevanceColor = (relevance: string) => {
        switch (relevance) {
            case 'high': return 'bg-red-100 text-red-700 border-red-200';
            case 'medium': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'low': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="step-2-topics space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">重大議題識別</h2>
                <p className="text-slate-600">
                    根據您的產業特性，識別對貴公司最重要的永續議題。這些議題將引導後續報告內容。
                </p>
            </div>

            {/* AI Generation */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="w-5 h-5 text-purple-600" />
                            <h3 className="font-semibold text-purple-900">AI 議題識別</h3>
                        </div>
                        <p className="text-sm text-purple-700">
                            AI 會根據 SASB 產業標準和國際最佳實踐，建議您應關注的重大議題。
                        </p>
                    </div>
                    <button
                        onClick={handleGenerateSuggestions}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-purple-200 text-purple-700 cursor-wait'
                                : 'bg-purple-600 text-white hover:bg-purple-700'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                識別中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 識別議題
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Topic List */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-800">已識別的重大議題</h3>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleUnknown}
                            className="text-xs text-slate-500 hover:text-blue-600"
                        >
                            我不確定
                        </button>
                        <button
                            onClick={() => setShowAddForm(true)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm hover:bg-slate-200"
                        >
                            <Plus className="w-4 h-4" />
                            新增議題
                        </button>
                    </div>
                </div>

                {data.materialTopics.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                        <Lightbulb className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                        <p>尚未識別任何議題</p>
                        <p className="text-sm">點擊「AI 識別議題」開始</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {data.materialTopics.map((topic) => (
                            <div
                                key={topic.id}
                                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-slate-800">{topic.topic}</span>
                                        <span className={`px-2 py-0.5 rounded-full text-xs border ${relevanceColor(topic.relevance)}`}>
                                            {topic.relevance === 'high' ? '高度重要' : topic.relevance === 'medium' ? '中度重要' : '低度重要'}
                                        </span>
                                        {topic.source === 'ai' && (
                                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-xs">
                                                AI 建議
                                            </span>
                                        )}
                                    </div>
                                    {topic.description && (
                                        <p className="text-sm text-slate-500 mt-1">{topic.description}</p>
                                    )}
                                </div>
                                <button
                                    onClick={() => removeMaterialTopic(topic.id)}
                                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Add Topic Form */}
                {showAddForm && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            新增自訂議題
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newTopicName}
                                onChange={(e) => setNewTopicName(e.target.value)}
                                placeholder="輸入議題名稱..."
                                className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                            />
                            <button
                                onClick={handleAddCustomTopic}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                            >
                                新增
                            </button>
                            <button
                                onClick={() => setShowAddForm(false)}
                                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm hover:bg-slate-300"
                            >
                                取消
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step2_Topics;
