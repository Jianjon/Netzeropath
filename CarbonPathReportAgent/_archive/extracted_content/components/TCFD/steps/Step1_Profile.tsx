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
import { ContextualHelpButton } from '../ContextualHelpButton';
import * as pdfjsLib from 'pdfjs-dist';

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

export const Step1_Profile: React.FC = () => {
    const { data, updateData, agentService, setCurrentStep } = useTCFDWizard();
    const { profile, masterList } = data;
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [dataSource, setDataSource] = useState<'project' | 'manual'>('manual');

    // Get active profile from ProfileManager
    const activeProfile = EnhancedCompanyProfileService.getActiveProfile();

    const handleChange = (field: string, value: any) => {
        updateData('profile', { ...profile, [field]: value });
    };

    // Import data from active project
    const handleImportFromProject = () => {
        if (!activeProfile) {
            alert('請先在專案管理中建立並選擇一個專案');
            return;
        }

        const importedData = {
            companyName: activeProfile.companyName,
            sasbSector: activeProfile.sasbSector,
            sasbIndustry: activeProfile.sasbIndustry,
            revenue: activeProfile.revenueRange,
            // Note: EnhancedCompanyProfile may not have these fields, use empty arrays as fallback
            regions: [],
            valueChain: [],
            description: activeProfile.businessDescription || '',
            // These fields may not exist in EnhancedCompanyProfile
            // website: activeProfile.website,
            // governance: activeProfile.governance
        };

        updateData('profile', { ...profile, ...importedData });
        setDataSource('project');
        alert('已成功從專案背景導入資料！');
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
        try {
            const result = await agentService.consultantAgent.analyzeRiskSources(profile);
            handleChange('riskAnalysis', result);
        } catch (e) {
            console.error('Risk analysis failed:', e);
            alert('分析失敗，請稍後再試');
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Handle generate risk library
    const handleGenerateRiskLibrary = async () => {
        if (!agentService || !profile.riskAnalysis) return;

        // Check if masterList already exists (user navigated back)
        const hasExistingData = Object.values(masterList.transitionRisks).some(arr => arr.length > 0) ||
            Object.values(masterList.physicalRisks).some(arr => arr.length > 0) ||
            Object.values(masterList.opportunities).some(arr => arr.length > 0);

        if (hasExistingData) {
            setCurrentStep(2);
            return;
        }

        setIsGenerating(true);
        try {
            const contextText = profile.riskAnalysis || profile.description || '';
            const result = await agentService.riskManagementAgent.identifyClimateRisks(
                profile,
                contextText
            );

            // Set masterList and userSelection
            updateData('masterList', result.data);
            updateData('userSelection', result.data);
            setCurrentStep(2);
        } catch (e) {
            console.error('Risk library generation failed:', e);
            alert('生成失敗，請稍後再試');
        } finally {
            setIsGenerating(false);
        }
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

    return (
        <StepWrapper
            title="公司基本資料與營運概況"
            description="請填寫公司的基本資料、產業分類與營運範圍，這將作為 AI 分析氣候風險的基礎。"
        >
            <div className="space-y-6">
                {/* Data Source Selection */}
                <AdaptiveCard className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border-blue-100">
                    <H3 className="text-blue-900 mb-4 flex items-center">
                        <i className="fa-solid fa-database mr-2 text-blue-600"></i>
                        資料來源選擇
                    </H3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Option 1: Import from Project */}
                        <button
                            onClick={handleImportFromProject}
                            disabled={!activeProfile}
                            className={`p-5 rounded-xl border transition-all text-left relative overflow-hidden group ${dataSource === 'project'
                                ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-200 shadow-sm'
                                : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                                } ${!activeProfile ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                            <div className="relative z-10">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${dataSource === 'project' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                                    <i className="fa-solid fa-diagram-project text-xl"></i>
                                </div>
                                <div className="font-bold text-gray-900 mb-1">從專案背景帶入</div>
                                <div className="text-sm text-gray-500">
                                    {activeProfile
                                        ? `使用：${activeProfile.companyName}`
                                        : '（請先在專案管理中建立專案）'
                                    }
                                </div>
                            </div>
                        </button>

                        {/* Option 2: Manual Input */}
                        <button
                            onClick={() => setDataSource('manual')}
                            className={`p-5 rounded-xl border transition-all text-left relative overflow-hidden group ${dataSource === 'manual'
                                ? 'border-green-500 bg-green-50 ring-1 ring-green-200 shadow-sm'
                                : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md'
                                } cursor-pointer`}
                        >
                            <div className="relative z-10">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${dataSource === 'manual' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500 group-hover:bg-green-50 group-hover:text-green-600'}`}>
                                    <i className="fa-solid fa-keyboard text-xl"></i>
                                </div>
                                <div className="font-bold text-gray-900 mb-1">手動選擇背景</div>
                                <div className="text-sm text-gray-500">
                                    從頭開始填寫公司資料
                                </div>
                            </div>
                        </button>
                    </div>
                </AdaptiveCard>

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

                        {/* Industry Subcategory (only show when sector is selected) */}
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
                        import {ContextualHelpButton} from '../ContextualHelpButton';

                        // ... (existing imports)

                        // ... (inside Step1_Profile)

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

                <AdaptiveCard>
                    <H2 className="mb-6 text-xl">治理架構 (選填)</H2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Board Oversight */}
                        <div>
                            <Label className="mb-1 block">董事會監督</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-[42px]"
                                value={GOVERNANCE_OPTIONS.boardOversight.includes(profile.governance?.boardOversight || '') ? profile.governance?.boardOversight : (profile.governance?.boardOversight ? 'other' : '')}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    const currentGov = profile.governance || {};
                                    handleChange('governance', { ...currentGov, boardOversight: val });
                                }}
                            >
                                <option value="">請選擇...</option>
                                {GOVERNANCE_OPTIONS.boardOversight.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                                <option value="other">其他 (請自行輸入)</option>
                            </select>
                            {(profile.governance?.boardOversight === 'other' || (profile.governance?.boardOversight && !GOVERNANCE_OPTIONS.boardOversight.includes(profile.governance.boardOversight))) && (
                                <Input
                                    className="mt-2"
                                    placeholder="請輸入委員會名稱"
                                    value={profile.governance?.boardOversight === 'other' ? '' : profile.governance?.boardOversight}
                                    onChange={(e) => {
                                        const currentGov = profile.governance || {};
                                        handleChange('governance', { ...currentGov, boardOversight: e.target.value });
                                    }}
                                />
                            )}
                        </div>

                        {/* Management Role */}
                        <div>
                            <Label className="mb-1 block">管理階層角色</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-[42px]"
                                value={GOVERNANCE_OPTIONS.managementRole.includes(profile.governance?.managementRole || '') ? profile.governance?.managementRole : (profile.governance?.managementRole ? 'other' : '')}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    const currentGov = profile.governance || {};
                                    handleChange('governance', { ...currentGov, managementRole: val });
                                }}
                            >
                                <option value="">請選擇...</option>
                                {GOVERNANCE_OPTIONS.managementRole.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                                <option value="other">其他 (請自行輸入)</option>
                            </select>
                            {(profile.governance?.managementRole === 'other' || (profile.governance?.managementRole && !GOVERNANCE_OPTIONS.managementRole.includes(profile.governance.managementRole))) && (
                                <Input
                                    className="mt-2"
                                    placeholder="請輸入職稱或部門"
                                    value={profile.governance?.managementRole === 'other' ? '' : profile.governance?.managementRole}
                                    onChange={(e) => {
                                        const currentGov = profile.governance || {};
                                        handleChange('governance', { ...currentGov, managementRole: e.target.value });
                                    }}
                                />
                            )}
                        </div>

                        {/* Reporting Frequency */}
                        <div>
                            <Label className="mb-1 block">報告頻率</Label>
                            <select
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-[42px]"
                                value={profile.governance?.reportingFrequency || ''}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    const currentGov = profile.governance || {};
                                    handleChange('governance', { ...currentGov, reportingFrequency: val });
                                }}
                            >
                                <option value="">請選擇...</option>
                                {GOVERNANCE_OPTIONS.reportingFrequency.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                        </div>
                    </div>
                </AdaptiveCard>

                {/* AI Analysis Result Display */}
                {profile.riskAnalysis && (
                    <AdaptiveCard className="bg-blue-50/50 border-blue-200">
                        <H3 className="text-blue-900 mb-2 flex items-center">
                            <i className="fa-solid fa-robot mr-2 text-blue-600"></i>
                            AI 風險源分析結果
                        </H3>
                        <Text className="text-sm text-blue-700 mb-4">
                            您可以修改以下分析內容，這將直接影響下一步生成的風險情境。
                        </Text>
                        <textarea
                            value={profile.riskAnalysis}
                            onChange={(e) => handleChange('riskAnalysis', e.target.value)}
                            className="w-full p-4 border border-blue-200 rounded-lg h-64 font-mono text-sm focus:border-blue-500 focus:ring-blue-500 bg-white/80"
                            placeholder="AI 分析結果將顯示在這裡..."
                        />
                    </AdaptiveCard>
                )}

                {/* Action Buttons */}
                <div className="pt-6 border-t border-gray-200 flex gap-4">
                    {!profile.riskAnalysis ? (
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={handleAnalyzeRiskSources}
                            disabled={!canAnalyze || isAnalyzing}
                            isLoading={isAnalyzing}
                            leftIcon={!isAnalyzing && <i className="fa-solid fa-magnifying-glass-chart"></i>}
                            className="w-full shadow-lg shadow-primary-500/20"
                        >
                            {isAnalyzing ? 'AI 正在分析風險源...' : '開始 AI 風險源分析'}
                        </Button>
                    ) : (
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={handleGenerateRiskLibrary}
                            disabled={isGenerating}
                            isLoading={isGenerating}
                            leftIcon={!isGenerating && <i className="fa-solid fa-wand-magic-sparkles"></i>}
                            className="w-full bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20 border-transparent"
                        >
                            {isGenerating ? 'AI 正在生成情境庫...' : '確認分析並生成風險情境庫'}
                        </Button>
                    )}
                </div>
            </div>
        </StepWrapper>
    );
};
