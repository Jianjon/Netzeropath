import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { Upload, FileText, Globe, X, CheckCircle2 } from 'lucide-react';

const Step3_DataSources: React.FC = () => {
    const { data, updateField, addUnknownItem } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isDragging, setIsDragging] = useState(false);

    const handleFileUpload = (files: FileList | null) => {
        if (!files) return;

        Array.from(files).forEach(file => {
            // Mock file parsing - in production, this would call DocumentParserAgent
            const newDoc = {
                name: file.name,
                extractedInfo: `從 ${file.name} 提取的資訊將顯示在這裡...`,
            };
            updateField('uploadedDocuments', [...data.uploadedDocuments, newDoc]);
        });

        addAssistantMessage(
            `已收到 ${files.length} 個文件。AI 正在分析文件內容以提取關鍵資訊...`,
            { stepId: state.currentStep, agentName: 'DocumentParserAgent' }
        );
    };

    const handleRemoveDocument = (index: number) => {
        const newDocs = data.uploadedDocuments.filter((_, i) => i !== index);
        updateField('uploadedDocuments', newDocs);
    };

    const handleUnknown = (field: string) => {
        addUnknownItem({
            field,
            stepId: state.currentStep,
            stepName: '資料來源',
        });
        addAssistantMessage(
            `您標記了「${field}」為不確定。\n\n上傳公司文件（如年報、永續報告）可以幫助 AI 更準確地分析貴公司的背景資訊。如果目前沒有這些資料，可以在之後補充。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    return (
        <div className="step-3-data-sources space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">資料來源</h2>
                <p className="text-slate-600">
                    上傳公司文件或提供網站連結，AI 將自動提取關鍵資訊以豐富公司輪廓。
                </p>
            </div>

            {/* Scope Confirmation (AI Context) */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-indigo-900 mb-2">本次評估範圍 (Scope Confirmation)</h3>
                <p className="text-indigo-700 mb-4 text-sm">
                    AI 將根據您選擇的產業領域，解析下列上傳文件的關聯性。
                </p>
                <div className="flex flex-wrap gap-3">
                    {data.sasbSectors.map(s => (
                        <span key={s} className="px-3 py-1 bg-white border border-indigo-200 rounded-lg text-xs font-bold text-indigo-800 shadow-sm">
                            {s}
                        </span>
                    ))}
                    {data.sasbIndustries.map(i => (
                        <span key={i} className="px-3 py-1 bg-indigo-600 rounded-lg text-xs text-white shadow-sm">
                            {i}
                        </span>
                    ))}
                    {data.sasbSectors.length === 0 && <span className="text-slate-500 text-sm italic">未選擇產業 (請返回上一步設定)</span>}
                </div>
            </div>

            {/* File Upload Zone */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-slate-700">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold">上傳公司文件</h3>
                    </div>
                    <button
                        onClick={() => handleUnknown('公司文件')}
                        className="text-xs text-slate-500 hover:text-blue-600"
                    >
                        沒有可上傳的文件
                    </button>
                </div>

                {/* Drag & Drop Zone */}
                <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        handleFileUpload(e.dataTransfer.files);
                    }}
                    className={`
                        border-2 border-dashed rounded-lg p-8 text-center transition-all
                        ${isDragging
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-300 hover:border-slate-400'
                        }
                    `}
                >
                    <Upload className={`w-10 h-10 mx-auto mb-3 ${isDragging ? 'text-blue-500' : 'text-slate-400'}`} />
                    <p className="text-slate-600 mb-2">
                        拖拽文件到此處，或
                        <label className="text-blue-600 hover:underline cursor-pointer mx-1">
                            點擊選擇
                            <input
                                type="file"
                                multiple
                                accept=".pdf,.doc,.docx,.xlsx"
                                onChange={(e) => handleFileUpload(e.target.files)}
                                className="hidden"
                            />
                        </label>
                    </p>
                    <p className="text-xs text-slate-500">
                        支援 PDF、Word、Excel 格式（建議：年報、永續報告、公司簡介）
                    </p>
                </div>

                {/* Uploaded Files List with Editable Extraction */}
                {data.uploadedDocuments.length > 0 && (
                    <div className="mt-6 space-y-4">
                        <h3 className="font-semibold text-slate-700">文件解析結果</h3>
                        {data.uploadedDocuments.map((doc, index) => (
                            <div key={index} className="bg-slate-50 rounded-xl border border-slate-200 p-4 transition-all hover:border-blue-300">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        <span className="font-bold text-slate-800">{doc.name}</span>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveDocument(index)}
                                        className="text-xs text-red-500 hover:text-red-700 hover:underline"
                                    >
                                        移除此文件
                                    </button>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-200">
                                    <label className="block text-xs font-medium text-slate-500 mb-1 px-1">AI 摘要內容 (可編輯)</label>
                                    <textarea
                                        value={doc.extractedInfo}
                                        onChange={(e) => {
                                            const newDocs = [...data.uploadedDocuments];
                                            newDocs[index].extractedInfo = e.target.value;
                                            updateField('uploadedDocuments', newDocs);
                                        }}
                                        className="w-full text-sm text-slate-700 p-2 focus:outline-none focus:bg-blue-50/50 rounded min-h-[80px]"
                                        placeholder="AI 將在此填入分析後的關鍵資訊..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Website URL */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Globe className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold">公司網站</h3>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                        官方網站網址
                    </label>
                    <input
                        type="url"
                        value={data.websiteUrl}
                        onChange={(e) => updateField('websiteUrl', e.target.value)}
                        placeholder="https://www.example.com"
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    />
                    <p className="text-xs text-slate-500">
                        AI 可從公司網站自動提取業務描述、產品資訊等
                    </p>
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <div className="p-1.5 bg-amber-100 rounded-full">
                        <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-amber-900 mb-1">資料保密說明</p>
                        <p className="text-sm text-amber-700">
                            上傳的文件僅用於本次分析，不會儲存於伺服器或分享給第三方。
                            所有文件處理均在本地完成。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step3_DataSources;
