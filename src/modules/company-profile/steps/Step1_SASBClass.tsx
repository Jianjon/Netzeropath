import React, { useState, useEffect, useCallback } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { Factory, Sparkles, Check, Info, ChevronDown, ChevronUp, AlertCircle, RefreshCw } from 'lucide-react';
import { SASB_TAXONOMY, getIndustryByName } from '../../../data/sasb_definitions';
import SubClassificationPanel from '../components/SubClassificationPanel';

const Step1_SASBClass: React.FC = () => {
    const { data, updateField } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const agentContext = useAgents();

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showFullMenu, setShowFullMenu] = useState(false);
    const [hoveredIndustry, setHoveredIndustry] = useState<string | null>(null);

    // AI Analysis Logic
    const triggerAnalysis = useCallback(async () => {
        setIsAnalyzing(true);
        try {
            // Combine description + uploaded docs summary for analysis context
            const combinedContext = `
                Company Description: ${data.description}
                Uploaded Docs: ${data.uploadedDocuments.map(d => d.name + ': ' + d.extractedInfo).join('; ')}
                Website: ${data.websiteUrl}
            `;

            addAssistantMessage("正在分析您的公司資料與上傳文件，以匹配最佳的 SASB 產業分類...", { stepId: state.currentStep });

            const result = await agentContext.sasbClassifier.classify({
                name: data.companyName,
                industryDescription: combinedContext,
                products: [data.description],
            });

            updateField('sasbResponse', result);

            // Auto-select the top result if confidence is high
            if (result.length > 0 && result[0].confidence.score > 70) {
                const top = result[0];
                updateField('sasbSectors', [top.classification.sector.nameTW]);
                updateField('sasbIndustries', [top.classification.industry.nameTW]);

                addAssistantMessage(
                    `分析完成！根據您的資料，最符合的產業似乎是 **${top.classification.industry.nameTW}**。請確認以下分類是否正確，或展開完整選單進行調整。`,
                    { stepId: state.currentStep, agentName: 'SASBClassifier' }
                );
            } else if (result.length > 0) {
                addAssistantMessage(
                    `分析完成。我們找到了幾個可能的產業分類，請您從下方建議中選擇最合適的一項，或手動選擇。`,
                    { stepId: state.currentStep, agentName: 'SASBClassifier' }
                );
            } else {
                addAssistantMessage(
                    `AI 無法判定適合的產業分類。請嘗試補充電腦文件或詳細描述，並重新分析。`,
                    { stepId: state.currentStep, agentName: 'SASBClassifier', isEducational: true }
                );
            }

        } catch (error) {
            console.error("AI Analysis Failed", error);
            addAssistantMessage("抱歉，AI 自動分析暫時無法使用，請手動選擇分類。", { stepId: state.currentStep, isEducational: true });
        } finally {
            setIsAnalyzing(false);
        }
    }, [data, agentContext, state.currentStep, addAssistantMessage, updateField]);

    // Auto-Run AI Analysis on Mount if no results yet
    useEffect(() => {
        if ((!data.sasbResponse || data.sasbResponse.length === 0) && data.companyName) {
            triggerAnalysis();
        }
    }, [data.companyName, triggerAnalysis]);

    const handleToggleIndustry = (sector: string, industry: string) => {
        let newSectors = [...data.sasbSectors];
        let newIndustries = [...data.sasbIndustries];

        if (newIndustries.includes(industry)) {
            newIndustries = newIndustries.filter(i => i !== industry);
        } else {
            newIndustries.push(industry);
            if (!newSectors.includes(sector)) {
                newSectors.push(sector);
            }
        }
        updateField('sasbSectors', newSectors);
        updateField('sasbIndustries', newIndustries);
    };

    // Helper: Get definition for right panel
    const activeIndustryName = hoveredIndustry || (data.sasbIndustries.length > 0 ? data.sasbIndustries[data.sasbIndustries.length - 1] : null);
    const activeIndustryDef = activeIndustryName ? getIndustryByName(activeIndustryName) : null;

    if (isAnalyzing) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500 min-h-[400px]">
                <Sparkles className="w-12 h-12 text-indigo-600 animate-bounce mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">AI 正在深入分析資料...</h3>
                <p>正在閱讀您的上傳文件與與業務描述，以為您精準匹配 77 項 SASB 產業分類。</p>
            </div>
        );
    }

    return (
        <div className="step-1-sasb-class space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">確認產業分類結果</h2>
                <p className="text-slate-600">
                    AI 根據您的資料推薦了以下分類。準確的分類將決定後續的碳盤查邊界與重大議題，請務必確認。
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-8 space-y-6">

                    {/* AI Suggestions Section */}
                    {data.sasbResponse && data.sasbResponse.length > 0 ? (
                        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                            <div className="flex items-center gap-2 mb-4 text-indigo-900">
                                <Sparkles className="w-5 h-5 fill-indigo-200" />
                                <h3 className="font-bold">AI 推薦結果</h3>
                            </div>
                            <div className="grid gap-3">
                                {data.sasbResponse.slice(0, 3).map((rec, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => handleToggleIndustry(rec.classification.sector.nameTW, rec.classification.industry.nameTW)}
                                        className={`
                                            group flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all
                                            ${data.sasbIndustries.includes(rec.classification.industry.nameTW)
                                                ? 'bg-white border-indigo-600 shadow-md transform scale-[1.01]'
                                                : 'bg-white/60 border-transparent hover:border-indigo-300'
                                            }
                                        `}
                                    >
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                                                    {rec.classification.sector.nameTW}
                                                </span>
                                                <span className="text-xs text-slate-500 font-mono">信心指數 {rec.confidence.score}%</span>
                                            </div>
                                            <div className="font-bold text-slate-800 text-lg">
                                                {rec.classification.industry.nameTW}
                                            </div>
                                            <div className="text-sm text-slate-500">
                                                {rec.classification.industry.nameEN || rec.classification.industry.name}
                                            </div>
                                        </div>
                                        <div className={`
                                            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                                            ${data.sasbIndustries.includes(rec.classification.industry.nameTW)
                                                ? 'bg-indigo-600 border-indigo-600 text-white'
                                                : 'border-slate-300 group-hover:border-indigo-400'
                                            }
                                        `}>
                                            {data.sasbIndustries.includes(rec.classification.industry.nameTW) && <Check className="w-4 h-4" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
                            <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                            <h3 className="font-bold text-slate-700 mb-1">尚無 AI 推薦結果</h3>
                            <p className="text-slate-500 text-sm mb-4">
                                AI 無法根據目前提供的資料判斷產業分類。請嘗試補充電腦文件、詳細描述，或直接從下方選單手動選擇。
                            </p>
                            <div className="flex gap-3 justify-center">
                                <button
                                    onClick={triggerAnalysis}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-sm flex items-center gap-2"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    重新分析
                                </button>
                                <button
                                    onClick={() => setShowFullMenu(true)}
                                    className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 text-sm font-medium shadow-sm"
                                >
                                    開啟完整選單
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Manual Selection Toggle */}
                    <div className="border-t border-slate-200 pt-6">
                        <button
                            onClick={() => setShowFullMenu(!showFullMenu)}
                            className="flex items-center gap-2 text-slate-600 font-medium hover:text-slate-900 transition-colors"
                        >
                            {showFullMenu ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            {showFullMenu ? '收起完整選單' : '查看所有 11 部門與 77 行業 (手動選擇)'}
                        </button>
                    </div>

                    {/* Full Taxonomy Grid (Conditional) */}
                    {showFullMenu && (
                        <div className="animate-fade-in space-y-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
                            {SASB_TAXONOMY.map(sector => (
                                <div key={sector.nameTW}>
                                    <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                                        <Factory className="w-4 h-4 text-slate-400" />
                                        {sector.nameTW}
                                    </h4>
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                                        {sector.industries.map(ind => (
                                            <button
                                                key={ind.nameTW}
                                                onClick={() => handleToggleIndustry(sector.nameTW, ind.nameTW)}
                                                onMouseEnter={() => setHoveredIndustry(ind.nameTW)}
                                                onMouseLeave={() => setHoveredIndustry(null)}
                                                className={`
                                                   p-2 text-left text-xs rounded border transition-all flex items-start
                                                   ${data.sasbIndustries.includes(ind.nameTW)
                                                        ? 'bg-white border-indigo-600 text-indigo-700 font-bold shadow-sm'
                                                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                                                    }
                                               `}
                                            >
                                                <div className={`mt-0.5 w-1.5 h-1.5 rounded-full mr-2 flex-shrink-0 ${data.sasbIndustries.includes(ind.nameTW) ? 'bg-indigo-600' : 'bg-slate-300'}`} />
                                                <span>{ind.nameTW}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}


                    {/* Sub-Classification Panel (AI-generated for all selected industries) */}
                    {data.sasbIndustries.length > 0 && (
                        <div className="space-y-4">
                            {data.sasbIndustries.map(industryName => {
                                const industry = getIndustryByName(industryName);
                                if (!industry) return null;
                                return (
                                    <SubClassificationPanel
                                        key={industry.code}
                                        industryCode={industry.code}
                                        industryNameTW={industry.nameTW}
                                    />
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Right Column: Definition Panel */}
                <div className="lg:col-span-4">
                    <div className="sticky top-24">
                        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm min-h-[400px]">
                            <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">
                                <Info className="w-4 h-4 text-indigo-500" />
                                產業定義與範疇
                            </h4>

                            {activeIndustryDef ? (
                                <div className="space-y-4 animate-fade-in">
                                    <div>
                                        <div className="text-xs font-bold text-indigo-600 mb-1">{activeIndustryDef.code}</div>
                                        <h5 className="font-bold text-xl text-slate-900 leading-tight mb-1">{activeIndustryDef.nameTW}</h5>
                                        <p className="text-sm text-slate-500 font-mono">{activeIndustryDef.nameEN}</p>
                                    </div>
                                    {/* Main Description */}
                                    <div className="p-4 bg-slate-50 rounded-lg text-sm text-slate-700 leading-relaxed border border-slate-100">
                                        {activeIndustryDef.description}
                                    </div>

                                    {/* English Description (for reference) */}
                                    {activeIndustryDef.descriptionEN && (
                                        <div className="p-3 bg-slate-100/50 rounded-lg text-xs text-slate-500 leading-relaxed italic border border-slate-100">
                                            <span className="font-semibold not-italic text-slate-600">EN: </span>
                                            {activeIndustryDef.descriptionEN}
                                        </div>
                                    )}

                                    {/* Disclosure Topics Preview */}
                                    {activeIndustryDef.disclosureTopicsPreview && activeIndustryDef.disclosureTopicsPreview.length > 0 && (
                                        <div className="space-y-2">
                                            <h6 className="text-xs font-bold text-slate-600 flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                                                關鍵揭露議題預覽 (M1 詳細分析)
                                            </h6>
                                            <div className="flex flex-wrap gap-1.5">
                                                {activeIndustryDef.disclosureTopicsPreview.map((topic, idx) => (
                                                    <span key={idx} className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded border border-indigo-100">
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Education Note */}
                                    <div className="flex items-start gap-2 text-xs text-amber-600 bg-amber-50 p-3 rounded border border-amber-100">
                                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-medium mb-1">選擇提示</p>
                                            <p>確認您的公司主要營收來源符合此定義。選定的產業將決定後續在 SASB Standards (M1) 模組需要揭露的具體指標與數據。</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-[300px] text-slate-400 text-center text-sm p-4">
                                    <Info className="w-10 h-10 mb-3 opacity-20" />
                                    <p>請點擊左側的 AI 推薦結果，<br />或查看完整選單以閱讀產業詳細定義。</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step1_SASBClass;
