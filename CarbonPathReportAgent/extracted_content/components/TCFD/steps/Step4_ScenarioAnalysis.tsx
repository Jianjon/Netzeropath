import React, { useState, useMemo } from 'react';
import { useTCFDWizard, NestedRiskSelection } from '../../../contexts/TCFDWizardContext';
import { Card } from '../../design-system/Card';
import { Button } from '../../design-system/Button';
import { H2, H3, Label, Text } from '../../design-system/Typography';
import { CATEGORY_MAP } from '../../../constants/tcfdPresets';

interface SelectedItem {
    text: string;
    mainCat: keyof NestedRiskSelection;
    subCat: string;
}

interface ScenarioResult {
    scenario_name: string;
    business_impact: string;
    financial_implication: string;
    strategic_response: string;
    financial_impact_score: number;
}

const DEFAULT_SCENARIOS = [
    {
        name: '1.5°C 情境 (Net Zero 2050)',
        description: '全球積極減碳，2050 年達成淨零排放，升溫控制在 1.5°C 以內'
    },
    {
        name: '2°C 情境 (Stated Policies)',
        description: '各國依現有政策執行，升溫約 2°C'
    },
    {
        name: '>2.7°C 情境 (Current Trajectory)',
        description: '維持現狀，缺乏有效氣候行動，升溫超過 2.7°C'
    }
];

export const Step4_ScenarioAnalysis: React.FC = () => {
    const { data, updateData, orchestrator } = useTCFDWizard();
    const { userSelection, analysisScores, riskThresholds, opportunityThresholds } = data;

    const [selectedRisk, setSelectedRisk] = useState<string>('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [scenarioResults, setScenarioResults] = useState<Record<string, ScenarioResult[]>>({});

    // Extract high priority items
    const highPriorityItems = useMemo(() => {
        const items: SelectedItem[] = [];
        Object.keys(userSelection).forEach(mainCatKey => {
            const mainCat = mainCatKey as keyof NestedRiskSelection;
            const mainCatData = userSelection[mainCat] as any;
            Object.keys(mainCatData).forEach(subCatKey => {
                const subCatItems = mainCatData[subCatKey] as string[];
                subCatItems.forEach(text => {
                    const score = analysisScores[text];
                    if (score && score.likelihood !== undefined && score.impact !== undefined) {
                        const thresholds = mainCat === 'opportunities' ? opportunityThresholds : riskThresholds;
                        if (score.likelihood >= thresholds.likelihood && score.impact >= thresholds.impact) {
                            items.push({ text, mainCat, subCat: subCatKey });
                        }
                    }
                });
            });
        });
        return items;
    }, [userSelection, analysisScores, riskThresholds, opportunityThresholds]);

    const handleAnalyzeScenario = async () => {
        if (!selectedRisk || !orchestrator) {
            alert('請選擇風險項目並確保 AI 服務已連接');
            return;
        }

        setIsAnalyzing(true);
        try {
            // Use the new RiskDetectiveAgent
            const result = await orchestrator.riskDetective.analyzeScenario(
                data.profile,
                selectedRisk,
                DEFAULT_SCENARIOS
            );

            if (result.success && result.data) {
                setScenarioResults(prev => ({
                    ...prev,
                    [selectedRisk]: result.data
                }));

                // Save to context
                const allResults = { ...scenarioResults, [selectedRisk]: result.data };
                updateData('scenarioAnalysisResults', allResults);
            } else {
                alert('情境分析失敗，請稍後再試');
            }
        } catch (error) {
            console.error('Scenario analysis failed:', error);
            alert('情境分析失敗，請稍後再試');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getImpactColor = (score: number) => {
        if (score >= 3) return 'text-red-600';
        if (score >= 1) return 'text-orange-600';
        if (score >= -1) return 'text-gray-600';
        if (score >= -3) return 'text-blue-600';
        return 'text-green-600';
    };

    const getImpactBg = (score: number) => {
        if (score >= 3) return 'bg-red-50 border-red-200';
        if (score >= 1) return 'bg-orange-50 border-orange-200';
        if (score >= -1) return 'bg-gray-50 border-gray-200';
        if (score >= -3) return 'bg-blue-50 border-blue-200';
        return 'bg-green-50 border-green-200';
    };

    return (
        <div className="space-y-6">
            <Card>
                <H2 className="mb-4">情境分析說明</H2>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900 mb-2">
                        情境分析是 TCFD 的核心要求，用於評估企業在不同氣候未來下的韌性。
                    </p>
                    <p className="text-sm text-blue-800">
                        請選擇高優先級風險/機會，AI 將分析其在三種氣候情境下的影響：
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc mt-2">
                        {DEFAULT_SCENARIOS.map((s, idx) => (
                            <li key={idx}><strong>{s.name}</strong>: {s.description}</li>
                        ))}
                    </ul>
                </div>
            </Card>

            <Card>
                <H2 className="mb-4">選擇分析項目</H2>
                {highPriorityItems.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <i className="fa-solid fa-exclamation-triangle text-4xl mb-3"></i>
                        <p>尚無高優先級項目</p>
                        <p className="text-sm mt-2">請返回 Step 3 完成風險評分</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <Label className="mb-2 block">選擇風險/機會項目</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                value={selectedRisk}
                                onChange={(e) => setSelectedRisk(e.target.value)}
                            >
                                <option value="">請選擇...</option>
                                {highPriorityItems.map((item, idx) => (
                                    <option key={idx} value={item.text}>
                                        {item.text} (L: {analysisScores[item.text]?.likelihood}, I: {analysisScores[item.text]?.impact})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Button
                            variant="primary"
                            onClick={handleAnalyzeScenario}
                            disabled={!selectedRisk || isAnalyzing}
                            isLoading={isAnalyzing}
                            leftIcon={!isAnalyzing && <i className="fa-solid fa-chart-line"></i>}
                        >
                            {isAnalyzing ? 'AI 分析中...' : '開始情境分析'}
                        </Button>
                    </div>
                )}
            </Card>

            {Object.keys(scenarioResults).length > 0 && (
                <Card>
                    <H2 className="mb-4">分析結果</H2>
                    <div className="space-y-6">
                        {Object.entries(scenarioResults).map(([riskText, results]) => (
                            <div key={riskText} className="border-l-4 border-blue-500 pl-4">
                                <H3 className="mb-4 text-blue-900">
                                    <i className="fa-solid fa-crosshairs mr-2"></i>
                                    {riskText}
                                </H3>
                                <div className="space-y-4">
                                    {results.map((result, idx) => (
                                        <div
                                            key={idx}
                                            className={`p-4 rounded-lg border ${getImpactBg(result.financial_impact_score)}`}
                                        >
                                            <div className="flex justify-between items-start mb-3">
                                                <h4 className="font-bold text-gray-800">{result.scenario_name}</h4>
                                                <span className={`text-sm font-bold px-3 py-1 rounded ${getImpactColor(result.financial_impact_score)}`}>
                                                    影響分數: {result.financial_impact_score > 0 ? '+' : ''}{result.financial_impact_score}
                                                </span>
                                            </div>

                                            <div className="space-y-2 text-sm">
                                                <div>
                                                    <strong className="text-gray-700">營運影響：</strong>
                                                    <p className="text-gray-600 mt-1">{result.business_impact}</p>
                                                </div>
                                                <div>
                                                    <strong className="text-gray-700">財務影響：</strong>
                                                    <p className="text-gray-600 mt-1">{result.financial_implication}</p>
                                                </div>
                                                <div>
                                                    <strong className="text-gray-700">策略回應：</strong>
                                                    <p className="text-gray-600 mt-1">{result.strategic_response}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {highPriorityItems.length > 0 && Object.keys(scenarioResults).length === 0 && (
                <Card>
                    <div className="text-center py-8 text-gray-400">
                        <i className="fa-solid fa-chart-simple text-4xl mb-3"></i>
                        <p>選擇項目並點擊「開始情境分析」以查看結果</p>
                    </div>
                </Card>
            )}
        </div>
    );
};
