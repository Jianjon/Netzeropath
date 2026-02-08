import React, { useState } from 'react';
import { ActivityData, EmissionSource } from '../types';
import { Calendar, FileText, HelpCircle, AlertTriangle } from 'lucide-react';

interface Props {
    sources: EmissionSource[];
    data: ActivityData[];
    onUpdate: (data: ActivityData[]) => void;
    onNext: () => void;
    onBack: () => void;
}

export const DataCollection: React.FC<Props> = ({ sources, data, onUpdate, onNext, onBack }) => {
    // Helper to find data for a source
    const getDataForSource = (sourceId: string) => data.find(d => d.sourceId === sourceId);

    const handleDataChange = (sourceId: string, field: keyof ActivityData, value: any) => {
        const existing = getDataForSource(sourceId);
        let newDataList = [...data];

        if (existing) {
            newDataList = newDataList.map(d => d.sourceId === sourceId ? { ...d, [field]: value } : d);
        } else {
            newDataList.push({
                id: Date.now().toString(),
                sourceId,
                date: new Date().toISOString().slice(0, 7), // Current YYYY-MM
                value: 0,
                unit: '',
                totalEmissions: 0,
                [field]: value
            });
        }
        onUpdate(newDataList);
    };

    const toggleUnknown = (sourceId: string) => {
        const existing = getDataForSource(sourceId);
        handleDataChange(sourceId, 'isUnknown', !existing?.isUnknown);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">收集活動數據</h2>
                <p className="text-gray-600 mb-6">
                    請填寫各排放源的活動數據（如：用油量、用電量）。若數據暫時無法取得，請勾選「我不確定」，AI 顧問將協助您尋找替代方案。
                </p>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                            <tr>
                                <th className="p-4">排放源</th>
                                <th className="p-4">月份</th>
                                <th className="p-4">數值</th>
                                <th className="p-4">單位</th>
                                <th className="p-4">單據憑證</th>
                                <th className="p-4">狀態</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {sources.map(source => {
                                const entry = getDataForSource(source.id) || {} as Partial<ActivityData>;
                                const isUnknown = entry.isUnknown;

                                return (
                                    <tr key={source.id} className={`hover:bg-gray-50 ${isUnknown ? 'bg-yellow-50' : ''}`}>
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{source.name}</div>
                                            <div className="text-xs text-gray-500">{source.category}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center border border-gray-300 rounded-lg bg-white px-2 py-1 w-32">
                                                <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                                                <input
                                                    type="month"
                                                    className="w-full outline-none text-sm bg-transparent"
                                                    value={entry.date || ''}
                                                    onChange={e => handleDataChange(source.id, 'date', e.target.value)}
                                                    disabled={isUnknown}
                                                />
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <input
                                                type="number"
                                                className={`w-24 border rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500 ${isUnknown ? 'bg-gray-100 text-gray-400 border-gray-200' : 'border-gray-300'}`}
                                                placeholder="0.00"
                                                value={entry.value || ''}
                                                onChange={e => handleDataChange(source.id, 'value', Number(e.target.value))}
                                                disabled={isUnknown}
                                            />
                                        </td>
                                        <td className="p-4">
                                            <input
                                                type="text"
                                                className={`w-20 border rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500 ${isUnknown ? 'bg-gray-100 text-gray-400 border-gray-200' : 'border-gray-300'}`}
                                                placeholder="單位"
                                                value={entry.unit || ''}
                                                onChange={e => handleDataChange(source.id, 'unit', e.target.value)}
                                                disabled={isUnknown}
                                            />
                                        </td>
                                        <td className="p-4">
                                            <button
                                                className={`text-xs flex items-center px-2 py-1 rounded border ${entry.evidence ? 'bg-green-50 text-green-700 border-green-200' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'}`}
                                                disabled={isUnknown}
                                            >
                                                <FileText className="w-3 h-3 mr-1" />
                                                {entry.evidence ? '已上傳' : '上傳'}
                                            </button>
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => toggleUnknown(source.id)}
                                                className={`flex items-center text-xs px-2 py-1 rounded transition-colors ${isUnknown ? 'bg-yellow-100 text-yellow-700 font-medium' : 'text-gray-400 hover:text-gray-600'}`}
                                            >
                                                {isUnknown ? (
                                                    <>
                                                        <AlertTriangle className="w-3 h-3 mr-1" />
                                                        不確定
                                                    </>
                                                ) : (
                                                    <>
                                                        <HelpCircle className="w-3 h-3 mr-1" />
                                                        標記不明
                                                    </>
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-between">
                <button
                    onClick={onBack}
                    className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                >
                    上一步
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    下一步：係數與計算
                </button>
            </div>
        </div>
    );
};
