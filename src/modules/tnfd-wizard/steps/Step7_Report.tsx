import React, { useState } from 'react';
import { useModule } from '@/contexts/ModuleContext';
import { useTNFD } from '../context/TNFDContext';
import { useAgents } from '@/contexts/AgentContext';
import { FileText, Download, Loader2, Copy, CheckCircle2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { TNFDReportInput } from '@/agents/m3_5/types';

const Step7_Report: React.FC = () => {
    const { state } = useModule();
    const { data, setReportDraft } = useTNFD();
    const agents = useAgents();

    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerateReport = async () => {
        setIsGenerating(true);
        try {
            // Prepare Strategy String that encompasses Governance, Scenarios, and Strategies
            // since the agent generic input might not have dedicated fields for all yet.
            const strategySummary = `
## Governance
Board Oversight: ${data.governance.boardOversight}
Management Role: ${data.governance.managementRole}

## Scenarios
${data.scenarios.map(s => `- ${s.name}: ${s.description} (Resilience: ${s.resilienceScore}/5)`).join('\n')}

## Strategy & Prepare (AR3T)
${data.strategies.map(s => `- [${s.type}] ${s.description}`).join('\n')}

## Metrics & Targets
${data.metrics.map(m => `- ${m.name}: ${m.value} ${m.unit} (Target: ${m.target} by ${m.targetYear})`).join('\n')}
            `.trim();

            const input: TNFDReportInput = {
                companyName: data.importedProfile.companyName || 'Corporate',
                sector: data.importedProfile.sasbSectors[0] || 'Technology',
                locations: data.locations,
                dependencies: data.impacts.filter(i => i.category === 'dependency'),
                impacts: data.impacts.filter(i => i.category === 'impact'),
                risks: data.risks,
                opportunities: [],
                strategy: strategySummary
            };

            const output = await agents.tnfdReport.generateReport(input);

            // The agent might return markdownReport. If not, fallback to structure.
            setReportDraft(output.markdownReport || JSON.stringify(output, null, 2));

        } catch (error) {
            console.error(error);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = () => {
        if (data.reportDraft) {
            navigator.clipboard.writeText(data.reportDraft);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="step-7-report space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">報告生成 (Report)</h2>
                <p className="text-slate-600">
                    彙整前述步驟資訊，自動生成符合 TNFD 框架的揭露報告草稿。
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Control Panel */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <h3 className="font-semibold text-slate-800 mb-4">資料來源概況</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-500">治理架構</span>
                                <span className={data.governance.boardOversight ? "text-emerald-600 font-medium" : "text-slate-400"}>
                                    {data.governance.boardOversight ? '已完成' : '待補充'}
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-500">據點定位</span>
                                <span className="text-slate-800 font-medium">{data.locations.length} 處</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-500">自然議題</span>
                                <span className="text-slate-800 font-medium">{data.impacts.length} 項</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-500">風險評估</span>
                                <span className="text-slate-800 font-medium">{data.risks.length} 項</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-500">情境模擬</span>
                                <span className="text-slate-800 font-medium">{data.scenarios.length} 組</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-500">AR3T 策略</span>
                                <span className="text-slate-800 font-medium">{data.strategies.length} 項</span>
                            </div>
                        </div>

                        <button
                            onClick={handleGenerateReport}
                            disabled={isGenerating}
                            className={`w-full mt-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${isGenerating
                                ? 'bg-indigo-100 text-indigo-400 cursor-wait'
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30 hover:scale-[1.02]'
                                }`}
                        >
                            {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5" />}
                            {isGenerating ? 'AI 生成中...' : '生成 TNFD 報告'}
                        </button>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <h4 className="font-semibold text-emerald-900 mb-2">💡 報告結構</h4>
                        <ul className="text-sm text-emerald-700 space-y-1 list-disc list-inside">
                            <li>治理 (Governance)</li>
                            <li>策略 (Strategy) - LEAP 分析結果</li>
                            <li>風險管理 (Risk Management)</li>
                            <li>指標與目標 (Metrics & Targets)</li>
                        </ul>
                    </div>
                </div>

                {/* Right Preview Panel */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm h-full flex flex-col">
                        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50 rounded-t-xl">
                            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
                                <FileText className="w-4 h-4" /> 報告預覽
                            </h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCopy}
                                    disabled={!data.reportDraft}
                                    className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors disabled:opacity-50"
                                    title="複製 Markdown"
                                >
                                    {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                </button>
                                <button
                                    disabled={!data.reportDraft}
                                    className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
                                    title="導出 PDF (Coming Soon)"
                                >
                                    <Download className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 p-8 overflow-y-auto max-h-[600px] prose prose-slate max-w-none">
                            {data.reportDraft ? (
                                <ReactMarkdown>
                                    {data.reportDraft}
                                </ReactMarkdown>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-slate-300 min-h-[400px]">
                                    <FileText className="w-16 h-16 mb-4 opacity-20" />
                                    <p className="text-lg font-medium">尚未生成報告</p>
                                    <p className="text-sm">點擊左側按鈕開始生成</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step7_Report;
