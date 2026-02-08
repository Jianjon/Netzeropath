import React, { useState } from 'react';
import { useTCFD } from '../../../contexts/TCFDContext';
import { SmartTextInput, SmartTextArea } from '../../shared';
import tcfdService from '../../../services/TCFDService';

export const ProjectOnboardingStep: React.FC = () => {
    const { projectContext, updateProjectContext } = useTCFD();

    const [formData, setFormData] = useState({
        companyName: projectContext?.companyProfile.name || '',
        industry: projectContext?.companyProfile.industry || '',
        region: projectContext?.companyProfile.region || '',
        revenueScale: projectContext?.companyProfile.revenueScale || '',
        description: projectContext?.companyProfile.description || '',
    });

    const handleChange = (field: string, value: string) => {
        const newFormData = { ...formData, [field]: value };
        setFormData(newFormData);

        // Update context locally
        updateProjectContext({
            companyProfile: {
                name: newFormData.companyName,
                industry: newFormData.industry,
                region: newFormData.region,
                revenueScale: newFormData.revenueScale,
                description: newFormData.description,
            },
        });
    };

    // Create project when user enters enough info (or on next step, but let's do it here for simplicity)
    // Actually, TCFDWizard handles "Next", but we need to ensure project exists.
    // Let's add an effect or a button to "Create Project" if it doesn't exist.
    // For better UX, we'll just auto-create/update on blur or debounce, but for now let's rely on Wizard's "Next" 
    // calling manualSave which should create it.
    // Wait, manualSave in Context just logs. We need to implement it there or here.

    // Let's update TCFDContext's manualSave to actually call createProject/updateProject.
    // But first, let's make sure we have a projectId.
    // If no projectId, we need to create one.

    const handleCreateProject = async () => {
        if (projectContext?.projectId) return;

        try {
            const newProject = await tcfdService.createProject({
                companyProfile: {
                    name: formData.companyName,
                    industry: formData.industry,
                    region: formData.region,
                    revenueScale: formData.revenueScale,
                    description: formData.description,
                }
            });
            updateProjectContext(newProject);
        } catch (error) {
            console.error('Failed to create project:', error);
        }
    };

    return (
        <div className="project-onboarding-step space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">專案導入</h2>
                <p className="text-gray-600">
                    請提供貴公司的基本資訊，這些資料將作為後續 TCFD 分析的基礎。
                </p>
            </div>

            {/* Company Profile Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">企業基本資料</h3>

                <SmartTextInput
                    label="公司名稱"
                    value={formData.companyName}
                    onChange={(value) => handleChange('companyName', value)}
                    placeholder="例如：台積電"
                    aiSuggestion="台積電"
                    required
                />

                <SmartTextInput
                    label="產業類別 (GICS)"
                    value={formData.industry}
                    onChange={(value) => handleChange('industry', value)}
                    placeholder="例如：半導體製造"
                    aiSuggestion="半導體製造"
                    autoComplete={[
                        '半導體製造',
                        '電子零組件',
                        '光電',
                        '金融服務',
                        '製造業',
                        '服務業',
                    ]}
                    required
                />

                <SmartTextInput
                    label="營運地區"
                    value={formData.region}
                    onChange={(value) => handleChange('region', value)}
                    placeholder="例如：台灣"
                    aiSuggestion="台灣"
                    autoComplete={['台灣', '中國', '美國', '日本', '韓國', '東南亞']}
                    required
                />

                <SmartTextInput
                    label="營收規模"
                    value={formData.revenueScale}
                    onChange={(value) => handleChange('revenueScale', value)}
                    placeholder="例如：> 100億 TWD"
                    aiSuggestion="> 100億 TWD"
                    autoComplete={[
                        '< 10億 TWD',
                        '10-50億 TWD',
                        '50-100億 TWD',
                        '> 100億 TWD',
                    ]}
                    required
                />

                <SmartTextArea
                    label="公司簡介"
                    value={formData.description}
                    onChange={(value) => handleChange('description', value)}
                    placeholder="簡述貴公司的核心業務與產品"
                    aiSuggestion="全球領先的半導體製造服務公司，專注於先進製程技術開發與量產。"
                    minRows={3}
                    maxRows={6}
                />
                <div className="flex justify-end">
                    {!projectContext?.projectId && (
                        <button
                            onClick={handleCreateProject}
                            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        >
                            建立專案
                        </button>
                    )}
                    {projectContext?.projectId && (
                        <span className="text-sm text-green-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                            專案已建立 (ID: {projectContext.projectId})
                        </span>
                    )}
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <div className="flex items-start gap-3">
                    <svg
                        className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">為什麼需要這些資訊？</p>
                        <p className="text-sm text-blue-700">
                            產業類別將影響 AI 識別的風險類型（例如半導體業面臨水資源風險），
                            營運地區則決定實體風險（例如台灣的颱風風險）。這些資訊幫助系統為您量身打造最相關的 TCFD 分析。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
