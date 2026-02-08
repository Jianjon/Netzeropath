import React, { useState, useEffect } from 'react';
import { EnhancedCompanyProfileService } from '../../../services/EnhancedCompanyProfileService';
import { EnhancedCompanyProfile } from '../../../types/CompanyProfile';
import {
    Building2,
    ArrowRight,
    Settings,
    CheckCircle2,
    AlertCircle,
    Loader2
} from 'lucide-react';

interface InitializationStepProps {
    onComplete: (config: InventoryConfig) => void;
}

export interface InventoryConfig {
    industry: string;
    description: string;
    baseYear: string;
    consolidationMethod: 'operational' | 'financial' | 'equity';
}

export const InitializationStep: React.FC<InitializationStepProps> = ({ onComplete }) => {
    const [activeProfile, setActiveProfile] = useState<EnhancedCompanyProfile | null>(null);
    const [mode, setMode] = useState<'import' | 'manual' | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Manual Form State
    const [manualForm, setManualForm] = useState<InventoryConfig>({
        industry: '',
        description: '',
        baseYear: new Date().getFullYear().toString(),
        consolidationMethod: 'operational'
    });

    useEffect(() => {
        const profile = EnhancedCompanyProfileService.getActiveProfile();
        setActiveProfile(profile);
        if (profile) {
            setMode('import');
        } else {
            setMode('manual');
        }
    }, []);

    const handleImport = async () => {
        if (!activeProfile) return;
        setIsLoading(true);

        // Simulate AI Analysis (InventoryArchitect)
        setTimeout(() => {
            const config: InventoryConfig = {
                industry: activeProfile.sasbIndustry,
                description: activeProfile.businessDescription,
                baseYear: new Date().getFullYear().toString(),
                consolidationMethod: 'operational' // Default
            };
            setIsLoading(false);
            onComplete(config);
        }, 1500);
    };

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onComplete(manualForm);
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">啟動碳盤查專案</h2>
                <p className="text-gray-600">
                    系統將根據您的產業特性 (Adaptive Guidance)，自動規劃適合的盤查流程。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Option A: Import from Project Nexus */}
                <div
                    className={`
                        relative p-6 rounded-xl border-2 cursor-pointer transition-all
                        ${mode === 'import' ? 'border-green-500 bg-green-50 shadow-md' : 'border-gray-200 hover:border-green-200 bg-white'}
                    `}
                    onClick={() => setMode('import')}
                >
                    {activeProfile ? (
                        <>
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-green-100 rounded-full">
                                    <Building2 className="w-6 h-6 text-green-600" />
                                </div>
                                {mode === 'import' && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">從專案匯入</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                使用 <strong>{activeProfile.companyName}</strong> 的現有資料。
                                <br />
                                <span className="text-xs text-gray-500 mt-1 block">
                                    產業: {activeProfile.sasbIndustry}
                                </span>
                            </p>
                            <div className="text-xs bg-white p-2 rounded border border-green-200 text-green-700">
                                <span className="font-bold">AI 優勢:</span> 自動分析官網資料，預判排放源。
                            </div>
                        </>
                    ) : (
                        <div className="opacity-50 pointer-events-none">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-gray-100 rounded-full">
                                    <AlertCircle className="w-6 h-6 text-gray-400" />
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">無活躍專案</h3>
                            <p className="text-sm text-gray-600">
                                請先至 Project Nexus 建立或選擇專案。
                            </p>
                        </div>
                    )}
                </div>

                {/* Option B: Manual Setup */}
                <div
                    className={`
                        relative p-6 rounded-xl border-2 cursor-pointer transition-all
                        ${mode === 'manual' ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200 hover:border-blue-200 bg-white'}
                    `}
                    onClick={() => setMode('manual')}
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-100 rounded-full">
                            <Settings className="w-6 h-6 text-blue-600" />
                        </div>
                        {mode === 'manual' && <CheckCircle2 className="w-6 h-6 text-blue-500" />}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">手動設定</h3>
                    <p className="text-sm text-gray-600 mb-4">
                        自行輸入產業與背景資訊，適用於快速測試或非專案模式。
                    </p>
                </div>
            </div>

            {/* Action Area */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                {mode === 'import' && activeProfile && (
                    <div className="text-center">
                        <p className="text-gray-600 mb-6">
                            即將為 <strong>{activeProfile.companyName}</strong> ({activeProfile.sasbIndustry}) 規劃盤查流程...
                        </p>
                        <button
                            onClick={handleImport}
                            disabled={isLoading}
                            className="w-full py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    AI 分析中...
                                </>
                            ) : (
                                <>
                                    開始智能規劃
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </>
                            )}
                        </button>
                    </div>
                )}

                {mode === 'manual' && (
                    <form onSubmit={handleManualSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">產業類別</label>
                            <input
                                type="text"
                                required
                                value={manualForm.industry}
                                onChange={e => setManualForm({ ...manualForm, industry: e.target.value })}
                                placeholder="例如：半導體製造、連鎖餐飲、軟體服務..."
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">基準年 (Base Year)</label>
                            <input
                                type="number"
                                required
                                value={manualForm.baseYear}
                                onChange={e => setManualForm({ ...manualForm, baseYear: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">邊界設定方法</label>
                            <select
                                value={manualForm.consolidationMethod}
                                onChange={e => setManualForm({ ...manualForm, consolidationMethod: e.target.value as any })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="operational">營運控制法 (Operational Control)</option>
                                <option value="financial">財務控制法 (Financial Control)</option>
                                <option value="equity">股權比例法 (Equity Share)</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            className="w-full mt-4 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center"
                        >
                            開始規劃
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};
