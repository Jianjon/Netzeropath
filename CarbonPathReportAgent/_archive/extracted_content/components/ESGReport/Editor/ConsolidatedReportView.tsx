import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import type { ReportSection, ReportContents } from '../../../constants/ESGReport/types';
import { GRI_INDEX_MAP } from '../../../constants/ESGReport/editor/griIndexMap';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ConsolidatedReportViewProps {
    reportStructure: ReportSection[];
    reportContents: ReportContents;
    exportedVersions: Record<string, number>;
    onBackToEditor: () => void;
    onUpdateConsolidatedContent: (updates: Record<string, string>) => void;
}

interface TocItem {
    id: string;
    title: string;
    level: number;
}

export const ConsolidatedReportView: React.FC<ConsolidatedReportViewProps> = ({ reportStructure, reportContents, exportedVersions, onBackToEditor, onUpdateConsolidatedContent }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const processedReport = useMemo(() => {
        const tocItems: TocItem[] = [];
        let finalHtml = '';
        const exportedSectionIds = Object.keys(exportedVersions);

        const processSections = (sections: ReportSection[], level: number): boolean => {
            let hasExportedDescendant = false;

            sections.forEach(section => {
                const exportedVersionIndex = exportedVersions[section.id];
                const isExported = exportedVersionIndex !== undefined;
                const hasExportedChildren = section.children ? processSections(section.children, level + 1) : false;

                if (isExported || hasExportedChildren) {
                    hasExportedDescendant = true;
                    tocItems.push({ id: section.id, title: section.title, level });

                    const headingLevel = Math.min(level + 1, 6);
                    finalHtml += `<h${headingLevel} id="section-${section.id}">${section.title}</h${headingLevel}>`;

                    if (isExported) {
                        const contentState = reportContents[section.id];
                        const currentContent = contentState ? contentState.versions[exportedVersionIndex] : '';
                        finalHtml += currentContent;
                    }
                }
            });

            return hasExportedDescendant;
        };

        processSections(reportStructure, 0);

        const griIndexRows = GRI_INDEX_MAP.filter(item => exportedSectionIds.includes(item.sectionId));

        return { html: finalHtml, toc: tocItems, griIndex: griIndexRows };
    }, [reportStructure, reportContents, exportedVersions]);

    useEffect(() => {
        if (contentRef.current && contentRef.current.innerHTML !== processedReport.html) {
            contentRef.current.innerHTML = processedReport.html;
        }
    }, [processedReport.html]);


    const handleBlur = useCallback(() => {
        if (!contentRef.current || !onUpdateConsolidatedContent) return;

        const editedHtml = contentRef.current.innerHTML;
        const updates: Record<string, string> = {};

        const parserDiv = document.createElement('div');
        parserDiv.innerHTML = editedHtml;

        const headings = Array.from(parserDiv.querySelectorAll('h1, h2, h3, h4, h5, h6'));

        headings.forEach((heading) => {
            if (heading.id.startsWith('section-')) {
                const sectionId = heading.id.replace('section-', '');
                let contentHtml = '';
                let nextNode = heading.nextSibling;

                while (nextNode && (headings.indexOf(nextNode as Element) === -1)) {
                    if (nextNode.nodeType === Node.ELEMENT_NODE) {
                        contentHtml += (nextNode as HTMLElement).outerHTML;
                    } else if (nextNode.nodeType === Node.TEXT_NODE) {
                        contentHtml += nextNode.textContent;
                    }
                    nextNode = nextNode.nextSibling;
                }
                updates[sectionId] = contentHtml.trim();
            }
        });

        onUpdateConsolidatedContent(updates);

        if (contentRef.current) {
            contentRef.current.style.transition = 'background-color 0.5s';
            contentRef.current.style.backgroundColor = '#e8f5e9'; // light green
            setTimeout(() => {
                if (contentRef.current) {
                    contentRef.current.style.backgroundColor = '';
                }
            }, 1000);
        }

    }, [onUpdateConsolidatedContent]);

    const handleExportPdf = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        const printContainer = document.getElementById('pdf-export-container');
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

            pdf.save('永續報告書_初稿.pdf');

        } catch (e) {
            console.error("PDF Export Error: ", e);
            setError('匯出 PDF 時發生錯誤。');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="bg-gray-100 p-4 sm:p-6 md:p-8 h-full w-full flex flex-col font-sans">
            <div className="flex-shrink-0 bg-white p-4 rounded-t-lg shadow-md border-b border-gray-200 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">報告書初稿預覽</h1>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={onBackToEditor}
                        className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                    >
                        <i className="fa-solid fa-arrow-left mr-2"></i>返回編輯器
                    </button>
                    <button
                        onClick={handleExportPdf}
                        disabled={isLoading || processedReport.toc.length === 0}
                        className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 disabled:bg-gray-400 transition-colors flex items-center"
                    >
                        <i className={`mr-2 ${isLoading ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-file-pdf'}`}></i>確認匯出 PDF
                    </button>
                </div>
            </div>
            {error && <div className="p-3 text-sm text-red-700 bg-red-100 rounded-b-lg shadow-md">{error}</div>}
            <div
                id="pdf-export-container"
                className="flex-grow bg-white shadow-md rounded-b-lg p-6 sm:p-8 md:p-12 overflow-y-auto"
            >
                <style>{`
                @media print { body { -webkit-print-color-adjust: exact; } #pdf-export-container { font-family: 'Times New Roman', serif; } }
                #pdf-export-container { font-family: 'Helvetica', 'Arial', sans-serif; }
                #pdf-export-container h1 { font-size: 24pt; font-weight: bold; margin-top: 1.5em; margin-bottom: 0.8em; color: #111; line-height: 1.3; border-bottom: 2px solid #4CAF50; padding-bottom: 0.3em; page-break-before: always; }
                #pdf-export-container h1:first-of-type { page-break-before: auto; }
                #pdf-export-container h2 { font-size: 18pt; font-weight: bold; margin-top: 1.5em; margin-bottom: 0.5em; color: #111; line-height: 1.3; page-break-after: avoid; }
                #pdf-export-container h3 { font-size: 14pt; font-weight: bold; margin-top: 1.2em; margin-bottom: 0.5em; page-break-after: avoid; }
                #pdf-export-container p, #pdf-export-container ul, #pdf-export-container ol { margin-bottom: 1em; line-height: 1.6; font-size: 11pt; }
                #pdf-export-container table { width: 100%; border-collapse: collapse; font-size: 9pt; page-break-inside: avoid; margin-top: 1em; margin-bottom: 1em; }
                #pdf-export-container th, #pdf-export-container td { border: 1px solid #ddd; padding: 6px; text-align: left; }
                #pdf-export-container th { background-color: #f2f2f2 !important; font-weight: bold; }
                #pdf-export-container ul, #pdf-export-container ol { padding-left: 20px; }
                #pdf-export-container a { color: #2563eb; text-decoration: none; }
                .toc-list { list-style: none; padding-left: 0; }
                .toc-list a { font-size: 12pt; }
                #editable-content-area:focus { outline: 2px solid #4ade80; }
            `}</style>

                {processedReport.toc.length > 0 ? (
                    <>
                        <h1 id="toc">目錄</h1>
                        <ul className="toc-list mb-12 space-y-1">
                            {processedReport.toc.map(item => (
                                <li key={item.id} style={{ paddingLeft: `${item.level * 20}px` }}>
                                    <a href={`#section-${item.id}`} className="hover:underline text-gray-800 text-base">
                                        {item.title}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div
                            id="editable-content-area"
                            ref={contentRef}
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={handleBlur}
                        />

                        {processedReport.griIndex.length > 0 && (
                            <>
                                <h1 id="gri-index">附錄一、GRI 內容索引表</h1>
                                <table className="w-full my-4 border-collapse border border-gray-300 text-sm">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="border border-gray-300 p-3 text-left font-semibold">GRI 編號</th>
                                            <th className="border border-gray-300 p-3 text-left font-semibold">揭露項目</th>
                                            <th className="border border-gray-300 p-3 text-left font-semibold">對應章節</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {processedReport.griIndex.map((item, index) => (
                                            <tr key={`${item.griCode}-${index}`}>
                                                <td className="border border-gray-300 p-3">{item.griCode}</td>
                                                <td className="border border-gray-300 p-3">{item.description}</td>
                                                <td className="border border-gray-300 p-3">
                                                    <a href={`#section-${item.sectionId}`} className="hover:underline">{item.sectionTitle}</a>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </>
                        )}
                    </>
                ) : (
                    <div className="text-center text-gray-500 py-16">
                        <i className="fa-solid fa-file-lines text-4xl mb-4"></i>
                        <p className="text-lg">報告書初稿尚無內容。</p>
                        <p>請返回編輯器，使用「輸出本章至初稿」按鈕來加入章節。</p>
                    </div>
                )}

            </div>
        </div>
    );
};