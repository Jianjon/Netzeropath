import React from 'react';
import { QAQCPlan } from '../types';

interface Props {
    data: QAQCPlan;
    onUpdate: (data: QAQCPlan) => void;
    onNext: () => void;
    onBack: () => void;
}

export const QualityControlStep: React.FC<Props> = ({ data, onUpdate, onNext, onBack }) => {

    const toggle = (field: keyof QAQCPlan) => {
        if (typeof data[field] === 'boolean') {
            onUpdate({ ...data, [field]: !data[field] });
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">數據品質與不確定性 (QA/QC)</h2>
                <p className="text-gray-500 mb-6">
                    設定數據品質管理計畫，確保盤查結果符合 ISO 14064-1 第 8.3 節要求。
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* QA/QC Checklist */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-800 border-b pb-2">品質檢核措施</h3>

                        <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.uncertaintyAssessment}
                                onChange={() => toggle('uncertaintyAssessment')}
                                className="mt-1 w-4 h-4 text-blue-600 rounded"
                            />
                            <div>
                                <div className="font-medium text-gray-900">執行不確定性評估</div>
                                <div className="text-xs text-gray-500">針對活動數據與係數進行量化或質化評估。</div>
                            </div>
                        </label>

                        <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.crossCheck}
                                onChange={() => toggle('crossCheck')}
                                className="mt-1 w-4 h-4 text-blue-600 rounded"
                            />
                            <div>
                                <div className="font-medium text-gray-900">歷史數據交叉比對</div>
                                <div className="text-xs text-gray-500">與去年同期數據比對，差異超過 5% 需說明原因。</div>
                            </div>
                        </label>

                        <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.anomalyDetection}
                                onChange={() => toggle('anomalyDetection')}
                                className="mt-1 w-4 h-4 text-blue-600 rounded"
                            />
                            <div>
                                <div className="font-medium text-gray-900">異常值自動偵測</div>
                                <div className="text-xs text-gray-500">利用 AI 演算法標記極端值。</div>
                            </div>
                        </label>

                        <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.internalAudit}
                                onChange={() => toggle('internalAudit')}
                                className="mt-1 w-4 h-4 text-blue-600 rounded"
                            />
                            <div>
                                <div className="font-medium text-gray-900">定期內部稽核</div>
                                <div className="text-xs text-gray-500">每年至少執行一次內部查證。</div>
                            </div>
                        </label>
                        <label className="flex items-start space-x-3 p-3 border border-purple-200 bg-purple-50 rounded-lg hover:bg-purple-100 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.aiValidation}
                                onChange={() => toggle('aiValidation')}
                                className="mt-1 w-4 h-4 text-purple-600 rounded"
                            />
                            <div>
                                <div className="font-medium text-purple-900">AI 數據人工覆核 (AI Validation)</div>
                                <div className="text-xs text-purple-700">針對 AI 自動填補 (Imputation) 與供應商歸戶結果進行抽樣檢查。</div>
                            </div>
                        </label>
                    </div>

                    {/* Document Retention */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-800 border-b pb-2">文件保存政策</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">原始憑證保存年限 (年)</label>
                            <input
                                type="number"
                                value={data.documentRetentionYears}
                                onChange={(e) => onUpdate({ ...data, documentRetentionYears: Number(e.target.value) })}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />
                            <p className="text-xs text-gray-500 mt-1">建議至少保存 5 年，或依當地法規要求。</p>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
                            <h4 className="font-bold mb-2"><i className="fa-solid fa-info-circle mr-1"></i> AI 建議</h4>
                            <p>根據您的排放源特性（包含大量推估數據），建議開啟「不確定性評估」並將保存年限設定為 7 年以符合最佳實務。</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between">
                <button onClick={onBack} className="text-gray-600 hover:text-gray-900 px-4 py-2">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    上一步
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    下一步：生成程序書
                    <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
            </div>
        </div>
    );
};
