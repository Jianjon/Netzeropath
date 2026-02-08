import React from 'react';
import { useIFRSS2, ifrsS2AgentService } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';

export const Step7_Report: React.FC = () => {
    const {
        tcfdData,
        assetFinancialData,
        financialImpacts,
        strategyCosts,
        netImpacts,
        valueChainAnalysis,
        reportData,
        setReportData,
        setCurrentStep,
        isLoading,
        setIsLoading
    } = useIFRSS2();

    const handleGenerateReport = async () => {
        setIsLoading(true);
        try {
            const data = {
                profile: tcfdData?.profile,
                financialImpacts,
                strategyCosts,
                netImpacts,
                valueChainAnalysis
            };

            const html = await ifrsS2AgentService.reportGeneratorAgent.generateReport(data);
            setReportData({ html, generatedAt: new Date().toISOString() });
        } catch (e) {
            console.error('Failed to generate report', e);
            alert('報告生成失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <StepWrapper
            title="IFRS S2 報告生成"
            description="整合所有量化數據，生成符合 IFRS S2 準則的財務揭露報告。"
            currentStep={7}
            totalSteps={7}
            onPrev={() => setCurrentStep(6)}
            isNextDisabled={true} // Final step
        >
            {!reportData ? (
                <AdaptiveCard className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300">
                    <i className="fa-solid fa-file-contract text-4xl text-gray-400 mb-4"></i>
                    <p className="text-gray-600 mb-6">準備生成報告</p>
                    <button
                        onClick={handleGenerateReport}
                        disabled={isLoading}
                        className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                    >
                        {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-print mr-2"></i>}
                        生成 IFRS S2 報告
                    </button>
                </AdaptiveCard>
            ) : (
                <div className="space-y-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center">
                            <i className="fa-solid fa-check-circle text-green-600 text-xl mr-3"></i>
                            <div>
                                <h3 className="font-bold text-green-900">報告已生成</h3>
                                <p className="text-sm text-green-700">
                                    生成時間：{new Date(reportData.generatedAt).toLocaleString()}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleGenerateReport}
                            className="text-sm text-green-700 hover:text-green-900 underline"
                        >
                            重新生成
                        </button>
                    </div>

                    <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
                        <div className="p-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: reportData.html }} />
                    </div>
                </div>
            )}
        </StepWrapper>
    );
};
