import React, { useCallback } from 'react';
import { useIFRSS2 } from '../contexts/IFRSS2Context';
import { StepWrapper } from '../../design-system/StepWrapper';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { TCFD_MOCK_DATA } from '../../../data/mockTCFDData';

export const Step1_Import: React.FC = () => {
    const {
        tcfdData,
        setTcfdData,
        selectedRisks,
        setSelectedRisks,
        setCurrentStep,
        setAssetFinancialData,
        setFinancialImpacts,
        setStrategyCosts,
        setNetImpacts,
        setValueChainAnalysis,
        setReportData,
        projects,
        currentProjectId,
        setCurrentProjectId,
        createProject
    } = useIFRSS2();

    const handleImportTCFD = useCallback(() => {
        try {
            const storedData = localStorage.getItem('tcfd_export_data');
            if (!storedData) {
                // Fallback: Check if we have active profile in ProfileManager
                // But TCFD export is specific.
                alert('未找到 TCFD 導出數據！\n\n請先在 TCFD 模擬器的 Step 7 點擊「導出至 IFRS S2 模組」按鈕。');
                return;
            }
            const data = JSON.parse(storedData);
            setTcfdData(data);

            if (data.significantItems) {
                const highPriorityIds = data.significantItems.map((item: any) => item.id);
                setSelectedRisks(highPriorityIds);
            }

            // Auto-fill profile if missing
            if (!data.profile) {
                setTcfdData((prev: any) => ({ ...prev, profile: {} }));
            }

            alert(`成功導入 TCFD 數據！\n\n- 公司: ${data.profile?.industry || '未指定'}\n- 高優先級項目: ${data.significantItems?.length || 0} 個`);
        } catch (e) {
            console.error('Import error:', e);
            alert('導入失敗！數據格式可能有誤。');
        }
    }, [setTcfdData, setSelectedRisks]);

    const handleFullReset = useCallback(() => {
        if (confirm('確定要清除目前所有數據並重新導入嗎？')) {
            setTcfdData(null);
            setSelectedRisks([]);
            setAssetFinancialData({});
            setFinancialImpacts({});
            setStrategyCosts({});
            setNetImpacts([]);
            setValueChainAnalysis(null);
            setReportData(null);
        }
    }, [setTcfdData, setSelectedRisks, setAssetFinancialData, setFinancialImpacts, setStrategyCosts, setNetImpacts, setValueChainAnalysis, setReportData]);

    const toggleRiskSelection = (id: string) => {
        setSelectedRisks(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const updateProfile = (field: string, value: string) => {
        setTcfdData((prev: any) => ({
            ...prev,
            profile: {
                ...prev?.profile,
                [field]: value
            }
        }));
    };

    return (
        <StepWrapper
            title="導入 TCFD 數據與公司概況"
            description="導入 TCFD 識別結果，並補充 IFRS S2 所需的公司基本資料。"
            currentStep={1}
            totalSteps={7}
            onNext={() => setCurrentStep(2)}
            isNextDisabled={selectedRisks.length === 0 || !tcfdData?.profile?.industry}
        >
            {!tcfdData ? (
                <div className="space-y-6">
                    {/* Project Management Section */}
                    <AdaptiveCard className="p-6 border border-gray-200 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-gray-800 flex items-center">
                                <i className="fa-solid fa-folder-open mr-2 text-purple-600"></i>
                                專案管理
                            </h3>
                            <span className="text-sm text-gray-500">
                                目前專案: <span className="font-bold text-purple-600">{projects.find(p => p.id === currentProjectId)?.name || '未選擇'}</span>
                            </span>
                        </div>

                        <div className="flex gap-4 items-center">
                            <select
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                                value={currentProjectId || ''}
                                onChange={(e) => setCurrentProjectId(e.target.value || null)}
                            >
                                <option value="">-- 選擇專案 --</option>
                                {projects.map(p => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>

                            <button
                                onClick={() => {
                                    const name = prompt('請輸入新專案名稱:');
                                    if (name) createProject(name);
                                }}
                                className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors whitespace-nowrap"
                            >
                                <i className="fa-solid fa-plus mr-1"></i>
                                建立新專案
                            </button>
                        </div>
                    </AdaptiveCard>

                    <AdaptiveCard className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300">
                        <i className="fa-solid fa-file-import text-4xl text-gray-400 mb-4"></i>
                        <p className="text-gray-600 mb-6">尚未導入數據</p>
                        <div className="flex space-x-4">
                            <button
                                onClick={handleImportTCFD}
                                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                            >
                                <i className="fa-solid fa-download mr-2"></i>
                                從 TCFD 模組導入
                            </button>
                            <button
                                onClick={() => {
                                    setTcfdData(TCFD_MOCK_DATA);
                                    if (TCFD_MOCK_DATA.significantItems) {
                                        const highPriorityIds = TCFD_MOCK_DATA.significantItems.map((item: any) => item.id);
                                        setSelectedRisks(highPriorityIds);
                                    }
                                    alert('已載入完整 TCFD 測試數據！包含 9 項風險/機會與詳細財務關聯。');
                                }}
                                className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                            >
                                <i className="fa-solid fa-vial mr-2"></i>
                                載入測試數據 (Demo)
                            </button>
                        </div>
                    </AdaptiveCard>
                </div>
            ) : (
                <div className="space-y-8">
                    {/* Import Status */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center">
                            <i className="fa-solid fa-check-circle text-green-600 text-xl mr-3"></i>
                            <div>
                                <h3 className="font-bold text-green-900">TCFD 數據已導入</h3>
                                <p className="text-sm text-green-700">
                                    導入時間：{new Date(tcfdData.exportedAt || Date.now()).toLocaleString()}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleFullReset}
                            className="text-sm text-green-700 hover:text-green-900 underline"
                        >
                            重新導入
                        </button>
                    </div>

                    {/* Company Profile Section */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                            <i className="fa-solid fa-building mr-2 text-blue-600"></i>
                            公司基本資料
                            <span className="ml-2 text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                                請確認並補全以下資訊
                            </span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    產業別 (Industry) <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={tcfdData.profile?.industry || ''}
                                        onChange={(e) => updateProfile('industry', e.target.value)}
                                        className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${tcfdData.exportedAt ? 'bg-blue-50/30 border-blue-200' : 'border-gray-300'}`}
                                        placeholder="例如：半導體製造"
                                    />
                                    {tcfdData.exportedAt && tcfdData.profile?.industry && (
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-600 font-medium bg-blue-100 px-1.5 py-0.5 rounded">
                                            已導入
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    營收規模 (Revenue)
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={tcfdData.profile?.revenue || ''}
                                        onChange={(e) => updateProfile('revenue', e.target.value)}
                                        className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${tcfdData.exportedAt && tcfdData.profile?.revenue ? 'bg-blue-50/30 border-blue-200' : 'border-gray-300'}`}
                                        placeholder="例如：100億 - 500億 TWD"
                                    />
                                    {tcfdData.exportedAt && tcfdData.profile?.revenue && (
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-600 font-medium bg-blue-100 px-1.5 py-0.5 rounded">
                                            已導入
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    業務描述 (Description)
                                </label>
                                <div className="relative">
                                    <textarea
                                        value={tcfdData.profile?.description || ''}
                                        onChange={(e) => updateProfile('description', e.target.value)}
                                        rows={3}
                                        className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${tcfdData.exportedAt && tcfdData.profile?.description ? 'bg-blue-50/30 border-blue-200' : 'border-gray-300'}`}
                                        placeholder="簡述公司主要業務與營運模式..."
                                    />
                                    {tcfdData.exportedAt && tcfdData.profile?.description && (
                                        <span className="absolute right-3 top-3 text-xs text-blue-600 font-medium bg-blue-100 px-1.5 py-0.5 rounded">
                                            已導入
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Risks Selection Section */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                            <i className="fa-solid fa-list-check mr-2 text-purple-600"></i>
                            選擇要量化的風險/機會
                            <span className="ml-2 text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                                來自 TCFD 識別結果
                            </span>
                        </h3>
                        <div className="grid gap-4">
                            {tcfdData.significantItems?.map((item: any) => (
                                <AdaptiveCard
                                    key={item.id}
                                    className={`cursor-pointer transition-all ${selectedRisks.includes(item.id)
                                        ? 'bg-purple-50 border-purple-300 shadow-sm'
                                        : 'hover:bg-gray-50'
                                        }`}
                                    onClick={() => toggleRiskSelection(item.id)}
                                >
                                    <div className="flex items-start">
                                        <div className={`mt-1 w-5 h-5 rounded border flex items-center justify-center mr-3 ${selectedRisks.includes(item.id)
                                            ? 'bg-purple-600 border-purple-600 text-white'
                                            : 'border-gray-300'
                                            }`}>
                                            {selectedRisks.includes(item.id) && <i className="fa-solid fa-check text-xs"></i>}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`px-2 py-0.5 text-xs rounded-full ${item.type === 'Risk'
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-green-100 text-green-800'
                                                    }`}>
                                                    {item.type === 'Risk' ? '風險' : '機會'}
                                                </span>
                                                <span className="text-xs text-gray-500">ID: {item.id}</span>
                                            </div>
                                            <p className="font-medium text-gray-900">{item.text}</p>
                                            <p className="text-sm text-gray-500 mt-1">
                                                影響資產：{
                                                    tcfdData.riskAssetMappings
                                                        ?.find((m: any) => m.riskId === item.id)
                                                        ?.mapping.facilities.join(', ') || '無'
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </AdaptiveCard>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </StepWrapper>
    );
};
