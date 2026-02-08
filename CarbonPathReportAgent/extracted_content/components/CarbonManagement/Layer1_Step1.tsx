import React, { useState, useEffect } from 'react';
import { CompanyProfile } from '../../services/TCFDAgentService';
import { EnhancedCompanyProfileService } from '../../services/EnhancedCompanyProfileService';
import { AdaptiveCard } from '../design-system/AdaptiveCard';
import { H3 } from '../design-system/Typography';

interface Layer1_Step1Props {
    profile: CompanyProfile;
    onNext: (data: any) => void;
    onBack: () => void;
}

export const Layer1_Step1: React.FC<Layer1_Step1Props> = ({ profile = {} as CompanyProfile, onNext, onBack }) => {
    const [standard, setStandard] = useState<'iso14064' | 'ghg_protocol' | null>(null);
    const [boundary, setBoundary] = useState<'operational' | 'equity' | null>(null);
    const [baseYear, setBaseYear] = useState<string>(new Date().getFullYear().toString());
    const [aiSuggestion, setAiSuggestion] = useState<string>('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [dataSource, setDataSource] = useState<'project' | 'manual'>('manual');

    // Get active profile from ProfileManager
    const activeProfile = EnhancedCompanyProfileService.getActiveProfile();

    // Import data from active project
    const handleImportFromProject = () => {
        if (!activeProfile) {
            alert('請先在專案管理中建立並選擇一個專案');
            return;
        }
        // Auto-fill logic based on project profile
        // For Carbon Inventory, we might infer standard/boundary from industry/region
        // But currently, we just set the data source to 'project' to indicate linkage
        setDataSource('project');
        alert(`已連結專案：${activeProfile.companyName}\nAI 將根據專案背景提供更精準的建議。`);
    };

    // AI Agent: Carbon Accountant
    useEffect(() => {
        const generateSuggestion = async () => {
            setIsAnalyzing(true);
            // Simulate AI analysis delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            let suggestion = '';
            // Use activeProfile if available and dataSource is 'project'
            const currentProfile = (dataSource === 'project' && activeProfile) ? activeProfile : profile;

            const industry = (currentProfile as any).sasbIndustry || (currentProfile as any).industry || '一般行業';
            const location = (currentProfile as any).regions?.[0] || '台灣';

            if (location.includes('台灣')) {
                suggestion = `👋 您好！我是您的碳會計師 Agent。\n\n偵測到您的營運據點位於**台灣**，若您是為了應對金管會年報揭露或環境部碳費申報，強烈建議您選擇 **ISO 14064-1:2018** 標準，這符合國內合規要求。\n\n關於邊界設定，若貴公司擁有對子公司的實質控制權，建議採用**營運控制權法 (Operational Control)**，這能簡化數據收集流程，也是目前 90% 台灣企業的選擇。`;
            } else {
                suggestion = `👋 您好！我是您的碳會計師 Agent。\n\n偵測到您的主要市場可能在海外，若您是為了回應歐美客戶 (如 Apple, Nike) 的供應鏈要求或申請 SBTi，建議選擇 **GHG Protocol**，這是國際通用的語言。\n\n邊界設定方面，若您有許多合資企業，**股權比例法 (Equity Share)** 可能更能反映您的財務責任。`;
            }
            setAiSuggestion(suggestion);
            setIsAnalyzing(false);
        };

        generateSuggestion();
    }, [profile, activeProfile, dataSource]);

    const handleNext = () => {
        if (standard && boundary && baseYear) {
            onNext({ standard, boundary, baseYear, dataSource, linkedProject: dataSource === 'project' ? activeProfile?.id : undefined });
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <button
                        onClick={onBack}
                        className="text-gray-500 hover:text-blue-600 mb-2 flex items-center transition-colors"
                    >
                        <i className="fa-solid fa-arrow-left mr-2"></i>
                        返回 Dashboard
                    </button>
                    <h2 className="text-3xl font-bold text-gray-900">Step 1: 標準與邊界設定</h2>
                    <p className="text-gray-600 mt-1">
                        確立盤查的「遊戲規則」，這將決定後續數據收集的範圍與計算方式。
                    </p>
                </div>
                <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
                    <span className="text-sm text-blue-800 font-semibold">
                        <i className="fa-solid fa-robot mr-2"></i>
                        AI 碳會計師在線中
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: AI Suggestions */}
                <div className="lg:col-span-1">
                    {/* Data Source Selection (Mobile/Desktop) */}
                    <div className="mb-6">
                        <AdaptiveCard className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border-blue-100 p-4">
                            <H3 className="text-blue-900 mb-3 flex items-center text-sm font-bold">
                                <i className="fa-solid fa-database mr-2 text-blue-600"></i>
                                資料來源
                            </H3>
                            <div className="space-y-2">
                                <button
                                    onClick={handleImportFromProject}
                                    disabled={!activeProfile}
                                    className={`w-full p-3 rounded-lg border text-left transition-all flex items-center ${dataSource === 'project'
                                        ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-200'
                                        : 'border-gray-200 bg-white hover:border-blue-300'
                                        } ${!activeProfile ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                >
                                    <div className={`w-8 h-8 rounded-md flex items-center justify-center mr-3 ${dataSource === 'project' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                        <i className="fa-solid fa-diagram-project"></i>
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900 text-sm">從專案帶入</div>
                                        <div className="text-xs text-gray-500 truncate max-w-[150px]">
                                            {activeProfile ? activeProfile.companyName : '無可用專案'}
                                        </div>
                                    </div>
                                    {dataSource === 'project' && <i className="fa-solid fa-check text-blue-500 ml-auto"></i>}
                                </button>

                                <button
                                    onClick={() => setDataSource('manual')}
                                    className={`w-full p-3 rounded-lg border text-left transition-all flex items-center ${dataSource === 'manual'
                                        ? 'border-green-500 bg-green-50 ring-1 ring-green-200'
                                        : 'border-gray-200 bg-white hover:border-green-300'
                                        }`}
                                >
                                    <div className={`w-8 h-8 rounded-md flex items-center justify-center mr-3 ${dataSource === 'manual' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                                        <i className="fa-solid fa-keyboard"></i>
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900 text-sm">手動設定</div>
                                        <div className="text-xs text-gray-500">不連結專案</div>
                                    </div>
                                    {dataSource === 'manual' && <i className="fa-solid fa-check text-green-500 ml-auto"></i>}
                                </button>
                            </div>
                        </AdaptiveCard>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 shadow-sm sticky top-8">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-md">
                                <i className="fa-solid fa-user-tie"></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">碳會計師建議</h3>
                                <p className="text-xs text-blue-600">Carbon Accountant Agent</p>
                            </div>
                        </div>

                        {isAnalyzing ? (
                            <div className="flex items-center gap-2 text-gray-500 py-4">
                                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100"></div>
                                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-200"></div>
                                <span className="text-sm">正在分析您的公司資料...</span>
                            </div>
                        ) : (
                            <div className="prose prose-sm text-gray-700">
                                <div className="whitespace-pre-wrap leading-relaxed">
                                    {aiSuggestion.split('\n').map((line, i) => (
                                        <p key={i} className="mb-2">
                                            {line.replace(/\*\*(.*?)\*\*/g, (_, text) => `<strong class="text-blue-700">${text}</strong>`).split(/<strong class="text-blue-700">(.*?)<\/strong>/g).map((part, j) =>
                                                j % 2 === 1 ? <strong key={j} className="text-blue-700">{part}</strong> : part
                                            )}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-6 pt-4 border-t border-blue-200/50">
                            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">參考依據</h4>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 bg-white rounded text-xs text-gray-600 border border-gray-200">
                                    {profile.regions?.[0] || '地區未知'}
                                </span>
                                <span className="px-2 py-1 bg-white rounded text-xs text-gray-600 border border-gray-200">
                                    {profile.industry || '行業未知'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Selection Form */}
                <div className="lg:col-span-2 space-y-8">
                    {/* 1. Standard Selection */}
                    <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 mr-3 text-sm">1</span>
                            選擇盤查標準
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button
                                onClick={() => setStandard('iso14064')}
                                className={`relative p-4 rounded-lg border-2 text-left transition-all ${standard === 'iso14064'
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                                    }`}
                            >
                                {standard === 'iso14064' && (
                                    <div className="absolute top-3 right-3 text-blue-600">
                                        <i className="fa-solid fa-circle-check text-xl"></i>
                                    </div>
                                )}
                                <div className="font-bold text-gray-900 mb-1">ISO 14064-1:2018</div>
                                <div className="text-sm text-gray-500 mb-2">台灣合規首選</div>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    適用於金管會年報揭露、環境部碳費申報。強調「類別 (Category 1-6)」分類法。
                                </p>
                            </button>

                            <button
                                onClick={() => setStandard('ghg_protocol')}
                                className={`relative p-4 rounded-lg border-2 text-left transition-all ${standard === 'ghg_protocol'
                                    ? 'border-green-600 bg-green-50'
                                    : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                                    }`}
                            >
                                {standard === 'ghg_protocol' && (
                                    <div className="absolute top-3 right-3 text-green-600">
                                        <i className="fa-solid fa-circle-check text-xl"></i>
                                    </div>
                                )}
                                <div className="font-bold text-gray-900 mb-1">GHG Protocol</div>
                                <div className="text-sm text-gray-500 mb-2">國際供應鏈通用</div>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    適用於 SBTi 申請、CDP 問卷、歐美客戶要求。強調「範疇 (Scope 1-3)」分類法。
                                </p>
                            </button>
                        </div>
                    </section>

                    {/* 2. Boundary Selection */}
                    <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 mr-3 text-sm">2</span>
                            設定組織邊界
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button
                                onClick={() => setBoundary('operational')}
                                className={`relative p-4 rounded-lg border-2 text-left transition-all ${boundary === 'operational'
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                                    }`}
                            >
                                {boundary === 'operational' && (
                                    <div className="absolute top-3 right-3 text-blue-600">
                                        <i className="fa-solid fa-circle-check text-xl"></i>
                                    </div>
                                )}
                                <div className="font-bold text-gray-900 mb-1">營運控制權法</div>
                                <div className="text-sm text-gray-500 mb-2">Operational Control</div>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    盤查所有「具有營運控制權」的設施排放量 100%。最常用且數據收集最單純。
                                </p>
                            </button>

                            <button
                                onClick={() => setBoundary('equity')}
                                className={`relative p-4 rounded-lg border-2 text-left transition-all ${boundary === 'equity'
                                    ? 'border-purple-600 bg-purple-50'
                                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                                    }`}
                            >
                                {boundary === 'equity' && (
                                    <div className="absolute top-3 right-3 text-purple-600">
                                        <i className="fa-solid fa-circle-check text-xl"></i>
                                    </div>
                                )}
                                <div className="font-bold text-gray-900 mb-1">股權比例法</div>
                                <div className="text-sm text-gray-500 mb-2">Equity Share</div>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    依據持股比例計算排放量。適用於有大量合資企業 (JV) 且希望反映財務責任的企業。
                                </p>
                            </button>
                        </div>
                    </section>

                    {/* 3. Base Year Selection */}
                    <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 mr-3 text-sm">3</span>
                            設定基準年 (Base Year)
                        </h3>
                        <div className="flex items-center gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">選擇年份</label>
                                <select
                                    value={baseYear}
                                    onChange={(e) => setBaseYear(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(year => (
                                        <option key={year} value={year}>{year}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-[2] text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                                <i className="fa-solid fa-circle-info text-blue-500 mr-2"></i>
                                基準年將作為未來減量目標 (SBTi) 的比較基礎。建議選擇數據最完整、且具代表性的一年。
                            </div>
                        </div>
                    </section>

                    {/* Action Buttons */}
                    <div className="flex justify-end pt-4">
                        <button
                            onClick={handleNext}
                            disabled={!standard || !boundary || !baseYear}
                            className={`px-8 py-3 rounded-lg font-bold text-white shadow-lg transition-all flex items-center ${(!standard || !boundary || !baseYear)
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-xl transform hover:-translate-y-0.5'
                                }`}
                        >
                            下一步：開始盤查
                            <i className="fa-solid fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
