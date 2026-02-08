import React, { useState } from 'react';

interface ValueChainImpact {
    stage: string;
    impact: string;
    severity: string;
    description?: string; // Additional detail
    validationStatus?: 'valid' | 'warning' | 'invalid';
    validationFeedback?: string;
}

interface ValueChainEditorProps {
    initialData: ValueChainImpact;
    type: 'upstream' | 'downstream';
    onSave: (data: ValueChainImpact) => void;
    onCancel: () => void;
    onValidate: (data: ValueChainImpact) => Promise<{ isValid: boolean; feedback: string }>;
}

export const ValueChainEditor: React.FC<ValueChainEditorProps> = ({
    initialData,
    type,
    onSave,
    onCancel,
    onValidate
}) => {
    const [data, setData] = useState<ValueChainImpact>({
        ...initialData,
        description: initialData.description || initialData.impact // Default description to impact if empty
    });
    const [isValidating, setIsValidating] = useState(false);
    const [validationResult, setValidationResult] = useState<{ isValid: boolean; feedback: string } | null>(null);

    const handleValidate = async () => {
        setIsValidating(true);
        try {
            const result = await onValidate(data);
            setValidationResult(result);
            setData(prev => ({
                ...prev,
                validationStatus: result.isValid ? 'valid' : 'warning',
                validationFeedback: result.feedback
            }));
        } catch (error) {
            console.error('Validation failed', error);
            setValidationResult({ isValid: false, feedback: '驗證失敗，請稍後再試' });
        } finally {
            setIsValidating(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                    <h2 className="text-xl font-bold text-gray-900">
                        <i className={`fa-solid ${type === 'upstream' ? 'fa-dolly' : 'fa-truck-fast'} mr-2 text-purple-600`}></i>
                        編輯{type === 'upstream' ? '上游' : '下游'}價值鏈影響
                    </h2>
                    <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* 1. Basic Info */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">價值鏈階段</label>
                        <input
                            type="text"
                            value={data.stage}
                            onChange={e => setData(prev => ({ ...prev, stage: e.target.value }))}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                            placeholder="例如：原料採購、產品配送..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">影響標題</label>
                        <input
                            type="text"
                            value={data.impact}
                            onChange={e => setData(prev => ({ ...prev, impact: e.target.value }))}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                            placeholder="簡短描述影響..."
                        />
                    </div>

                    {/* 2. Severity & Description */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">嚴重程度</label>
                            <select
                                value={data.severity}
                                onChange={e => setData(prev => ({ ...prev, severity: e.target.value }))}
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="High">High (高)</option>
                                <option value="Medium">Medium (中)</option>
                                <option value="Low">Low (低)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">詳細說明</label>
                        <textarea
                            value={data.description}
                            onChange={e => setData(prev => ({ ...prev, description: e.target.value }))}
                            className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-purple-500"
                            rows={4}
                            placeholder="請詳細說明此氣候風險如何影響該價值鏈階段..."
                        />
                    </div>

                    {/* 3. AI Validation Result */}
                    {validationResult && (
                        <div className={`p-4 rounded-lg border ${validationResult.isValid ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'
                            } animate-fade-in`}>
                            <div className="flex items-start">
                                <i className={`fa-solid ${validationResult.isValid ? 'fa-check-circle text-green-600' : 'fa-triangle-exclamation text-yellow-600'
                                    } text-xl mr-3 mt-1`}></i>
                                <div>
                                    <h4 className={`font-bold ${validationResult.isValid ? 'text-green-900' : 'text-yellow-900'
                                        }`}>
                                        {validationResult.isValid ? '驗證通過' : 'AI 建議與提醒'}
                                    </h4>
                                    <p className={`text-sm mt-1 ${validationResult.isValid ? 'text-green-700' : 'text-yellow-800'
                                        }`}>
                                        {validationResult.feedback}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-between items-center sticky bottom-0 rounded-b-xl">
                    <button
                        onClick={handleValidate}
                        disabled={isValidating}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center"
                    >
                        {isValidating ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-robot mr-2"></i>}
                        AI 合理性驗證
                    </button>
                    <div className="flex gap-3">
                        <button
                            onClick={onCancel}
                            className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            取消
                        </button>
                        <button
                            onClick={() => onSave(data)}
                            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-sm"
                        >
                            保存修改
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
