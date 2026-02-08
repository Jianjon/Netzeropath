import React, { useState } from 'react';
import { Scope3Standard } from './types';
import { IndustrySetting } from './steps/IndustrySetting';
import { CategorySelection } from './steps/CategorySelection';
import { SignificanceAssessment } from './steps/SignificanceAssessment';
import { DataCollection } from './steps/DataCollection';
import { DataImport } from './steps/DataImport';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';
import { Scope3ReportGenerator } from '../../../services/Scope3ReportGenerator';
import { Scope3Provider, useScope3 } from './Scope3Context';
import { FileText, Factory, CheckCircle, BarChart3, PieChart, Import } from 'lucide-react';

interface Props {
    standard: Scope3Standard;
    onBack?: () => void;
    projectId?: string;
}

const Scope3Wizard: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
    const {
        standard,
        industryKey, sasbIndustry, setIndustry,
        categories, updateCategories,
        entries, updateEntries,
        projectId,
        totalEmissions,
        relevantCategoriesCount
    } = useScope3();

    const [step, setStep] = useState(1);
    const [reportMarkdown, setReportMarkdown] = useState<string>('');

    // Step Logic
    // Step 1: Data Import (From S1&S2) - NEW!
    // Step 2: Industry Setting
    // Step 3: Category Identification
    // Step 4: [ISO] Significance OR [GHG] Data
    // Step 5: [ISO] Data OR [GHG] Report
    // Step 6: [ISO] Report

    const totalSteps = standard === 'ISO' ? 6 : 5;

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const handleGenerateReport = async () => {
        const markdown = await Scope3ReportGenerator.generateReport(projectId, standard, categories, entries);
        setReportMarkdown(markdown);
        nextStep();
    };

    const renderStep = () => {
        // Step 1: Data Import (New)
        if (step === 1) {
            return (
                <DataImport
                    onNext={nextStep}
                    onBack={onBack}
                    onImportComplete={(data) => {
                        console.log('Imported S1/S2 Data:', data);
                        // Future: Auto-set industry or pre-fill categories here
                    }}
                />
            );
        }

        // Step 2: Industry Setting
        if (step === 2) {
            return (
                <IndustrySetting
                    industry={industryKey}
                    onUpdate={setIndustry}
                    onNext={nextStep}
                    standard={standard}
                />
            );
        }

        // Step 3: Category Identification
        if (step === 3) {
            return (
                <CategorySelection
                    standard={standard}
                    categories={categories}
                    onUpdate={updateCategories}
                    onNext={nextStep}
                />
            );
        }

        // Step 4
        if (step === 4) {
            if (standard === 'ISO') {
                return (
                    <SignificanceAssessment
                        categories={categories}
                        onUpdate={updateCategories}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                );
            }
            // GHG Step 4 -> Data
            return (
                <DataCollection
                    standard={standard}
                    categories={categories}
                    entries={entries}
                    onUpdateEntries={updateEntries}
                    onNext={handleGenerateReport}
                    onBack={prevStep}
                />
            );
        }

        // Step 5
        if (step === 5) {
            if (standard === 'ISO') {
                return (
                    <DataCollection
                        standard={standard}
                        categories={categories}
                        entries={entries}
                        onUpdateEntries={updateEntries}
                        onNext={handleGenerateReport}
                        onBack={prevStep}
                    />
                );
            }
            // GHG Step 5 -> Report
            return renderReportPreview();
        }

        // Step 6 (ISO Report)
        if (step === 6 && standard === 'ISO') {
            return renderReportPreview();
        }

        return null;
    };

    const renderReportPreview = () => (
        <div className="bg-white p-8 rounded-xl shadow-sm animate-fade-in">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                報告預覽 (Report Preview)
            </h2>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 font-mono text-sm whitespace-pre-wrap h-96 overflow-y-auto mb-6">
                {reportMarkdown}
            </div>
            <div className="flex justify-between">
                <button onClick={prevStep} className="text-gray-600 hover:text-gray-900 px-4 py-2">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    返回修改
                </button>
                <div className="flex gap-4">
                    <button
                        onClick={() => {
                            const blob = new Blob([reportMarkdown], { type: 'text/markdown' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `Scope3_Report_${standard}_${new Date().toISOString().split('T')[0]}.md`;
                            a.click();
                        }}
                        className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
                    >
                        <i className="fa-solid fa-download mr-2"></i>
                        下載 Markdown
                    </button>
                    <button
                        onClick={() => {
                            alert('盤查完成！數據已儲存。');
                            onBack?.();
                        }}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 shadow-sm"
                    >
                        完成並儲存
                        <i className="fa-solid fa-check ml-2"></i>
                    </button>
                </div>
            </div>
        </div>
    );

    // Prepare context data for AI Helper
    const contextData = {
        standard,
        step,
        industry: sasbIndustry || industryKey,
        categoriesCount: categories.length,
        entriesCount: entries.length,
        totalEmissions,
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_3"
            moduleName={`範疇三盤查 (${standard === 'GHG' ? 'GHG Protocol' : 'ISO 14064-1'})`}
            initialData={contextData}
        >
            <div className="min-h-screen bg-gray-50 p-8 pb-32">
                <div className="max-w-6xl mx-auto">
                    {/* Header with Dashboard Stats */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                                <i className="fa-solid fa-arrow-left text-gray-600"></i>
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    範疇三盤查 ({standard === 'GHG' ? 'GHG Protocol' : 'ISO 14064-1'})
                                </h1>
                                <div className="flex items-center mt-1">
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded mr-2 font-bold">
                                        {sasbIndustry || industryKey || '尚未設定'}
                                    </span>
                                    <p className="text-gray-500 text-sm">Step {step} of {totalSteps}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="bg-white px-5 py-2 rounded-xl border border-gray-200 shadow-sm flex items-center">
                                <div className="p-2 bg-blue-50 rounded-lg mr-3">
                                    <PieChart className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <span className="text-xs text-gray-500 block">納入類別</span>
                                    <span className="text-lg font-bold text-gray-900">{relevantCategoriesCount}</span>
                                </div>
                            </div>
                            <div className="bg-white px-5 py-2 rounded-xl border border-gray-200 shadow-sm flex items-center">
                                <div className="p-2 bg-green-50 rounded-lg mr-3">
                                    <BarChart3 className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <span className="text-xs text-gray-500 block">總排放量</span>
                                    <span className="text-lg font-bold text-green-700">
                                        {(totalEmissions / 1000).toFixed(2)} <span className="text-xs text-gray-400 font-normal">tCO2e</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PDCA Progress Bar */}
                    <div className="mb-10">
                        {/* PDCA Labels */}
                        <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 px-1">
                            {/* Plan Phase */}
                            <div className="flex flex-col items-center">
                                <span className={step >= 1 ? 'text-blue-600' : ''}>PLAN (規劃)</span>
                                <div className="flex gap-4 mt-1 font-normal text-[10px]">
                                    <span className={step >= 1 ? 'text-blue-500' : ''}>1. 數據導入</span>
                                    <span className={step >= 2 ? 'text-blue-500' : ''}>2. 產業設定</span>
                                    <span className={step >= 3 ? 'text-blue-500' : ''}>3. 類別鑑別</span>
                                </div>
                            </div>

                            {/* Check Phase (ISO Only: Significance) */}
                            {standard === 'ISO' && (
                                <div className="flex flex-col items-center">
                                    <span className={step >= 4 ? 'text-blue-600' : ''}>CHECK (評估)</span>
                                    <span className={`mt-1 font-normal text-[10px] ${step >= 4 ? 'text-blue-500' : ''}`}>4. 重大性評估</span>
                                </div>
                            )}

                            {/* Do Phase */}
                            <div className="flex flex-col items-center">
                                <span className={step >= (standard === 'ISO' ? 5 : 4) ? 'text-blue-600' : ''}>DO (執行)</span>
                                <span className={`mt-1 font-normal text-[10px] ${step >= (standard === 'ISO' ? 5 : 4) ? 'text-blue-500' : ''}`}>{standard === 'ISO' ? '5.' : '4.'} 數據收集</span>
                            </div>

                            {/* Act Phase */}
                            <div className="flex flex-col items-center">
                                <span className={step >= (standard === 'ISO' ? 6 : 5) ? 'text-blue-600' : ''}>ACT (改善)</span>
                                <span className={`mt-1 font-normal text-[10px] ${step >= (standard === 'ISO' ? 6 : 5) ? 'text-blue-500' : ''}`}>{standard === 'ISO' ? '6.' : '5.'} 報告生成</span>
                            </div>
                        </div>

                        {/* Progress Line */}
                        <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden shadow-inner mt-2">
                            <div
                                className="h-full bg-blue-600 transition-all duration-700 ease-in-out relative"
                                style={{ width: `${(step / totalSteps) * 100}%` }}
                            >
                                <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-white/30 to-transparent"></div>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="transition-all duration-300">
                        {renderStep()}
                    </div>
                </div>
            </div>
        </BaseModuleWrapper>
    );
};

export const Scope3Orchestrator: React.FC<Props> = (props) => {
    return (
        <Scope3Provider standard={props.standard} projectId={props.projectId}>
            <Scope3Wizard onBack={props.onBack} />
        </Scope3Provider>
    );
};
