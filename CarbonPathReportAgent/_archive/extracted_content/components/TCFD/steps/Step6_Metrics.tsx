import React, { useState } from 'react';
import { useTCFDWizard } from '../../../contexts/TCFDWizardContext';
import { Card } from '../../design-system/Card';
import { Button } from '../../design-system/Button';
import { Input } from '../../design-system/Input';
import { H2, H3, Label } from '../../design-system/Typography';

interface KpiItem {
    id: string;
    relatedStrategyId: string;
    kpiName: string;
    unit: string;
    baseline: string;
    target: string;
    targetYear: string;
}

export const Step6_Metrics: React.FC = () => {
    const { data, updateData } = useTCFDWizard();
    const strategies = data.strategies || [];

    const [kpis, setKpis] = useState<KpiItem[]>(data.kpis || []);
    const [editingKpi, setEditingKpi] = useState<KpiItem | null>(null);

    const handleAddKpi = () => {
        const newKpi: KpiItem = {
            id: Date.now().toString(),
            relatedStrategyId: '',
            kpiName: '',
            unit: '',
            baseline: '',
            target: '',
            targetYear: new Date().getFullYear() + 5 + ''
        };
        setEditingKpi(newKpi);
    };

    const handleSaveKpi = () => {
        if (!editingKpi || !editingKpi.kpiName || !editingKpi.relatedStrategyId) {
            alert('請填寫完整資訊');
            return;
        }

        const updatedKpis = kpis.some(k => k.id === editingKpi.id)
            ? kpis.map(k => k.id === editingKpi.id ? editingKpi : k)
            : [...kpis, editingKpi];

        setKpis(updatedKpis);
        updateData('kpis', updatedKpis);
        setEditingKpi(null);
    };

    const handleDeleteKpi = (id: string) => {
        const updatedKpis = kpis.filter(k => k.id !== id);
        setKpis(updatedKpis);
        updateData('kpis', updatedKpis);
    };

    const getStrategyName = (strategyId: string) => {
        const strategy = strategies.find((s: any) => s.id === strategyId);
        return strategy ? strategy.strategyText.substring(0, 50) + '...' : '未知策略';
    };

    return (
        <div className="space-y-6">
            <Card>
                <H2 className="mb-4">指標與目標說明</H2>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900 mb-2">
                        請為每個策略設定可量化的 KPI (關鍵績效指標)，確保目標符合 SMART 原則：
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
                        <li><strong>S</strong>pecific：具體明確</li>
                        <li><strong>M</strong>easurable：可衡量</li>
                        <li><strong>A</strong>chievable：可達成</li>
                        <li><strong>R</strong>elevant：相關性高</li>
                        <li><strong>T</strong>ime-bound：有時間限制</li>
                    </ul>
                </div>
            </Card>

            <Card>
                <div className="flex justify-between items-center mb-4">
                    <H2>KPI 清單 ({kpis.length})</H2>
                    <Button
                        variant="primary"
                        onClick={handleAddKpi}
                        leftIcon={<i className="fa-solid fa-plus"></i>}
                        disabled={strategies.length === 0}
                    >
                        新增 KPI
                    </Button>
                </div>

                {strategies.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <i className="fa-solid fa-exclamation-triangle text-4xl mb-3"></i>
                        <p>尚未制定任何策略</p>
                        <p className="text-sm mt-2">請返回 Step 5 先制定應對策略</p>
                    </div>
                ) : kpis.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <i className="fa-solid fa-chart-line text-4xl mb-3"></i>
                        <p>尚未新增任何 KPI</p>
                        <p className="text-sm mt-2">點擊「新增 KPI」開始設定目標</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm border-collapse">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-3 text-left border">KPI 名稱</th>
                                    <th className="p-3 text-left border">單位</th>
                                    <th className="p-3 text-left border">基準值</th>
                                    <th className="p-3 text-left border">目標值</th>
                                    <th className="p-3 text-left border">目標年份</th>
                                    <th className="p-3 text-left border">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {kpis.map((kpi) => (
                                    <tr key={kpi.id} className="hover:bg-gray-50">
                                        <td className="p-3 border">
                                            <div className="font-medium">{kpi.kpiName}</div>
                                            <div className="text-xs text-gray-500 mt-1">
                                                關聯策略：{getStrategyName(kpi.relatedStrategyId)}
                                            </div>
                                        </td>
                                        <td className="p-3 border">{kpi.unit}</td>
                                        <td className="p-3 border">{kpi.baseline}</td>
                                        <td className="p-3 border font-semibold text-green-700">{kpi.target}</td>
                                        <td className="p-3 border">{kpi.targetYear}</td>
                                        <td className="p-3 border">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => setEditingKpi(kpi)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                >
                                                    <i className="fa-solid fa-edit"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteKpi(kpi.id)}
                                                    className="text-red-600 hover:text-red-800"
                                                >
                                                    <i className="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            {editingKpi && (
                <Card className="border-2 border-blue-500">
                    <H2 className="mb-4">{kpis.some(k => k.id === editingKpi.id) ? '編輯 KPI' : '新增 KPI'}</H2>
                    <div className="space-y-4">
                        <div>
                            <Label>關聯策略</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                value={editingKpi.relatedStrategyId}
                                onChange={(e) => setEditingKpi({ ...editingKpi, relatedStrategyId: e.target.value })}
                            >
                                <option value="">請選擇...</option>
                                {strategies.map((strategy: any) => (
                                    <option key={strategy.id} value={strategy.id}>
                                        {strategy.strategyText.substring(0, 60)}...
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>KPI 名稱</Label>
                                <Input
                                    placeholder="例：溫室氣體排放強度"
                                    value={editingKpi.kpiName}
                                    onChange={(e) => setEditingKpi({ ...editingKpi, kpiName: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>單位</Label>
                                <Input
                                    placeholder="例：tCO2e/百萬營收"
                                    value={editingKpi.unit}
                                    onChange={(e) => setEditingKpi({ ...editingKpi, unit: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <Label>基準值</Label>
                                <Input
                                    placeholder="例：100"
                                    value={editingKpi.baseline}
                                    onChange={(e) => setEditingKpi({ ...editingKpi, baseline: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>目標值</Label>
                                <Input
                                    placeholder="例：70"
                                    value={editingKpi.target}
                                    onChange={(e) => setEditingKpi({ ...editingKpi, target: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>目標年份</Label>
                                <Input
                                    type="number"
                                    placeholder="例：2030"
                                    value={editingKpi.targetYear}
                                    onChange={(e) => setEditingKpi({ ...editingKpi, targetYear: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="primary" onClick={handleSaveKpi}>
                                <i className="fa-solid fa-save mr-2"></i>
                                儲存
                            </Button>
                            <Button variant="secondary" onClick={() => setEditingKpi(null)}>
                                取消
                            </Button>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};
