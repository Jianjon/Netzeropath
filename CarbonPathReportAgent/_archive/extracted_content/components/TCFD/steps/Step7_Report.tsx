import React, { useState } from 'react';
import { useTCFDWizard } from '../../../contexts/TCFDWizardContext';
import { Card } from '../../design-system/Card';
import { Button } from '../../design-system/Button';
import { H2, H3, Label } from '../../design-system/Typography';

export const Step7_Report: React.FC = () => {
    const { data, agentService } = useTCFDWizard();
    const [isGenerating, setIsGenerating] = useState(false);
    const [reportHtml, setReportHtml] = useState<string>('');
    const [showPreview, setShowPreview] = useState(false);

    const handleGenerateReport = async () => {
        if (!agentService) {
            alert('AI 服務未連接');
            return;
        }

        setIsGenerating(true);
        try {
            // Prepare scenario data
            const scenariosData = Object.entries(data.scenarioAnalysisResults || {}).map(([riskName, results]) => ({
                scenarioName: '綜合情境',
                description: '氣候情境分析',
                items: results.map((r: any) => ({
                    riskName,
                    business_impact: r.business_impact,
                    financial_implication: r.financial_implication,
                    strategic_response: r.strategic_response
                }))
            }));

            // Prepare strategies
            const strategies = (data.strategies || []).map((s: any) => ({
                risk_opportunity: s.riskOrOpportunity,
                strategy_text: s.strategyText,
                time_horizon: s.timeHorizon,
                category: s.category,
                financial_implication: '待評估'
            }));

            // Prepare KPIs
            const kpis = (data.kpis || []).map((k: any) => ({
                kpiName: k.kpiName,
                unit: k.unit,
                baseline: k.baseline,
                target: k.target,
                relatedStrategyId: k.relatedStrategyId
            }));

            const html = await agentService.scenarioAgent.generateComprehensiveReport(
                data.profile,
                scenariosData,
                strategies,
                kpis
            );

            setReportHtml(html);
            setShowPreview(true);
        } catch (error) {
            console.error('Report generation failed:', error);
            alert('報告生成失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownloadReport = () => {
        const blob = new Blob([reportHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `TCFD_Report_${data.profile.industry}_${new Date().toISOString().split('T')[0]}.html`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const getCompletionStats = () => {
        const stats = {
            profile: !!data.profile.industry && !!data.profile.revenue,
            risks: Object.values(data.userSelection).some((cat: any) =>
                Object.values(cat).some((items: any) => items.length > 0)
            ),
            scores: Object.keys(data.analysisScores || {}).length > 0,
            scenarios: Object.keys(data.scenarioAnalysisResults || {}).length > 0,
            strategies: (data.strategies || []).length > 0,
            kpis: (data.kpis || []).length > 0
        };

        const completed = Object.values(stats).filter(Boolean).length;
        const total = Object.keys(stats).length;
        const percentage = Math.round((completed / total) * 100);

        return { stats, completed, total, percentage };
    };

    const { stats, completed, total, percentage } = getCompletionStats();

    return (
        <div className="space-y-6">
            <Card>
                <H2 className="mb-4">報告生成說明</H2>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900 mb-2">
                        本步驟將整合前面所有步驟的資料，生成符合 TCFD 框架的完整報告草稿。報告將包含：
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
                        <li><strong>治理 (Governance)</strong>：董事會監督與管理階層角色</li>
                        <li><strong>策略 (Strategy)</strong>：氣候相關風險與機會、情境分析、業務策略韌性</li>
                        <li><strong>風險管理 (Risk Management)</strong>：識別、評估與管理流程</li>
                        <li><strong>指標與目標 (Metrics & Targets)</strong>：關鍵績效指標與減碳目標</li>
                    </ul>
                </div>
            </Card>

            <Card>
                <H2 className="mb-4">資料完整度檢查</H2>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-medium">整體完成度</span>
                        <div className="flex items-center gap-3">
                            <div className="w-48 bg-gray-200 rounded-full h-3">
                                <div
                                    className="bg-green-600 h-3 rounded-full transition-all"
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                            <span className="text-sm font-bold text-green-700">{percentage}%</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className={`p-3 rounded-lg border ${stats.profile ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                            <div className="flex items-center gap-2">
                                <i className={`fa-solid ${stats.profile ? 'fa-check-circle text-green-600' : 'fa-times-circle text-red-600'}`}></i>
                                <span className="text-sm font-medium">公司基本檔</span>
                            </div>
                        </div>
                        <div className={`p-3 rounded-lg border ${stats.risks ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                            <div className="flex items-center gap-2">
                                <i className={`fa-solid ${stats.risks ? 'fa-check-circle text-green-600' : 'fa-times-circle text-red-600'}`}></i>
                                <span className="text-sm font-medium">風險識別</span>
                            </div>
                        </div>
                        <div className={`p-3 rounded-lg border ${stats.scores ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                            <div className="flex items-center gap-2">
                                <i className={`fa-solid ${stats.scores ? 'fa-check-circle text-green-600' : 'fa-times-circle text-red-600'}`}></i>
                                <span className="text-sm font-medium">風險評分</span>
                            </div>
                        </div>
                        <div className={`p-3 rounded-lg border ${stats.scenarios ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                            <div className="flex items-center gap-2">
                                <i className={`fa-solid ${stats.scenarios ? 'fa-check-circle text-green-600' : 'fa-exclamation-circle text-yellow-600'}`}></i>
                                <span className="text-sm font-medium">情境分析 (選填)</span>
                            </div>
                        </div>
                        <div className={`p-3 rounded-lg border ${stats.strategies ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                            <div className="flex items-center gap-2">
                                <i className={`fa-solid ${stats.strategies ? 'fa-check-circle text-green-600' : 'fa-exclamation-circle text-yellow-600'}`}></i>
                                <span className="text-sm font-medium">應對策略 (選填)</span>
                            </div>
                        </div>
                        <div className={`p-3 rounded-lg border ${stats.kpis ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                            <div className="flex items-center gap-2">
                                <i className={`fa-solid ${stats.kpis ? 'fa-check-circle text-green-600' : 'fa-exclamation-circle text-yellow-600'}`}></i>
                                <span className="text-sm font-medium">指標與目標 (選填)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <Card>
                <H2 className="mb-4">生成報告</H2>
                <div className="space-y-4">
                    {percentage < 50 && (
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-start gap-2">
                                <i className="fa-solid fa-exclamation-triangle text-yellow-600 mt-1"></i>
                                <div>
                                    <p className="text-sm font-medium text-yellow-900">資料完整度不足</p>
                                    <p className="text-sm text-yellow-800 mt-1">
                                        建議至少完成前 3 個步驟（公司基本檔、風險識別、風險評分）再生成報告。
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <Button
                        variant="primary"
                        size="lg"
                        onClick={handleGenerateReport}
                        disabled={isGenerating || percentage < 30}
                        isLoading={isGenerating}
                        leftIcon={!isGenerating && <i className="fa-solid fa-file-pdf"></i>}
                        className="w-full"
                    >
                        {isGenerating ? 'AI 生成報告中...' : '生成 TCFD 報告'}
                    </Button>

                    {showPreview && reportHtml && (
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <H3>報告預覽</H3>
                                <Button
                                    variant="secondary"
                                    onClick={handleDownloadReport}
                                    leftIcon={<i className="fa-solid fa-download"></i>}
                                >
                                    下載 HTML
                                </Button>
                            </div>
                            <div
                                className="p-6 bg-white border rounded-lg max-h-96 overflow-y-auto prose prose-sm max-w-none"
                                dangerouslySetInnerHTML={{ __html: reportHtml }}
                            />
                        </div>
                    )}
                </div>
            </Card>

            <Card>
                <H2 className="mb-4">資料摘要</H2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-3xl font-bold text-blue-700">
                            {Object.values(data.userSelection).reduce((acc: number, cat: any) =>
                                acc + Object.values(cat).reduce((sum: number, items: any) => sum + items.length, 0), 0
                            )}
                        </div>
                        <div className="text-sm text-blue-600 mt-1">已識別風險/機會</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-3xl font-bold text-green-700">
                            {Object.keys(data.analysisScores || {}).length}
                        </div>
                        <div className="text-sm text-green-600 mt-1">已評分項目</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-3xl font-bold text-purple-700">
                            {(data.strategies || []).length}
                        </div>
                        <div className="text-sm text-purple-600 mt-1">應對策略</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-3xl font-bold text-orange-700">
                            {(data.kpis || []).length}
                        </div>
                        <div className="text-sm text-orange-600 mt-1">KPI 指標</div>
                    </div>
                </div>
            </Card>
        </div>
    );
};
