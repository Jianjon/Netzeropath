import React, { useState } from 'react';
import { useTCFD, ScenarioResult } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { Thermometer, Sparkles, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';

const Step4_Scenario: React.FC = () => {
    const { data, setScenarioResult, addUnknownItem } = useTCFD();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedScenario, setSelectedScenario] = useState<'lowCarbon' | 'highCarbon'>('lowCarbon');

    const allRisks = [...data.transitionRisks, ...data.physicalRisks];
    const highPriorityRisks = allRisks.filter(
        r => r.likelihood >= data.riskThreshold.likelihood && r.impact >= data.riskThreshold.impact
    );

    const handleGenerateScenario = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const profile = data.importedProfile;

        const lowCarbonResult: ScenarioResult = {
            scenarioName: '1.5°C 低碳轉型路徑',
            temperature: '1.5°C',
            businessImpact: `在積極減碳路徑下，${profile.industry || '製造業'}將面臨嚴格的碳定價政策（預估碳價達 150 USD/tCO2e）。需加速投資低碳技術，但可受惠於綠色融資優惠。`,
            financialImplication: `預估 2030 年前需投入額外資本支出約營收的 3-5% 用於低碳轉型。長期可降低營運成本並獲得綠色溢價。`,
            strategicResponse: `(1) 設定 SBTi 減碳目標 (2) 投資再生能源 (3) 開發低碳產品線 (4) 強化供應鏈碳管理`,
            financialImpactScore: -2,
        };

        const highCarbonResult: ScenarioResult = {
            scenarioName: '>2.7°C 高碳情境',
            temperature: '>2.7°C',
            businessImpact: `在高碳情境下，實體風險顯著增加。${profile.region?.[0] || '台灣'}地區極端天氣頻率增加 40%，水資源供應不穩定性提高。`,
            financialImplication: `預估每年因極端天氣造成的供應鏈中斷損失約營收的 1-2%。保險成本上升 30-50%。`,
            strategicResponse: `(1) 強化營運據點韌性 (2) 分散供應鏈地理風險 (3) 增加營運備援能力 (4) 購買氣候保險`,
            financialImpactScore: -4,
        };

        setScenarioResult('lowCarbon', lowCarbonResult);
        setScenarioResult('highCarbon', highCarbonResult);

        setIsGenerating(false);

        addAssistantMessage(
            `已完成兩種情境分析：\n\n**1.5°C 低碳路徑**：轉型風險較高，但長期機會較多\n**>2.7°C 高碳情境**：實體風險較高，需強化韌性\n\n建議揭露兩種情境的比較分析，展現企業的氣候韌性思考。`,
            { stepId: state.currentStep, agentName: 'ScenarioAgent' }
        );
    };

    const currentScenario = data.scenarios[selectedScenario];

    return (
        <div className="step-4-scenario space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">情境分析</h2>
                <p className="text-slate-600">
                    模擬不同氣候情境（1.5°C 與 {'>'}2.7°C）下對貴公司的潛在影響。
                </p>
            </div>

            {/* AI Generation */}
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Thermometer className="w-5 h-5 text-teal-600" />
                            <h3 className="font-semibold text-teal-900">AI 情境模擬</h3>
                        </div>
                        <p className="text-sm text-teal-700">
                            針對 {highPriorityRisks.length} 項高優先級風險，模擬不同溫升情境的影響。
                        </p>
                    </div>
                    <button
                        onClick={handleGenerateScenario}
                        disabled={isGenerating}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                            ${isGenerating
                                ? 'bg-teal-200 text-teal-700 cursor-wait'
                                : 'bg-teal-600 text-white hover:bg-teal-700'
                            }
                        `}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                模擬中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                AI 情境分析
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Scenario Tabs */}
            <div className="flex gap-4">
                <button
                    onClick={() => setSelectedScenario('lowCarbon')}
                    className={`
                        flex-1 p-4 rounded-xl border-2 transition-all
                        ${selectedScenario === 'lowCarbon'
                            ? 'border-green-500 bg-green-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }
                    `}
                >
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingDown className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-slate-800">1.5°C 低碳路徑</span>
                    </div>
                    <p className="text-sm text-slate-600">積極減碳、轉型風險較高</p>
                </button>
                <button
                    onClick={() => setSelectedScenario('highCarbon')}
                    className={`
                        flex-1 p-4 rounded-xl border-2 transition-all
                        ${selectedScenario === 'highCarbon'
                            ? 'border-red-500 bg-red-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }
                    `}
                >
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-red-600" />
                        <span className="font-semibold text-slate-800">{'>'}2.7°C 高碳情境</span>
                    </div>
                    <p className="text-sm text-slate-600">持續排放、實體風險較高</p>
                </button>
            </div>

            {/* Scenario Results */}
            {currentScenario ? (
                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-slate-800">{currentScenario.scenarioName}</h3>
                        <span className={`
                            px-3 py-1 rounded-full text-sm font-medium
                            ${currentScenario.financialImpactScore > 0
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }
                        `}>
                            財務影響評分：{currentScenario.financialImpactScore > 0 ? '+' : ''}{currentScenario.financialImpactScore}
                        </span>
                    </div>

                    <div className="grid gap-4">
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <p className="text-xs text-slate-500 mb-1">營運影響</p>
                            <p className="text-sm text-slate-700">{currentScenario.businessImpact}</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <p className="text-xs text-slate-500 mb-1">財務影響</p>
                            <p className="text-sm text-slate-700">{currentScenario.financialImplication}</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                            <p className="text-xs text-blue-600 mb-1">策略應對建議</p>
                            <p className="text-sm text-slate-700">{currentScenario.strategicResponse}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-8 text-center">
                    <Thermometer className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    <p className="text-slate-500">尚未生成情境分析</p>
                    <p className="text-sm text-slate-400">點擊「AI 情境分析」開始</p>
                </div>
            )}

            {/* Info */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-700">
                    📊 TCFD 建議揭露至少兩種情境（2°C 以下與高於 2°C），以展現企業面對不同氣候路徑的韌性。
                </p>
            </div>
        </div>
    );
};

export default Step4_Scenario;
