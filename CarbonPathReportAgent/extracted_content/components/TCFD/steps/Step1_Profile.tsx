import React, { useState, useEffect } from 'react';
import { useTCFDWizard } from '../../../contexts/TCFDWizardContext';
import { Card } from '../../design-system/Card';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { StepWrapper } from '../../design-system/StepWrapper';
import { Input } from '../../design-system/Input';
import { Button } from '../../design-system/Button';
import { H2, H3, Label, Text } from '../../design-system/Typography';
import { INDUSTRIES } from '../../../constants/materialityPresets';
import { GOVERNANCE_OPTIONS } from '../../../constants/governanceOptions';
import { IFRS_SASB_INDUSTRIES } from '../../../services/IndustryClassification';
import { EnhancedCompanyProfileService } from '../../../services/EnhancedCompanyProfileService';
import { LearningSetupService } from '../../../services/LearningSetupService';
import { ContextualHelpButton } from '../ContextualHelpButton';
import { RichProfileCard } from '../../shared/RichProfileCard';
import * as pdfjsLib from 'pdfjs-dist';
import toast from 'react-hot-toast';

// Initialize PDF.js worker
// @ts-ignore
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

const extractTextFromPdf = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += `Page ${i}:\n${pageText}\n\n`;
    }
    return fullText;
};

type StepMode = 'selection' | 'confirm' | 'manual';

export const Step1_Profile: React.FC = () => {
    const { data, updateData, agentService, setCurrentStep } = useTCFDWizard();
    const { profile, masterList, richProfile } = data;
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Default to 'selection' unless we already have data
    const [mode, setMode] = useState<StepMode>(() => {
        if (profile.name || profile.sasbSector) return 'confirm';
        return 'selection';
    });

    const handleChange = (field: string, value: any) => {
        // Critical fields that should trigger a reset of downstream data
        const criticalFields = ['sasbSector', 'sasbIndustry', 'revenue', 'regions', 'valueChain', 'description'];

        if (criticalFields.includes(field)) {
            // If a critical field changes, we must clear the generated analysis and risk library
            // to ensure consistency.
            updateData('profile', { ...profile, [field]: value, riskAnalysis: '' });
            updateData('masterList', []); // Clear Step 2 data
        } else {
            updateData('profile', { ...profile, [field]: value });
        }
    };

    // Import data from Project Nexus
    const handleImportFromProject = async () => {
        try {
            toast.loading('正在讀取專案資料...', { id: 'import-nexus' });
            const nexusData = await LearningSetupService.getProjectNexusData();

            if (!nexusData.richProfile) {
                toast.error('找不到專案資料，請確認您有正在進行中的專案', { id: 'import-nexus' });
                return;
            }

            // Map rich profile to TCFD profile structure
            const importedProfile = {
                regions: [], // Default empty
                valueChain: [], // Default empty
                // Preserve existing fields if any
                ...profile,
                // Overwrite with imported
                name: nexusData.richProfile.companyName,
                sasbSector: nexusData.richProfile.sasbSector,
                sasbIndustry: nexusData.richProfile.sasbIndustry,
                revenue: nexusData.richProfile.revenueRange,
                description: nexusData.richProfile.businessDescription,
                riskAnalysis: '', // Clear analysis on import
            };

            updateData('profile', importedProfile);
            updateData('richProfile', nexusData.richProfile);
            updateData('masterList', []); // Clear Step 2 data on import
            setMode('confirm');
            toast.success('已成功導入專案資料！', { id: 'import-nexus' });
        } catch (error) {
            console.error('Import failed:', error);
            toast.error('讀取失敗', { id: 'import-nexus' });
        }
    };

    // Check if basic info is complete for AI analysis
    const canAnalyze = !!(
        (profile.sasbIndustry || profile.industry) &&
        profile.revenue &&
        profile.regions && profile.regions.length > 0 &&
        profile.valueChain && profile.valueChain.length > 0
    );

    // Handle AI risk source analysis
    const handleAnalyzeRiskSources = async () => {
        if (!agentService || !canAnalyze) return;

        setIsAnalyzing(true);
        handleChange('riskAnalysis', ''); // Clear existing analysis to avoid confusion
        try {
            const result = await agentService.coreAgent.analyzeRiskSources(profile);
            handleChange('riskAnalysis', result);
        } catch (e) {
            console.error('Risk analysis failed:', e);
            alert('分析失敗，請稍後再試');
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Handle generate risk library (Now just navigation)
    const handleGenerateRiskLibrary = async () => {
        // Just navigate to Step 2
        setCurrentStep(2);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type === 'application/pdf') {
                try {
                    const text = await extractTextFromPdf(file);
                    const currentFiles = profile.uploadedFiles || [];
                    handleChange('uploadedFiles', [...currentFiles, { name: file.name, content: text }]);
                } catch (err) {
                    console.error("PDF extraction failed", err);
                    alert("PDF 讀取失敗，請確認檔案是否損毀或加密。");
                }
            } else {
                alert("目前僅支援 PDF 檔案上傳。");
            }
            e.target.value = '';
        }
    };

    const removeFile = (index: number) => {
        const currentFiles = profile.uploadedFiles || [];
        handleChange('uploadedFiles', currentFiles.filter((_: any, i: number) => i !== index));
    };

    // Render Selection Mode
    if (mode === 'selection') {
        return (
            <StepWrapper
                title="開始您的 TCFD 氣候揭露旅程"
                description="請選擇背景資料來源，這將幫助我們為您客製化氣候風險分析。"
            >
                <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto mt-8">
                    <button
                        onClick={handleImportFromProject}
                        className="p-6 border-2 border-blue-100 rounded-xl bg-white transition-all text-left group shadow-sm hover:shadow-md hover:border-blue-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <i className="fa-solid fa-rocket text-6xl text-blue-600"></i>
                        </div>
                        <div className="flex items-center justify-between mb-2 relative z-10">
                            <span className="text-xl font-bold text-gray-800">📂 從專案背景帶入</span>
                            <span className="text-2xl group-hover:translate-x-1 transition-transform">➔</span>
                        </div>
                        <p className="text-gray-500 relative z-10">使用 Project Nexus 中的公司資料自動填寫，最快速的開始方式。</p>
                    </button>


                </div>
            </StepWrapper>
        );
    }

    // Render Confirm Mode (Rich Profile View)
    if (mode === 'confirm' && richProfile) {
        return (
            <StepWrapper
                title="確認公司背景資料"
                description="請確認以下資料是否正確，我們將根據這些資訊進行 AI 風險分析。"
            >
                <div className="space-y-6">
                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                toast((t) => (
                                    <div className="flex flex-col gap-3 min-w-[250px]">
                                        <div className="font-medium text-gray-800">
                                            確定要重新選擇專案嗎？
                                            <div className="text-xs text-gray-500 mt-1 font-normal">這將清空目前匯入的資料。</div>
                                        </div>
                                        <div className="flex gap-2 justify-end pt-2 border-t border-gray-100">
                                            <button
                                                onClick={() => toast.dismiss(t.id)}
                                                className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                                            >
                                                取消
                                            </button>
                                            <button
                                                onClick={() => {
                                                    toast.dismiss(t.id);
                                                    updateData('profile', {
                                                        regions: [],
                                                        valueChain: [],
                                                        uploadedFiles: [],
                                                        riskAnalysis: '' // Clear analysis
                                                    });
                                                    updateData('masterList', []); // Clear Step 2 data
                                                    setMode('selection');
                                                    toast.success('已重置資料');
                                                }}
                                                className="px-3 py-1.5 text-sm text-white bg-red-600 hover:bg-red-700 rounded-md shadow-sm transition-colors"
                                            >
                                                確定重置
                                            </button>
                                        </div>
                                    </div>
                                ), { duration: 5000, position: 'top-center' });
                            }}
                            className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
                        >
                            <i className="fa-solid fa-rotate-left"></i> 重新選擇專案
                        </button>
                    </div>

                    <RichProfileCard profile={{
                        ...richProfile,
                        // Overwrite with current profile state to reflect manual edits
                        companyName: profile.name || richProfile.companyName,
                        sasbSector: profile.sasbSector || richProfile.sasbSector,
                        sasbIndustry: profile.sasbIndustry || richProfile.sasbIndustry,
                        revenueRange: profile.revenue || richProfile.revenueRange,
                        businessDescription: profile.description || richProfile.businessDescription,
                    }} />

                    {/* Additional TCFD Fields that might not be in Rich Profile */}
                    <AdaptiveCard>
                        <H2 className="mb-4 text-lg">補充營運資訊 (TCFD 專用)</H2>
                        <div className="space-y-6">
                            <div>
                                <Label className="mb-3 block">主要營運地區 <span className="text-red-500">*</span></Label>
                                <div className="flex flex-wrap gap-3">
                                    {['台灣', '中國', '東南亞', '北美', '歐洲'].map((region) => (
                                        <label key={region} className="inline-flex items-center group cursor-pointer">
                                            <div className={`
                                                px-4 py-2 rounded-full border text-sm transition-all
                                                ${profile.regions?.includes(region)
                                                    ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium shadow-sm'
                                                    : 'bg-white border-gray-200 text-gray-600 group-hover:border-gray-300 group-hover:bg-gray-50'
                                                }
                                            `}>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={profile.regions?.includes(region)}
                                                    onChange={(e) => {
                                                        const current = profile.regions || [];
                                                        const next = e.target.checked
                                                            ? [...current, region]
                                                            : current.filter((r: string) => r !== region);
                                                        handleChange('regions', next);
                                                    }}
                                                />
                                                {region}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <Label className="mb-3 block">價值鏈涵蓋範圍 <span className="text-red-500">*</span></Label>
                                <div className="flex flex-wrap gap-3">
                                    {['上游 (Upstream)', '營運 (Operations)', '下游 (Downstream)'].map((vc) => (
                                        <label key={vc} className="inline-flex items-center group cursor-pointer">
                                            <div className={`
                                                px-4 py-2 rounded-full border text-sm transition-all
                                                ${profile.valueChain?.includes(vc)
                                                    ? 'bg-purple-50 border-purple-500 text-purple-700 font-medium shadow-sm'
                                                    : 'bg-white border-gray-200 text-gray-600 group-hover:border-gray-300 group-hover:bg-gray-50'
                                                }
                                            `}>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={profile.valueChain?.includes(vc)}
                                                    onChange={(e) => {
                                                        const current = profile.valueChain || [];
                                                        const next = e.target.checked
                                                            ? [...current, vc]
                                                            : current.filter((v: string) => v !== vc);
                                                        handleChange('valueChain', next);
                                                    }}
                                                />
                                                {vc}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AdaptiveCard>

                    {/* AI Analysis Section */}
                    {renderAIAnalysisSection()}
                </div>
            </StepWrapper>
        );
    }

    // Render Manual Mode (Original Form)
    return (
        <StepWrapper
            title="公司背景資料"
            description="請填寫公司基本資料，這將幫助我們為您客製化氣候風險分析。"
        >
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setMode('selection')}
                            className="text-sm text-gray-600 hover:text-gray-800"
                            leftIcon={<i className="fa-solid fa-arrow-left"></i>}
                        >
                            返回選擇模式
                        </Button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                toast((t) => (
                                    <div className="flex flex-col gap-3 min-w-[250px]">
                                        <div className="font-medium text-gray-800">
                                            確定要重新開始嗎？
                                            <div className="text-xs text-gray-500 mt-1 font-normal">這將清空所有已填寫的資料，無法復原。</div>
                                        </div>
                                        <div className="flex gap-2 justify-end pt-2 border-t border-gray-100">
                                            <button
                                                onClick={() => toast.dismiss(t.id)}
                                                className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                                            >
                                                取消
                                            </button>
                                            <button
                                                onClick={() => {
                                                    toast.dismiss(t.id);
                                                    updateData('profile', {
                                                        regions: [],
                                                        valueChain: [],
                                                        uploadedFiles: [],
                                                        riskAnalysis: '' // Clear analysis
                                                    });
                                                    updateData('masterList', []); // Clear Step 2 data
                                                    setMode('selection');
                                                    toast.success('已重置所有資料');
                                                }}
                                                className="px-3 py-1.5 text-sm text-white bg-red-600 hover:bg-red-700 rounded-md shadow-sm transition-colors"
                                            >
                                                確定重置
                                            </button>
                                        </div>
                                    </div>
                                ), { duration: 5000, position: 'top-center' });
                            }}
                            className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1 ml-4 transition-colors"
                        >
                            <i className="fa-solid fa-rotate-left"></i> 重新開始
                        </button>
                    </div >
                    {richProfile && (
                        <button
                            onClick={() => setMode('confirm')}
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            切換回摘要檢視
                        </button>
                    )}
                </div >

                <AdaptiveCard>
                    <H2 className="mb-6 text-xl">基本資料</H2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="公司名稱"
                            value={profile.name || ''}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="輸入公司名稱"
                        />

                        <div>
                            <div className="flex items-center mb-1">
                                <Label className="block">SASB 產業部門 <span className="text-red-500 text-xs">(必填)</span></Label>
                                <ContextualHelpButton
                                    step={1}
                                    field="SASB 產業部門"
                                    value={profile.sasbSector}
                                />
                            </div>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-[42px]"
                                value={profile.sasbSector || ''}
                                onChange={(e) => {
                                    const newSector = e.target.value;
                                    updateData('profile', {
                                        ...profile,
                                        sasbSector: newSector,
                                        sasbIndustry: '' // Reset industry when sector changes
                                    });
                                }}
                            >
                                <option value="">選擇部門...</option>
                                {Object.keys(IFRS_SASB_INDUSTRIES).map((sector) => (
                                    <option key={sector} value={sector}>
                                        {sector}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Industry Subcategory */}
                        {profile.sasbSector && (
                            <div className="animate-fade-in">
                                <Label className="mb-1 block">細項產業 <span className="text-red-500 text-xs">(必填)</span></Label>
                                <select
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-[42px]"
                                    value={profile.sasbIndustry || ''}
                                    onChange={(e) => updateData('profile', { ...profile, sasbIndustry: e.target.value })}
                                >
                                    <option value="">選擇產業...</option>
                                    {(IFRS_SASB_INDUSTRIES as any)[profile.sasbSector]?.map((industry: string) => (
                                        <option key={industry} value={industry}>
                                            {industry}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div>
                            <Label className="mb-1 block">營收規模</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-[42px]"
                                value={profile.revenue || ''}
                                onChange={(e) => handleChange('revenue', e.target.value)}
                            >
                                <option value="">選擇營收規模...</option>
                                <option value="< 10億">10億以下</option>
                                <option value="10-50億">10-50億</option>
                                <option value="50-100億">50-100億</option>
                                <option value="> 100億">100億以上</option>
                            </select>
                        </div>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <H2 className="mb-6 text-xl">營運邊界與價值鏈</H2>
                    <div className="space-y-6">
                        <div>
                            <Label className="mb-3 block">主要營運地區</Label>
                            <div className="flex flex-wrap gap-3">
                                {['台灣', '中國', '東南亞', '北美', '歐洲'].map((region) => (
                                    <label key={region} className="inline-flex items-center group cursor-pointer">
                                        <div className={`
                                            px-4 py-2 rounded-full border text-sm transition-all
                                            ${profile.regions?.includes(region)
                                                ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium shadow-sm'
                                                : 'bg-white border-gray-200 text-gray-600 group-hover:border-gray-300 group-hover:bg-gray-50'
                                            }
                                        `}>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={profile.regions?.includes(region)}
                                                onChange={(e) => {
                                                    const current = profile.regions || [];
                                                    const next = e.target.checked
                                                        ? [...current, region]
                                                        : current.filter((r: string) => r !== region);
                                                    handleChange('regions', next);
                                                }}
                                            />
                                            {region}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <Label className="mb-3 block">價值鏈涵蓋範圍</Label>
                            <div className="flex flex-wrap gap-3">
                                {['上游 (Upstream)', '營運 (Operations)', '下游 (Downstream)'].map((vc) => (
                                    <label key={vc} className="inline-flex items-center group cursor-pointer">
                                        <div className={`
                                            px-4 py-2 rounded-full border text-sm transition-all
                                            ${profile.valueChain?.includes(vc)
                                                ? 'bg-purple-50 border-purple-500 text-purple-700 font-medium shadow-sm'
                                                : 'bg-white border-gray-200 text-gray-600 group-hover:border-gray-300 group-hover:bg-gray-50'
                                            }
                                            `}>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={profile.valueChain?.includes(vc)}
                                                onChange={(e) => {
                                                    const current = profile.valueChain || [];
                                                    const next = e.target.checked
                                                        ? [...current, vc]
                                                        : current.filter((v: string) => v !== vc);
                                                    handleChange('valueChain', next);
                                                }}
                                            />
                                            {vc}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <H2 className="mb-6 text-xl">公司簡介與文件上傳</H2>
                    <div className="space-y-6">
                        <div>
                            <div className="flex items-center mb-2">
                                <Label className="block">公司簡介</Label>
                                <ContextualHelpButton
                                    step={1}
                                    field="公司簡介"
                                    value={profile.description}
                                    label="如何撰寫好的公司簡介？"
                                />
                            </div>
                            <textarea
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm transition-shadow"
                                rows={4}
                                placeholder="請簡述公司主要產品、服務與關鍵技術..."
                                value={profile.description || ''}
                                onChange={(e) => handleChange('description', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label className="mb-2 block">公司網站 (Website URL)</Label>
                            <Input
                                type="text"
                                placeholder="https://www.example.com"
                                value={profile.website || ''}
                                onChange={(e) => handleChange('website', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label className="mb-2 block">上傳公司文件 (PDF, 如 Company Profile, 永續報告書)</Label>
                            <div className="flex items-center gap-2">
                                <label className="block w-full cursor-pointer group">
                                    <div className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50/30 transition-all">
                                        <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-400 mb-2 group-hover:text-blue-500 transition-colors"></i>
                                        <div className="text-sm text-gray-600 font-medium">點擊上傳 PDF 文件</div>
                                        <div className="text-xs text-gray-400 mt-1">支援 Company Profile, 永續報告書等</div>
                                        <input
                                            type="file"
                                            accept="application/pdf"
                                            onChange={handleFileUpload}
                                            className="hidden"
                                        />
                                    </div>
                                </label>
                            </div>
                            {profile.uploadedFiles && profile.uploadedFiles.length > 0 && (
                                <div className="mt-3 space-y-2">
                                    {profile.uploadedFiles.map((f: any, i: number) => (
                                        <div key={i} className="flex justify-between items-center text-sm bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <i className="fa-regular fa-file-pdf text-red-500 text-lg"></i>
                                                <span className="truncate max-w-[200px] font-medium text-gray-700">{f.name}</span>
                                            </div>
                                            <button onClick={() => removeFile(i)} className="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-all">
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </AdaptiveCard>

                {/* AI Analysis Section */}
                {renderAIAnalysisSection()}
            </div >
        </StepWrapper >
    );

    // Helper to render the shared AI Analysis section
    function renderAIAnalysisSection() {
        return (
            <>
                <AdaptiveCard className="bg-blue-50/50 border-blue-200">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <H3 className="text-blue-900 flex items-center mb-1">
                                <i className="fa-solid fa-robot mr-2 text-blue-600"></i>
                                AI 風險源分析結果
                            </H3>
                            <Text className="text-sm text-blue-700">
                                您可以修改以下分析內容，這將直接影響下一步生成的風險情境。
                            </Text>
                        </div>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={handleAnalyzeRiskSources}
                            disabled={!canAnalyze || isAnalyzing}
                            isLoading={isAnalyzing}
                            leftIcon={!isAnalyzing && <i className="fa-solid fa-wand-magic-sparkles"></i>}
                            className="shrink-0 bg-white hover:bg-blue-50 text-blue-600 border-blue-200"
                        >
                            生成產業分析結果
                        </Button>
                    </div>

                    <textarea
                        value={profile.riskAnalysis || ''}
                        onChange={(e) => handleChange('riskAnalysis', e.target.value)}
                        className="w-full p-4 border border-blue-200 rounded-lg h-64 font-mono text-sm focus:border-blue-500 focus:ring-blue-500 bg-white/80"
                        placeholder="請點擊右上方按鈕生成產業分析結果..."
                    />
                </AdaptiveCard>

                <div className="pt-6 border-t border-gray-200 flex justify-end">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={handleGenerateRiskLibrary}
                        disabled={!profile.riskAnalysis || isGenerating}
                        className="w-full md:w-auto min-w-[200px] bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20 border-transparent"
                        rightIcon={<i className="fa-solid fa-arrow-right"></i>}
                    >
                        下一步
                    </Button>
                </div>
            </>
        );
    }
};
