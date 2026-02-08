import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { SmartTextInput, SmartTextArea } from '../../../components/shared';
import { Building2, Upload, FileText, Globe, CheckCircle2 } from 'lucide-react';

const REVENUE_OPTIONS = [
    '< 10億 TWD',
    '10-50億 TWD',
    '50-100億 TWD',
    '100-500億 TWD',
    '> 500億 TWD',
];

const REGION_OPTIONS = [
    '台灣',
    '中國',
    '日本',
    '韓國',
    '美國',
    '歐洲',
    '東南亞',
    '其他',
];

const Step0_BasicInfo: React.FC = () => {
    const { data, updateField, addUnknownItem } = useProfile();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isDragging, setIsDragging] = useState(false);

    const handleUnknown = (fieldName: string) => {
        addUnknownItem({
            field: fieldName,
            stepId: state.currentStep,
            stepName: '公司識別與資料來源',
        });
        addAssistantMessage(
            `您標記了「${fieldName}」為不確定。建議您在有資料後補充，以利後續風險分析。`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    const handleFileUpload = (files: FileList | null) => {
        if (!files) return;

        Array.from(files).forEach(file => {
            // Mock file parsing - in production, uses DocumentParserAgent
            const newDoc = {
                name: file.name,
                extractedInfo: `從 ${file.name} 提取的資訊將顯示在這裡...`,
            };
            updateField('uploadedDocuments', [...data.uploadedDocuments, newDoc]);
        });

        addAssistantMessage(`已接收 ${files.length} 個檔案。請在填寫完畢後點擊「下一步」，AI 將綜合分析這些文件與基本資料來建議產業分類。`, { stepId: state.currentStep });
    };

    const handleRemoveDocument = (index: number) => {
        const newDocs = data.uploadedDocuments.filter((_, i) => i !== index);
        updateField('uploadedDocuments', newDocs);
    };

    return (
        <div className="step-0-basic-info space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">公司識別與資料來源</h2>
                <p className="text-slate-600">
                    請輸入基本資料並上傳相關文件 (如年報、永續報告)，AI 將綜合分析以協助您精準定位產業分類。
                </p>
            </div>

            {/* Basic Info Section */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">基本資料</h3>
                </div>

                <SmartTextInput
                    label="公司名稱"
                    value={data.companyName}
                    onChange={(value) => updateField('companyName', value)}
                    placeholder="例如：台積電股份有限公司"
                    required
                    onUnknown={() => handleUnknown('公司名稱')}
                />

                <SmartTextArea
                    label="公司業務簡介"
                    value={data.description}
                    onChange={(value) => updateField('description', value)}
                    placeholder="請簡述貴公司的核心業務、主要產品/服務..."
                    minRows={3}
                    helpText="此描述將與上傳文件一同用於 AI 產業分析"
                    onUnknown={() => handleUnknown('公司業務簡介')}
                />

                <div className="grid grid-cols-2 gap-4">
                    <SmartTextInput
                        label="年營收規模"
                        value={data.revenueScale}
                        onChange={(value) => updateField('revenueScale', value)}
                        placeholder="選擇營收區間"
                        autoComplete={REVENUE_OPTIONS}
                        required
                    />
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">主要營運地區</label>
                        <div className="flex flex-wrap gap-2">
                            {REGION_OPTIONS.map((region) => (
                                <button
                                    key={region}
                                    onClick={() => {
                                        const newRegions = data.region.includes(region)
                                            ? data.region.filter(r => r !== region)
                                            : [...data.region, region];
                                        updateField('region', newRegions);
                                    }}
                                    className={`px-2 py-1 rounded text-xs font-medium transition-all ${data.region.includes(region)
                                            ? 'bg-blue-100 text-blue-700 border border-blue-500'
                                            : 'bg-slate-100 text-slate-600 border border-transparent hover:bg-slate-200'
                                        }`}
                                >
                                    {region}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Data Sources Section (Moved from Step 3) */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-slate-700">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        <h3 className="font-semibold">上傳參考文件 (選填)</h3>
                    </div>
                </div>

                <div className="mb-6">
                    <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                            handleFileUpload(e.dataTransfer.files);
                        }}
                        className={`
                            border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer
                            ${isDragging
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-slate-300 hover:border-slate-400 bg-slate-50'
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
                            支援 PDF、Docs (建議上傳：年報、永續報告書)
                        </p>
                    </div>

                    {/* Uploaded Files List */}
                    {data.uploadedDocuments.length > 0 && (
                        <div className="mt-4 space-y-3">
                            {data.uploadedDocuments.map((doc, index) => (
                                <div key={index} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        <span className="text-sm font-medium text-slate-900">{doc.name}</span>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveDocument(index)}
                                        className="text-xs text-red-500 hover:underline"
                                    >
                                        移除
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="border-t border-slate-100 pt-6">
                    <div className="flex items-center gap-2 text-slate-700 mb-3">
                        <Globe className="w-5 h-5 text-green-600" />
                        <h3 className="font-semibold text-sm">公司網站 (選填)</h3>
                    </div>
                    <input
                        type="url"
                        value={data.websiteUrl}
                        onChange={(e) => updateField('websiteUrl', e.target.value)}
                        placeholder="https://www.example.com"
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 border border-blue-100">
                <div className="p-2 bg-blue-100 rounded-full h-fit text-blue-600 font-bold text-lg">AI</div>
                <div>
                    <p className="text-blue-900 font-bold mb-1">下一步做什麼？</p>
                    <p className="text-blue-800 text-sm">
                        點擊「下一步」後，我們的 AI 代理將開始閱讀您提供的資料，並為您分析並推薦最適合的 SASB 產業分類 (可能包含多個行業)。您將可以在下一步驟中進行確認與修改。
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Step0_BasicInfo;
