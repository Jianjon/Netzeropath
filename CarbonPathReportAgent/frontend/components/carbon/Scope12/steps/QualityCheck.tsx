import React from 'react';
import { ActivityData, EmissionSource } from '../types';
import { AlertTriangle, CheckCircle, FileText, BarChart2 } from 'lucide-react';

interface Props {
    sources: EmissionSource[];
    data: ActivityData[];
}

export const QualityCheck: React.FC<Props> = ({ sources, data }) => {
    // Mock checks
    const missingData = sources.filter(s => !data.find(d => d.sourceId === s.id && d.value > 0));
    const highUncertainty = data.filter(d => d.isUnknown);

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    數據品質檢核 (QA/QC)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Completeness Check */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h4 className="font-bold text-gray-700 mb-2 flex items-center">
                            <FileText className="w-4 h-4 mr-2" />
                            完整性檢核
                        </h4>
                        {missingData.length === 0 ? (
                            <div className="text-green-600 text-sm flex items-center">
                                <CheckCircle className="w-4 h-4 mr-1" /> 所有排放源皆有數據
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <div className="text-amber-600 text-sm font-medium">
                                    發現 {missingData.length} 個排放源缺漏數據：
                                </div>
                                <ul className="list-disc list-inside text-xs text-gray-600">
                                    {missingData.map(s => (
                                        <li key={s.id}>{s.name} ({s.category})</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Uncertainty Analysis */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h4 className="font-bold text-gray-700 mb-2 flex items-center">
                            <BarChart2 className="w-4 h-4 mr-2" />
                            不確定性分析
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">
                            針對數據來源與係數準確度進行定性評估。
                        </p>
                        <div className="flex items-center justify-between text-sm bg-white p-2 rounded border border-gray-200">
                            <span>整體數據品質等級</span>
                            <span className="font-bold text-blue-600">Level A (高)</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="text-lg font-bold text-blue-800 mb-2 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    內部稽核建議
                </h3>
                <ul className="list-disc list-inside text-sm text-blue-700 space-y-1">
                    <li>建議補充「鍋爐」的燃料購買憑證。</li>
                    <li>「公務車」里程數建議與派車單核對。</li>
                    <li>電力數據應與台電帳單再次確認。</li>
                </ul>
            </div>
        </div>
    );
};
