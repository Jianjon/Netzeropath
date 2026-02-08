import React, { useState } from 'react';
import { useSASB } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { GapSummaryPanel } from '../../../components/shared';
import { useAgents } from '../../../contexts/AgentContext';
import { FileText, Sparkles, RefreshCw, Download, CheckCircle2 } from 'lucide-react';

const Step6_Report: React.FC = () => {
    const { data, setGeneratedReport } = useSASB();
    const { state, markAsComplete } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { disclosureWriter } = useAgents(); // Get Agent
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateReport = async () => {
        setIsGenerating(true);
        try {
            const materialTopics = data.topics.filter(t => t.isMaterial);
            if (materialTopics.length === 0) {
                addAssistantMessage("請先在步驟 2 選擇至少一個重大議題。", { stepId: 6, isEducational: true }); // Removed isError
                setIsGenerating(false);
                return;
            }

            // Limit to top 3 for demo speed/token usage, or do all if robust
            const topicsToProcess = materialTopics.slice(0, 3);

            const disclosures = [];

            for (const topic of topicsToProcess) {
                // Find metrics for this topic
                const topicMetrics = data.metrics.filter(m => m.topicId === topic.id);

                const draft = await disclosureWriter.writeDisclosure(
                    { code: topic.code, name: topic.name },
                    topicMetrics.map(m => ({
                        code: m.code,
                        value: m.value !== null ? m.value : '未揭露',
                        unit: m.unit
                    })),
                    { companyName: '貴公司', year: new Date().getFullYear() }
                );

                disclosures.push(draft);
            }

            // Assemble the final Markdown report from separate drafts
            const finalReport = `
# SASB 永續會計準則揭露報告 (初稿)

**適用準則**：${data.industryInfo?.industry || 'Unknown'} (${data.industryInfo?.code || '-'})  
**編製日期**：${new Date().toLocaleDateString('zh-TW')}  

---

## 一、重大議題揭露 (Material Topics Disclosure)

${disclosures.map(d => `
### ${d.topicName} (${d.topicCode})

#### 管理方針 (Management Approach)
*   **政策與目標**: ${d.management.policyAndGoals}
*   **管理策略**: ${d.management.approach}
*   **治理監督**: ${d.management.governance}

#### 績效表現 (Performance)
${d.performance.map(p => `
*   **${p.metricCode}**: ${p.value} ${p.unit}
    *   *背景說明*: ${p.context}
    *   *趨勢*: ${p.trend}
`).join('')}

#### 未來展望 (Outlook)
*   **目標**: ${d.outlook.targets}
*   **行動方案**: ${d.outlook.initiatives}
`).join('\n---\n')}

---

## 二、會計指標彙整 (Metric Summary)

| 代碼 | 指標描述 | 單位 | 2023 數據 |
|------|----------|------|-----------|
${data.metrics.map(m => `| ${m.code} | ${m.description} | ${m.unit} | ${m.value || '(未揭露)'} |`).join('\n')}

---

*本報告由 AI 依據 SASB Standards 自動生成，僅供內部參考。*
            `.trim();

            setGeneratedReport(finalReport);

            addAssistantMessage(
                `SASB 報告已生成！\n\n報告整合了 ${disclosures.length} 個重大議題的詳細揭露內容。您可以檢視下方的預覽內容。`,
                { stepId: state.currentStep, agentName: 'DisclosureWriterAgent' }
            );

        } catch (error) {
            console.error("Report generation failed", error);
            addAssistantMessage("報告生成失敗，請稍後再試。", { stepId: 6 });
        } finally {
            setIsGenerating(false);
        }
    };

    const handleComplete = () => {
        markAsComplete();
        addAssistantMessage(
            `恭喜！M1 SASB 模組已完成！`,
            { stepId: state.currentStep }
        );
    };

    return (
        <div className="step-6-report space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">報告生成</h2>
                <p className="text-slate-600">
                    生成符合 SASB 準則格式的揭露索引表與數據報告。
                </p>
            </div>

            <GapSummaryPanel
                items={data.unknownItems}
                onItemClick={(item) => addAssistantMessage(`關於「${item.field}」：建議儘快補充數據以符合準則要求。`, { stepId: state.currentStep })}
            />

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
                        {data.generatedReport ? '重新生成報告' : '生成 SASB 報告'}
                    </>
                )}
            </button>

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

            {data.generatedReport && (
                <div className="flex justify-end">
                    <button
                        onClick={handleComplete}
                        className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        完成 SASB 模組
                    </button>
                </div>
            )}
        </div>
    );
};

export default Step6_Report;
