import React from 'react';
import { useTCFD } from '../../contexts/TCFDContext';
import { WizardNavigation, WizardNavigationSpacer } from '../shared';
import { AssistantPane } from '../editor/AssistantPane';

// Import step components (to be created)
import { ProjectOnboardingStep } from './steps/ProjectOnboardingStep';
import { GovernanceStep } from './steps/GovernanceStep';
import { RiskIdentificationStep } from './steps/RiskIdentificationStep';
import { MaterialityStep } from './steps/MaterialityStep';
import { ScenarioStep } from './steps/ScenarioStep';
import { MetricsStep } from './steps/MetricsStep';
import { RiskManagementStep } from './steps/RiskManagementStep';
import { ReportStep } from './steps/ReportStep';

const STEPS = [
    { id: 0, title: '專案導入', component: ProjectOnboardingStep },
    { id: 1, title: '治理架構', component: GovernanceStep },
    { id: 2, title: '風險識別', component: RiskIdentificationStep },
    { id: 3, title: '重大性評估', component: MaterialityStep },
    { id: 4, title: '情境分析', component: ScenarioStep },
    { id: 5, title: '指標與目標', component: MetricsStep },
    { id: 6, title: '風險管理', component: RiskManagementStep },
    { id: 7, title: '報告生成', component: ReportStep },
];

export const TCFDWizard: React.FC = () => {
    const {
        currentStep,
        prevStep,
        nextStep,
        manualSave,
        isSaving,
        lastSaved,
        projectContext,
    } = useTCFD();

    const CurrentStepComponent = STEPS[currentStep]?.component;

    const handleNext = async () => {
        // Validate current step before proceeding
        // Validation logic will be added in future iterations
        await manualSave();
        nextStep();
    };

    const handleBack = () => {
        prevStep();
    };

    const handleSaveDraft = async () => {
        await manualSave();
    };

    return (
        <div className="tcfd-wizard min-h-screen bg-gray-50">
            {/* Progress Bar */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-bold text-gray-900">TCFD 報告製作</h1>
                        <div className="text-sm text-gray-500">
                            步驟 {currentStep + 1} / {STEPS.length}
                        </div>
                    </div>

                    {/* Progress Steps */}
                    <div className="flex items-center">
                        {STEPS.map((step, index) => (
                            <React.Fragment key={step.id}>
                                <div className="flex flex-col items-center flex-1">
                                    <div
                                        className={`
                      w-8 h-8 rounded-full flex items-center justify-center
                      font-medium text-sm
                      ${index < currentStep
                                                ? 'bg-green-500 text-white'
                                                : index === currentStep
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-200 text-gray-500'
                                            }
                    `}
                                    >
                                        {index < currentStep ? (
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        ) : (
                                            index + 1
                                        )}
                                    </div>
                                    <div
                                        className={`
                      mt-2 text-xs text-center
                      ${index === currentStep ? 'text-blue-600 font-medium' : 'text-gray-500'}
                    `}
                                    >
                                        {step.title}
                                    </div>
                                </div>
                                {index < STEPS.length - 1 && (
                                    <div
                                        className={`
                      flex-1 h-0.5 mx-2 mb-6
                      ${index < currentStep ? 'bg-green-500' : 'bg-gray-200'}
                    `}
                                    />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-row max-w-7xl mx-auto px-6 py-8 gap-6">
                {/* Main Content */}
                <div className="flex-grow min-w-0">
                    {CurrentStepComponent ? (
                        <CurrentStepComponent />
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500">步驟組件尚未建立</p>
                        </div>
                    )}
                </div>

                {/* Right Sidebar: AI Assistant */}
                <div className="w-80 flex-shrink-0 hidden lg:block sticky top-24 h-[calc(100vh-8rem)]">
                    <AssistantPane
                        mode="tcfd"
                        tcfdContext={projectContext}
                        isCollapsed={false}
                        onToggleCollapse={() => { }}
                        // Pass empty/dummy props for required fields if needed, 
                        // though we made them optional or handled in component
                        formData={{}}
                        onFormChange={() => { }}
                        onGenerate={() => { }}
                        onGenerateChart={() => { }}
                        isLoading={false}
                        error={null}
                        form={null}
                    />
                </div>
            </div>

            {/* Navigation Spacer */}
            <WizardNavigationSpacer />

            {/* Fixed Bottom Navigation */}
            <WizardNavigation
                onBack={handleBack}
                onSaveDraft={handleSaveDraft}
                onNext={handleNext}
                canGoBack={currentStep > 0}
                canGoNext={currentStep < STEPS.length - 1}
                isSaving={isSaving}
                showAutoSaveIndicator={!!lastSaved}
            />
        </div>
    );
};
