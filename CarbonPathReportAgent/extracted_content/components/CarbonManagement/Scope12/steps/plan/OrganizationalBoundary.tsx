import React, { useState } from 'react';
import { OrgEntity } from '../../types';
import { Upload, FileText, CheckCircle, XCircle, AlertTriangle, ChevronRight, ChevronDown, Building } from 'lucide-react';

interface Props {
    data: OrgEntity[];
    onUpdate: (entities: OrgEntity[]) => void;
    onNext: () => void;
}

const MOCK_AI_ANALYSIS_RESULT: OrgEntity[] = [
    { id: '1', name: 'Global Corp HQ (Parent)', type: 'HQ', equityShare: 100, controlType: 'Operational', included: true },
    { id: '2', name: 'Taiwan Subsidiary', type: 'Subsidiary', equityShare: 100, controlType: 'Operational', included: true },
    { id: '3', name: 'Vietnam Plant', type: 'Branch', equityShare: 100, controlType: 'Operational', included: true },
    { id: '4', name: 'Sino-JV (China)', type: 'JointVenture', equityShare: 49, controlType: 'Financial', included: false }, // Default exclude for Op Control approach
];

export const OrganizationalBoundary: React.FC<Props> = ({ data, onUpdate, onNext }) => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [uploadComplete, setUploadComplete] = useState(false);
    const [expandedIds, setExpandedIds] = useState<string[]>(['1']);

    const handleUpload = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setIsAnalyzing(false);
            setUploadComplete(true);
            // Simulate AI detecting entities if empty
            if (data.length === 0) {
                onUpdate(MOCK_AI_ANALYSIS_RESULT);
            }
        }, 1500);
    };

    const toggleInclude = (id: string) => {
        const newData = data.map(e => e.id === id ? { ...e, included: !e.included } : e);
        onUpdate(newData);
    };

    const toggleExpand = (id: string) => {
        setExpandedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    // Simple Render Logic for Tree (Simulated Hierarchy via ID ordering/mock)
    // For this mock, we just list them, but visually indented
    const renderEntityRow = (entity: OrgEntity, level: number) => {
        // Child finding logic mock: 2 is child of 1, 3 is child of 2, 4 is child of 1
        return (
            <div key={entity.id} className={`flex items-center justify-between p-3 border-b hover:bg-gray-50 transition-colors ${level > 0 ? 'ml-6 border-l pl-4' : ''}`}>
                <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${entity.type === 'HQ' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-500'}`}>
                        <Building className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="font-bold text-gray-900 flex items-center">
                            {entity.name}
                            <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                                {entity.type}
                            </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1 flex space-x-3">
                            <span>持股: <strong>{entity.equityShare}%</strong></span>
                            <span>控制權: <strong>{entity.controlType}</strong></span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    {/* Logic badge */}
                    <div className="text-xs text-right mr-4">
                        {entity.equityShare > 50 ? (
                            <span className="text-green-600 flex items-center"><CheckCircle className="w-3 h-3 mr-1" /> 具控制權</span>
                        ) : (
                            <span className="text-amber-600 flex items-center"><AlertTriangle className="w-3 h-3 mr-1" /> 依股權比例/不計入</span>
                        )}
                    </div>

                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={entity.included}
                            onChange={() => toggleInclude(entity.id)}
                            className="toggle toggle-primary toggle-sm"
                        />
                        <span className={`text-sm font-bold ${entity.included ? 'text-blue-600' : 'text-gray-400'}`}>
                            {entity.included ? '納入盤查' : '排除'}
                        </span>
                    </label>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <h3 className="font-bold text-blue-800 mb-2">Step 1: 組織邊界設定 (Organizational Boundary)</h3>
                <p className="text-sm text-blue-600 opacity-90">
                    請上傳您的企業組織架構圖 (PDF/Image)。系統將利用 AI 自動辨識子公司、關係企業與合資公司，並依據 ISO 14064-1 規則建議盤查範圍。
                </p>
            </div>

            {/* Upload Area */}
            {!uploadComplete && data.length === 0 ? (
                <div
                    onClick={handleUpload}
                    className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all group"
                >
                    {isAnalyzing ? (
                        <div className="flex flex-col items-center justify-center">
                            <div className="loading loading-spinner loading-lg text-blue-600 mb-4"></div>
                            <p className="text-gray-600 font-medium">AI 正在分析組織關聯與股權結構...</p>
                            <p className="text-xs text-gray-400 mt-2">正在識別：控制權歸屬、股權比例...</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center">
                            <div className="p-4 bg-blue-100 rounded-full text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                                <Upload className="w-8 h-8" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-800 mb-2">點擊上傳組織架構圖</h4>
                            <p className="text-gray-500 text-sm">支援格式: PDF, PNG, JPG (Max 10MB)</p>
                        </div>
                    )}
                </div>
            ) : (
                /* Result View */
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                        <h4 className="font-bold text-gray-800 flex items-center">
                            <FileText className="w-4 h-4 mr-2 text-blue-500" />
                            {uploadComplete ? 'AI 分析結果' : '組織邊界清單'}
                        </h4>
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    const newId = Date.now().toString();
                                    onUpdate([...data, {
                                        id: newId,
                                        name: 'New Entity',
                                        type: 'Subsidiary',
                                        equityShare: 100,
                                        controlType: 'Operational',
                                        included: true
                                    }]);
                                }}
                                className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded hover:bg-blue-200 font-bold"
                            >
                                + 新增單位
                            </button>
                            {uploadComplete && (
                                <button onClick={() => { setUploadComplete(false); onUpdate([]); }} className="text-xs text-red-500 hover:underline">
                                    清空重來
                                </button>
                            )}
                        </div>
                    </div>
                    <div>
                        {/* Mock Tree Structure for Demo */}
                        {data.map((entity, idx) => (
                            <div key={entity.id} className="relative group">
                                {renderEntityRow(entity, 0)}
                                <button
                                    onClick={() => onUpdate(data.filter(e => e.id !== entity.id))}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 p-2"
                                    title="刪除"
                                >
                                    <XCircle className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 bg-gray-50 text-xs text-gray-500 border-t border-gray-200">
                        *依據「營運控制權法 (Operational Control)」，具備營運控制權之子公司應 100% 納入盤查；無控制權之轉投資可選擇排除或依股權計算 (Scope 3 Category 15)。
                    </div>
                </div>
            )}

            <div className="flex justify-end pt-4">
                <button
                    onClick={onNext}
                    disabled={data.length === 0}
                    className={`px-6 py-2 rounded-lg font-bold transition-all shadow-sm
                        ${data.length > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                    `}
                >
                    下一步：場址設定
                </button>
            </div>
        </div>
    );
};
