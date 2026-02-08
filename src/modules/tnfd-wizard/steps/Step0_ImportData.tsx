import React, { useState, useEffect } from 'react';
import { useTNFD, ImportedProfile } from '../context/TNFDContext';
import { useModule } from '@/contexts/ModuleContext'; // Adjusted import path
import { useAgents } from '@/contexts/AgentContext'; // Adjusted import path
import { Download, CheckCircle2, AlertCircle, RefreshCw, Building2, Factory, Target } from 'lucide-react';

// Mock function to get M0 data
const getM0Profile = (): ImportedProfile | null => {
    const stored = localStorage.getItem('m0_profile');
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            return null;
        }
    }

    // Return mock data for development
    return {
        companyName: '台積電股份有限公司',
        industry: '半導體製造',
        region: ['台灣', '美國', '日本'],
        sasbSectors: ['技術與通訊'],
        sasbIndustries: ['半導體'],
        governance: {
            boardOversight: '董事會透過永續發展委員會監督氣候與自然相關議題',
            sustainabilityCommittee: '永續發展委員會',
            sustainabilityRole: '永續發展處處長',
            reportingFrequency: '每季',
        },
        materialTopics: [
            { topic: '水資源管理', relevance: 'high' },
            { topic: '廢棄物管理', relevance: 'high' },
            { topic: '生物多樣性衝擊', relevance: 'medium' },
        ],
        isImported: false,
    };
};

const Step0_ImportData: React.FC = () => {
    const { data, setImportedProfile } = useTNFD();
    const { state } = useModule();
    // const { addAssistantMessage } = useAIAssistant(); // Removing for now if not available or needed immediately
    const [isImporting, setIsImporting] = useState(false);
    const [m0Available, setM0Available] = useState<boolean | null>(null);

    // Check M0 availability on mount
    useEffect(() => {
        const profile = getM0Profile();
        setM0Available(!!profile);
    }, []);

    const handleImportFromM0 = async () => {
        setIsImporting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));

        const profile = getM0Profile();
        if (profile) {
            setImportedProfile(profile);
            // Could add toast or assistant message here
        }
        setIsImporting(false);
    };

    return (
        <div className="step-0-import space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">專案導入</h2>
                <p className="text-slate-600">
                    導入公司背景資料（M0 企業背景、M1 SASB），建立 TNFD 分析基礎。
                </p>
            </div>

            {/* Import Card */}
            <div className={`
                rounded-xl border-2 p-6 transition-all
                ${data.importedProfile.isImported
                    ? 'bg-emerald-50 border-emerald-200'
                    : m0Available
                        ? 'bg-blue-50 border-blue-200'
                        : 'bg-amber-50 border-amber-200'
                }
            `}>
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                        <div className={`
                            p-3 rounded-full
                            ${data.importedProfile.isImported
                                ? 'bg-emerald-100'
                                : m0Available
                                    ? 'bg-blue-100'
                                    : 'bg-amber-100'
                            }
                        `}>
                            {data.importedProfile.isImported ? (
                                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                            ) : m0Available ? (
                                <Download className="w-6 h-6 text-blue-600" />
                            ) : (
                                <AlertCircle className="w-6 h-6 text-amber-600" />
                            )}
                        </div>
                        <div>
                            <h3 className={`font-semibold ${data.importedProfile.isImported
                                ? 'text-emerald-900'
                                : m0Available
                                    ? 'text-blue-900'
                                    : 'text-amber-900'
                                }`}>
                                {data.importedProfile.isImported
                                    ? '資料已導入'
                                    : m0Available
                                        ? '從 M0 企業背景導入'
                                        : 'M0 模組尚未完成'
                                }
                            </h3>
                            <p className={`text-sm mt-1 ${data.importedProfile.isImported
                                ? 'text-emerald-700'
                                : m0Available
                                    ? 'text-blue-700'
                                    : 'text-amber-700'
                                }`}>
                                {data.importedProfile.isImported
                                    ? '公司資訊已就緒，可以開始 TNFD 分析'
                                    : m0Available
                                        ? '偵測到 M0 模組已完成，點擊導入相關資料'
                                        : '建議先完成 M0 企業背景模組，以確保資料完整性'
                                }
                            </p>
                        </div>
                    </div>

                    {!data.importedProfile.isImported && m0Available && (
                        <button
                            onClick={handleImportFromM0}
                            disabled={isImporting}
                            className={`
                                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                                ${isImporting
                                    ? 'bg-blue-200 text-blue-700 cursor-wait'
                                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                                }
                            `}
                        >
                            {isImporting ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    導入中...
                                </>
                            ) : (
                                <>
                                    <Download className="w-4 h-4" />
                                    導入資料
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>

            {/* Imported Data Display */}
            {data.importedProfile.isImported && (
                <div className="space-y-6">
                    {/* Company Info */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6">
                        <div className="flex items-center gap-2 text-slate-700 mb-4">
                            <Building2 className="w-5 h-5 text-emerald-600" />
                            <h3 className="font-semibold">公司基本資訊</h3>
                            <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                                已從 M0 導入
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-slate-500">公司名稱</p>
                                <p className="font-medium text-slate-800">{data.importedProfile.companyName}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">產業類別</p>
                                <p className="font-medium text-slate-800">{data.importedProfile.industry}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">營運地區</p>
                                <p className="font-medium text-slate-800">{data.importedProfile.region.join('、')}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">SASB 產業</p>
                                <p className="font-medium text-slate-800">
                                    {data.importedProfile.sasbSectors.join(' > ')} {'>'} {data.importedProfile.sasbIndustries.join(', ')}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Governance */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6">
                        <div className="flex items-center gap-2 text-slate-700 mb-4">
                            <Factory className="w-5 h-5 text-emerald-600" />
                            <h3 className="font-semibold">治理架構</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-xs text-slate-500">董事會監督</p>
                                <p className="text-sm text-slate-700">{data.importedProfile.governance.boardOversight || '(待補充)'}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500">永續委員會</p>
                                    <p className="text-sm text-slate-700">{data.importedProfile.governance.sustainabilityCommittee || '(待補充)'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">負責主管</p>
                                    <p className="text-sm text-slate-700">{data.importedProfile.governance.sustainabilityRole || '(待補充)'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Material Topics */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6">
                        <div className="flex items-center gap-2 text-slate-700 mb-4">
                            <Target className="w-5 h-5 text-emerald-600" />
                            <h3 className="font-semibold">重大議題</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {data.importedProfile.materialTopics.map((topic, idx) => (
                                <span
                                    key={idx}
                                    className={`
                                        px-3 py-1.5 rounded-full text-sm font-medium
                                        ${topic.relevance === 'high'
                                            ? 'bg-red-100 text-red-700'
                                            : topic.relevance === 'medium'
                                                ? 'bg-amber-100 text-amber-700'
                                                : 'bg-emerald-100 text-emerald-700'
                                        }
                                    `}
                                >
                                    {topic.topic}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Step0_ImportData;
