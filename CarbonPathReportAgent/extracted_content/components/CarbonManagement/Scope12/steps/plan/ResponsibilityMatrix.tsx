import React, { useEffect } from 'react';
import { ResponsibilityRule } from '../../types';
import { Table, LayoutList, HelpCircle, ArrowRight, AlertTriangle } from 'lucide-react';

interface Props {
    data: ResponsibilityRule[];
    onUpdate: (rules: ResponsibilityRule[]) => void;
    onBack: () => void;
    onNext: () => void;
}

const DEFAULT_RULES: ResponsibilityRule[] = [
    { id: '1', sourceCategory: 'Emergency Generators', owner: 'Company', operator: 'Facility Team', maintainer: 'Vendor', isScope1: true, justification: 'Financial & Operational Control' },
    { id: '2', sourceCategory: 'Company Fleet (Owned)', owner: 'Company', operator: 'Employees', maintainer: 'Leasing Co.', isScope1: true, justification: 'Owned Asset' },
    { id: '3', sourceCategory: 'Rented Office AC', owner: 'Landlord', operator: 'Company', maintainer: 'Landlord', isScope1: false, justification: 'No Operational Control (Shared AC)' },
    { id: '4', sourceCategory: 'Process Equipment', owner: 'Company', operator: 'Production Dept', maintainer: 'Internal', isScope1: true, justification: 'Direct Control' },
];

export const ResponsibilityMatrix: React.FC<Props> = ({ data, onUpdate, onBack, onNext }) => {

    useEffect(() => {
        if (data.length === 0) {
            onUpdate(DEFAULT_RULES);
        }
    }, []);

    const handleToggleScope = (id: string) => {
        const newData = data.map(r => r.id === id ? { ...r, isScope1: !r.isScope1 } : r);
        onUpdate(newData);
    };

    const handleJustificationChange = (id: string, text: string) => {
        const newData = data.map(r => r.id === id ? { ...r, justification: text } : r);
        onUpdate(newData);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <h3 className="font-bold text-blue-800 mb-2">Step 3: 排放源責任矩陣 (Responsibility Matrix)</h3>
                <p className="text-sm text-blue-600 opacity-90">
                    釐清設備的「所有權」與「使用權」，以判定是否納入範疇一 (Scope 1)。<br />
                    例如：租賃資產或房東提供的空調，可能屬於範疇三 (Scope 3) 或無需盤查。
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200">
                        <tr>
                            <th className="px-4 py-3">排放源類別</th>
                            <th className="px-4 py-3">資產所有者 (Owner)</th>
                            <th className="px-4 py-3">主要使用者 (Operator)</th>
                            <th className="px-4 py-3 text-center">判定結果</th>
                            <th className="px-4 py-3 w-1/3">邊界說明 (Justification)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {data.map(rule => (
                            <tr key={rule.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-bold text-gray-800">
                                    {rule.sourceCategory}
                                </td>
                                <td className="px-4 py-3 text-gray-600">{rule.owner}</td>
                                <td className="px-4 py-3 text-gray-600">{rule.operator}</td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        onClick={() => handleToggleScope(rule.id)}
                                        className={`px-3 py-1 rounded-full text-xs font-bold transition-colors border ${rule.isScope1
                                                ? 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200'
                                                : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                                            }`}
                                    >
                                        {rule.isScope1 ? 'Scope 1 (納入)' : 'Excluded / Scope 3'}
                                    </button>
                                </td>
                                <td className="px-4 py-3">
                                    <input
                                        className="w-full border border-gray-200 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={rule.justification || ''}
                                        onChange={e => handleJustificationChange(rule.id, e.target.value)}
                                        placeholder="輸入排除/納入原因..."
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <p>
                        注意：若選擇「營運控制權法」，您有權處分或決策的租賃資產通常需納入 Scope 1/2。<br />
                        若選擇「財務控制權法」，則僅計算您資產負債表上的資產。
                    </p>
                </div>
            </div>

            <div className="flex justify-between pt-4">
                <button
                    onClick={onBack}
                    className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors border border-gray-300 font-medium"
                >
                    上一步
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-sm flex items-center"
                >
                    下一步：產生說明書
                    <ArrowRight className="w-4 h-4 ml-2" />
                </button>
            </div>
        </div>
    );
};
