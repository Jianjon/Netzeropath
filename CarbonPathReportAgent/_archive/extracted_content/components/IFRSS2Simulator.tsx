import React, { useState, useEffect, useCallback } from 'react';
import { IFRSS2AgentService } from '../services/IFRSS2AgentService';
import { AgentInterface } from './AgentInterface';
import type {
    IFRSS2Data,
    AssetFinancialData,
    FinancialImpactCalculation,
    StrategyCost,
    RiskAssetMapping
} from './TCFDSimulator';
import { TCFD_MOCK_DATA } from '../data/mockTCFDData';
import { projectService } from '../services/database/projectService';
import { FinancialImpactEditor } from './FinancialImpactEditor';
import { StrategyEditor } from './StrategyEditor';
import { ValueChainEditor } from './ValueChainEditor';
import type { FinancialImpactResult } from './TCFDSimulator';

// Initialize Agent Service
const agentService = new IFRSS2AgentService(import.meta.env.VITE_GOOGLE_API_KEY || '');

export const IFRSS2Simulator: React.FC = () => {
    // ============================================
    // State Management
    // ============================================
    const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
    const [projects, setProjects] = useState<any[]>([]);
    const [showProjectSelector, setShowProjectSelector] = useState(false);

    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [tcfdData, setTcfdData] = useState<any>(null);

    // Step 1: Import & Selection
    const [selectedRisks, setSelectedRisks] = useState<string[]>([]);

    // Step 2: Asset Financial Data
    const [assetFinancialData, setAssetFinancialData] = useState<Record<string, AssetFinancialData>>({});
    // aiSuggestions is no longer used in dynamic mode, but we keep it if other parts use it, or remove it.
    // Let's remove it if it's causing errors.
    // const [aiSuggestions, setAiSuggestions] = useState<Record<string, any>>({}); 

    // Step 3: Financial Impact
    const [financialImpacts, setFinancialImpacts] = useState<Record<string, any>>({});
    const [editingImpact, setEditingImpact] = useState<{ riskId: string; data: any } | null>(null);

    // Step 4: Strategy Costs
    const [strategyCosts, setStrategyCosts] = useState<Record<string, StrategyCost[]>>({});
    const [editingStrategy, setEditingStrategy] = useState<{ riskId: string; cost: StrategyCost } | null>(null);

    // Step 5: Net Impact
    const [netImpacts, setNetImpacts] = useState<FinancialImpactCalculation[]>([]);

    // Step 6: Value Chain
    const [valueChainAnalysis, setValueChainAnalysis] = useState<any>(null);
    const [editingValueChain, setEditingValueChain] = useState<{ type: 'upstream' | 'downstream'; index: number; data: any } | null>(null);

    // Step 7: Report
    const [reportData, setReportData] = useState<any>(null);

    // ============================================
    // Data Persistence with Firebase
    // ============================================

    // Load projects on mount
    useEffect(() => {
        loadProjects();
    }, []);

    // Load project data when project changes
    useEffect(() => {
        if (currentProjectId) {
            loadProjectData(currentProjectId);
        }
    }, [currentProjectId]);

    // Auto-save data when it changes
    useEffect(() => {
        if (currentProjectId) {
            const timer = setTimeout(() => {
                saveProjectData();
            }, 1000); // Debounce 1 second
            return () => clearTimeout(timer);
        }
    }, [currentStep, selectedRisks, assetFinancialData, financialImpacts, strategyCosts, valueChainAnalysis, reportData, currentProjectId]);

    const loadProjects = async () => {
        try {
            const data = await projectService.getProjects();
            setProjects(data || []);

            // Auto-select first project if exists
            if (data && data.length > 0 && !currentProjectId) {
                setCurrentProjectId(data[0].id!);
            }
        } catch (error) {
            console.error('Failed to load projects:', error);
        }
    };

    const loadProjectData = async (projectId: string) => {
        try {
            setIsLoading(true);
            const ifrsData = await projectService.getIFRSData(projectId);

            if (ifrsData) {
                setCurrentStep(ifrsData.currentStep || 1);
                setSelectedRisks(ifrsData.selectedRisks || []);
                setAssetFinancialData(ifrsData.assetFinancialData || {});
                setFinancialImpacts(ifrsData.financialImpacts || {});
                setStrategyCosts(ifrsData.strategyCosts || {});
                setNetImpacts(ifrsData.netImpacts || []);
                setValueChainAnalysis(ifrsData.valueChainAnalysis);
                setReportData(ifrsData.reportData);
            }

            // Load TCFD data if exists
            const tcfdDataRecord = await projectService.getTCFDData(projectId);
            if (tcfdDataRecord) {
                setTcfdData(tcfdDataRecord.data);
            }
        } catch (error) {
            console.error('Failed to load project data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveProjectData = async () => {
        if (!currentProjectId) return;

        try {
            await projectService.saveIFRSData(currentProjectId, {
                currentStep: currentStep,
                selectedRisks: selectedRisks,
                assetFinancialData: assetFinancialData,
                financialImpacts: financialImpacts,
                strategyCosts: strategyCosts,
                netImpacts: netImpacts,
                valueChainAnalysis: valueChainAnalysis,
                reportData: reportData
            });

            // Save TCFD data if exists
            if (tcfdData) {
                await projectService.saveTCFDData(currentProjectId, tcfdData);
            }
        } catch (error) {
            console.error('Failed to save project data:', error);
        }
    };

    const handleCreateNewProject = async () => {
        const projectName = prompt('請輸入專案名稱：');
        if (!projectName) return;

        try {
            setIsLoading(true);
            const newProject = await projectService.createProject({
                name: projectName,
                industry: tcfdData?.profile?.industry || 'Unknown'
            });

            setProjects(prev => [newProject, ...prev]);
            setCurrentProjectId(newProject.id!);

            // Reset all data for new project
            setCurrentStep(1);
            setTcfdData(null);
            setSelectedRisks([]);
            setAssetFinancialData({});
            setFinancialImpacts({});
            setStrategyCosts({});
            setNetImpacts([]);
            setValueChainAnalysis(null);
            setReportData(null);
        } catch (error) {
            console.error('Failed to create project:', error);
            alert('建立專案失敗');
        } finally {
            setIsLoading(false);
        }
    };

    // ============================================
    // Step 1: Import TCFD Data
    // ============================================
    const handleFullReset = useCallback(() => {
        if (confirm('確定要清除目前所有數據並重新導入嗎？')) {
            // Reset State
            setTcfdData(null);
            setSelectedRisks([]);
            setAssetFinancialData({});
            setFinancialImpacts({});
            setStrategyCosts({});
            setNetImpacts([]);
            setValueChainAnalysis(null);
            setReportData(null);
            setCurrentStep(1);
        }
    }, []);

    // ============================================
    // Step 1: Import TCFD Data
    // ============================================
    const handleImportTCFD = useCallback(() => {
        try {
            const storedData = localStorage.getItem('tcfd_export_data');
            if (!storedData) {
                alert('未找到 TCFD 導出數據！\n\n請先在 TCFD 模擬器的 Step 7 點擊「導出至 IFRS S2 模組」按鈕。');
                return;
            }
            const data = JSON.parse(storedData);
            setTcfdData(data);

            // Auto-select high priority items
            if (data.significantItems) {
                const highPriorityIds = data.significantItems.map((item: any) => item.id);
                setSelectedRisks(highPriorityIds);
            }

            alert(`成功導入 TCFD 數據！\n\n- 公司: ${data.profile?.industry || 'N/A'}\n- 高優先級項目: ${data.significantItems?.length || 0} 個`);
        } catch (e) {
            console.error('Import error:', e);
            alert('導入失敗！數據格式可能有誤。');
        }
    }, []);

    const toggleRiskSelection = (id: string) => {
        setSelectedRisks(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    // ============================================
    // Step 2: Asset Financial Data
    // ============================================
    const getUniqueAssets = useCallback(() => {
        if (!tcfdData?.riskAssetMappings) return [];
        const assets = new Set<string>();

        // Only consider selected risks
        const relevantMappings = tcfdData.riskAssetMappings.filter((m: any) =>
            selectedRisks.includes(m.riskId)
        );

        relevantMappings.forEach((m: any) => {
            if (m.mapping) {
                m.mapping.facilities?.forEach((a: string) => assets.add(`${a}|Facility`));
                m.mapping.productLines?.forEach((a: string) => assets.add(`${a}|Product`));
                m.mapping.suppliers?.forEach((a: string) => assets.add(`${a}|Supplier`));
            }
        });

        return Array.from(assets).map(a => {
            const [name, type] = a.split('|');
            return { name, type };
        });
    }, [tcfdData, selectedRisks]);


    // ============================================
    // Step 3: Financial Impact Calculation
    // ============================================
    const handleCalculateImpact = async (riskId: string) => {
        const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
        const mapping = tcfdData.riskAssetMappings?.find((m: any) => m.riskId === riskId);

        if (!risk || !mapping) return;

        // Aggregate asset data for this risk
        const aggregatedDynamicData: Record<string, number> = {};
        let assetCount = 0;

        // Helper to aggregate data
        const aggregateFromAssets = (assetNames: string[]) => {
            assetNames.forEach(name => {
                const data = assetFinancialData[name];
                if (data && data.dynamicData) {
                    assetCount++;
                    Object.entries(data.dynamicData).forEach(([key, value]) => {
                        if (typeof value === 'number') {
                            aggregatedDynamicData[key] = (aggregatedDynamicData[key] || 0) + value;
                        }
                    });
                }
            });
        };

        if (mapping.mapping) {
            aggregateFromAssets(mapping.mapping.facilities || []);
            aggregateFromAssets(mapping.mapping.productLines || []);
            aggregateFromAssets(mapping.mapping.suppliers || []);
        }

        setIsLoading(true);
        try {
            const result = await agentService.financialImpactAgent.calculateImpact(
                risk.text,
                {
                    assetName: `Aggregated (${assetCount} assets)`,
                    assetType: 'Mixed' as any,
                    dynamicData: aggregatedDynamicData
                },
                tcfdData.profile?.industry || 'Unknown'
            );

            setFinancialImpacts(prev => ({
                ...prev,
                [riskId]: result
            }));
        } catch (e) {
            console.error('Failed to calculate impact', e);
            alert('AI 計算失敗，請檢查數據是否完整');
        } finally {
            setIsLoading(false);
        }
    };

    // ============================================
    // Render Helpers
    // ============================================
    const renderStepIndicator = () => (
        <div className="flex justify-between items-center mb-8 px-4">
            {[
                { num: 1, title: '導入數據' },
                { num: 2, title: '資產財務' },
                { num: 3, title: '影響量化' },
                { num: 4, title: '策略成本' },
                { num: 5, title: '淨影響' },
                { num: 6, title: '價值鏈' },
                { num: 7, title: '報告生成' }
            ].map((step) => (
                <div
                    key={step.num}
                    className={`flex flex-col items-center cursor-pointer ${currentStep === step.num ? 'text-purple-600' :
                        currentStep > step.num ? 'text-green-600' : 'text-gray-400'
                        }`}
                    onClick={() => setCurrentStep(step.num)}
                >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-all ${currentStep === step.num ? 'bg-purple-600 text-white shadow-lg scale-110' :
                        currentStep > step.num ? 'bg-green-600 text-white' : 'bg-gray-200'
                        }`}>
                        {currentStep > step.num ? <i className="fa-solid fa-check"></i> : step.num}
                    </div>
                    <span className="text-xs font-medium">{step.title}</span>
                </div>
            ))}
        </div>
    );

    // ============================================
    // Main Render
    // ============================================
    const handleAnalyzeRequirements = async (assetName: string, assetType: string) => {
        setIsLoading(true);
        try {
            // Find risks affecting this asset
            const affectedRisks = tcfdData.riskAssetMappings
                ?.filter((m: any) => {
                    const mapping = m.mapping;
                    return (
                        mapping.productLines.includes(assetName) ||
                        mapping.facilities.includes(assetName) ||
                        mapping.suppliers.includes(assetName)
                    ) && selectedRisks.includes(m.riskId);
                })
                .map((m: any) => {
                    const risk = tcfdData.significantItems.find((i: any) => i.id === m.riskId);
                    return risk ? risk.text : m.riskId;
                }) || [];

            const result = await agentService.financialImpactAgent.analyzeFinancialDataRequirements(
                assetName,
                assetType,
                tcfdData.profile?.industry || 'Unknown',
                affectedRisks
            );

            setAssetFinancialData(prev => ({
                ...prev,
                [assetName]: {
                    ...prev[assetName],
                    assetName,
                    assetType: assetType as any,
                    requirements: result.requiredFields,
                    rationale: result.rationale,
                    dynamicData: {} // Initialize empty data
                }
            }));
        } catch (e) {
            console.error('Failed to analyze requirements', e);
            const errorMessage = e instanceof Error ? e.message : 'Unknown error';
            alert(`AI 分析失敗：\n\n${errorMessage}\n\n請檢查：\n1. Backend Services 是否已部署\n2. GOOGLE_API_KEY 是否已設定\n3. 網路連線是否正常\n\n詳細錯誤請查看瀏覽器 Console`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white mr-3">
                            <i className="fa-solid fa-chart-line"></i>
                        </div>
                        <h1 className="text-xl font-bold text-gray-900">IFRS S2 財務量化模擬器</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">
                            {tcfdData ? `專案：${tcfdData.profile?.companyName || '未命名'}` : '未載入數據'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {renderStepIndicator()}

                {/* Step 1: Import */}
                {currentStep === 1 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">導入 TCFD 數據</h2>
                            <p className="text-gray-600">從 TCFD 模組導入已識別的風險與機會，作為財務量化的基礎。</p>
                        </div>

                        {!tcfdData ? (
                            <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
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
                            </div>


                        ) : (
                            <div className="space-y-6">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
                                    <div className="flex items-center">
                                        <i className="fa-solid fa-check-circle text-green-600 text-xl mr-3"></i>
                                        <div>
                                            <h3 className="font-bold text-green-900">數據已導入</h3>
                                            <p className="text-sm text-green-700">
                                                導入時間：{new Date(tcfdData.exportedAt).toLocaleString()}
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

                                <div>
                                    <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                                        <i className="fa-solid fa-list-check mr-2 text-purple-600"></i>
                                        選擇要量化的風險/機會
                                    </h3>
                                    <div className="grid gap-4">
                                        {tcfdData.significantItems?.map((item: any) => (
                                            <div
                                                key={item.id}
                                                className={`p-4 rounded-lg border transition-all cursor-pointer ${selectedRisks.includes(item.id)
                                                    ? 'bg-purple-50 border-purple-300 shadow-sm'
                                                    : 'bg-white border-gray-200 hover:bg-gray-50'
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
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-end pt-6">
                                    <button
                                        onClick={() => setCurrentStep(2)}
                                        disabled={selectedRisks.length === 0}
                                        className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center"
                                    >
                                        下一步：資產財務數據
                                        <i className="fa-solid fa-arrow-right ml-2"></i>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 2: Asset Financial Data */}
                {currentStep === 2 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">資產財務數據收集</h2>
                            <p className="text-gray-600">AI 將根據您選擇的風險，自動分析每個資產需要收集的關鍵財務數據。</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {getUniqueAssets().map((asset, index) => {
                                const assetData = assetFinancialData[asset.name];
                                const hasRequirements = assetData?.requirements && assetData.requirements.length > 0;

                                return (
                                    <div key={`${asset.type}-${asset.name}`} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center">
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${asset.type === 'Facility' ? 'bg-blue-100 text-blue-600' :
                                                    asset.type === 'Product' ? 'bg-green-100 text-green-600' :
                                                        'bg-orange-100 text-orange-600'
                                                    }`}>
                                                    <i className={`fa-solid ${asset.type === 'Facility' ? 'fa-industry' :
                                                        asset.type === 'Product' ? 'fa-box' : 'fa-truck'
                                                        }`}></i>
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900">{asset.name}</h3>
                                                    <span className="text-xs text-gray-500 uppercase">{asset.type}</span>
                                                </div>
                                            </div>
                                            {!hasRequirements && (
                                                <button
                                                    onClick={() => handleAnalyzeRequirements(asset.name, asset.type)}
                                                    disabled={isLoading}
                                                    className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded hover:bg-purple-100 text-sm font-medium flex items-center transition-colors"
                                                >
                                                    {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>}
                                                    AI 分析需求
                                                </button>
                                            )}
                                        </div>

                                        {/* Dynamic Data Form */}
                                        {hasRequirements ? (
                                            <div className="space-y-4 animate-fade-in">
                                                <div className="bg-purple-50 p-3 rounded text-xs text-purple-800 mb-3 flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <i className="fa-solid fa-circle-info mr-1"></i>
                                                        {assetData.rationale}
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            const newData: Record<string, number> = {};
                                                            assetData.requirements?.forEach(req => {
                                                                if (typeof req.suggestion === 'number') {
                                                                    newData[req.key] = req.suggestion;
                                                                } else {
                                                                    newData[req.key] = 0; // Fallback for non-number suggestions
                                                                }
                                                            });
                                                            setAssetFinancialData(prev => ({
                                                                ...prev,
                                                                [asset.name]: {
                                                                    ...prev[asset.name],
                                                                    dynamicData: newData
                                                                }
                                                            }));
                                                        }}
                                                        className="ml-2 px-2 py-1 bg-purple-200 text-purple-800 rounded text-xs font-bold hover:bg-purple-300 whitespace-nowrap transition-colors shadow-sm"
                                                        title="自動填入所有 AI 建議值"
                                                    >
                                                        <i className="fa-solid fa-bolt mr-1"></i>
                                                        一鍵套用
                                                    </button>
                                                </div>

                                                {assetData.requirements!.map(req => (
                                                    <div key={req.key}>
                                                        <div className="flex justify-between mb-1">
                                                            <div className="flex items-center">
                                                                <label className="block text-xs font-medium text-gray-700 mr-2" title={req.description}>
                                                                    {req.label}
                                                                </label>
                                                                {req.priority === 'High' ? (
                                                                    <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded border border-red-200">必要</span>
                                                                ) : (
                                                                    <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded border border-gray-200">可選</span>
                                                                )}
                                                            </div>
                                                            <span className="text-xs text-gray-500">單位: {req.unit}</span>
                                                        </div>
                                                        <div className="relative">
                                                            <input
                                                                type="number"
                                                                value={typeof assetData.dynamicData?.[req.key] === 'object' ? '' : assetData.dynamicData?.[req.key] || ''}
                                                                onChange={(e) => setAssetFinancialData(prev => ({
                                                                    ...prev,
                                                                    [asset.name]: {
                                                                        ...prev[asset.name],
                                                                        dynamicData: {
                                                                            ...prev[asset.name]?.dynamicData,
                                                                            [req.key]: Number(e.target.value)
                                                                        }
                                                                    }
                                                                }))}
                                                                className={`w-full px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors ${req.priority === 'High' && (assetData.dynamicData?.[req.key] === undefined || assetData.dynamicData?.[req.key] === null || assetData.dynamicData?.[req.key] === '')
                                                                    ? 'border-red-300 bg-red-50/30'
                                                                    : 'border-gray-300'
                                                                    }`}
                                                                placeholder={`建議值: ${(() => {
                                                                    if (typeof req.suggestion === 'object') return JSON.stringify(req.suggestion);
                                                                    return req.suggestion;
                                                                })()}`}
                                                            />
                                                            {/* Quick Apply Suggestion Button */}
                                                            <button
                                                                onClick={() => setAssetFinancialData(prev => ({
                                                                    ...prev,
                                                                    [asset.name]: {
                                                                        ...prev[asset.name],
                                                                        dynamicData: {
                                                                            ...prev[asset.name]?.dynamicData,
                                                                            [req.key]: typeof req.suggestion === 'number' ? req.suggestion : 0
                                                                        }
                                                                    }
                                                                }))}
                                                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-purple-600 hover:text-purple-800 bg-purple-50 px-2 py-0.5 rounded"
                                                                title="套用建議值"
                                                            >
                                                                {(() => {
                                                                    if (typeof req.suggestion === 'object') return '查看建議';
                                                                    return req.suggestion;
                                                                })()}
                                                            </button>
                                                        </div>
                                                        <p className="text-[10px] text-gray-500 mt-1">{req.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                                <p className="text-sm text-gray-500">點擊上方按鈕，讓 AI 分析此資產所需的財務數據</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
                            <button
                                onClick={() => setCurrentStep(1)}
                                className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                上一步
                            </button>
                            <button
                                onClick={() => setCurrentStep(3)}
                                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                            >
                                下一步：影響量化
                                <i className="fa-solid fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Financial Impact */}
                {currentStep === 3 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">風險財務影響量化</h2>
                            <p className="text-gray-600">AI 自動計算每個風險對資產的潛在財務衝擊（策略實施前）。</p>
                        </div>

                        <div className="space-y-6">
                            {selectedRisks.map(riskId => {
                                const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
                                const impact = financialImpacts[riskId];

                                return (
                                    <div key={riskId} className="border border-gray-200 rounded-xl overflow-hidden">
                                        <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{risk?.text}</h3>
                                                <p className="text-xs text-gray-500 mt-1">ID: {riskId}</p>
                                            </div>
                                            <button
                                                onClick={() => handleCalculateImpact(riskId)}
                                                disabled={isLoading}
                                                className="px-4 py-2 bg-white border border-purple-200 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium flex items-center shadow-sm"
                                            >
                                                {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-calculator mr-2"></i>}
                                                AI 計算影響
                                            </button>
                                        </div>

                                        {impact ? (
                                            <div className="p-5">
                                                {/* Scenarios */}
                                                <div className="grid grid-cols-3 gap-4 mb-6">
                                                    <div className="p-3 bg-green-50 rounded-lg text-center">
                                                        <p className="text-xs text-green-600 font-semibold mb-1">樂觀情境</p>
                                                        <p className="text-lg font-bold text-green-700">{impact.scenarios.optimistic} 萬</p>
                                                    </div>
                                                    <div className="p-3 bg-blue-50 rounded-lg text-center border-2 border-blue-200">
                                                        <p className="text-xs text-blue-600 font-semibold mb-1">基準情境</p>
                                                        <p className="text-lg font-bold text-blue-700">{impact.scenarios.baseline} 萬</p>
                                                    </div>
                                                    <div className="p-3 bg-red-50 rounded-lg text-center">
                                                        <p className="text-xs text-red-600 font-semibold mb-1">悲觀情境</p>
                                                        <p className="text-lg font-bold text-red-700">{impact.scenarios.pessimistic} 萬</p>
                                                    </div>
                                                </div>

                                                {/* Detailed Impact */}
                                                <div className="mb-6">
                                                    <h4 className="text-sm font-bold text-gray-700 mb-3">分期財務影響（基準）</h4>
                                                    <div className="grid grid-cols-4 gap-4 text-sm">
                                                        <div>
                                                            <span className="block text-gray-500 text-xs">當期 (2024)</span>
                                                            <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.current)} 萬</span>
                                                        </div>
                                                        <div>
                                                            <span className="block text-gray-500 text-xs">短期 (2025)</span>
                                                            <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.short)} 萬</span>
                                                        </div>
                                                        <div>
                                                            <span className="block text-gray-500 text-xs">中期 (2030)</span>
                                                            <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.medium)} 萬/年</span>
                                                        </div>
                                                        <div>
                                                            <span className="block text-gray-500 text-xs">長期 (2050)</span>
                                                            <span className="font-mono font-medium text-gray-900">{Math.round(impact.impact.long)} 萬/年</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Calculation Logic & Rationale */}
                                                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4 shadow-sm">
                                                    <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex justify-between items-center">
                                                        <h4 className="text-base font-bold text-gray-800">
                                                            <i className="fa-solid fa-calculator mr-2 text-purple-600"></i>
                                                            計算邏輯與假設
                                                        </h4>
                                                        <button
                                                            onClick={() => setEditingImpact({ riskId, data: impact })}
                                                            className="text-sm text-purple-600 hover:text-purple-800 font-medium flex items-center px-3 py-1 rounded-md hover:bg-purple-50 transition-colors"
                                                        >
                                                            <i className="fa-solid fa-pen mr-1"></i> 編輯與驗證
                                                        </button>
                                                    </div>

                                                    <div className="p-5">
                                                        {/* 1. Detailed Rationale Text */}
                                                        <div className="mb-6">
                                                            <h5 className="text-sm font-bold text-gray-700 mb-2 flex items-center">
                                                                <i className="fa-solid fa-align-left mr-2 text-gray-400"></i>
                                                                估算邏輯說明
                                                            </h5>
                                                            <div className="text-base text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                                                                {impact.rationale}
                                                                {impact.calculationLogic?.description && (
                                                                    <p className="mt-2 pt-2 border-t border-gray-200 text-gray-600">
                                                                        {impact.calculationLogic.description}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>

                                                        {/* 2. Structured Formula & Table */}
                                                        {impact.calculationLogic && (
                                                            <div className="mb-6">
                                                                <h5 className="text-sm font-bold text-gray-700 mb-2 flex items-center">
                                                                    <i className="fa-solid fa-function mr-2 text-gray-400"></i>
                                                                    計算公式與變數
                                                                </h5>

                                                                <div className="mb-3">
                                                                    <code className="block w-full bg-slate-800 text-green-400 px-4 py-3 rounded-lg text-base font-mono shadow-inner">
                                                                        {impact.calculationLogic.formula}
                                                                    </code>
                                                                </div>

                                                                <div className="overflow-hidden border border-gray-200 rounded-lg">
                                                                    <table className="min-w-full divide-y divide-gray-200">
                                                                        <thead>
                                                                            <tr className="bg-gray-50">
                                                                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">變數名稱</th>
                                                                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">數值</th>
                                                                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">來源/說明</th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody className="bg-white divide-y divide-gray-200">
                                                                            {impact.calculationLogic.variables.map((v: any, idx: number) => (
                                                                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                                                    <td className="px-4 py-3 whitespace-nowrap text-base font-medium text-gray-900">{v.name}</td>
                                                                                    <td className="px-4 py-3 whitespace-nowrap text-base text-blue-600 font-bold">{v.value}</td>
                                                                                    <td className="px-4 py-3 text-base text-gray-600">{v.source}</td>
                                                                                </tr>
                                                                            ))}
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* 3. Assumptions List */}
                                                        <div>
                                                            <h5 className="text-sm font-bold text-gray-700 mb-2 flex items-center">
                                                                <i className="fa-solid fa-list-check mr-2 text-gray-400"></i>
                                                                關鍵假設
                                                            </h5>
                                                            <ul className="space-y-2">
                                                                {impact.assumptions.map((a: string, i: number) => (
                                                                    <li key={i} className="flex items-start text-base text-gray-700">
                                                                        <span className="flex-shrink-0 w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 mr-2"></span>
                                                                        {a}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    {/* Validation Status */}
                                                    {impact.validationStatus && (
                                                        <div className={`mt-3 p-3 rounded-lg text-sm flex items-start ${impact.validationStatus === 'valid' ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'
                                                            }`}>
                                                            <i className={`fa-solid ${impact.validationStatus === 'valid' ? 'fa-check-circle' : 'fa-triangle-exclamation'
                                                                } mt-0.5 mr-2`}></i>
                                                            <div>
                                                                <span className="font-bold block">
                                                                    {impact.validationStatus === 'valid' ? 'AI 驗證通過' : 'AI 驗證提醒'}
                                                                </span>
                                                                {impact.validationFeedback}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="p-8 text-center text-gray-400">
                                                <i className="fa-solid fa-chart-simple text-3xl mb-2 opacity-50"></i>
                                                <p>點擊上方按鈕開始計算</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
                            <button
                                onClick={() => setCurrentStep(2)}
                                className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                上一步
                            </button>
                            <button
                                onClick={() => setCurrentStep(4)}
                                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                            >
                                下一步：策略與成本
                                <i className="fa-solid fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                )}


                {/* Step 4: Strategy Costs */}
                {currentStep === 4 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">策略成本估算</h2>
                            <p className="text-gray-600">為每個風險選擇應對策略，並估算實施成本（一次性與年度）。</p>
                        </div>

                        <div className="space-y-6">
                            {selectedRisks.map(riskId => {
                                const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
                                const costs = strategyCosts[riskId] || [];

                                return (
                                    <div key={riskId} className="border border-gray-200 rounded-xl overflow-hidden">
                                        <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{risk?.text}</h3>
                                                <p className="text-xs text-gray-500 mt-1">ID: {riskId}</p>
                                            </div>
                                            <button
                                                onClick={async () => {
                                                    setIsLoading(true);
                                                    try {
                                                        const strategies = await agentService.strategyCostAgent.suggestStrategyCosts(
                                                            risk?.text || 'Unknown Risk',
                                                            tcfdData.profile.industry
                                                        );
                                                        // Convert to StrategyCost format
                                                        const suggestions = strategies.map((s: any, idx: number) => ({
                                                            id: `${riskId}-strategy-${Date.now()}-${idx}`,
                                                            strategyType: s.type,
                                                            strategyName: s.name,
                                                            oneTimeCost: s.oneTimeCost,
                                                            annualCost: s.annualCost,
                                                            implementationPeriod: 12,
                                                            expectedBenefit: s.expectedBenefit,
                                                            aiSuggestion: {
                                                                costRange: s.costRange,
                                                                rationale: `效益：${s.effectiveness}%`
                                                            }
                                                        }));
                                                        setStrategyCosts(prev => ({ ...prev, [riskId]: suggestions }));
                                                    } catch (e) {
                                                        console.error(e);
                                                        alert('AI 建議失敗');
                                                    } finally {
                                                        setIsLoading(false);
                                                    }
                                                }}
                                                disabled={isLoading}
                                                className="px-4 py-2 bg-white border border-purple-200 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium flex items-center shadow-sm"
                                            >
                                                {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-lightbulb mr-2"></i>}
                                                AI 建議策略
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            {costs.length > 0 ? (
                                                <div className="space-y-4">
                                                    {costs.map((cost, idx) => (
                                                        <div key={cost.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                            <div className="flex justify-between items-start mb-3">
                                                                <div>
                                                                    <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full mb-1">
                                                                        {cost.strategyType}
                                                                    </span>
                                                                    <h4 className="font-bold text-gray-800">{cost.strategyName}</h4>
                                                                </div>
                                                                <div className="flex gap-2">
                                                                    <button
                                                                        onClick={() => setEditingStrategy({ riskId, cost })}
                                                                        className="text-gray-400 hover:text-purple-500"
                                                                    >
                                                                        <i className="fa-solid fa-pen"></i>
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            setStrategyCosts(prev => ({
                                                                                ...prev,
                                                                                [riskId]: prev[riskId].filter(c => c.id !== cost.id)
                                                                            }));
                                                                        }}
                                                                        className="text-gray-400 hover:text-red-500"
                                                                    >
                                                                        <i className="fa-solid fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-2 gap-4 mb-3">
                                                                <div>
                                                                    <span className="block text-xs text-gray-500 mb-1">一次性成本</span>
                                                                    <span className="font-medium">{cost.oneTimeCost} 萬</span>
                                                                </div>
                                                                <div>
                                                                    <span className="block text-xs text-gray-500 mb-1">年度成本</span>
                                                                    <span className="font-medium">{cost.annualCost} 萬/年</span>
                                                                </div>
                                                            </div>

                                                            <div className="bg-gray-50 p-2 rounded text-xs space-y-1">
                                                                <div className="flex justify-between">
                                                                    <span className="text-gray-500">預期減緩:</span>
                                                                    <span className="font-bold text-green-600">{cost.effectiveness || 70}%</span>
                                                                </div>
                                                                <p className="text-gray-600">{cost.rationale || cost.expectedBenefit}</p>
                                                            </div>

                                                            {/* Validation Status */}
                                                            {cost.validationStatus && (
                                                                <div className={`mt-2 p-2 rounded text-xs flex items-start ${cost.validationStatus === 'valid' ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'
                                                                    }`}>
                                                                    <i className={`fa-solid ${cost.validationStatus === 'valid' ? 'fa-check-circle' : 'fa-triangle-exclamation'
                                                                        } mt-0.5 mr-1.5`}></i>
                                                                    <span>{cost.validationFeedback}</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                                                    <p>尚未選擇策略</p>
                                                    <p className="text-sm mt-1">點擊上方按鈕獲取 AI 建議，或手動添加</p>
                                                </div>
                                            )}

                                            <button
                                                onClick={() => {
                                                    const newCost: StrategyCost = {
                                                        id: `${riskId}-custom-${Date.now()}`,
                                                        strategyType: 'Other',
                                                        strategyName: '新策略',
                                                        oneTimeCost: 0,
                                                        annualCost: 0,
                                                        implementationPeriod: 12,
                                                        expectedBenefit: '請輸入預期效益',
                                                        effectiveness: 50,
                                                        rationale: '請說明策略邏輯'
                                                    };
                                                    setEditingStrategy({ riskId, cost: newCost });
                                                }}
                                                className="mt-4 w-full py-2 border border-dashed border-gray-300 text-gray-500 rounded-lg hover:bg-gray-50 hover:text-gray-700 transition-colors text-sm"
                                            >
                                                <i className="fa-solid fa-plus mr-2"></i>
                                                添加自訂策略
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
                            <button onClick={() => setCurrentStep(3)} className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">上一步</button>
                            <button onClick={() => setCurrentStep(5)} className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">下一步：淨影響分析 <i className="fa-solid fa-arrow-right ml-2"></i></button>
                        </div>
                    </div>
                )}

                {/* Step 5: Net Impact Analysis */}
                {currentStep === 5 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">淨財務影響分析</h2>
                            <p className="text-gray-600">綜合風險損失與策略成本，計算淨影響、ROI 與回收期。</p>
                        </div>

                        <div className="space-y-6">
                            {selectedRisks.map(riskId => {
                                const risk = tcfdData.significantItems.find((i: any) => i.id === riskId);
                                const impact = financialImpacts[riskId];
                                const costs = strategyCosts[riskId] || [];

                                if (!impact) return null;

                                // Calculate Net Impact
                                const totalOneTimeCost = costs.reduce((sum, c) => sum + c.oneTimeCost, 0);
                                const totalAnnualCost = costs.reduce((sum, c) => sum + c.annualCost, 0);

                                // Dynamic Risk Reduction based on Strategy Effectiveness
                                // Formula: 1 - (1-e1)*(1-e2)... for combined effectiveness
                                // Simplified: Average effectiveness weighted by cost? Or just max?
                                // Let's use a simple approach: Combined effectiveness = 1 - Product(1 - effectiveness)
                                const combinedEffectiveness = 1 - costs.reduce((acc, c) => {
                                    const eff = (c.effectiveness || 0) / 100;
                                    return acc * (1 - eff);
                                }, 1);

                                const annualRiskLoss = Math.abs(impact.impact.medium); // Use medium term as baseline
                                const avoidedLoss = annualRiskLoss * combinedEffectiveness;
                                const netBenefit = avoidedLoss - totalAnnualCost;

                                const roi = totalOneTimeCost > 0 ? ((netBenefit / totalOneTimeCost) * 100).toFixed(1) : 'N/A';
                                const payback = totalOneTimeCost > 0 && netBenefit > 0 ? (totalOneTimeCost / netBenefit).toFixed(1) : 'N/A';

                                return (
                                    <div key={riskId} className="border border-gray-200 rounded-xl overflow-hidden">
                                        <div className="bg-gray-50 p-4 border-b border-gray-200">
                                            <h3 className="font-bold text-gray-900">{risk?.text}</h3>
                                        </div>

                                        <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {/* Before Strategy */}
                                            <div className="p-4 bg-red-50 rounded-lg">
                                                <h4 className="text-xs font-bold text-red-800 uppercase mb-3">策略實施前 (年損失)</h4>
                                                <p className="text-2xl font-bold text-red-700">{Math.round(annualRiskLoss)} 萬</p>
                                                <p className="text-xs text-red-600 mt-1">基於中期基準情境</p>
                                            </div>

                                            {/* Strategy Cost */}
                                            <div className="p-4 bg-yellow-50 rounded-lg">
                                                <h4 className="text-xs font-bold text-yellow-800 uppercase mb-3">策略投入</h4>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm text-yellow-900">一次性:</span>
                                                    <span className="font-bold text-yellow-900">{totalOneTimeCost} 萬</span>
                                                </div>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm text-yellow-900">年度:</span>
                                                    <span className="font-bold text-yellow-900">{totalAnnualCost} 萬</span>
                                                </div>
                                                <div className="flex justify-between border-t border-yellow-200 pt-1 mt-1">
                                                    <span className="text-sm text-yellow-900">綜合減緩:</span>
                                                    <span className="font-bold text-yellow-900">{(combinedEffectiveness * 100).toFixed(0)}%</span>
                                                </div>
                                            </div>

                                            {/* Net Impact */}
                                            <div className="p-4 bg-green-50 rounded-lg">
                                                <h4 className="text-xs font-bold text-green-800 uppercase mb-3">策略效益</h4>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm text-green-900">ROI:</span>
                                                    <span className="font-bold text-green-900">{roi}%</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-green-900">回收期:</span>
                                                    <span className="font-bold text-green-900">{payback} 年</span>
                                                </div>
                                                <p className="text-xs text-green-600 mt-2 border-t border-green-200 pt-2">
                                                    淨效益: {Math.round(netBenefit)} 萬/年
                                                </p>
                                            </div>
                                        </div>

                                        {/* Financing Impact AI Analysis */}
                                        <div className="px-5 pb-5">
                                            <button
                                                onClick={async () => {
                                                    // Call FinancingImpactAgent
                                                    alert('AI 正在評估籌資影響... (模擬)');
                                                }}
                                                className="w-full py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm transition-colors"
                                            >
                                                <i className="fa-solid fa-building-columns mr-2"></i>
                                                評估對籌資能力的影響
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
                            <button onClick={() => setCurrentStep(4)} className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">上一步</button>
                            <button onClick={() => setCurrentStep(6)} className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">下一步：價值鏈分析 <i className="fa-solid fa-arrow-right ml-2"></i></button>
                        </div>
                    </div>
                )}

                {/* Step 6: Value Chain Analysis */}
                {currentStep === 6 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">價值鏈氣候風險分析</h2>
                            <p className="text-gray-600">識別上游供應鏈與下游客戶端的氣候風險與機會 (Scope 3)。</p>
                        </div>

                        {!valueChainAnalysis ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i className="fa-solid fa-network-wired text-3xl text-purple-600"></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">啟動價值鏈分析 Agent</h3>
                                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                    AI 將分析您的產業特性，識別上下游的關鍵氣候風險與 Scope 3 排放熱點。
                                </p>
                                <button
                                    onClick={async () => {
                                        setIsLoading(true);
                                        try {
                                            const result = await agentService.valueChainAgent.analyzeValueChain(
                                                tcfdData.profile.industry,
                                                tcfdData.profile.products || ['主要產品'],
                                                ['主要供應商']
                                            );
                                            setValueChainAnalysis(result);
                                        } catch (e) {
                                            console.error(e);
                                            alert('分析失敗');
                                        } finally {
                                            setIsLoading(false);
                                        }
                                    }}
                                    disabled={isLoading}
                                    className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
                                >
                                    {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-rocket mr-2"></i>}
                                    開始分析
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Upstream */}
                                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                                    <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                                        <i className="fa-solid fa-dolly mr-2"></i> 上游供應鏈
                                    </h3>
                                    <div className="space-y-4">
                                        {valueChainAnalysis.upstreamImpacts.map((item: any, idx: number) => (
                                            <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                                        {item.stage}
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <span className={`text-xs px-2 py-1 rounded-full ${item.severity === 'High' ? 'bg-red-100 text-red-700' :
                                                            item.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                                'bg-green-100 text-green-700'
                                                            }`}>
                                                            {item.severity}
                                                        </span>
                                                        <button
                                                            onClick={() => setEditingValueChain({ type: 'upstream', index: idx, data: item })}
                                                            className="text-gray-400 hover:text-purple-500 ml-1"
                                                        >
                                                            <i className="fa-solid fa-pen"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                                <p className="font-bold text-gray-800 mb-1">{item.impact}</p>
                                                {item.description && <p className="text-sm text-gray-600 mb-2">{item.description}</p>}

                                                {/* Validation Status */}
                                                {item.validationStatus && (
                                                    <div className={`mt-2 p-2 rounded text-xs flex items-start ${item.validationStatus === 'valid' ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'
                                                        }`}>
                                                        <i className={`fa-solid ${item.validationStatus === 'valid' ? 'fa-check-circle' : 'fa-triangle-exclamation'
                                                            } mt-0.5 mr-1.5`}></i>
                                                        <span>{item.validationFeedback}</span>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                        <button
                                            onClick={() => {
                                                const newItem = { stage: '新階段', impact: '新影響', severity: 'Medium', description: '' };
                                                setEditingValueChain({ type: 'upstream', index: valueChainAnalysis.upstreamImpacts.length, data: newItem });
                                            }}
                                            className="w-full py-2 border border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm"
                                        >
                                            <i className="fa-solid fa-plus mr-2"></i> 新增上游風險
                                        </button>
                                    </div>
                                </div>

                                {/* Downstream Placeholder */}
                                <div className="bg-green-50 rounded-xl p-6 border border-green-100">
                                    <p>Downstream Section Placeholder</p>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
                            <button onClick={() => setCurrentStep(5)} className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">上一步</button>
                            <button onClick={() => setCurrentStep(7)} className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">下一步：報告生成 <i className="fa-solid fa-arrow-right ml-2"></i></button>
                        </div>
                    </div>
                )}

                {/* Step 7: Report Generation */}
                {currentStep === 7 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">IFRS S2 氣候相關揭露模擬器</h1>
                                <p className="text-gray-600 mt-2">依照 IFRS S2 準則，進行氣候風險財務量化與揭露報告生成。</p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCreateNewProject}
                                    className="px-4 py-2 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm font-medium transition-colors"
                                >
                                    <i className="fa-solid fa-plus mr-2"></i>
                                    新增專案
                                </button>
                                <button
                                    onClick={() => setShowProjectSelector(!showProjectSelector)}
                                    className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                                >
                                    <i className="fa-solid fa-folder mr-2"></i>
                                    {projects.find(p => p.id === currentProjectId)?.name || '選擇專案'}
                                </button>
                                <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg font-medium">
                                    <i className="fa-solid fa-robot mr-2"></i>
                                    AI 財務顧問已就緒
                                </div>
                            </div>
                        </div>
                        {!reportData ? (
                            <div className="text-center py-12">
                                <button
                                    onClick={async () => {
                                        setIsLoading(true);
                                        try {
                                            // Prepare data for report agent
                                            const calculations = Object.keys(financialImpacts).map(riskId => ({
                                                riskOrOpportunityId: riskId,
                                                riskOrOpportunityText: tcfdData.significantItems.find((i: any) => i.id === riskId)?.text,
                                                affectedAssets: [],
                                                beforeStrategy: financialImpacts[riskId].impact,
                                                strategyCosts: strategyCosts[riskId] || [],
                                                totalStrategyCost: { oneTime: 0, annual: 0 }, // Simplified
                                                afterStrategy: financialImpacts[riskId].impact, // Simplified
                                                roi: 0,
                                                paybackPeriod: 0,
                                                incomeStatementImpact: { revenue: 0, cost: 0, operatingProfit: 0 },
                                                cashFlowImpact: { operating: 0, investing: 0, financing: 0 },
                                                financingImpact: { creditRatingImpact: 'Neutral', recommendedCreditLine: 0, analysis: '' }
                                            }));

                                            const report = await agentService.reportGeneratorAgent.generateReport({
                                                profile: tcfdData.profile,
                                                calculations: calculations,
                                                valueChain: valueChainAnalysis
                                            });
                                            setReportData(report);
                                        } catch (e) {
                                            console.error(e);
                                            alert('報告生成失敗');
                                        } finally {
                                            setIsLoading(false);
                                        }
                                    }}
                                    disabled={isLoading}
                                    className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
                                >
                                    {isLoading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-file-contract mr-2"></i>}
                                    生成 IFRS S2 報告
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                {/* Compliance Check */}
                                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                    <h3 className="font-bold text-green-900 mb-3 flex items-center">
                                        <i className="fa-solid fa-clipboard-check mr-2"></i>
                                        IFRS S2 合規性檢查
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {reportData.complianceCheck.map((check: any, idx: number) => (
                                            <div key={idx} className="flex items-center justify-between bg-white p-2 rounded border border-green-100">
                                                <span className="text-sm text-gray-700">
                                                    <span className="font-mono font-bold text-green-700 mr-2">{check.clause}</span>
                                                    {check.requirement}
                                                </span>
                                                <i className="fa-solid fa-check-circle text-green-500"></i>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Report Chapters */}
                                <div className="space-y-6">
                                    {reportData.chapters.map((chapter: any, idx: number) => (
                                        <div key={idx} className="border border-gray-200 rounded-lg p-6">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="text-xl font-bold text-gray-900">{chapter.title}</h3>
                                                <div className="flex gap-2">
                                                    {chapter.ifrsClauses.map((clause: string) => (
                                                        <span key={clause} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-mono">
                                                            {clause}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="prose max-w-none text-gray-700 text-sm whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
                                                {chapter.content}
                                            </div>
                                            <div className="mt-4 flex justify-end">
                                                <button className="text-sm text-purple-600 hover:text-purple-800 flex items-center">
                                                    <i className="fa-solid fa-pen mr-1"></i>
                                                    編輯內容
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Optimization Suggestions */}
                                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                                    <h3 className="font-bold text-blue-900 mb-3 flex items-center">
                                        <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                                        AI 優化建議
                                    </h3>
                                    <ul className="space-y-2">
                                        {reportData.optimizationSuggestions.map((suggestion: string, idx: number) => (
                                            <li key={idx} className="flex items-start text-sm text-blue-800">
                                                <i className="fa-solid fa-lightbulb mt-1 mr-2 text-blue-600"></i>
                                                {suggestion}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex justify-center pt-8">
                                    <button className="px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 shadow-lg transition-all flex items-center">
                                        <i className="fa-solid fa-file-pdf mr-2"></i>
                                        導出 PDF 報告
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-start pt-8 mt-8 border-t border-gray-200">
                            <button onClick={() => setCurrentStep(6)} className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">上一步</button>
                        </div>
                    </div>
                )}

            </div>

            {/* Persistent Agent Interface */}
            <AgentInterface
                currentModule="ifrs-s2"
                currentStep={currentStep}
                contextData={{
                    selectedRisks,
                    assetFinancialData,
                    financialImpacts
                }}
            />
            {/* Editor Modal */}
            {editingImpact && (
                <FinancialImpactEditor
                    initialData={editingImpact.data}
                    onCancel={() => setEditingImpact(null)}
                    onSave={(newData) => {
                        setFinancialImpacts(prev => ({
                            ...prev,
                            [editingImpact.riskId]: newData
                        }));
                        setEditingImpact(null);
                    }}
                    onValidate={async (data) => {
                        const risk = tcfdData.significantItems.find((i: any) => i.id === editingImpact.riskId);
                        return await agentService.financialImpactAgent.validateFinancialAdjustments(
                            editingImpact.data,
                            data,
                            risk?.text || 'Unknown Risk'
                        );
                    }}
                />
            )}
            {/* Strategy Editor Modal */}
            {editingStrategy && (
                <StrategyEditor
                    initialData={editingStrategy.cost}
                    onCancel={() => setEditingStrategy(null)}
                    onSave={(newData) => {
                        setStrategyCosts(prev => {
                            const riskCosts = prev[editingStrategy.riskId] || [];
                            // Check if it's a new item (not in array) or existing
                            const exists = riskCosts.some(c => c.id === newData.id);
                            let newRiskCosts;
                            if (exists) {
                                newRiskCosts = riskCosts.map(c => c.id === newData.id ? newData : c);
                            } else {
                                newRiskCosts = [...riskCosts, newData];
                            }
                            return { ...prev, [editingStrategy.riskId]: newRiskCosts };
                        });
                        setEditingStrategy(null);
                    }}
                    onValidate={async (data) => {
                        const risk = tcfdData.significantItems.find((i: any) => i.id === editingStrategy.riskId);
                        return await agentService.strategyCostAgent.validateStrategy(
                            data,
                            risk?.text || 'Unknown Risk',
                            tcfdData.profile.industry
                        );
                    }}
                />
            )}
            {/* Value Chain Editor Modal */}
            {editingValueChain && (
                <ValueChainEditor
                    initialData={editingValueChain.data}
                    type={editingValueChain.type}
                    onCancel={() => setEditingValueChain(null)}
                    onSave={(newData) => {
                        setValueChainAnalysis((prev: any) => {
                            const listKey = editingValueChain.type === 'upstream' ? 'upstreamImpacts' : 'downstreamImpacts';
                            const newList = [...prev[listKey]];

                            if (editingValueChain.index < newList.length) {
                                // Update existing
                                newList[editingValueChain.index] = newData;
                            } else {
                                // Add new
                                newList.push(newData);
                            }

                            return { ...prev, [listKey]: newList };
                        });
                        setEditingValueChain(null);
                    }}
                    onValidate={async (data) => {
                        return await agentService.valueChainAgent.validateValueChainAdjustments(
                            data,
                            editingValueChain.type,
                            tcfdData.profile.industry
                        );
                    }}
                />
            )}
        </div>
    );
};
