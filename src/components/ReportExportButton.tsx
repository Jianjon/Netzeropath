import React, { useState } from 'react';
import { FileDown, FileText, Loader2 } from 'lucide-react';
import { reportGenerator } from '@/services/ReportGeneratorService';
import { useProjectStore } from '@/stores/projectStore';

interface ReportExportButtonProps {
    className?: string;
}

export const ReportExportButton: React.FC<ReportExportButtonProps> = ({ className }) => {
    const { sharedContext } = useProjectStore();
    const [loading, setLoading] = useState(false);

    const handleExport = async (type: 'pdf' | 'md') => {
        if (!sharedContext.companyProfile || !sharedContext.sasbClassification) {
            alert('請先完成公司基本資料設定');
            return;
        }

        setLoading(true);
        try {
            const data = {
                profile: sharedContext.companyProfile as any, // Cast for compatibility
                sasb: sharedContext.sasbClassification as any // Cast for compatibility
            };

            if (type === 'md') {
                const text = await reportGenerator.generateMarkdown(data);
                const blob = new Blob([text], { type: 'text/markdown' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `report_${data.profile.basicInfo.name}.md`;
                a.click();
            } else {
                const blob = await reportGenerator.generatePDF(data);
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `report_${data.profile.basicInfo.name}.pdf`;
                a.click();
            }
        } catch (error) {
            console.error('Export failed', error);
            alert('匯出失敗');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`flex items-center space-x-2 ${className}`}>
            <button
                onClick={() => handleExport('md')}
                disabled={loading}
                className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm transition-colors border border-slate-700"
            >
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileText className="w-4 h-4 mr-2" />}
                匯出 Markdown
            </button>
            <button
                onClick={() => handleExport('pdf')}
                disabled={loading}
                className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm transition-colors border border-slate-700"
            >
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileDown className="w-4 h-4 mr-2" />}
                匯出 PDF
            </button>
        </div>
    );
};
