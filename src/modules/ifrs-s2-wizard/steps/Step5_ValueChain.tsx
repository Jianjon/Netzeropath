import React, { useState } from 'react';
import { useS2, ValueChainItem } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { GitBranch, Sparkles, RefreshCw, Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

const Step5_ValueChain: React.FC = () => {
    const { data, addValueChainItem, removeValueChainItem, addUnknownItem } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [activeTab, setActiveTab] = useState<'upstream' | 'downstream'>('upstream');

    const { scope3Analyzer } = useAgents();

    const handleAIGenerate = async () => {
        setIsGenerating(true);
        addAssistantMessage(
            `正在啟動 **IFRS S2 範疇三分析專家**... \n` +
            `分析 ${data.importedTCFD.industry || '企業'} 價值鏈排放熱點與財務關聯。`,
            { stepId: state.currentStep }
        );

        try {
            const industry = data.importedTCFD.industry || '製造業';
            // Simple inference for context
            const products = data.importedTCFD.opportunities.length > 0 ?
                data.importedTCFD.opportunities.map(o => o.name) : ['一般產品'];

            const result = await scope3Analyzer.analyzeScope3({
                industry: industry,
                businessModel: 'B2B/B2C', // Default assumption
                supplyChain: [], // Agent will infer from industry
                products: products
            });

            // Clear existing auto-generated items if needed, but here we append or just add
            // Map engagement priorities to Value Chain Items
            const newItems: ValueChainItem[] = result.engagementPriorities.map((item, index) => {
                // Determine Upstream vs Downstream based on categories
                // Upstream: 1-8, Downstream: 9-15
                const isUpstream = item.category.some(c => c <= 8);
                const type = isUpstream ? 'upstream' : 'downstream';

                // Infer relationship
                let relationship: 'supplier' | 'customer' | 'logistics' = 'supplier';
                if (type === 'downstream') relationship = 'customer';
                if (item.stakeholder.includes('Logistics') || item.stakeholder.includes('Transport')) relationship = 'logistics';

                return {
                    id: `vc-${Date.now()}-${index}`,
                    type: type,
                    entityName: item.stakeholder,
                    relationship: relationship,
                    climateImpact: `涉及範疇三類別: ${item.category.join(', ')}。排放熱點需關注。`,
                    financialRelevance: 'medium', // Default, could prompt agent for this too
                    mitigationAction: item.actionItems[0] || '加強議合與數據盤查'
                };
            });

            newItems.forEach(s => addValueChainItem(s));

            addAssistantMessage(
                `已完成價值鏈分析！\n\n` +
                `**識別熱點**：${result.hotspots.length > 0 ? result.hotspots[0].description : '多個範疇三類別'}。\n` +
                `**建議議合對象**：共 ${newItems.length} 個關鍵利害關係人（${newItems.filter(i => i.type === 'upstream').length} 上游 / ${newItems.filter(i => i.type === 'downstream').length} 下游）。`,
                { stepId: state.currentStep, agentName: 'Scope3AnalyzerAgent' }
            );

        } catch (error) {
            console.error(error);
            addAssistantMessage("價值鏈分析發生錯誤，請稍後再試。", { stepId: state.currentStep });
        } finally {
            setIsGenerating(false);
        }
    };

    const upstreamItems = data.valueChainItems.filter(v => v.type === 'upstream');
    const downstreamItems = data.valueChainItems.filter(v => v.type === 'downstream');
    const currentItems = activeTab === 'upstream' ? upstreamItems : downstreamItems;

    return (
        <div className="step-5-value-chain space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">價值鏈分析</h2>
                <p className="text-slate-600">
                    評估上下游價值鏈的氣候相關影響與財務相關性。
                </p>
            </div>

            {/* AI Generate */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <GitBranch className="w-5 h-5 text-purple-600" />
                            <h3 className="font-semibold text-purple-900">AI 價值鏈分析</h3>
                        </div>
                        <p className="text-sm text-purple-700">
                            自動分析供應鏈與客戶端的氣候相關風險與機會。
                        </p>
                    </div>
                    <button
                        onClick={handleAIGenerate}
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
                                分析中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 分析
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-200">
                <button
                    onClick={() => setActiveTab('upstream')}
                    className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${activeTab === 'upstream'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <ArrowUp className="w-4 h-4" />
                        上游 ({upstreamItems.length})
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab('downstream')}
                    className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${activeTab === 'downstream'
                        ? 'border-green-500 text-green-600'
                        : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <ArrowDown className="w-4 h-4" />
                        下游 ({downstreamItems.length})
                    </div>
                </button>
            </div>

            {/* List */}
            <div className="bg-white rounded-xl border border-slate-200">
                {currentItems.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                        {currentItems.map((item) => (
                            <div key={item.id} className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-slate-800">{item.entityName}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded ${item.financialRelevance === 'high'
                                                ? 'bg-red-100 text-red-700'
                                                : item.financialRelevance === 'medium'
                                                    ? 'bg-amber-100 text-amber-700'
                                                    : 'bg-green-100 text-green-700'
                                                }`}>
                                                {item.financialRelevance === 'high' ? '高' : item.financialRelevance === 'medium' ? '中' : '低'}相關性
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-600 mt-1">{item.climateImpact}</p>
                                    </div>
                                    <button
                                        onClick={() => removeValueChainItem(item.id)}
                                        className="p-1 text-slate-400 hover:text-red-500"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="p-2 bg-blue-50 rounded text-sm text-blue-700">
                                    <span className="font-medium">應對措施：</span> {item.mitigationAction}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-8 text-center text-slate-500">
                        <GitBranch className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                        <p>尚無{activeTab === 'upstream' ? '上游' : '下游'}分析</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step5_ValueChain;
