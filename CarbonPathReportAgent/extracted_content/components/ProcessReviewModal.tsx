import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CompanyProfile, NestedRiskSelection, AnalysisScores, ScenarioAnalysisResult, StrategyItem, KpiItem, GHGData, ReportGenerationResult } from './TCFDSimulator';

interface ProcessReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: {
        profile: CompanyProfile;
        riskSelection: NestedRiskSelection;
        scores: AnalysisScores;
        scenarios: Record<string, Record<string, ScenarioAnalysisResult>>;
        strategies: StrategyItem[];
        metrics: KpiItem[];
        ghg: GHGData;
        report: ReportGenerationResult | null;
    };
}

export const ProcessReviewModal: React.FC<ProcessReviewModalProps> = ({ isOpen, onClose, data }) => {
    const contentRef = useRef<HTMLDivElement>(null);

    if (!isOpen) return null;

    const handleDownloadPDF = async () => {
        if (!contentRef.current) return;

        try {
            const canvas = await html2canvas(contentRef.current, {
                scale: 2,
                useCORS: true,
                logging: false
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
            const imgX = (pdfWidth - imgWidth * ratio) / 2;
            const imgY = 30;

            // Add Title
            pdf.setFontSize(20);
            pdf.text('TCFD 分析過程全紀錄', 105, 20, { align: 'center' });

            // Add Content (This is a simplified single-page approach, for long content we might need multi-page logic)
            // For a "pop-out" summary, we'll try to fit or scale, or just add image.
            // Given the likely length, we should probably just add the image and let it span/cut or handle multi-page if complex.
            // For now, let's just add the image scaled to fit width.

            const imgComponentWidth = pdfWidth - 20;
            const imgComponentHeight = (canvas.height * imgComponentWidth) / canvas.width;

            // If height > page height, we need to split. But for MVP, let's just add it.
            if (imgComponentHeight > pdfHeight - 40) {
                // Simple multi-page handling
                let heightLeft = imgComponentHeight;
                let position = 30;
                let pageData = canvas.toDataURL('image/png', 1.0);

                pdf.addImage(pageData, 'PNG', 10, position, imgComponentWidth, imgComponentHeight);
                heightLeft -= (pdfHeight - 30);

                while (heightLeft >= 0) {
                    position = heightLeft - imgComponentHeight;
                    pdf.addPage();
                    pdf.addImage(pageData, 'PNG', 10, position, imgComponentWidth, imgComponentHeight);
                    heightLeft -= pdfHeight;
                }
            } else {
                pdf.addImage(imgData, 'PNG', 10, imgY, imgComponentWidth, imgComponentHeight);
            }

            pdf.save('TCFD_Process_Review.pdf');
        } catch (error) {
            console.error('PDF Generation failed', error);
            alert('PDF 生成失敗，請稍後再試。');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-2xl font-bold text-gray-800">TCFD 分析過程全紀錄</h2>
                    <div className="flex gap-4">
                        <button
                            onClick={handleDownloadPDF}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center"
                        >
                            <i className="fa-solid fa-file-pdf mr-2"></i>
                            下載過程 PDF
                        </button>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            <i className="fa-solid fa-times text-xl"></i>
                        </button>
                    </div>
                </div>

                <div className="flex-grow overflow-y-auto p-8 bg-gray-50" ref={contentRef}>
                    <div className="space-y-8">
                        {/* Step 1 Summary */}
                        <section className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Step 1: 公司基本資料</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div><span className="font-semibold">產業:</span> {data.profile.industry}</div>
                                <div><span className="font-semibold">營收:</span> {data.profile.revenue}</div>
                                <div><span className="font-semibold">營運地區:</span> {data.profile.regions.join(', ')}</div>
                                <div><span className="font-semibold">價值鏈:</span> {data.profile.valueChain.join(', ')}</div>
                                <div className="col-span-2 mt-2">
                                    <span className="font-semibold">治理架構:</span>
                                    <ul className="list-disc list-inside ml-2 mt-1 text-gray-600">
                                        <li>董事會: {data.profile.governance?.boardOversight || '未填寫'}</li>
                                        <li>管理層: {data.profile.governance?.managementRole || '未填寫'}</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Step 2 Summary */}
                        <section className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Step 2: 風險與機會鑑別</h3>
                            <div className="space-y-2">
                                <h4 className="font-semibold text-gray-700">轉型風險</h4>
                                <div className="flex flex-wrap gap-2">
                                    {Object.values(data.riskSelection.transitionRisks).flat().map((r, i) => (
                                        <span key={i} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">{r}</span>
                                    ))}
                                </div>
                                <h4 className="font-semibold text-gray-700 mt-2">實體風險</h4>
                                <div className="flex flex-wrap gap-2">
                                    {Object.values(data.riskSelection.physicalRisks).flat().map((r, i) => (
                                        <span key={i} className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">{r}</span>
                                    ))}
                                </div>
                                <h4 className="font-semibold text-gray-700 mt-2">機會</h4>
                                <div className="flex flex-wrap gap-2">
                                    {Object.values(data.riskSelection.opportunities).flat().map((r, i) => (
                                        <span key={i} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">{r}</span>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Step 3 Summary */}
                        <section className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Step 3: 風險評估 (矩陣分析)</h3>
                            <p className="text-sm text-gray-600 mb-2">已評分項目數: {Object.keys(data.scores).length}</p>
                            {/* Could add a mini matrix visualization here if needed, but text summary is fine for now */}
                        </section>

                        {/* Step 4 Summary */}
                        <section className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Step 4: 情境分析</h3>
                            <div className="space-y-4">
                                {Object.entries(data.scenarios).map(([risk, scenarios]) => (
                                    <div key={risk} className="border-l-4 border-blue-500 pl-3">
                                        <h4 className="font-bold text-sm">{risk}</h4>
                                        <div className="text-xs text-gray-600 mt-1">
                                            {Object.entries(scenarios).map(([scenarioName, result]) => (
                                                <div key={scenarioName} className="mt-1">
                                                    <span className="font-semibold">{scenarioName}:</span> {result.financial_implication.substring(0, 50)}...
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Step 5 Summary */}
                        <section className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Step 5: 策略回應</h3>
                            <ul className="space-y-2">
                                {data.strategies.map(s => (
                                    <li key={s.id} className="text-sm bg-gray-50 p-2 rounded">
                                        <span className="font-semibold text-blue-600">[{s.category}]</span> {s.strategy_text}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Step 6 Summary */}
                        <section className="bg-white p-6 rounded-lg shadow-sm border">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Step 6: 指標與目標</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <h4 className="font-semibold">GHG Emissions</h4>
                                    <ul className="list-disc list-inside text-gray-600">
                                        <li>Scope 1: {data.ghg.scope1 || '-'}</li>
                                        <li>Scope 2: {data.ghg.scope2 || '-'}</li>
                                        <li>Scope 3: {data.ghg.scope3 || '-'}</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-semibold">自定義指標</h4>
                                    <ul className="list-disc list-inside text-gray-600">
                                        {data.metrics.map(m => (
                                            <li key={m.id}>{m.kpiName}: {m.target}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};
