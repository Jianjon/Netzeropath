import React, { useEffect, useState } from 'react';
import { useSASB, SASBIndustry } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { Building2, CheckCircle2, AlertCircle, Download, ArrowRight } from 'lucide-react';

// Access M0 data if stored in localStorage (mocking ModuleContext sharing)
const getM0Profile = () => {
    try {
        const stored = localStorage.getItem('m0_profile');
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

const Step1_Industry: React.FC = () => {
    const { data, setIndustryInfo } = useSASB();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [m0Data, setM0Data] = useState<any>(null);

    useEffect(() => {
        const profile = getM0Profile();
        setM0Data(profile);

        // Auto-detect and suggest if empty
        if (!data.industryInfo && profile?.sasbIndustry) {
            // Mock mapping
            const mappedIndustry: SASBIndustry = {
                sector: profile.industry || 'Technology',
                industry: profile.sasbIndustry || 'Software & IT Services',
                code: 'TC-SI',
                description: 'Companies in this industry offer products and services globally to retail, business, and government customers, and includes companies involved in the design and development of software and IT services.',
            };
            setIndustryInfo(mappedIndustry);

            addAssistantMessage(
                `偵測到 M0 企業背景已設定產業為「${profile.sasbIndustry}」。\n\n已為您自動選定 **${mappedIndustry.code} ${mappedIndustry.industry}** 準則。\n\n請確認是否正確，我們將據此載入重大議題。`,
                { stepId: state.currentStep }
            );
        }
    }, []);

    const handleConfirm = () => {
        // Logic to confirm (implicitly done by state)
        addAssistantMessage(
            `產業已確認！下一步將載入 ${data.industryInfo?.code} 的重大永續議題。`,
            { stepId: state.currentStep }
        );
    };

    return (
        <div className="step-1-industry space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">產業確認</h2>
                <p className="text-slate-600">
                    確認適用於貴公司的 SASB 產業準則 (SICS)，這將決定後續需揭露的議題與指標。
                </p>
            </div>

            {/* M0 Status */}
            <div className={`rounded-xl border p-4 flex items-center gap-3 ${m0Data ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-200'
                }`}>
                {m0Data ? <CheckCircle2 className="w-5 h-5 text-blue-600" /> : <AlertCircle className="w-5 h-5 text-slate-400" />}
                <div>
                    <p className="text-sm font-medium text-slate-900">
                        {m0Data ? '已連結 M0 企業背景資料' : '未偵測到 M0 資料'}
                    </p>
                    {m0Data && (
                        <p className="text-xs text-slate-600">
                            公司：{m0Data.companyName} | 產業：{m0Data.sasbIndustry}
                        </p>
                    )}
                </div>
            </div>

            {/* Industry Selection Card */}
            {data.industryInfo ? (
                <div className="bg-white rounded-xl border-2 border-green-500 shadow-md overflow-hidden">
                    <div className="bg-green-50 px-6 py-4 border-b border-green-100 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-green-700" />
                            <span className="font-bold text-green-800">已選定產業準則</span>
                        </div>
                        <span className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-mono border border-green-200">
                            {data.industryInfo.code}
                        </span>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{data.industryInfo.industry}</h3>
                        <p className="text-sm text-slate-500 mb-4">{data.industryInfo.sector}</p>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            {data.industryInfo.description}
                        </p>

                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h4 className="font-medium text-slate-800 mb-2 flex items-center gap-2">
                                <ArrowRight className="w-4 h-4 text-blue-500" />
                                適用範圍
                            </h4>
                            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                                <li>軟體開發與維護</li>
                                <li>IT 諮詢與服務</li>
                                <li>資料處理與託管</li>
                            </ul>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">正在等待產業資料導入...</p>
                    <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        手動選擇產業
                    </button>
                </div>
            )}
        </div>
    );
};

export default Step1_Industry;
