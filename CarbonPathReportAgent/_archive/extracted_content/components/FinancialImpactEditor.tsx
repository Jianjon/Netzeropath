import React, { useState } from 'react';
import { FinancialImpactResult } from './TCFDSimulator';

interface FinancialImpactEditorProps {
    initialData: FinancialImpactResult;
    onSave: (data: FinancialImpactResult) => void;
    onCancel: () => void;
    onValidate: (data: FinancialImpactResult) => Promise<{ isValid: boolean; feedback: string }>;
}

export const FinancialImpactEditor: React.FC<FinancialImpactEditorProps> = ({
    initialData,
    onSave,
    onCancel,
    onValidate
}) => {
    const [data, setData] = useState<FinancialImpactResult>(initialData);
    const [isValidating, setIsValidating] = useState(false);
    const [validationResult, setValidationResult] = useState<{ isValid: boolean; feedback: string } | null>(null);

    const handleImpactChange = (period: keyof typeof data.impact, value: string) => {
        const numValue = parseFloat(value) || 0;
        setData(prev => ({
            ...prev,
            impact: {
                ...prev.impact,
                [period]: numValue
            },
            userModified: true
        }));
    };

    const handleScenarioChange = (scenario: keyof typeof data.scenarios, value: string) => {
        const numValue = parseFloat(value) || 0;
        setData(prev => ({
            ...prev,
            scenarios: {
                ...prev.scenarios,
                [scenario]: numValue
            },
            userModified: true
        }));
    };

    const handleAssumptionChange = (index: number, value: string) => {
        const newAssumptions = [...data.assumptions];
        newAssumptions[index] = value;
        setData(prev => ({
            ...prev,
            assumptions: newAssumptions,
            userModified: true
        }));
    };

    const addAssumption = () => {
        setData(prev => ({
            ...prev,
            assumptions: [...prev.assumptions, ''],
            userModified: true
        }));
    };

    const removeAssumption = (index: number) => {
        setData(prev => ({
            ...prev,
            assumptions: prev.assumptions.filter((_, i) => i !== index),
            userModified: true
        }));
    };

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
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                    <h2 className="text-xl font-bold text-gray-900">
                        <i className="fa-solid fa-pen-to-square mr-2 text-purple-600"></i>
                        編輯財務影響評估
                    </h2>
                    <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                <div className="p-6 space-y-8">
                    {/* 1. 財務影響金額 */}
                    <section>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-purple-500 pl-3">
                            財務影響金額 (萬元)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">當期 (Current)</label>
                                <input
                                    type="number"
                                    value={data.impact.current}
                                    onChange={e => handleImpactChange('current', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">短期 (2025)</label>
                                <input
                                    type="number"
                                    value={data.impact.short}
                                    onChange={e => handleImpactChange('short', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">中期 (2030)</label>
                                <input
                                    type="number"
                                    value={data.impact.medium}
                                    onChange={e => handleImpactChange('medium', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">長期 (2050)</label>
                                <input
                                    type="number"
                                    value={data.impact.long}
                                    onChange={e => handleImpactChange('long', e.target.value)}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                        </div>
                    </section>

                    {/* 2. 情境分析 */}
                    <section>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
                            情境分析 (萬元)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                <label className="block text-sm font-bold text-green-800 mb-1">樂觀情境</label>
                                <input
                                    type="number"
                                    value={data.scenarios.optimistic}
                                    onChange={e => handleScenarioChange('optimistic', e.target.value)}
                                    className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-500"
                                />
                            </div>
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                <label className="block text-sm font-bold text-blue-800 mb-1">基準情境</label>
                                <input
                                    type="number"
                                    value={data.scenarios.baseline}
                                    onChange={e => handleScenarioChange('baseline', e.target.value)}
                                    className="w-full p-2 border border-blue-300 rounded focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                                <label className="block text-sm font-bold text-red-800 mb-1">悲觀情境</label>
                                <input
                                    type="number"
                                    value={data.scenarios.pessimistic}
                                    onChange={e => handleScenarioChange('pessimistic', e.target.value)}
                                    className="w-full p-2 border border-red-300 rounded focus:ring-2 focus:ring-red-500"
                                />
                            </div>
                        </div>
                    </section>

                    {/* 3. 計算假設與邏輯 */}
                    <section>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-orange-500 pl-3">
                            計算假設與邏輯
                        </h3>

                        {/* Formula & Variables (New) */}
                        {data.calculationLogic && (
                            <div className="mb-6 bg-orange-50 p-4 rounded-lg border border-orange-200">
                                <div className="mb-4">
                                    <label className="block text-sm font-bold text-gray-700 mb-1">計算公式</label>
                                    <input
                                        type="text"
                                        value={data.calculationLogic.formula}
                                        onChange={e => setData(prev => ({
                                            ...prev,
                                            calculationLogic: { ...prev.calculationLogic!, formula: e.target.value },
                                            userModified: true
                                        }))}
                                        className="w-full p-2 border rounded font-mono text-sm bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">計算變數</label>
                                    <div className="space-y-2">
                                        {data.calculationLogic.variables.map((v, idx) => (
                                            <div key={idx} className="flex gap-2 items-center">
                                                <input
                                                    type="text"
                                                    value={v.name}
                                                    onChange={e => {
                                                        const newVars = [...data.calculationLogic!.variables];
                                                        newVars[idx].name = e.target.value;
                                                        setData(prev => ({
                                                            ...prev,
                                                            calculationLogic: { ...prev.calculationLogic!, variables: newVars },
                                                            userModified: true
                                                        }));
                                                    }}
                                                    className="w-1/3 p-1.5 border rounded text-sm"
                                                    placeholder="變數名稱"
                                                />
                                                <span className="text-gray-400">=</span>
                                                <input
                                                    type="text"
                                                    value={v.value}
                                                    onChange={e => {
                                                        const newVars = [...data.calculationLogic!.variables];
                                                        newVars[idx].value = e.target.value;
                                                        setData(prev => ({
                                                            ...prev,
                                                            calculationLogic: { ...prev.calculationLogic!, variables: newVars },
                                                            userModified: true
                                                        }));
                                                    }}
                                                    className="w-1/4 p-1.5 border rounded text-sm"
                                                    placeholder="數值"
                                                />
                                                <input
                                                    type="text"
                                                    value={v.source}
                                                    onChange={e => {
                                                        const newVars = [...data.calculationLogic!.variables];
                                                        newVars[idx].source = e.target.value;
                                                        setData(prev => ({
                                                            ...prev,
                                                            calculationLogic: { ...prev.calculationLogic!, variables: newVars },
                                                            userModified: true
                                                        }));
                                                    }}
                                                    className="flex-grow p-1.5 border rounded text-sm"
                                                    placeholder="來源/說明"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            <label className="block text-sm font-bold text-gray-700">基本假設</label>
                            {data.assumptions.map((assumption, index) => (
                                <div key={index} className="flex gap-2">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 mt-2">
                                        {index + 1}
                                    </span>
                                    <textarea
                                        value={assumption}
                                        onChange={e => handleAssumptionChange(index, e.target.value)}
                                        className="flex-grow p-2 border rounded focus:ring-2 focus:ring-orange-500 text-sm"
                                        rows={2}
                                    />
                                    <button
                                        onClick={() => removeAssumption(index)}
                                        className="text-red-400 hover:text-red-600 p-2"
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addAssumption}
                                className="ml-8 text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center"
                            >
                                <i className="fa-solid fa-plus mr-1"></i> 新增假設
                            </button>
                        </div>
                    </section>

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
