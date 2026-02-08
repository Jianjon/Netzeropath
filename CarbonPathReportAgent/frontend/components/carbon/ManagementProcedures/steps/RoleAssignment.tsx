import React from 'react';
import { EmissionSourceRole } from '../types';

interface Props {
    roles: EmissionSourceRole[];
    onUpdate: (roles: EmissionSourceRole[]) => void;
    onNext: () => void;
    onBack: () => void;
}

export const RoleAssignmentStep: React.FC<Props> = ({ roles, onUpdate, onNext, onBack }) => {

    const handleRoleChange = (id: string, field: keyof EmissionSourceRole, value: any) => {
        const newRoles = roles.map(role =>
            role.id === id ? { ...role, [field]: value } : role
        );
        onUpdate(newRoles);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">權責與頻率設定 (Roles & Frequency)</h2>
                <p className="text-gray-500 mb-6">
                    請為每個已識別的排放源設定數據收集的負責單位與頻率。
                </p>

                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium">
                            <tr>
                                <th className="p-3">排放源名稱</th>
                                <th className="p-3">範疇/類別</th>
                                <th className="p-3">量化方法</th> {/* New Column */}
                                <th className="p-3">數據來源</th>
                                <th className="p-3">收集頻率</th>
                                <th className="p-3">負責單位/人</th>
                                <th className="p-3">記錄方式</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {roles.map(role => (
                                <tr key={role.id} className={`hover:bg-gray-50 ${role.isGroup ? 'bg-purple-50' : ''}`}> {/* Highlight Groups */}
                                    <td className="p-3 font-medium text-gray-900">
                                        {role.isGroup && <span className="mr-2 text-purple-600"><i className="fa-solid fa-layer-group"></i></span>}
                                        {role.sourceName}
                                    </td>
                                    <td className="p-3 text-gray-500">
                                        <span className={`px-2 py-1 rounded text-xs ${role.scope === 'Scope 1' ? 'bg-red-100 text-red-700' :
                                            role.scope === 'Scope 2' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-blue-100 text-blue-700'
                                            }`}>
                                            {role.scope}
                                        </span>
                                        <div className="mt-1 text-xs text-gray-400">{role.category}</div>
                                    </td>
                                    <td className="p-3 text-xs text-gray-600">
                                        <span className={`px-2 py-0.5 rounded border ${role.methodology === 'Spend-based' ? 'border-orange-200 bg-orange-50 text-orange-700' :
                                            role.methodology === 'Supplier-specific' ? 'border-green-200 bg-green-50 text-green-700' :
                                                'border-gray-200 bg-gray-50 text-gray-600'
                                            }`}>
                                            {role.methodology === 'Spend-based' ? '支出法' :
                                                role.methodology === 'Supplier-specific' ? '供應商係數' :
                                                    role.methodology === 'Hybrid-method' ? '混合方法' :
                                                        '活動數據法'}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <input
                                            type="text"
                                            value={role.dataProvider}
                                            onChange={(e) => handleRoleChange(role.id, 'dataProvider', e.target.value)}
                                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                            placeholder="e.g. 電費單"
                                        />
                                    </td>
                                    <td className="p-3">
                                        <select
                                            value={role.frequency}
                                            onChange={(e) => handleRoleChange(role.id, 'frequency', e.target.value)}
                                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                        >
                                            <option value="Monthly">每月</option>
                                            <option value="Quarterly">每季</option>
                                            <option value="Annually">每年</option>
                                        </select>
                                    </td>
                                    <td className="p-3">
                                        <input
                                            type="text"
                                            value={role.responsibleDept}
                                            onChange={(e) => handleRoleChange(role.id, 'responsibleDept', e.target.value)}
                                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                            placeholder="e.g. 總務部"
                                        />
                                    </td>
                                    <td className="p-3">
                                        <input
                                            type="text"
                                            value={role.recordMethod}
                                            onChange={(e) => handleRoleChange(role.id, 'recordMethod', e.target.value)}
                                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                            placeholder="e.g. ERP"
                                        />
                                    </td>
                                </tr>
                            ))}
                            {roles.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-8 text-center text-gray-400">
                                        尚未識別到任何排放源，請先完成 1.1.1 ~ 1.1.3 的盤查作業。
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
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
                    下一步：品質規範
                    <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
            </div>
        </div>
    );
};
