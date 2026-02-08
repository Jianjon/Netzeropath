import React, { useState } from 'react';
import { useS2 } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { GapSummaryPanel } from '../../../components/shared';
import { useAgents } from '../../../contexts/AgentContext';
import { FileText, Sparkles, RefreshCw, Download, CheckCircle2 } from 'lucide-react';

const Step6_Report: React.FC = () => {
    const { data, setGeneratedReport } = useS2();
    const { state, markAsComplete } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const { s2ReportWriter } = useAgents();

    const handleGenerateReport = async () => {
        setIsGenerating(true);
        addAssistantMessage(
            `正在啟動 **IFRS S2 報告撰寫專家**... \n` +
            `彙整 M0-M4 所有數據（治理、策略、風險管理、指標與目標），生成符合準則的揭露報告。`,
            { stepId: state.currentStep }
        );

        try {
            // Construct S2ClimateDisclosure object from Context Data
            const disclosureData: any = { // Using any to bypass strict type check for now, ensuring structure matches agent expectation
                governance: {
                    boardOversight: {
                        responsibility: data.tcfdGovernance?.boardClimateOversight || '未設定',
                        frequency: data.importedTCFD.importedProfile?.governance?.reportingFrequency || '未設定',
                        informationProvided: ['氣候風險評估報告', '溫室氣體盤查結果', '轉型計畫進度'],
                        decisionsMade: ['核定淨零目標', '批准低碳轉型預算']
                    },
                    managementRole: {
                        positions: [data.tcfdGovernance?.managementClimateRole || '未設定'],
                        responsibilities: ['氣候風險識別', '執行減量措施'],
                        reportingMechanism: data.tcfdGovernance?.climateReportingProcess || '未設定'
                    }
                },
                strategy: {
                    risksAndOpportunities: {
                        climateRisks: [...data.importedTCFD.transitionRisks, ...data.importedTCFD.physicalRisks].map(r => ({
                            id: r.id,
                            type: r.type,
                            description: r.description,
                            timeHorizon: r.timeHorizon,
                            likelihood: r.likelihood.toString(),
                            impact: r.impact.toString(),
                            financialImpact: data.financialImpacts.find(f => f.riskId === r.id)?.annualImpact.toString()
                        })),
                        climateOpportunities: data.importedTCFD.opportunities.map(o => ({
                            id: o.id,
                            type: o.category,
                            description: o.description,
                            timeHorizon: 'medium', // Default
                            potentialFinancialImpact: '尚未量化'
                        }))
                    },
                    businessImpact: {
                        current: `已識別 ${data.assets.length} 項高風險資產，年度潛在財務衝擊約 TWD $${data.financialImpacts.reduce((a, b) => a + b.annualImpact, 0).toLocaleString()}。`,
                        anticipated: '預期在 1.5°C 情境下轉型風險增加，但透過低碳投資可降低長期營運成本。',
                        financialEffects: `營收曝險 (Revenue at Risk) 佔比約 ${((data.financialImpacts.reduce((a, b) => a + b.annualImpact, 0) / (data.companyFinancials.annualRevenue || 1)) * 100).toFixed(1)}%。`
                    },
                    resilience: {
                        scenarioAnalysis: '已執行 1.5°C (低碳) 與 >2.7°C (高碳) 雙情境分析。',
                        responseStrategies: `已規劃 ${data.strategyCosts.length} 項應對策略，總投資預算 TWD $${data.strategyCosts.reduce((a, b) => a + b.upfrontCost, 0).toLocaleString()}。`
                    },
                    transitionPlan: {
                        overview: {
                            netZeroTarget: { year: 2050, scope: 'Scope 1+2+3' },
                            interimTargets: [],
                            strategicApproach: '以能源轉型與供應鏈議合為主軸'
                        },
                        decarbonizationLevers: [], // Agent can fill or leave empty
                        financialPlanning: {
                            totalInvestment: data.strategyCosts.reduce((a, b) => a + b.upfrontCost, 0).toString(),
                            annualBudget: data.strategyCosts.reduce((a, b) => a + b.annualCost, 0).toString(),
                            fundingSources: ['自有資金', '綠色融資'],
                            roi: '預估投資回收期平均 5-7 年'
                        },
                        governance: { accountability: '永續委員會', incentives: '高階主管與 ESG 績效連動', monitoring: '每季檢核' },
                        assumptions: [],
                        risks: []
                    }
                },
                riskManagement: {
                    identification: data.riskManagement?.identificationProcess || '未設定',
                    assessment: '採用矩陣法與情境分析',
                    prioritization: `依據財務衝擊與發生機率，設定重大性門檻為 ${data.riskManagement?.materialityThreshold || '未設定'}`,
                    monitoring: data.riskManagement?.reviewFrequency || '未設定',
                    integration: data.riskManagement?.ermIntegration ? '已整合至企業全面風險管理 (ERM) 體系' : '尚未完全整合至 ERM'
                },
                metricsAndTargets: {
                    ghgInventory: {
                        reportingYear: new Date().getFullYear() - 1,
                        scope1: { total: data.ghgEmissions.scope1 || 0, unit: 'tCO2e', bySource: [] },
                        scope2: { locationBased: data.ghgEmissions.scope2 || 0, marketBased: 0, unit: 'tCO2e', electricityUsage: { amount: 0, unit: 'kWh' }, emissionFactor: { value: 0, source: '' } },
                        scope3: { total: data.ghgEmissions.scope3 || 0, unit: 'tCO2e', byCategory: [], includedCategories: [], excludedCategories: [] },
                        intensityMetrics: [{ metric: 'Carbon Intensity', value: data.ghgEmissions.intensity || 0, unit: 'tCO2e/M TWD', denominator: 'Revenue' }]
                    },
                    targets: (data.targets || []).map((t: any) => ({
                        metric: t.metric,
                        targetValue: t.targetValue,
                        targetYear: t.targetYear,
                        baselineYear: t.baseYear,
                        baselineValue: t.baseline,
                        progress: 0
                    }))
                }
            };

            const result = await s2ReportWriter.generateReport(disclosureData);

            // Compose the markdown report
            let fullReportMarkdown = result.executiveSummary + '\n\n---\n\n';
            result.fullReport.forEach((section: any) => {
                fullReportMarkdown += `## ${section.section}\n\n${section.content}\n\n`;
            });

            // Add Data Appendix from Context (Value Chain etc)
            fullReportMarkdown += `## 附錄：價值鏈分析\n\n`;
            fullReportMarkdown += `### 上游熱點\n`;
            data.valueChainItems.filter(v => v.type === 'upstream').forEach(v => {
                fullReportMarkdown += `- **${v.entityName}**: ${v.climateImpact}\n`;
            });

            setGeneratedReport(fullReportMarkdown);

            addAssistantMessage(
                `IFRS S2 報告已生成！\n\n**AI生成的摘要**：\n${result.executiveSummary.substring(0, 100)}...\n\n報告結構已包含治理、策略、風險管理與指標目標四大支柱。`,
                { stepId: state.currentStep, agentName: 'S2ReportWriterAgent' }
            );

        } catch (error) {
            console.error(error);
            addAssistantMessage("報告生成失敗，請稍後再試。", { stepId: state.currentStep });
        } finally {
            setIsGenerating(false);
        }
    };

    const handleComplete = () => {
        markAsComplete();
        addAssistantMessage(
            `恭喜！M4 IFRS S2 模組已完成！\n\n所有永續揭露模組 (M0-M4) 的資料已整合完畢。`,
            { stepId: state.currentStep }
        );
    };

    return (
        <div className="step-6-report space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">IFRS S2 報告生成</h2>
                <p className="text-slate-600">
                    整合所有財務量化分析，生成 IFRS S2 氣候揭露報告。
                </p>
            </div>

            {/* Gap Summary */}
            <GapSummaryPanel
                items={data.unknownItems}
                onItemClick={(item) => addAssistantMessage(`關於「${item.field}」：建議補充此資訊以提升報告完整性。`, { stepId: state.currentStep })}
            />

            {/* Generate Button */}
            <button
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className={`
                    w-full flex items-center justify-center gap-2 p-4 rounded-xl font-medium
                    ${isGenerating
                        ? 'bg-indigo-200 text-indigo-700 cursor-wait'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }
                `}
            >
                {isGenerating ? (
                    <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        生成中...
                    </>
                ) : (
                    <>
                        <FileText className="w-5 h-5" />
                        {data.generatedReport ? '重新生成報告' : '生成 IFRS S2 報告'}
                    </>
                )}
            </button>

            {/* Report Preview */}
            {data.generatedReport && (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <span className="font-medium text-slate-800">報告預覽</span>
                        </div>
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                            <Download className="w-4 h-4" />
                            匯出
                        </button>
                    </div>
                    <div className="p-6 max-h-96 overflow-y-auto">
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                            {data.generatedReport}
                        </pre>
                    </div>
                </div>
            )}

            {/* Complete */}
            {data.generatedReport && (
                <div className="flex justify-end">
                    <button
                        onClick={handleComplete}
                        className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        完成 IFRS S2 模組
                    </button>
                </div>
            )}
        </div>
    );
};

export default Step6_Report;
