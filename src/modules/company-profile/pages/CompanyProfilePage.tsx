import { useState, useEffect } from 'react';
import { FileText, CheckCircle, ArrowRight, Loader2, Building2, Upload, Link as LinkIcon, Search } from 'lucide-react';
import Dropzone from 'react-dropzone';
import { documentService } from '@/services/DocumentService';
import { createM0Agents } from '@/agents/m0';
import { useProjectStore } from '@/stores/projectStore';
import type { SASBRecommendation } from '@/agents/m0';
import { ReportExportButton } from '@/components/ReportExportButton';

export default function CompanyProfilePage() {
    // Stores
    const {
        setCompanyProfile,
        setSASBClassification,
        sharedContext,
        moduleProgress,
        setModuleStep,
        completeStep
    } = useProjectStore();

    // Local State
    const [step, setStep] = useState(moduleProgress['company-profile'].currentStep || 0);
    const [loading, setLoading] = useState(false);
    const [agents, setAgents] = useState<any>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: sharedContext.companyProfile?.basicInfo?.name || '',
        industryDescription: '',
        products: sharedContext.companyProfile?.operationalInfo?.productLines?.join(', ') || '',
        employees: sharedContext.companyProfile?.basicInfo?.employeeCount || '',
        revenue: sharedContext.companyProfile?.basicInfo?.revenueRange || '',
    });

    // Analysis State
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [selectedRecommendation, setSelectedRecommendation] = useState<number | null>(null);
    const [importLoading, setImportLoading] = useState(false);
    const [urlInput, setUrlInput] = useState('');

    // Initialize Agents
    useEffect(() => {
        const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || '';
        if (apiKey) {
            setAgents(createM0Agents(apiKey));
        }
    }, []);

    const handleCrawlerImport = async () => {
        // Implementation for crawler import (mock or real)
        console.log("Crawler import not implemented yet");
    };

    const handleAnalyze = async () => {
        if (!agents) return;
        setLoading(true);
        try {
            const result = await agents.sasbClassifier.classify({
                name: formData.name,
                industryDescription: formData.industryDescription,
                products: formData.products.split(',').map(p => p.trim()).filter(Boolean),
            });
            setRecommendations(result);
            setStep(1);
            completeStep('company-profile', 'input-basic-info');
        } catch (error) {
            console.error('Analysis failed', error);
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmClassification = async () => {
        if (selectedRecommendation === null || !recommendations[selectedRecommendation]) return;

        const selection = recommendations[selectedRecommendation];

        setSASBClassification({
            sector: selection.classification.sector.nameTW,
            sectorCode: selection.classification.sector.code,
            industry: selection.classification.industry.nameTW,
            industryCode: selection.classification.industry.code,
            materialTopics: []
        }, true);

        setLoading(true);
        try {
            if (agents) {
                const profile = await agents.profileWriter.generateProfile({
                    userInputs: formData,
                    sasbClassification: selection
                });

                setCompanyProfile(profile as any);

                setStep(2);
                completeStep('company-profile', 'confirm-classification');
            }
        } catch (error) {
            console.error('Profile generation failed', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-3 bg-primary-500/20 rounded-xl">
                            <Building2 className="w-8 h-8 text-primary-400" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                公司輪廓建立
                            </h1>
                            <p className="text-slate-400">建立基礎資料並進行 SASB 產業分類</p>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-6 flex items-center">
                        {['基本資料', '產業分析', '確認輪廓'].map((label, idx) => (
                            <div key={idx} className="flex items-center">
                                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 
                                    ${step > idx ? 'bg-primary-500 border-primary-500 text-white' :
                                        step === idx ? 'border-primary-500 text-primary-500' : 'border-slate-700 text-slate-700'}
                                    transition-colors duration-300 font-bold text-sm`}>
                                    {step > idx ? <CheckCircle className="w-5 h-5" /> : idx + 1}
                                </div>
                                <span className={`ml-2 text-sm font-medium ${step === idx ? 'text-white' : 'text-slate-500'}`}>
                                    {label}
                                </span>
                                {idx < 2 && (
                                    <div className={`w-12 h-0.5 mx-4 ${step > idx ? 'bg-primary-500' : 'bg-slate-700'}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="bg-slate-800/50 rounded-2xl border border-slate-700 backdrop-blur-sm p-8 shadow-xl min-h-[600px]">
                    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">

                        {/* Step 0: Basic Info */}
                        {step === 0 && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-slate-300 mb-1">
                                            公司名稱 <span className="text-red-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 pl-11 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                                                placeholder="輸入完整公司名稱"
                                            />
                                            <Building2 className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                                        </div>
                                    </div>

                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-slate-300 mb-1">
                                            主要產品 / 服務 <span className="text-red-400">*</span>
                                        </label>
                                        <textarea
                                            value={formData.products}
                                            onChange={(e) => setFormData(prev => ({ ...prev, products: e.target.value }))}
                                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all h-32"
                                            placeholder="請描述公司的主要產品或服務項目..."
                                        />
                                    </div>

                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-slate-300 mb-1">
                                            產業描述 / 經營概況 <span className="text-red-400">*</span>
                                        </label>
                                        <textarea
                                            value={formData.industryDescription}
                                            onChange={(e) => setFormData(prev => ({ ...prev, industryDescription: e.target.value }))}
                                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all h-32"
                                            placeholder="請簡述公司的產業定位與經營概況..."
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-700/50">
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="block text-sm font-medium text-slate-300">
                                            自動匯入 (選填)
                                        </label>
                                        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                                            支援 104 / 官方網站
                                        </span>
                                    </div>
                                    <div className="flex space-x-2">
                                        <div className="relative flex-1">
                                            <input
                                                type="text"
                                                value={urlInput}
                                                onChange={(e) => setUrlInput(e.target.value)}
                                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 pl-11 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                                                placeholder="貼上公司網址或 104 頁面連結..."
                                            />
                                            <LinkIcon className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                                        </div>
                                        <button
                                            onClick={handleCrawlerImport}
                                            disabled={!urlInput || importLoading}
                                            className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                                        >
                                            {importLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                                            <span className="ml-2">匯入</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-8">
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={loading || !formData.name || !formData.industryDescription}
                                        className="flex items-center px-8 py-4 rounded-xl gradient-primary text-white font-bold shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                AI 分析中...
                                            </>
                                        ) : (
                                            <>
                                                <Search className="w-5 h-5 mr-2" />
                                                開始分析
                                                <ArrowRight className="w-5 h-5 ml-2" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 1: Industry Analysis Result */}
                        {step === 1 && (
                            <div className="space-y-6 animate-slide-up">
                                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                    <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                                        <Search className="w-6 h-6 mr-3 text-primary-400" />
                                        AI 推薦產業分類
                                    </h3>
                                    <p className="text-slate-400 mb-6">
                                        根據您的描述，我們為您分析出以下最適合的 SASB 產業分類。請選擇最符合的一項。
                                    </p>

                                    <div className="space-y-4">
                                        {recommendations.map((rec, index) => (
                                            <div
                                                key={index}
                                                onClick={() => setSelectedRecommendation(index)}
                                                className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300
                                                    ${selectedRecommendation === index
                                                        ? 'border-primary-500 bg-primary-500/10'
                                                        : 'border-slate-700 bg-slate-900/50 hover:border-slate-600'}`}
                                            >
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <div className="text-sm text-primary-400 font-semibold mb-1">
                                                            {rec.classification.sector.nameTW}
                                                        </div>
                                                        <div className="text-lg text-white font-bold">
                                                            {rec.classification.industry.nameTW}
                                                        </div>
                                                    </div>
                                                    <div className="text-3xl font-bold text-slate-700">
                                                        {Math.round(rec.confidence * 100)}%
                                                    </div>
                                                </div>
                                                <p className="text-slate-400 text-sm leading-relaxed">
                                                    {rec.reasoning}
                                                </p>
                                                {selectedRecommendation === index && (
                                                    <div className="absolute top-4 right-4 text-primary-500">
                                                        <CheckCircle className="w-6 h-6 bg-slate-900 rounded-full" />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between pt-4">
                                    <button
                                        onClick={() => setStep(0)}
                                        className="text-slate-400 hover:text-white px-4 py-2"
                                    >
                                        返回修改
                                    </button>
                                    <button
                                        onClick={handleConfirmClassification}
                                        disabled={selectedRecommendation === null}
                                        className="flex items-center px-8 py-3 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        確認並生成輪廓
                                        <ArrowRight className="w-5 h-5 ml-2" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Confirmation */}
                        {step === 2 && (
                            <div className="max-w-3xl mx-auto text-center space-y-8 py-8 animate-slide-up">
                                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-400" />
                                </div>

                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2">公司輪廓建立完成！</h2>
                                    <p className="text-slate-400">已成功建立基礎資料並鎖定 SASB 產業分類。</p>
                                </div>

                                <div className="bg-slate-800/50 rounded-xl p-6 text-left border border-slate-700">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">摘要預覽</h3>
                                        <ReportExportButton />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <div className="text-sm text-slate-400 mb-1">公司名稱</div>
                                            <div className="text-white font-medium">{sharedContext.companyProfile?.basicInfo?.name}</div>
                                        </div>
                                        <div>
                                            <div className="text-sm text-slate-400 mb-1">SASB 產業</div>
                                            <div className="text-white font-medium">{sharedContext.sasbClassification?.industry}</div>
                                        </div>
                                        <div className="col-span-2">
                                            <div className="text-sm text-slate-400 mb-1">業務描述</div>
                                            <div className="text-slate-300 text-sm leading-relaxed">
                                                {sharedContext.companyProfile?.operationalInfo?.valueChainStages?.join(', ') || '資料已整合'}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-center pt-4">
                                    <button className="px-8 py-3 rounded-xl bg-slate-700 text-white font-medium hover:bg-slate-600 transition-colors">
                                        前往 SASB 模組
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
