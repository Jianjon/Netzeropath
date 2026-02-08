import React, { useState } from 'react';
import { StrategyCost } from './TCFDSimulator';

interface StrategyEditorProps {
    initialData: StrategyCost;
    onSave: (data: StrategyCost) => void;
    onCancel: () => void;
    onValidate: (data: StrategyCost) => Promise<{ isValid: boolean; feedback: string }>;
}

export const StrategyEditor: React.FC<StrategyEditorProps> = ({
    initialData,
    onSave,
    onCancel,
    onValidate
}) => {
    const [data, setData] = useState<StrategyCost>({
        ...initialData,
        effectiveness: initialData.effectiveness || 70, // Default 70% if not set
        rationale: initialData.rationale || initialData.expectedBenefit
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
                        <i className="fa-solid fa-pen-to-square mr-2 text-purple-600"></i>
                        編輯應對策略
                    </h2>
                    <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* 1. 策略基本資訊 */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">策略名稱</label>
                        <input
                            type="text"
                            value={data.strategyName}
                            onChange={e => setData(prev => ({ ...prev, strategyName: e.target.value }))}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* 2. 成本估算 */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">一次性投入成本 (萬)</label>
                            <input
                                type="number"
                                value={data.oneTimeCost}
                                onChange={e => setData(prev => ({ ...prev, oneTimeCost: parseFloat(e.target.value) || 0 }))}
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">年度維護成本 (萬/年)</label>
                            <input
                                type="number"
                                value={data.annualCost}
                                onChange={e => setData(prev => ({ ...prev, annualCost: parseFloat(e.target.value) || 0 }))}
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                    </div>

                    {/* 3. 效益評估 */}
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h3 className="text-sm font-bold text-blue-800 mb-3">預期減緩效益</h3>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                風險減緩比例: <span className="text-blue-600 font-bold">{data.effectiveness}%</span>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                step="5"
                                value={data.effectiveness}
                                onChange={e => setData(prev => ({ ...prev, effectiveness: parseInt(e.target.value) }))}
                                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <p className="text-xs text-gray-500 mt-1">預估此策略能減少多少百分比的財務損失</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">效益說明與邏輯</label>
                            <textarea
                                value={data.rationale}
                                onChange={e => setData(prev => ({ ...prev, rationale: e.target.value }))}
                                className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500"
                                rows={3}
                                placeholder="請說明為何此策略能達到上述減緩效果..."
                            />
                        </div>
                    </div>

                    {/* 4. AI 驗證結果 */}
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
