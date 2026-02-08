import React, { useState, useEffect } from 'react';
import { EnhancedCompanyProfile } from '../../types/CompanyProfile';
import { EnhancedCompanyProfileService } from '../../services/EnhancedCompanyProfileService';
import { AIWebsiteAnalyzer, WebsiteAnalysisResult } from '../../services/AIWebsiteAnalyzer';
import { IFRS_SASB_INDUSTRIES } from '../../services/IndustryClassification';

interface EnhancedProfileAgentProps {
    onComplete: (profile: EnhancedCompanyProfile) => void;
    onCancel?: () => void;
    existingProfileId?: string; // For editing
}

type ProfileMode = 'quick' | 'standard' | 'complete';
type DataSourceMode = 'manual' | 'website' | 'description' | 'document';

export const EnhancedProfileAgent: React.FC<EnhancedProfileAgentProps> = ({
    onComplete,
    onCancel,
    existingProfileId
}) => {
    const [mode, setMode] = useState<ProfileMode>('standard');
    const [step, setStep] = useState(0); // 0 = Mode Selection
    const [dataSourceMode, setDataSourceMode] = useState<DataSourceMode>('manual');

    // AI Analysis State
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [userDescription, setUserDescription] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<WebsiteAnalysisResult | null>(null);

    // Profile Data
    const [profileData, setProfileData] = useState<Partial<EnhancedCompanyProfile>>({
        companyName: '',
        sasbSector: '',
        sasbIndustry: '',
        businessDescription: '',
        orgType: 'single',
        employeeRange: '1-50',
        revenueRange: '<1億',
        listingStatus: 'private',
        locations: [],
        facilities: [],
        productCategories: [],
        valueChainPosition: [],
        subsidiaries: [],
        energyProfile: {
            hasHighEnergyProcess: false,
            mainEnergyTypes: [],
            hasRenewableEnergy: false
        },
        transportProfile: {
            hasOwnFleet: false,
            internationalLogistics: false
        },
        supplyChain: {
            upstream: [],
            productionMode: 'inhouse',
            downstream: [],
            customerType: []
        },
        esgStatus: {
            hasSustainabilityReport: false,
            hasCarbonInventory: false,
            hasNetZeroTarget: false,
            hasEsgDepartment: false,
            mainChallenges: []
        },
        dataSources: {}
    });

    // Load existing profile if editing
    useEffect(() => {
        if (existingProfileId) {
            const existing = EnhancedCompanyProfileService.getProfileById(existingProfileId);
            if (existing) {
                setProfileData(existing);
                setStep(1); // Skip mode selection for editing
            }
        }
    }, [existingProfileId]);

    // Handle AI Website Analysis
    const handleAnalyzeWebsite = async () => {
        if (!websiteUrl) return;

        setIsAnalyzing(true);
        try {
            const result = await AIWebsiteAnalyzer.analyzeWebsite(websiteUrl);
            setAnalysisResult(result);

            // Auto-fill profile data
            if (result.confidence > 0.5) {
                setProfileData(prev => ({
                    ...prev,
                    companyName: result.companyName || prev.companyName,
                    companyNameEn: result.companyNameEn || prev.companyNameEn,
                    businessDescription: result.businessDescription || prev.businessDescription,
                    productCategories: result.productCategories || prev.productCategories,
                    foundedYear: result.foundedYear || prev.foundedYear,
                    sasbSector: result.suggestedSector || prev.sasbSector,
                    sasbIndustry: result.suggestedIndustry || prev.sasbIndustry,
                    dataSources: {
                        ...prev.dataSources,
                        website: websiteUrl
                    }
                }));
            }
        } catch (error) {
            console.error('Analysis failed:', error);
            alert('分析失敗，請檢查網址或稍後再試');
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Handle AI Description Analysis
    const handleAnalyzeDescription = async () => {
        if (!userDescription) return;

        setIsAnalyzing(true);
        try {
            const result = await AIWebsiteAnalyzer.analyzeDescription(userDescription);
            setAnalysisResult(result);

            if (result.confidence > 0.5) {
                setProfileData(prev => ({
                    ...prev,
                    companyName: result.companyName || prev.companyName,
                    businessDescription: result.businessDescription || prev.businessDescription,
                    sasbSector: result.suggestedSector || prev.sasbSector,
                    sasbIndustry: result.suggestedIndustry || prev.sasbIndustry,
                    dataSources: {
                        ...prev.dataSources,
                        userDescription
                    }
                }));
            }
        } catch (error) {
            console.error('Analysis failed:', error);
            alert('分析失敗，請稍後再試');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleComplete = () => {
        if (existingProfileId) {
            const updated = EnhancedCompanyProfileService.updateProfile(existingProfileId, profileData);
            if (updated) onComplete(updated);
        } else {
            const created = EnhancedCompanyProfileService.createProfile(profileData);
            onComplete(created);
        }
    };

    const totalSteps = mode === 'quick' ? 2 : mode === 'standard' ? 4 : 6;

    // Helper to render progress bar
    const renderProgressBar = () => (
        <div className="flex gap-1">
            {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                    key={i}
                    className={`h-2 flex-1 rounded-full transition-all ${i + 1 <= step ? 'bg-white' : 'bg-white/30'}`}
                ></div>
            ))}
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <i className="fa-solid fa-building-user text-2xl"></i>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">企業輪廓 Agent</h2>
                            <p className="text-indigo-100 text-sm">
                                {step === 0 ? '開始建立您的企業檔案' :
                                    mode === 'quick' ? '快速模式 (3 分鐘)' :
                                        mode === 'standard' ? '標準模式 (10 分鐘)' :
                                            '完整模式 (20 分鐘)'}
                            </p>
                        </div>
                    </div>
                    {onCancel && (
                        <button onClick={onCancel} className="text-white/80 hover:text-white transition-colors">
                            <i className="fa-solid fa-times text-xl"></i>
                        </button>
                    )}
                </div>

                {step > 0 && renderProgressBar()}
            </div>

            {/* Content Area - Scrollable */}
            <div className="p-8 overflow-y-auto flex-grow">
                {/* Step 0: Mode Selection */}
                {step === 0 && (
                    <div className="space-y-6">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">選擇建檔模式</h3>
                            <p className="text-gray-600">根據您的時間與需求，選擇合適的建檔深度</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button
                                onClick={() => { setMode('quick'); setStep(1); }}
                                className="p-6 border-2 border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all text-left"
                            >
                                <div className="text-3xl mb-3">⚡</div>
                                <h4 className="font-bold text-lg text-gray-900 mb-2">快速模式</h4>
                                <p className="text-sm text-gray-600 mb-3">約 3 分鐘</p>
                                <ul className="text-xs text-gray-500 space-y-1">
                                    <li>• 公司名稱</li>
                                    <li>• 產業分類</li>
                                    <li>• 基本描述</li>
                                </ul>
                            </button>

                            <button
                                onClick={() => { setMode('standard'); setStep(1); }}
                                className="p-6 border-2 border-indigo-500 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all text-left"
                            >
                                <div className="text-3xl mb-3">🎯</div>
                                <h4 className="font-bold text-lg text-gray-900 mb-2">標準模式</h4>
                                <p className="text-sm text-indigo-600 mb-3 font-medium">推薦 • 約 10 分鐘</p>
                                <ul className="text-xs text-gray-600 space-y-1">
                                    <li>• 快速模式內容</li>
                                    <li>• 組織架構</li>
                                    <li>• 營運特徵</li>
                                    <li>• AI 智能輔助</li>
                                </ul>
                            </button>

                            <button
                                onClick={() => { setMode('complete'); setStep(1); }}
                                className="p-6 border-2 border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all text-left"
                            >
                                <div className="text-3xl mb-3">🔬</div>
                                <h4 className="font-bold text-lg text-gray-900 mb-2">完整模式</h4>
                                <p className="text-sm text-gray-600 mb-3">約 20 分鐘</p>
                                <ul className="text-xs text-gray-500 space-y-1">
                                    <li>• 標準模式內容</li>
                                    <li>• 供應鏈資訊</li>
                                    <li>• ESG 現況</li>
                                    <li>• 文件上傳分析</li>
                                </ul>
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 1: Data Source & Basic Info */}
                {step === 1 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">資料來源與基本資訊</h3>
                            <p className="text-gray-600">選擇最方便的方式提供企業資訊</p>
                        </div>

                        {/* Data Source Tabs */}
                        <div className="flex gap-2 border-b border-gray-200 overflow-x-auto">
                            {[
                                { key: 'manual', label: '手動輸入', icon: 'keyboard' },
                                { key: 'website', label: '網站分析', icon: 'globe' },
                                { key: 'description', label: '描述分析', icon: 'comment-dots' },
                                { key: 'document', label: '文件上傳', icon: 'file-upload' }
                            ].map(source => (
                                <button
                                    key={source.key}
                                    onClick={() => setDataSourceMode(source.key as DataSourceMode)}
                                    className={`px-4 py-3 font-medium transition-all whitespace-nowrap ${dataSourceMode === source.key
                                        ? 'text-indigo-600 border-b-2 border-indigo-600'
                                        : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    <i className={`fa-solid fa-${source.icon} mr-2`}></i>
                                    {source.label}
                                </button>
                            ))}
                        </div>

                        {/* Website Analysis */}
                        {dataSourceMode === 'website' && (
                            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                                <h4 className="font-bold text-gray-900 mb-3">
                                    <i className="fa-solid fa-robot mr-2 text-blue-600"></i>
                                    AI 網站分析
                                </h4>
                                <p className="text-sm text-gray-600 mb-4">
                                    輸入公司官網，AI 將自動擷取企業資訊並填充表單
                                </p>
                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        value={websiteUrl}
                                        onChange={e => setWebsiteUrl(e.target.value)}
                                        placeholder="https://www.example.com"
                                        className="flex-1 p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500"
                                    />
                                    <button
                                        onClick={handleAnalyzeWebsite}
                                        disabled={!websiteUrl || isAnalyzing}
                                        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                                    >
                                        {isAnalyzing ? (
                                            <>
                                                <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                                                分析中...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                                                開始分析
                                            </>
                                        )}
                                    </button>
                                </div>

                                {analysisResult && analysisResult.confidence > 0 && (
                                    <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-bold text-gray-900">分析結果</span>
                                            <span className={`text-sm px-2 py-1 rounded ${analysisResult.confidence > 0.7 ? 'bg-green-100 text-green-700' :
                                                analysisResult.confidence > 0.5 ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                信心度: {(analysisResult.confidence * 100).toFixed(0)}%
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-600 space-y-1">
                                            {analysisResult.companyName && <div>• 公司：{analysisResult.companyName}</div>}
                                            {analysisResult.suggestedIndustry && <div>• 產業：{analysisResult.suggestedIndustry}</div>}
                                            {analysisResult.businessDescription && <div>• 描述：{analysisResult.businessDescription}</div>}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Description Analysis */}
                        {dataSourceMode === 'description' && (
                            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
                                <h4 className="font-bold text-gray-900 mb-3">
                                    <i className="fa-solid fa-robot mr-2 text-purple-600"></i>
                                    AI 描述分析
                                </h4>
                                <p className="text-sm text-gray-600 mb-4">
                                    用自己的話描述企業，AI 將協助分類並填充資訊
                                </p>
                                <textarea
                                    value={userDescription}
                                    onChange={e => setUserDescription(e.target.value)}
                                    placeholder="例如：我們是一家專注於半導體晶片設計的公司，主要產品包括 AI 加速器和 5G 通訊晶片，客戶遍布全球..."
                                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 min-h-[120px]"
                                />
                                <button
                                    onClick={handleAnalyzeDescription}
                                    disabled={!userDescription || isAnalyzing}
                                    className="mt-3 px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 disabled:bg-gray-300"
                                >
                                    {isAnalyzing ? '分析中...' : '開始分析'}
                                </button>

                                {analysisResult && analysisResult.confidence > 0 && (
                                    <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
                                        <span className="font-bold text-gray-900">AI 建議</span>
                                        <div className="text-sm text-gray-600 mt-2 space-y-1">
                                            {analysisResult.suggestedSector && <div>• 部門：{analysisResult.suggestedSector}</div>}
                                            {analysisResult.suggestedIndustry && <div>• 產業：{analysisResult.suggestedIndustry}</div>}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Manual Input or After AI Analysis */}
                        {(dataSourceMode === 'manual' || analysisResult || dataSourceMode === 'document') && (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        公司名稱 <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={profileData.companyName}
                                        onChange={e => setProfileData({ ...profileData, companyName: e.target.value })}
                                        placeholder="例如：台灣積體電路製造股份有限公司"
                                        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">
                                            SASB 產業部門 <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            value={profileData.sasbSector}
                                            onChange={e => setProfileData({ ...profileData, sasbSector: e.target.value, sasbIndustry: '' })}
                                            className="w-full p-3 border-2 border-gray-200 rounded-lg"
                                        >
                                            <option value="">請選擇...</option>
                                            {Object.keys(IFRS_SASB_INDUSTRIES).map(sector => (
                                                <option key={sector} value={sector}>{sector}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">
                                            細項產業 <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            value={profileData.sasbIndustry}
                                            onChange={e => setProfileData({ ...profileData, sasbIndustry: e.target.value })}
                                            disabled={!profileData.sasbSector}
                                            className="w-full p-3 border-2 border-gray-200 rounded-lg disabled:bg-gray-100"
                                        >
                                            <option value="">請選擇...</option>
                                            {profileData.sasbSector && (IFRS_SASB_INDUSTRIES as any)[profileData.sasbSector]?.map((industry: string) => (
                                                <option key={industry} value={industry}>{industry}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        業務描述
                                    </label>
                                    <textarea
                                        value={profileData.businessDescription}
                                        onChange={e => setProfileData({ ...profileData, businessDescription: e.target.value })}
                                        placeholder="簡述公司主要業務、產品或服務..."
                                        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 min-h-[100px]"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 2: Organization Structure & Scale */}
                {step === 2 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">組織架構與規模</h3>
                            <p className="text-gray-600">了解企業的組織型態與營運規模</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    組織類型 <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={profileData.orgType}
                                    onChange={e => setProfileData({ ...profileData, orgType: e.target.value as any })}
                                    className="w-full p-3 border-2 border-gray-200 rounded-lg"
                                >
                                    <option value="single">單一法人實體</option>
                                    <option value="group">集團企業</option>
                                    <option value="holding">控股公司</option>
                                    <option value="joint">合資企業</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    員工人數範圍
                                </label>
                                <select
                                    value={profileData.employeeRange}
                                    onChange={e => setProfileData({ ...profileData, employeeRange: e.target.value as any })}
                                    className="w-full p-3 border-2 border-gray-200 rounded-lg"
                                >
                                    <option value="1-50">1-50 人</option>
                                    <option value="51-200">51-200 人</option>
                                    <option value="201-500">201-500 人</option>
                                    <option value="501-1000">501-1,000 人</option>
                                    <option value="1001-5000">1,001-5,000 人</option>
                                    <option value="5000+">5,000 人以上</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    年營收範圍
                                </label>
                                <select
                                    value={profileData.revenueRange}
                                    onChange={e => setProfileData({ ...profileData, revenueRange: e.target.value as any })}
                                    className="w-full p-3 border-2 border-gray-200 rounded-lg"
                                >
                                    <option value="<1億">小於 1 億</option>
                                    <option value="1-10億">1-10 億</option>
                                    <option value="10-50億">10-50 億</option>
                                    <option value="50-100億">50-100 億</option>
                                    <option value="100-500億">100-500 億</option>
                                    <option value="500億+">500 億以上</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    上市狀態
                                </label>
                                <select
                                    value={profileData.listingStatus}
                                    onChange={e => setProfileData({ ...profileData, listingStatus: e.target.value as any })}
                                    className="w-full p-3 border-2 border-gray-200 rounded-lg"
                                >
                                    <option value="private">未上市</option>
                                    <option value="listed">上市</option>
                                    <option value="otc">上櫃</option>
                                    <option value="emerging">興櫃</option>
                                </select>
                            </div>
                        </div>

                        {profileData.listingStatus !== 'private' && (
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    股票代碼
                                </label>
                                <input
                                    type="text"
                                    value={profileData.stockCode || ''}
                                    onChange={e => setProfileData({ ...profileData, stockCode: e.target.value })}
                                    placeholder="例如：2330"
                                    className="w-full p-3 border-2 border-gray-200 rounded-lg"
                                />
                            </div>
                        )}
                    </div>
                )}

                {/* Step 3: Operational Characteristics */}
                {step === 3 && mode !== 'quick' && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">營運特徵</h3>
                            <p className="text-gray-600">了解企業的能源使用與運輸特性</p>
                        </div>

                        {/* Energy Profile */}
                        <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                            <h4 className="font-bold text-gray-900 mb-4">
                                <i className="fa-solid fa-bolt mr-2 text-orange-600"></i>
                                能源使用特性
                            </h4>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="highEnergy"
                                        checked={profileData.energyProfile?.hasHighEnergyProcess || false}
                                        onChange={e => setProfileData({
                                            ...profileData,
                                            energyProfile: {
                                                ...profileData.energyProfile!,
                                                hasHighEnergyProcess: e.target.checked
                                            }
                                        })}
                                        className="w-5 h-5 text-orange-600"
                                    />
                                    <label htmlFor="highEnergy" className="text-gray-900 font-medium">
                                        有高耗能製程（如：冶煉、化工、半導體製造等）
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        主要能源類型（可複選）
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['電力', '天然氣', '柴油', '重油', '煤炭', '蒸汽', '其他'].map(energy => (
                                            <label key={energy} className="flex items-center gap-2 p-2 border rounded hover:bg-gray-50">
                                                <input
                                                    type="checkbox"
                                                    checked={profileData.energyProfile?.mainEnergyTypes?.includes(energy) || false}
                                                    onChange={e => {
                                                        const current = profileData.energyProfile?.mainEnergyTypes || [];
                                                        setProfileData({
                                                            ...profileData,
                                                            energyProfile: {
                                                                ...profileData.energyProfile!,
                                                                mainEnergyTypes: e.target.checked
                                                                    ? [...current, energy]
                                                                    : current.filter(t => t !== energy)
                                                            }
                                                        });
                                                    }}
                                                    className="text-orange-600"
                                                />
                                                <span className="text-sm">{energy}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="renewable"
                                        checked={profileData.energyProfile?.hasRenewableEnergy || false}
                                        onChange={e => setProfileData({
                                            ...profileData,
                                            energyProfile: {
                                                ...profileData.energyProfile!,
                                                hasRenewableEnergy: e.target.checked
                                            }
                                        })}
                                        className="w-5 h-5 text-green-600"
                                    />
                                    <label htmlFor="renewable" className="text-gray-900 font-medium">
                                        有自有再生能源設施（如：太陽能板、風機等）
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Transport Profile */}
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                            <h4 className="font-bold text-gray-900 mb-4">
                                <i className="fa-solid fa-truck mr-2 text-blue-600"></i>
                                運輸與物流
                            </h4>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="ownFleet"
                                        checked={profileData.transportProfile?.hasOwnFleet || false}
                                        onChange={e => setProfileData({
                                            ...profileData,
                                            transportProfile: {
                                                ...profileData.transportProfile!,
                                                hasOwnFleet: e.target.checked
                                            }
                                        })}
                                        className="w-5 h-5 text-blue-600"
                                    />
                                    <label htmlFor="ownFleet" className="text-gray-900 font-medium">
                                        有自有車隊（公務車、貨車、堆高機等）
                                    </label>
                                </div>

                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="international"
                                        checked={profileData.transportProfile?.internationalLogistics || false}
                                        onChange={e => setProfileData({
                                            ...profileData,
                                            transportProfile: {
                                                ...profileData.transportProfile!,
                                                internationalLogistics: e.target.checked
                                            }
                                        })}
                                        className="w-5 h-5 text-blue-600"
                                    />
                                    <label htmlFor="international" className="text-gray-900 font-medium">
                                        有國際物流需求（海運、空運等）
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 4: Supply Chain (Complete mode only) */}
                {step === 4 && mode === 'complete' && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">供應鏈與價值鏈</h3>
                            <p className="text-gray-600">了解企業在價值鏈中的定位與主要合作夥伴</p>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                價值鏈定位（可複選）
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { value: 'upstream', label: '上游（原料供應）', icon: '⛏️' },
                                    { value: 'midstream', label: '中游（加工製造）', icon: '🏭' },
                                    { value: 'downstream', label: '下游（銷售服務）', icon: '🏪' },
                                    { value: 'integrated', label: '垂直整合', icon: '🔗' }
                                ].map(pos => (
                                    <label key={pos.value} className="flex items-center gap-3 p-4 border-2 rounded-xl hover:bg-indigo-50 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={profileData.valueChainPosition?.includes(pos.value as any) || false}
                                            onChange={e => {
                                                const current = profileData.valueChainPosition || [];
                                                setProfileData({
                                                    ...profileData,
                                                    valueChainPosition: e.target.checked
                                                        ? [...current, pos.value as any]
                                                        : current.filter(p => p !== pos.value)
                                                });
                                            }}
                                            className="text-indigo-600"
                                        />
                                        <div>
                                            <div className="text-2xl mb-1">{pos.icon}</div>
                                            <div className="font-medium text-gray-900">{pos.label}</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                生產模式
                            </label>
                            <select
                                value={profileData.supplyChain?.productionMode || 'inhouse'}
                                onChange={e => setProfileData({
                                    ...profileData,
                                    supplyChain: {
                                        ...profileData.supplyChain!,
                                        productionMode: e.target.value as any
                                    }
                                })}
                                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                            >
                                <option value="inhouse">自行生產</option>
                                <option value="outsourced">委外代工</option>
                                <option value="mixed">混合模式</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* Step 5: ESG Status (Complete mode only) */}
                {step === 5 && mode === 'complete' && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">ESG 現況</h3>
                            <p className="text-gray-600">了解企業目前的永續發展進度</p>
                        </div>

                        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 space-y-4">
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="sustainReport"
                                    checked={profileData.esgStatus?.hasSustainabilityReport || false}
                                    onChange={e => setProfileData({
                                        ...profileData,
                                        esgStatus: {
                                            ...profileData.esgStatus!,
                                            hasSustainabilityReport: e.target.checked
                                        }
                                    })}
                                    className="w-5 h-5 text-green-600"
                                />
                                <label htmlFor="sustainReport" className="text-gray-900 font-medium">
                                    已發布永續報告書 / ESG 報告
                                </label>
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="carbonInventory"
                                    checked={profileData.esgStatus?.hasCarbonInventory || false}
                                    onChange={e => setProfileData({
                                        ...profileData,
                                        esgStatus: {
                                            ...profileData.esgStatus!,
                                            hasCarbonInventory: e.target.checked
                                        }
                                    })}
                                    className="w-5 h-5 text-green-600"
                                />
                                <label htmlFor="carbonInventory" className="text-gray-900 font-medium">
                                    已進行溫室氣體盤查
                                </label>
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="netZero"
                                    checked={profileData.esgStatus?.hasNetZeroTarget || false}
                                    onChange={e => setProfileData({
                                        ...profileData,
                                        esgStatus: {
                                            ...profileData.esgStatus!,
                                            hasNetZeroTarget: e.target.checked
                                        }
                                    })}
                                    className="w-5 h-5 text-green-600"
                                />
                                <label htmlFor="netZero" className="text-gray-900 font-medium">
                                    已設定淨零目標
                                </label>
                            </div>
                        </div>
                    </div>
                )}

                {/* Final Step: Review & Confirm */}
                {step === totalSteps && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">確認資料</h3>
                            <p className="text-gray-600">請檢查以下資訊是否正確</p>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">公司名稱</div>
                                    <div className="font-bold text-gray-900">{profileData.companyName}</div>
                                </div>

                                <div>
                                    <div className="text-sm text-gray-600 mb-1">產業分類</div>
                                    <div className="font-bold text-gray-900">{profileData.sasbIndustry}</div>
                                </div>

                                <div>
                                    <div className="text-sm text-gray-600 mb-1">組織類型</div>
                                    <div className="font-bold text-gray-900">
                                        {profileData.orgType === 'single' && '單一法人實體'}
                                        {profileData.orgType === 'group' && '集團企業'}
                                        {profileData.orgType === 'holding' && '控股公司'}
                                        {profileData.orgType === 'joint' && '合資企業'}
                                    </div>
                                </div>

                                <div>
                                    <div className="text-sm text-gray-600 mb-1">員工人數</div>
                                    <div className="font-bold text-gray-900">{profileData.employeeRange}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-8 py-4 border-t border-gray-200 flex justify-between items-center flex-shrink-0">
                <button
                    onClick={() => step > 0 ? setStep(step - 1) : onCancel?.()}
                    className="px-6 py-3 text-gray-600 font-medium hover:text-gray-900"
                >
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    {step === 0 ? '取消' : '上一步'}
                </button>

                <div className="text-sm text-gray-600">
                    步驟 {step} / {totalSteps}
                </div>

                <button
                    onClick={() => step < totalSteps ? setStep(step + 1) : handleComplete()}
                    disabled={step === 1 && (!profileData.companyName || !profileData.sasbSector || !profileData.sasbIndustry)}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    {step === totalSteps ? '完成建檔' : '下一步'}
                    <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
            </div>
        </div>
    );
};
