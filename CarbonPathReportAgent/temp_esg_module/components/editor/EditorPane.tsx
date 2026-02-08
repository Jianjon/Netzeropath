import React, { useEffect, useRef, useState } from 'react';
import type { ReportSection, ContentHealth, ReportContentState } from '../../types';
import { GoogleGenAI } from '@google/genai';

const CircularProgress: React.FC<{ score: number }> = ({ score }) => {
  const sqSize = 100;
  const strokeWidth = 10;
  const radius = (sqSize - strokeWidth) / 2;
  const viewBox = `0 0 ${sqSize} ${sqSize}`;
  const dashArray = radius * Math.PI * 2;
  const dashOffset = dashArray - dashArray * score / 100;

  let colorClass = 'text-red-500';
  if (score >= 71) {
    colorClass = 'text-green-500';
  } else if (score >= 41) {
    colorClass = 'text-yellow-500';
  }

  return (
    <div className="relative w-24 h-24 flex-shrink-0">
      <svg width={sqSize} height={sqSize} viewBox={viewBox}>
        <circle
          className="text-gray-200"
          cx={sqSize / 2} cy={sqSize / 2} r={radius}
          strokeWidth={`${strokeWidth}px`}
          stroke="currentColor" fill="transparent"
        />
        <circle
          className={`${colorClass} transition-all duration-500`}
          cx={sqSize / 2} cy={sqSize / 2} r={radius}
          strokeWidth={`${strokeWidth}px`}
          transform={`rotate(-90 ${sqSize / 2} ${sqSize / 2})`}
          stroke="currentColor" fill="transparent"
          strokeDasharray={dashArray}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-2xl font-bold ${colorClass}`}>
        {score}
      </span>
    </div>
  );
};

const ContentHealthAnalysis: React.FC<{ 
  result: ContentHealth;
  isVisible: boolean;
  onToggle: () => void;
}> = ({ result, isVisible, onToggle }) => (
  <div className="p-4 bg-gray-50 border-t border-gray-200">
    <button onClick={onToggle} className="w-full flex justify-between items-center text-left focus:outline-none group">
      <h3 className="text-md font-semibold text-gray-800 flex items-center group-hover:text-green-700 transition-colors">
        <i className="fa-solid fa-heart-pulse mr-2 text-green-600"></i>
        文章健康度分析
      </h3>
      <i className={`fa-solid fa-chevron-down text-gray-500 group-hover:text-gray-800 transition-transform duration-300 ${isVisible ? 'rotate-180' : ''}`}></i>
    </button>
    <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isVisible ? 'max-h-96 pt-4' : 'max-h-0'}`}>
        <div className="flex items-start space-x-6">
            <CircularProgress score={result.score} />
            <div>
                <h4 className="font-semibold text-gray-700 mb-2">改善建議：</h4>
                <ul className="space-y-2">
                    {result.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                           <i className="fa-solid fa-lightbulb text-yellow-500 mr-2.5 mt-1 flex-shrink-0"></i>
                           <span>{suggestion}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  </div>
);


interface EditorPaneProps {
  section: ReportSection;
  contentState: ReportContentState;
  onContentChange: (id: string, newContent: string) => void;
  onSwitchVersion: (index: number) => void;
  onNewVersion: () => void;
  onAnalyze: () => Promise<void>;
  onRefine: (action: 'shorten' | 'lengthen') => Promise<void>;
  onPreviewReport: () => Promise<void>;
  onExportVersion: (id: string, versionIndex: number) => void;
  onCancelExport: (id: string) => void;
  exportedVersionIndex?: number;
  analysisResult: ContentHealth | null;
  isLoading: boolean;
  chartToInsert: string | null;
  onChartInserted: () => void;
}

export const EditorPane: React.FC<EditorPaneProps> = ({
  section,
  contentState,
  onContentChange,
  onSwitchVersion,
  onNewVersion,
  onAnalyze,
  onRefine,
  onPreviewReport,
  onExportVersion,
  onCancelExport,
  exportedVersionIndex,
  analysisResult,
  isLoading,
  chartToInsert,
  onChartInserted
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const currentContent = contentState.versions[contentState.activeVersion] || '';
  const [isAnalysisVisible, setIsAnalysisVisible] = useState(true);
  const [isRefining, setIsRefining] = useState(false);
  const [refineSuggestions, setRefineSuggestions] = useState<{ original: string; suggestions: string[] } | null>(null);
  const [selectionRange, setSelectionRange] = useState<Range | null>(null);
  const [lastSelection, setLastSelection] = useState<Range | null>(null);


  const isExported = exportedVersionIndex !== undefined;
  const activeVersion = contentState.activeVersion;

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== currentContent) {
      editorRef.current.innerHTML = currentContent;
    }
  }, [currentContent]);
  
  useEffect(() => {
    if (analysisResult) {
      setIsAnalysisVisible(true);
    }
  }, [analysisResult]);

    useEffect(() => {
    if (chartToInsert && editorRef.current) {
        const sel = window.getSelection();
        if (lastSelection) {
            sel?.removeAllRanges();
            sel?.addRange(lastSelection);
        } else {
            // Fallback: insert at the end
            editorRef.current.focus();
            const range = document.createRange();
            range.selectNodeContents(editorRef.current);
            range.collapse(false);
            sel?.removeAllRanges();
            sel?.addRange(range);
        }
        
        const chartContainer = document.createElement('div');
        chartContainer.innerHTML = chartToInsert;
        chartContainer.contentEditable = "false";
        chartContainer.style.margin = "1em 0";
        chartContainer.style.padding = "1em";
        chartContainer.style.border = "1px solid #e5e7eb";
        chartContainer.style.borderRadius = "0.5rem";
        chartContainer.className = "generated-chart-container";
        
        const selRange = sel?.getRangeAt(0);
        selRange?.deleteContents();
        selRange?.insertNode(chartContainer);

        const newPara = document.createElement('p');
        newPara.innerHTML = '<br>';
        chartContainer.after(newPara);

        const newRange = document.createRange();
        newRange.setStart(newPara, 0);
        newRange.collapse(true);
        sel?.removeAllRanges();
        sel?.addRange(newRange);

        onChartInserted();
        if (editorRef.current) {
          onContentChange(section.id, editorRef.current.innerHTML);
        }
    }
  }, [chartToInsert, onChartInserted, lastSelection, onContentChange, section.id]);


  const handleBlur = () => {
    if (editorRef.current) {
      onContentChange(section.id, editorRef.current.innerHTML);
    }
  };

  const handleSave = () => {
    if (editorRef.current) {
      onContentChange(section.id, editorRef.current.innerHTML);
    }
  }
  
  const handleFormat = (command: string, value: string | null = null) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(command, false, value);
    }
  };

  const handleCreateLink = () => {
    const url = prompt("請輸入連結網址 (URL):");
    if (url) {
        handleFormat('createLink', url);
    }
  };

  const saveSelection = () => {
    if(document.activeElement === editorRef.current) {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
            setLastSelection(selection.getRangeAt(0).cloneRange());
        }
    }
  };


  const handleRequestRefinement = async () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.toString().trim() === '') {
        alert('請先選取您想潤飾的文字。');
        return;
    }
    
    const range = selection.getRangeAt(0).cloneRange();
    const selectedText = selection.toString();
    
    setSelectionRange(range);
    setIsRefining(true);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = `你是一位專業的文案編輯。請針對以下文字，提供三種不同的潤飾建議，讓它更精簡、更專業或更有說服力。請嚴格以 JSON 陣列的格式回傳，陣列中包含三個字串。例如：["建議一", "建議二", "建議三"]。\n\n---原始文字---\n${selectedText}`;
        
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: 'application/json' } });
        
        const jsonString = response.text.replace(/^```json\s*/, '').replace(/```$/, '').trim();
        const suggestions = JSON.parse(jsonString);

        if (Array.isArray(suggestions) && suggestions.every(s => typeof s === 'string')) {
            setRefineSuggestions({ original: selectedText, suggestions });
        } else {
            throw new Error("AI 回應格式不符。");
        }
    } catch (e) {
        console.error(e);
        alert('潤飾建議生成失敗，請稍後再試。');
    } finally {
        setIsRefining(false);
    }
  };

  const handleApplySuggestion = (suggestion: string) => {
    if (!selectionRange || !editorRef.current) return;

    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(selectionRange);
    
    document.execCommand('insertText', false, suggestion);
    
    onContentChange(section.id, editorRef.current.innerHTML);

    handleCloseRefineModal();
  };

  const handleCloseRefineModal = () => {
    setRefineSuggestions(null);
    setSelectionRange(null);
  };


  const renderExportButton = () => {
    if (isExported) {
      if (exportedVersionIndex === activeVersion) {
        return (
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1.5 text-sm font-medium text-green-800 bg-green-100 rounded-md flex items-center">
              <i className="fa-solid fa-check mr-2"></i>V{activeVersion + 1} 已輸出
            </span>
            <button
              onClick={() => onCancelExport(section.id)}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
            >
              取消
            </button>
          </div>
        );
      } else {
        return (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">
              (V{exportedVersionIndex + 1} 已輸出)
            </span>
            <button
              onClick={() => onExportVersion(section.id, activeVersion)}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center"
            >
              <i className="fa-solid fa-exchange-alt mr-2 text-orange-500"></i>改為輸出 V{activeVersion + 1}
            </button>
          </div>
        );
      }
    } else {
      return (
        <button 
          onClick={() => onExportVersion(section.id, activeVersion)}
          disabled={isLoading}
          className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-50 disabled:text-gray-400 transition-colors flex items-center"
        >
          <i className="fa-solid fa-file-export mr-2 text-green-600"></i>輸出至初稿
        </button>
      );
    }
  };

  const FormatButton: React.FC<{ title: string; command: string; icon: string; onClick?: () => void }> = ({ title, command, icon, onClick }) => (
    <button
        title={title}
        onMouseDown={e => e.preventDefault()}
        onClick={onClick || (() => handleFormat(command))}
        className="w-8 h-8 flex items-center justify-center text-gray-600 rounded hover:bg-gray-200 hover:text-gray-800 transition-colors focus:outline-none"
    >
        <i className={`fa-solid ${icon}`}></i>
    </button>
  );


  return (
    <>
    {refineSuggestions && (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in-fast"
        onClick={handleCloseRefineModal}
      >
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-2xl m-4 transform transition-transform duration-300 scale-100 flex flex-col"
          onClick={e => e.stopPropagation()}
        >
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                <h3 className="text-lg font-bold text-gray-800 flex items-center">
                  <i className="fa-solid fa-wand-magic-sparkles mr-3 text-purple-500"></i>
                  AI 潤飾建議
                </h3>
                <button onClick={handleCloseRefineModal} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="p-3 bg-gray-100 rounded-md border border-gray-200">
                  <p className="text-sm font-semibold text-gray-600">原文：</p>
                  <p className="text-gray-800 mt-1 italic">"{refineSuggestions.original}"</p>
                </div>
                <ul className="space-y-3">
                    {refineSuggestions.suggestions.map((suggestion, index) => (
                      <li key={index}>
                          <button 
                            onClick={() => handleApplySuggestion(suggestion)} 
                            className="w-full text-left p-4 bg-white border border-gray-300 rounded-lg hover:bg-green-50 hover:border-green-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 group"
                          >
                            <p className="text-gray-700 group-hover:text-gray-900">{suggestion}</p>
                          </button>
                      </li>
                    ))}
                </ul>
            </div>
            <div className="p-4 bg-gray-50 rounded-b-lg border-t text-right">
                <button 
                    onClick={handleCloseRefineModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                >
                    取消
                </button>
            </div>
        </div>
      </div>
    )}
    <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex justify-between items-center flex-wrap gap-2 flex-shrink-0">
        <h2 className="text-xl font-bold text-gray-800 truncate">{section.title}</h2>
        <div className="flex items-center space-x-2">
          {contentState.versions.map((_, index) => (
            <button
              key={index}
              onClick={() => onSwitchVersion(index)}
              className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${
                contentState.activeVersion === index
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              V{index + 1}
            </button>
          ))}
          <button onClick={onNewVersion} className="px-3 py-1 text-sm font-semibold bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-md transition-colors">
            <i className="fa-solid fa-plus"></i> 新版本
          </button>
        </div>
      </div>

      <div className="p-3 border-b border-gray-200 flex justify-between items-center flex-wrap gap-3 flex-shrink-0">
        <div className="flex items-center space-x-2">
           <button onClick={handleSave} className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
             <i className="fa-solid fa-save mr-2 text-gray-500"></i>儲存
           </button>
           {renderExportButton()}
        </div>
        <div className="flex items-center space-x-2">
           <button 
             onClick={onAnalyze} 
             disabled={isLoading}
             className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-50 disabled:text-gray-400 transition-colors flex items-center"
           >
             <i className={`mr-2 text-indigo-600 ${isLoading && !analysisResult ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-heart-pulse'}`}></i>分析健康度
           </button>
           <button 
             onClick={onPreviewReport} 
             disabled={isLoading}
             className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-50 disabled:text-gray-400 transition-colors flex items-center"
           >
             <i className={`mr-2 text-red-600 ${isLoading ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-file-pdf'}`}></i>預覽報告書
           </button>
        </div>
      </div>

      <div className="p-3 border-b border-gray-200 bg-gray-50 flex items-center justify-center space-x-3 flex-shrink-0">
        <span className="text-sm font-semibold text-gray-600">AI 潤飾工具:</span>
        <button onClick={handleRequestRefinement} disabled={isLoading || isRefining} className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition-colors flex items-center">
            {isRefining ? <i className="fa-solid fa-spinner fa-spin mr-2 text-purple-500"></i> : <i className="fa-solid fa-wand-magic-sparkles mr-2 text-purple-500"></i>}
            潤飾
        </button>
        <button onClick={() => onRefine('shorten')} disabled={isLoading || isRefining} className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition-colors">
            <i className="fa-solid fa-compress mr-2 text-blue-500"></i>縮短
        </button>
        <button onClick={() => onRefine('lengthen')} disabled={isLoading || isRefining} className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition-colors">
            <i className="fa-solid fa-expand mr-2 text-orange-500"></i>加長
        </button>
      </div>
      
      <div className="p-2 border-b border-gray-200 bg-gray-50 flex items-center space-x-1 flex-shrink-0">
        <FormatButton title="粗體" command="bold" icon="fa-bold" />
        <FormatButton title="斜體" command="italic" icon="fa-italic" />
        <FormatButton title="底線" command="underline" icon="fa-underline" />
        <div className="w-px h-5 bg-gray-300 mx-2"></div>
        <FormatButton title="項目符號列表" command="insertUnorderedList" icon="fa-list-ul" />
        <FormatButton title="編號列表" command="insertOrderedList" icon="fa-list-ol" />
        <div className="w-px h-5 bg-gray-300 mx-2"></div>
        <FormatButton title="插入連結" command="createLink" icon="fa-link" onClick={handleCreateLink} />
      </div>

      <div className="p-6 md:p-8 flex-grow overflow-y-auto min-h-0">
        <div
          ref={editorRef}
          contentEditable
          onBlur={handleBlur}
          onMouseUp={saveSelection}
          onKeyUp={saveSelection}
          onFocus={saveSelection}
          className="prose max-w-none w-full focus:outline-none p-4 rounded-lg bg-white ring-1 ring-inset ring-gray-200 focus:ring-2 focus:ring-green-500"
        />
      </div>
      
      {isLoading && !analysisResult && (
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-center text-gray-600 flex-shrink-0">
          <i className="fa-solid fa-spinner fa-spin mr-2"></i>AI 處理中，請稍候...
        </div>
      )}
      
      {analysisResult && (
        <div className="flex-shrink-0">
            <ContentHealthAnalysis 
                result={analysisResult} 
                isVisible={isAnalysisVisible}
                onToggle={() => setIsAnalysisVisible(prev => !prev)}
            />
        </div>
      )}
    </div>
    </>
  );
};