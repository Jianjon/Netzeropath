import React, { useState, useCallback, useMemo } from 'react';
import type { MaterialIssue, StakeholderGroup, ImpactScores, FinancialImpactScores } from '../../../constants/ESGReport/types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { MaterialityMatrix } from './MaterialityMatrix';
import { INDUSTRIES } from '../../../constants/ESGReport/materialityPresets';
import { DoubleMaterialityMatrix } from './DoubleMaterialityMatrix';

interface MaterialityReportViewProps {
    selectedIndustry: string;
    selectedIssues: MaterialIssue[];
    stakeholderGroups: StakeholderGroup[];
    impactScores: ImpactScores;
    financialImpactScores: FinancialImpactScores;
    thresholds: { posL: number; posI: number; negL: number; negI: number };
    negativeThresholdMode: 'both' | 'impactOnly';
    materialTopics: MaterialIssue[];
    doubleMaterialTopics: MaterialIssue[];
    onBackToEditor: () => void;
}

export const MaterialityReportView: React.FC<MaterialityReportViewProps> = ({
    selectedIndustry,
    selectedIssues,
    stakeholderGroups,
    impactScores,
    financialImpactScores,
    thresholds,
    negativeThresholdMode,
    materialTopics,
    doubleMaterialTopics,
    onBackToEditor,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const hasDoubleMaterialityData = Object.keys(financialImpactScores).length > 0;

    const industryName = useMemo(() => INDUSTRIES.find(i => i.key === selectedIndustry)?.name || '未指定產業', [selectedIndustry]);
    const totalRespondents = stakeholderGroups.reduce((sum, group) => sum + (Number(group.count) || 0), 0);
    const assessableIssues = useMemo(() => selectedIssues.filter(issue => !issue.gri.includes('GRI 2-')), [selectedIssues]);

    const handleExportPdf = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        const printContainer = document.getElementById('materiality-report-export-container');
        if (!printContainer) {
            setError('無法找到匯出容器。');
            setIsLoading(false);
            return;
        }

        try {
            // 使用 html2canvas 將內容渲染為圖片，解決中文亂碼問題
            const canvas = await html2canvas(printContainer, {
                scale: 2, // 提高解析度
                useCORS: true,
                logging: false,
                windowWidth: printContainer.scrollWidth,
                windowHeight: printContainer.scrollHeight
            });

            const imgData = canvas.toDataURL('image/png');

            // 設定 PDF 為 A4 大小 (210mm x 297mm)
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            // 計算圖片在 PDF 中的高度
            const imgProps = pdf.getImageProperties(imgData);
            const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

            let heightLeft = imgHeight;
            let position = 0;

            // 第一頁
            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
            heightLeft -= pdfHeight;

            // 處理分頁
            while (heightLeft > 0) {
                position = position - pdfHeight; // 將圖片向上移動一頁的高度
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;
            }

            pdf.save(`${industryName}_重大性分析報告.pdf`);

        } catch (e) {
            console.error("PDF Export Error: ", e);
            setError('匯出 PDF 時發生錯誤。請確認您的瀏覽器是否支援此功能。');
        } finally {
            setIsLoading(false);
        }
    }, [industryName]);

    return (
        <div className="bg-gray-100 p-4 sm:p-6 md:p-8 h-full w-full flex flex-col font-sans animate-fade-in">
            <div className="flex-shrink-0 bg-white p-4 rounded-t-lg shadow-md border-b border-gray-200 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">重大性分析報告預覽</h1>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={onBackToEditor}
                        className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                    >
                        <i className="fa-solid fa-arrow-left mr-2"></i>返回編輯器
                    </button>
                    <button
                        onClick={handleExportPdf}
                        disabled={isLoading || materialTopics.length === 0}
                        className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 disabled:bg-gray-400 transition-colors flex items-center"
                    >
                        <i className={`mr-2 ${isLoading ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-file-pdf'}`}></i>確認匯出 PDF
                    </button>
                </div>
            </div>
            {error && <div className="p-3 text-sm text-red-700 bg-red-100 rounded-b-lg shadow-md">{error}</div>}

            <div id="materiality-report-export-container" className="flex-grow bg-white shadow-md rounded-b-lg p-6 sm:p-8 md:p-12 overflow-y-auto">
                <style>{`
                @media print { body { -webkit-print-color-adjust: exact; } #materiality-report-export-container { font-family: 'Times New Roman', serif; } }
                #materiality-report-export-container h1 { font-size: 24pt; font-weight: bold; margin-bottom: 0.8em; color: #111; line-height: 1.3; border-bottom: 2px solid #4CAF50; padding-bottom: 0.3em; }
                #materiality-report-export-container h2 { font-size: 18pt; font-weight: bold; margin-top: 1.5em; margin-bottom: 0.5em; color: #111; line-height: 1.3; page-break-after: avoid; }
                #materiality-report-export-container h3 { font-size: 14pt; font-weight: bold; margin-top: 1.2em; margin-bottom: 0.5em; page-break-after: avoid; }
                #materiality-report-export-container p, #materiality-report-export-container ul { margin-bottom: 1em; line-height: 1.6; font-size: 11pt; }
                #materiality-report-export-container table { width: 100%; border-collapse: collapse; font-size: 9pt; page-break-inside: avoid; margin-top: 1em; margin-bottom: 1em; }
                #materiality-report-export-container th, #materiality-report-export-container td { border: 1px solid #ddd; padding: 6px; text-align: left; }
                #materiality-report-export-container th { background-color: #f2f2f2 !important; font-weight: bold; }
                #materiality-report-export-container ul { padding-left: 20px; list-style: disc; }
            `}</style>

                <h1>{industryName} 重大性分析報告</h1>

                <h2>1. 分析方法論</h2>
                <h3>1.1 組織脈絡與利害關係人</h3>
                <p><strong>產業別：</strong>{industryName}</p>
                <p><strong>利害關係人類別：</strong>本次分析主要議合的利害關係人群體包含 {stakeholderGroups.map(g => g.name).join('、')}，共規劃回收 {totalRespondents} 份問卷。</p>

                <h3>1.2 候選重大議題</h3>
                <p>經由產業對標與內部討論，共篩選出 {selectedIssues.length} 項候選重大議題進行後續評估。</p>

                <h2>2. 衝擊重大性分析 (外部視角)</h2>
                <p>我們從「正面衝擊 (機會)」與「負面衝擊 (風險)」兩個維度，對候選議題進行「發生可能性」與「對環境/社會的衝擊程度」的評估，並將結果繪製成以下矩陣圖。</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', pageBreakInside: 'avoid' }}>
                    <MaterialityMatrix title="正面衝擊 (機會)" issues={assessableIssues} scores={impactScores} thresholdX={thresholds.posI} thresholdY={thresholds.posL} xKey="posI" yKey="posL" />
                    <MaterialityMatrix title="負面衝擊 (風險)" issues={assessableIssues} scores={impactScores} thresholdX={thresholds.negI} thresholdY={thresholds.negL} xKey="negI" yKey="negL" isImpactOnlyMode={negativeThresholdMode === 'impactOnly'} />
                </div>

                <h2>3. 初步重大主題</h2>
                <p>根據上述衝擊重大性分析及設定的閥值，初步鑑別出以下 {materialTopics.length} 項重大主題：</p>
                {materialTopics.length > 0 ? (
                    <ul>
                        {materialTopics.map(issue => <li key={issue.id}><strong>{issue.name}</strong></li>)}
                    </ul>
                ) : (
                    <p>尚無重大主題。</p>
                )}

                {hasDoubleMaterialityData && (
                    <>
                        <h2 style={{ pageBreakBefore: 'always' }}>4. 雙重重大性分析 (內部視角)</h2>
                        <p>針對初步鑑別出的重大主題，並加入內部經濟考量新增的議題，我們進一步邀請內部高階管理層與主要股東，從「對企業財務的衝擊/機會」維度進行評估，以完成雙重重大性分析。</p>
                        <div style={{ pageBreakInside: 'avoid' }}>
                            <DoubleMaterialityMatrix
                                materialTopics={materialTopics}
                                impactScores={impactScores}
                                financialImpactScores={financialImpactScores}
                            />
                        </div>

                        <h2>5. 最終雙重重大主題</h2>
                        <p>綜合衝擊重大性與財務重大性兩個維度，最終鑑別出以下 {doubleMaterialTopics.length} 項雙重重大主題，將作為本年度永續報告書最高優先級的揭露項目：</p>
                        {doubleMaterialTopics.length > 0 ? (
                            <ul>
                                {doubleMaterialTopics.map(issue => <li key={issue.id}><strong>{issue.name}</strong></li>)}
                            </ul>
                        ) : (
                            <p>尚無符合雙重重大性標準的主題。</p>
                        )}
                    </>
                )}

                <h2>{hasDoubleMaterialityData ? '6.' : '4.'} 結論</h2>
                <p>本次重大性分析的過程與結果，將提報至本公司董事會（或永續發展委員會）進行最終檢視與核准，以確保決策的最高層級支持，並為後續的管理方針與報告書撰寫奠定穩固基礎。</p>
            </div>
        </div>
    );
};