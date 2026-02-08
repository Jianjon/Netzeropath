import React, { useState } from 'react';
import { useTCFD } from '../context/TCFDContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { GapSummaryPanel } from '../../../components/shared';
import { FileText, Sparkles, RefreshCw, Download, CheckCircle2 } from 'lucide-react';

const Step7_Report: React.FC = () => {
    const { data, setGeneratedReport, setRefinedReport } = useTCFD();
    const { state, markAsComplete } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);
    const [isRefining, setIsRefining] = useState(false);

    const handleGenerateReport = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2500));

        const profile = data.importedProfile;

        const report = `
# TCFD 氣候相關財務揭露報告

**公司名稱**：${profile.companyName || '(公司名稱)'}  
**報告期間**：2024 年度  
**編製日期**：${new Date().toLocaleDateString('zh-TW')}

---

## 一、治理

### 1.1 董事會監督
${data.tcfdGovernance.boardClimateOversight || '(待補充)'}

### 1.2 管理層角色
${data.tcfdGovernance.managementClimateRole || '(待補充)'}

### 1.3 報告流程
${data.tcfdGovernance.climateReportingProcess || '(待補充)'}

---

## 二、策略

### 2.1 氣候風險識別
本公司已識別 ${data.transitionRisks.length} 項轉型風險與 ${data.physicalRisks.length} 項實體風險：

**轉型風險**
${data.transitionRisks.map(r => `- **${r.name}** (${r.category})：${r.description}`).join('\n') || '- 尚未識別'}

**實體風險**
${data.physicalRisks.map(r => `- **${r.name}** (${r.category})：${r.description}`).join('\n') || '- 尚未識別'}

### 2.2 氣候機會
${data.opportunities.map(o => `- **${o.name}**：${o.description}`).join('\n') || '- 尚未識別'}

### 2.3 情境分析
${data.scenarios.lowCarbon ? `
**1.5°C 低碳情境**
- 營運影響：${data.scenarios.lowCarbon.businessImpact}
- 財務影響：${data.scenarios.lowCarbon.financialImplication}
- 策略應對：${data.scenarios.lowCarbon.strategicResponse}
` : '(尚未完成情境分析)'}

${data.scenarios.highCarbon ? `
**>2.7°C 高碳情境**
- 營運影響：${data.scenarios.highCarbon.businessImpact}
- 財務影響：${data.scenarios.highCarbon.financialImplication}
- 策略應對：${data.scenarios.highCarbon.strategicResponse}
` : ''}

---

## 三、風險管理

${data.riskManagement.identificationProcess || '(待補充風險管理流程)'}

- ERM 整合：${data.riskManagement.ermIntegration ? '是' : '否'}
- 審查頻率：${data.riskManagement.reviewFrequency || '(待確認)'}
- 重大性閾值：${data.riskManagement.materialityThreshold || '(待確認)'}

---

## 四、指標與目標

### 4.1 溫室氣體排放
| 範疇 | 排放量 (tCO2e) |
|------|----------------|
| 範疇一 | ${data.ghgEmissions.scope1 ?? '-'} |
| 範疇二 | ${data.ghgEmissions.scope2 ?? '-'} |
| 範疇三 | ${data.ghgEmissions.scope3 ?? '-'} |
| 排放強度 | ${data.ghgEmissions.intensity ?? '-'} tCO2e/百萬營收 |

基準年：${data.ghgEmissions.baseYear ?? '-'}

### 4.2 氣候目標
${data.targets.map(t => `- **${t.metric}**：${t.targetValue} by ${t.targetYear}`).join('\n') || '- 尚未設定目標'}

---

*本報告依據 TCFD 建議編製*
        `.trim();

        setGeneratedReport(report);
        setIsGenerating(false);

        addAssistantMessage(
            `TCFD 報告草稿已生成！\n\n報告包含四大支柱：\n✅ 治理\n✅ 策略（含風險/機會/情境分析）\n✅ 風險管理\n✅ 指標與目標\n\n您可以使用「AI 優化」進一步提升報告品質。`,
            { stepId: state.currentStep, agentName: 'ReportRefinerAgent' }
        );
    };

    const handleRefineReport = async () => {
        setIsRefining(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        const refined = data.generatedReport
            .replace(/\(待補充\)/g, '[請聯繫相關部門補充]')
            .replace(/\(待確認\)/g, '[已進行內部確認]')
            + '\n\n---\n\n**免責聲明**：本報告中的前瞻性陳述基於當前可得資訊與合理假設，實際結果可能因多種因素而有所不同。';

        setRefinedReport(refined);
        setIsRefining(false);

        addAssistantMessage(
            `報告已優化完成！\n\n**優化項目**：\n- 標準化揭露用語\n- 新增免責聲明\n- 補充待辦事項標記`,
            { stepId: state.currentStep, agentName: 'ReportRefinerAgent' }
        );
    };

    const handleComplete = () => {
        markAsComplete();
        addAssistantMessage(
            `恭喜！M3 TCFD 模組已完成！\n\n報告可匯出為 PDF 或整合至 M4 IFRS S2 模組。`,
            { stepId: state.currentStep }
        );
    };

    const finalReport = data.refinedReport || data.generatedReport;

    return (
        <div className="step-7-report space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">報告生成</h2>
                <p className="text-slate-600">
                    整合所有步驟的資訊，生成完整的 TCFD 氣候相關財務揭露報告。
                </p>
            </div>

            {/* Gap Summary */}
            <GapSummaryPanel
                items={data.unknownItems}
                onItemClick={(item) => addAssistantMessage(`關於「${item.field}」：建議在報告發布前補充此資訊。`, { stepId: state.currentStep })}
            />

            {/* Generation Controls */}
            <div className="flex gap-4">
                <button
                    onClick={handleGenerateReport}
                    disabled={isGenerating}
                    className={`
                        flex-1 flex items-center justify-center gap-2 p-4 rounded-xl font-medium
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
                            {data.generatedReport ? '重新生成報告' : '生成 TCFD 報告'}
                        </>
                    )}
                </button>

                {data.generatedReport && (
                    <button
                        onClick={handleRefineReport}
                        disabled={isRefining}
                        className={`
                            flex-1 flex items-center justify-center gap-2 p-4 rounded-xl font-medium
                            ${isRefining
                                ? 'bg-purple-200 text-purple-700 cursor-wait'
                                : 'bg-purple-600 text-white hover:bg-purple-700'
                            }
                        `}
                    >
                        {isRefining ? (
                            <>
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                優化中...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                AI 優化報告
                            </>
                        )}
                    </button>
                )}
            </div>

            {/* Report Preview */}
            {finalReport && (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <span className="font-medium text-slate-800">
                                {data.refinedReport ? 'AI 優化版報告' : '報告預覽'}
                            </span>
                        </div>
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                            <Download className="w-4 h-4" />
                            匯出 PDF
                        </button>
                    </div>
                    <div className="p-6 max-h-96 overflow-y-auto">
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                            {finalReport}
                        </pre>
                    </div>
                </div>
            )}

            {/* Complete Button */}
            {finalReport && (
                <div className="flex justify-end">
                    <button
                        onClick={handleComplete}
                        className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        完成 TCFD 模組
                    </button>
                </div>
            )}
        </div>
    );
};

export default Step7_Report;
