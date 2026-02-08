import React, { useState } from 'react';
import { useScope3ISO } from '../hooks/useScope3ISO';

export const Step1_Significance: React.FC = () => {
    const { context, updateCriteria, updateCategoryScore, loading } = useScope3ISO();

    if (!context) return <div>Loading Significance Data...</div>;

    const [editingCriteria, setEditingCriteria] = useState(false);
    const [tempCriteria, setTempCriteria] = useState(context.criteria);

    const handleCriteriaSave = () => {
        updateCriteria(tempCriteria);
        setEditingCriteria(false);
    };

    return (
        <div className="space-y-6">
            {/* Criteria Settings */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">Significance Assessment Criteria</h2>
                        <p className="text-gray-500 text-sm">Define the weights for determining materiality of indirect emissions.</p>
                    </div>
                    <button
                        onClick={() => editingCriteria ? handleCriteriaSave() : setEditingCriteria(true)}
                        className={`px-4 py-2 rounded text-sm font-medium ${editingCriteria ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        {editingCriteria ? 'Save Weights' : 'Edit Weights'}
                    </button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg text-center">
                        <span className="block text-gray-500 text-xs uppercase mb-1">Scale / Magnitude</span>
                        {editingCriteria ? (
                            <input
                                type="number"
                                className="w-full text-center p-1 border rounded"
                                value={tempCriteria.scaleWeight}
                                onChange={e => setTempCriteria({ ...tempCriteria, scaleWeight: parseInt(e.target.value) })}
                            />
                        ) : (
                            <span className="text-2xl font-bold text-blue-700">{context.criteria.scaleWeight}%</span>
                        )}
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg text-center">
                        <span className="block text-gray-500 text-xs uppercase mb-1">Influence</span>
                        {editingCriteria ? (
                            <input
                                type="number"
                                className="w-full text-center p-1 border rounded"
                                value={tempCriteria.influenceWeight}
                                onChange={e => setTempCriteria({ ...tempCriteria, influenceWeight: parseInt(e.target.value) })}
                            />
                        ) : (
                            <span className="text-2xl font-bold text-purple-700">{context.criteria.influenceWeight}%</span>
                        )}
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg text-center">
                        <span className="block text-gray-500 text-xs uppercase mb-1">Risk</span>
                        {editingCriteria ? (
                            <input
                                type="number"
                                className="w-full text-center p-1 border rounded"
                                value={tempCriteria.riskWeight}
                                onChange={e => setTempCriteria({ ...tempCriteria, riskWeight: parseInt(e.target.value) })}
                            />
                        ) : (
                            <span className="text-2xl font-bold text-orange-700">{context.criteria.riskWeight}%</span>
                        )}
                    </div>
                    <div className="p-4 bg-teal-50 rounded-lg text-center">
                        <span className="block text-gray-500 text-xs uppercase mb-1">Stakeholder</span>
                        {editingCriteria ? (
                            <input
                                type="number"
                                className="w-full text-center p-1 border rounded"
                                value={tempCriteria.stakeholderWeight}
                                onChange={e => setTempCriteria({ ...tempCriteria, stakeholderWeight: parseInt(e.target.value) })}
                            />
                        ) : (
                            <span className="text-2xl font-bold text-teal-700">{context.criteria.stakeholderWeight}%</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Assessment Matrix */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Evaluation Matrix</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Scale (1-5)</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Influence (1-5)</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Risk (1-5)</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Stakeholder (1-5)</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Weighted Score</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Significance</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {context.significanceMatrix.map((item, idx) => (
                                <tr key={item.isoCategory}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{item.isoCategory}</div>
                                        <div className="text-xs text-gray-500 max-w-xs truncate">{item.description}</div>
                                    </td>
                                    {['scale', 'influence', 'risk', 'stakeholder'].map(field => (
                                        <td key={field} className="px-6 py-4 whitespace-nowrap text-center">
                                            <select
                                                className="block w-full p-1 border rounded text-sm"
                                                value={item.scores[field as keyof typeof item.scores]}
                                                onChange={(e) => {
                                                    const newScores = { ...item.scores, [field]: parseInt(e.target.value) };
                                                    updateCategoryScore(item.isoCategory, newScores);
                                                }}
                                            >
                                                <option value="0">-</option>
                                                <option value="1">1 (Low)</option>
                                                <option value="2">2</option>
                                                <option value="3">3 (Med)</option>
                                                <option value="4">4</option>
                                                <option value="5">5 (High)</option>
                                            </select>
                                        </td>
                                    ))}
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <span className="text-lg font-bold text-gray-700">{item.weightedScore.toFixed(1)}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        {item.isSignificant ? (
                                            <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                                Significant
                                            </span>
                                        ) : (
                                            <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                                Non-Significant
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
