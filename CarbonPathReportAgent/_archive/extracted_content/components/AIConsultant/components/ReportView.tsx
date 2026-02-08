import React, { useState } from 'react';
import { SparklesIcon, SaveIcon } from './Icons';

interface ReportViewProps {
  reportContent: string;
  onRestart: () => void;
}

const ReportView: React.FC<ReportViewProps> = ({ reportContent, onRestart }) => {
    
    const renderMarkdown = (markdown: string) => {
        const elements = [];
        const lines = markdown.split('\n');
        let listItems: React.ReactNode[] = [];

        const flushList = () => {
            if (listItems.length > 0) {
                elements.push(
                    <ul key={`ul-${elements.length}`} className="list-disc pl-6 space-y-2 my-4">
                        {listItems}
                    </ul>
                );
                listItems = [];
            }
        };

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
                const itemContent = line.substring(line.indexOf(' ') + 1);
                const boldRegex = /\*\*(.*?)\*\*/g;
                const parts = itemContent.split(boldRegex);
                const renderedParts = parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
                listItems.push(<li key={`li-${i}`} className="text-slate-700 leading-relaxed">{renderedParts}</li>);
                continue;
            }

            flushList();

            if (line.startsWith('### ')) {
                elements.push(<h3 key={`h3-${i}`} className="text-xl font-semibold text-slate-800 mt-6 mb-2">{line.substring(4)}</h3>);
            } else if (line.startsWith('## ')) {
                elements.push(<h2 key={`h2-${i}`} className="text-2xl font-bold text-slate-800 mt-8 mb-3">{line.substring(3)}</h2>);
            } else if (line.startsWith('# ')) {
                elements.push(<h1 key={`h1-${i}`} className="text-3xl font-bold text-slate-900 mt-10 mb-4">{line.substring(2)}</h1>);
            } else if (line.trim() !== '') {
                elements.push(<p key={`p-${i}`} className="text-slate-700 leading-relaxed my-4">{line}</p>);
            }
        }
        
        flushList();

        return elements;
    };
    
  return (
    <div className="bg-slate-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 sm:p-12 rounded-2xl shadow-lg border border-slate-200">
        <div className="text-center border-b border-slate-200 pb-6 mb-8">
          <SparklesIcon className="mx-auto h-12 w-12 text-sky-500" />
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-4">您的行動計畫</h1>
          <p className="mt-3 text-slate-600 leading-relaxed">
            這是根據您的公司背景與學習狀況，由 AI 顧問產生的專屬導入建議。
          </p>
        </div>

        <div className="prose prose-slate max-w-none">
            {reportContent ? renderMarkdown(reportContent) : (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                  <SparklesIcon className="w-16 h-16 text-sky-500 animate-pulse" />
                  <h3 className="mt-4 text-xl font-semibold text-slate-700">正在為您即時生成報告...</h3>
                  <p className="mt-2 text-slate-500">內容將會陸續顯示，請稍候。</p>
              </div>
            )}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={onRestart}
            className="w-full sm:w-auto px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
          >
            返回主畫面
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportView;