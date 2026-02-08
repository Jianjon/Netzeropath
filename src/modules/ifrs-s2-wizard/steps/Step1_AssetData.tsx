import React, { useState } from 'react';
import { useS2, AssetFinancialData } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { useAgents } from '../../../contexts/AgentContext';
import { Building2, Plus, Trash2, DollarSign, MapPin, Link } from 'lucide-react';

const ASSET_TYPES = [
    { id: 'facility', name: '廠房設施' },
    { id: 'equipment', name: '設備機具' },
    { id: 'inventory', name: '存貨' },
    { id: 'other', name: '其他' },
];

const Step1_AssetData: React.FC = () => {
    const { data, addAsset, updateAsset, removeAsset, updateCompanyFinancials, addUnknownItem } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const { financialDataCollector } = useAgents();
    const [showAddForm, setShowAddForm] = useState(false);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [newAsset, setNewAsset] = useState<Partial<AssetFinancialData>>({
        assetType: 'facility',
        exposedRiskIds: [],
    });

    const handleAISuggest = async () => {
        setIsSuggesting(true);
        try {
            addAssistantMessage(
                `正在分析公司財務報表與資產清單...`,
                { stepId: state.currentStep }
            );

            const result = await financialDataCollector.analyzeFinancialState('Comp Name', 'Industry');

            // Suggest Global Financials
            updateCompanyFinancials({
                annualRevenue: result.annualRevenue,
                ebitda: result.ebitda,
                capexBudget: result.capexBudget,
                riskAppetite: result.riskAppetite
            });

            addAssistantMessage(
                `分析完成。已為您填入建議的財務概況：\n年度營收: $${result.annualRevenue.toLocaleString()}\nEBITDA: $${result.ebitda.toLocaleString()}\nCAPEX 預算: $${result.capexBudget.toLocaleString()}\n\n請檢視數值是否正確，或直接修改。`,
                { stepId: state.currentStep, agentName: 'FinancialDataCollectorAgent' }
            );
        } catch (error) {
            console.error(error);
        } finally {
            setIsSuggesting(false);
        }
    };

    const allRisks = [...data.importedTCFD.transitionRisks, ...data.importedTCFD.physicalRisks];

    const handleAddAsset = () => {
        if (!newAsset.assetName || !newAsset.bookValue) return;

        const asset: AssetFinancialData = {
            id: `asset-${Date.now()}`,
            assetName: newAsset.assetName || '',
            assetType: (newAsset.assetType as AssetFinancialData['assetType']) || 'facility',
            bookValue: newAsset.bookValue || 0,
            annualRevenue: newAsset.annualRevenue || 0,
            location: newAsset.location || '',
            exposedRiskIds: newAsset.exposedRiskIds || [],
        };

        addAsset(asset);
        setNewAsset({ assetType: 'facility', exposedRiskIds: [] });
        setShowAddForm(false);

        addAssistantMessage(
            `已新增資產「${asset.assetName}」，帳面價值 ${asset.bookValue.toLocaleString()} 元。\n\n下一步將計算此資產面對氣候風險的財務衝擊。`,
            { stepId: state.currentStep }
        );
    };

    const toggleRiskExposure = (assetId: string, riskId: string) => {
        const asset = data.assets.find(a => a.id === assetId);
        if (!asset) return;

        const newExposedRiskIds = asset.exposedRiskIds.includes(riskId)
            ? asset.exposedRiskIds.filter(id => id !== riskId)
            : [...asset.exposedRiskIds, riskId];

        updateAsset(assetId, { exposedRiskIds: newExposedRiskIds });
    };

    const handleUnknown = () => {
        addUnknownItem({
            field: '資產財務數據',
            stepId: state.currentStep,
            stepName: '資產財務',
        });
        addAssistantMessage(
            `您標記了「資產財務數據」為不確定。\n\n建議向財務部門或資產管理單位索取以下資訊：\n- 固定資產帳面價值\n- 各廠區/設施的營收貢獻\n- 資產地理位置`,
            { stepId: state.currentStep, isEducational: true }
        );
    };

    const totalBookValue = data.assets.reduce((sum, a) => sum + a.bookValue, 0);
    const totalRevenue = data.assets.reduce((sum, a) => sum + a.annualRevenue, 0);

    return (
        <div className="step-1-asset-data space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">資產與財務現狀</h2>
                <p className="text-slate-600">
                    請輸入公司整體的財務數據與資產清單，這將作為後續 ROI 分析與策略權衡的基礎。
                </p>
            </div>

            {/* Global Financial Status (NEW) */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-blue-800">
                        <DollarSign className="w-5 h-5" />
                        <h3 className="font-bold">整體財務現狀 (Financial Context)</h3>
                    </div>
                    <button
                        onClick={handleAISuggest}
                        disabled={isSuggesting}
                        className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                    >
                        {isSuggesting ? '分析中...' : 'AI 自動帶入財報'}
                    </button>
                </div>
                <div className="grid grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">年度營收 (Revenue)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                            value={data.companyFinancials.annualRevenue || ''}
                            onChange={e => updateCompanyFinancials({ annualRevenue: parseFloat(e.target.value) })}
                            placeholder="e.g. 10,000,000,000"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">EBITDA</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                            value={data.companyFinancials.ebitda || ''}
                            onChange={e => updateCompanyFinancials({ ebitda: parseFloat(e.target.value) })}
                            placeholder="e.g. 2,500,000,000"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">年度資本支出預算 (CAPEX)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                            value={data.companyFinancials.capexBudget || ''}
                            onChange={e => updateCompanyFinancials({ capexBudget: parseFloat(e.target.value) })}
                            placeholder="e.g. 500,000,000"
                        />
                    </div>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-slate-800">{data.assets.length}</p>
                    <p className="text-sm text-slate-500">資產數量</p>
                </div>
                <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 text-center">
                    <p className="text-2xl font-bold text-blue-700">
                        ${(totalBookValue / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-sm text-blue-600">總帳面價值</p>
                </div>
                <div className="bg-green-50 rounded-xl border border-green-200 p-4 text-center">
                    <p className="text-2xl font-bold text-green-700">
                        ${(totalRevenue / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-sm text-green-600">年度營收貢獻</p>
                </div>
            </div>

            {/* Asset List */}
            <div className="bg-white rounded-xl border border-slate-200">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-slate-600" />
                        <h3 className="font-semibold text-slate-800">資產清單</h3>
                    </div>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                    >
                        <Plus className="w-4 h-4" />
                        新增資產
                    </button>
                </div>

                {data.assets.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                        {data.assets.map((asset) => (
                            <div key={asset.id} className="p-4">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h4 className="font-medium text-slate-800">{asset.assetName}</h4>
                                        <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                                            <span>{ASSET_TYPES.find(t => t.id === asset.assetType)?.name}</span>
                                            {asset.location && (
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" />
                                                    {asset.location}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeAsset(asset.id)}
                                        className="p-1 text-slate-400 hover:text-red-500"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="flex items-center gap-4 text-sm mb-3">
                                    <span className="flex items-center gap-1 text-blue-600">
                                        <DollarSign className="w-4 h-4" />
                                        帳面: ${asset.bookValue.toLocaleString()}
                                    </span>
                                    <span className="flex items-center gap-1 text-green-600">
                                        <DollarSign className="w-4 h-4" />
                                        營收: ${asset.annualRevenue.toLocaleString()}/年
                                    </span>
                                </div>

                                {/* Risk Exposure */}
                                <div>
                                    <p className="text-xs text-slate-500 mb-2">暴露風險：</p>
                                    <div className="flex flex-wrap gap-2">
                                        {allRisks.map((risk) => (
                                            <button
                                                key={risk.id}
                                                onClick={() => toggleRiskExposure(asset.id, risk.id)}
                                                className={`
                                                    flex items-center gap-1 px-2 py-1 rounded text-xs
                                                    ${asset.exposedRiskIds.includes(risk.id)
                                                        ? 'bg-orange-100 text-orange-700 border border-orange-300'
                                                        : 'bg-slate-100 text-slate-500'
                                                    }
                                                `}
                                            >
                                                {asset.exposedRiskIds.includes(risk.id) && <Link className="w-3 h-3" />}
                                                {risk.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-8 text-center text-slate-500">
                        <Building2 className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                        <p>尚未新增資產</p>
                        <p className="text-sm">點擊「新增資產」開始</p>
                    </div>
                )}
            </div>

            {/* Add Asset Form */}
            {showAddForm && (
                <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
                    <h4 className="font-semibold text-slate-800 mb-4">新增資產</h4>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">資產名稱</label>
                            <input
                                type="text"
                                value={newAsset.assetName || ''}
                                onChange={(e) => setNewAsset({ ...newAsset, assetName: e.target.value })}
                                placeholder="e.g., 新竹廠區"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">資產類型</label>
                            <select
                                value={newAsset.assetType}
                                onChange={(e) => setNewAsset({ ...newAsset, assetType: e.target.value as any })}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            >
                                {ASSET_TYPES.map((type) => (
                                    <option key={type.id} value={type.id}>{type.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">帳面價值 (NTD)</label>
                            <input
                                type="number"
                                value={newAsset.bookValue || ''}
                                onChange={(e) => setNewAsset({ ...newAsset, bookValue: parseFloat(e.target.value) })}
                                placeholder="e.g., 500000000"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">年度營收貢獻 (NTD)</label>
                            <input
                                type="number"
                                value={newAsset.annualRevenue || ''}
                                onChange={(e) => setNewAsset({ ...newAsset, annualRevenue: parseFloat(e.target.value) })}
                                placeholder="e.g., 1000000000"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">地點</label>
                            <input
                                type="text"
                                value={newAsset.location || ''}
                                onChange={(e) => setNewAsset({ ...newAsset, location: e.target.value })}
                                placeholder="e.g., 台灣新竹"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                            />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleAddAsset}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                        >
                            新增
                        </button>
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm"
                        >
                            取消
                        </button>
                    </div>
                </div>
            )}

            {/* Unknown Mode */}
            <button
                onClick={handleUnknown}
                className="text-sm text-slate-500 hover:text-blue-600"
            >
                我不確定資產財務數據 →
            </button>
        </div>
    );
};

export default Step1_AssetData;
