import React, { useState, useEffect } from 'react';
// Trigger rebuild
import { ProcedureData } from '../types';
import { ProcedureGenerationService } from './ProcedureGenerationService';

interface Props {
    data: ProcedureData;
    onBack: () => void;
}

export const ManualGenerationStep: React.FC<Props> = ({ data, onBack }) => {
    const [markdown, setMarkdown] = useState<string>('');
    const [isGenerating, setIsGenerating] = useState(true);

    useEffect(() => {
        const generate = async () => {
            setIsGenerating(true);
            // Simulate AI generation delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            const content = ProcedureGenerationService.generateMarkdown(data);
            setMarkdown(content);
            setIsGenerating(false);
        };
        generate();
    }, [data]);

    const handleDownload = () => {
        const blob = new Blob([markdown], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `GHG_Management_Manual_${data.framework.baseYear}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">程序書生成 (Manual Generation)</h2>
                    <button
                        onClick={handleDownload}
                        disabled={isGenerating}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center"
                    >
                        <i className="fa-solid fa-download mr-2"></i>
                        下載 Markdown
                    </button>
                </div>

                {isGenerating ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                        <p className="text-gray-500">AI 正在撰寫程序書...</p>
                        <p className="text-xs text-gray-400 mt-2">整合權責表、定義邊界、評估不確定性...</p>
                    </div>
                ) : (
                    <div className="border border-gray-200 rounded-lg p-6 bg-gray-50 h-[600px] overflow-y-auto font-mono text-sm whitespace-pre-wrap">
                        {markdown}
                    </div>
                )}
            </div>

            <div className="flex justify-start">
                <button onClick={onBack} className="text-gray-600 hover:text-gray-900 px-4 py-2">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    上一步
                </button>
            </div>
        </div>
    );
};
