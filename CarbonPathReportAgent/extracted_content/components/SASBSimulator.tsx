import React, { useState, useEffect } from 'react';
import { EnhancedCompanyProfileService } from '../services/EnhancedCompanyProfileService';
import { AdaptiveCard } from './design-system/AdaptiveCard';
import { H3 } from './design-system/Typography';

const STEPS = [
    { number: 1, title: '啟動專案', description: '資料來源與產業' },
    { number: 2, title: '重大性議題', description: '確認揭露主題' },
    { number: 3, title: '量化指標', description: '數據收集與計算' },
    { number: 4, title: '報告產出', description: '整合與匯出' },
];

const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => (
    <div className="flex items-center justify-center mb-8">
        {STEPS.map((step, index) => (
            <React.Fragment key={step.number}>
                <div className="flex flex-col items-center z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${currentStep >= step.number ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
                        }`}>
                        <span className="font-bold">{step.number}</span>
                    </div>
                    <p className={`mt-2 text-sm text-center font-semibold ${currentStep >= step.number ? 'text-gray-800' : 'text-gray-500'}`}>{step.title}</p>
                    <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < STEPS.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 transition-colors duration-300 -mt-6 ${currentStep > step.number ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
                )}
            </React.Fragment>
        ))}
    </div>
);

export const SASBSimulator: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [dataSource, setDataSource] = useState<'project' | 'manual'>('manual');
    const [selectedIndustry, setSelectedIndustry] = useState<string>('');

    // Get active profile
    const activeProfile = EnhancedCompanyProfileService.getActiveProfile();

    const handleImportFromProject = () => {
        if (!activeProfile) {
            alert('請先在專案管理中建立並選擇一個專案');
            return;
        }
        setDataSource('project');
        if (activeProfile.sasbSector) {
            setSelectedIndustry(activeProfile.sasbSector);
            alert(`已連結專案：${activeProfile.companyName}\n已自動帶入產業：${activeProfile.sasbSector}`);
        } else {
            alert(`已連結專案：${activeProfile.companyName}\n請選擇 SASB 行業分類。`);
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">步驟 1: 啟動 SASB 揭露專案</h2>
                            <p className="text-gray-600">
                                請選擇資料來源並確認您的行業分類，系統將自動載入對應的永續會計準則。
                            </p>
                        </div>

                        {/* Data Source Selection */}
                        <div className="mb-8">
                            <AdaptiveCard className="bg-gradient-to-r from-indigo-50/50 to-purple-50/50 border-indigo-100 p-6">
                                <H3 className="text-indigo-900 mb-4 flex items-center text-lg font-bold">
                                    <i className="fa-solid fa-database mr-2 text-indigo-600"></i>
                                    資料來源選擇
                                </H3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <button
                                        onClick={handleImportFromProject}
                                        disabled={!activeProfile}
                                        className={`p-6 rounded-xl border-2 text-left transition-all flex items-center ${dataSource === 'project'
                                            ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200'
                                            : 'border-gray-200 bg-white hover:border-indigo-300'
                                            } ${!activeProfile ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                    >
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${dataSource === 'project' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                                            <i className="fa-solid fa-diagram-project text-2xl"></i>
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900 text-lg">從專案帶入</div>
                                            <div className="text-sm text-gray-500 mt-1">
                                                {activeProfile ? activeProfile.companyName : '無可用專案'}
                                            </div>
                                        </div>
                                        {dataSource === 'project' && <i className="fa-solid fa-circle-check text-indigo-500 text-2xl ml-auto"></i>}
                                    </button>

                                    <button
                                        onClick={() => setDataSource('manual')}
                                        className={`p-6 rounded-xl border-2 text-left transition-all flex items-center ${dataSource === 'manual'
                                            ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200'
                                            : 'border-gray-200 bg-white hover:border-purple-300'
                                            }`}
                                    >
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${dataSource === 'manual' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-500'}`}>
                                            <i className="fa-solid fa-keyboard text-2xl"></i>
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900 text-lg">手動設定</div>
                                            <div className="text-sm text-gray-500 mt-1">不連結專案</div>
                                        </div>
                                        {dataSource === 'manual' && <i className="fa-solid fa-circle-check text-purple-500 text-2xl ml-auto"></i>}
                                    </button>
                                </div>
                            </AdaptiveCard>
                        </div>

                        {/* Industry Selection */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                <i className="fa-solid fa-industry text-gray-500 mr-2"></i>
                                選擇 SASB 行業分類
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">產業部門 (Sector)</label>
                                    <select
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        value={selectedIndustry} // Simplified for demo
                                        onChange={(e) => setSelectedIndustry(e.target.value)}
                                    >
                                        <option value="">請選擇...</option>
                                        <option value="Consumer Goods">消費品 (Consumer Goods)</option>
                                        <option value="Extractives & Minerals Processing">提取與礦產加工 (Extractives & Minerals Processing)</option>
                                        <option value="Financials">金融 (Financials)</option>
                                        <option value="Food & Beverage">食品與飲料 (Food & Beverage)</option>
                                        <option value="Health Care">醫療保健 (Health Care)</option>
                                        <option value="Infrastructure">基礎設施 (Infrastructure)</option>
                                        <option value="Renewable Resources & Alternative Energy">再生資源與替代能源 (Renewable Resources & Alternative Energy)</option>
                                        <option value="Resource Transformation">資源轉型 (Resource Transformation)</option>
                                        <option value="Services">服務 (Services)</option>
                                        <option value="Technology & Communications">科技與通訊 (Technology & Communications)</option>
                                        <option value="Transportation">運輸 (Transportation)</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="text-center py-12">
                        <div className="inline-block p-4 rounded-full bg-yellow-100 text-yellow-600 mb-4">
                            <i className="fa-solid fa-person-digging text-3xl"></i>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">重大性議題鑑別功能開發中</h3>
                        <p className="text-gray-600">此步驟將顯示 {selectedIndustry} 相關的 SASB 揭露主題。</p>
                    </div>
                );
            default:
                return (
                    <div className="text-center py-12">
                        <p className="text-gray-500">功能開發中...</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden min-h-[600px] flex flex-col">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                        <h1 className="text-2xl font-bold flex items-center">
                            <i className="fa-solid fa-scale-balanced mr-3"></i>
                            SASB 永續會計準則模擬器
                        </h1>
                        <p className="opacity-80 mt-1 ml-9">Sustainability Accounting Standards Board</p>
                    </div>

                    {/* Stepper */}
                    <div className="p-6 border-b border-gray-100">
                        <Stepper currentStep={currentStep} />
                    </div>

                    {/* Content */}
                    <div className="flex-grow p-8">
                        {renderStepContent()}
                    </div>

                    {/* Footer Navigation */}
                    <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
                        <button
                            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                            disabled={currentStep === 1}
                            className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                        >
                            <i className="fa-solid fa-arrow-left mr-2"></i>
                            上一步
                        </button>
                        <button
                            onClick={() => setCurrentStep(prev => Math.min(STEPS.length, prev + 1))}
                            disabled={currentStep === 1 && !selectedIndustry}
                            className="px-6 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-md"
                        >
                            下一步
                            <i className="fa-solid fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
