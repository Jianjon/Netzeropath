import React from 'react';
import { ProfileProvider, useProfile } from './context/ProfileContext';
import { ModuleProvider, useModule } from '../../contexts/ModuleContext';
import { AIAssistantProvider } from '../../contexts/AIAssistantContext';
import { WizardProgressBar, WizardStep } from '../../components/shared/WizardProgressBar';
import { WizardNavigation } from '../../components/shared/WizardNavigation';

// Step Components
import Step0_BasicInfo from './steps/Step0_BasicInfo';
import Step1_SASBClass from './steps/Step1_SASBClass';
import Step2_Topics from './steps/Step2_Topics';
import Step3_DataSources from './steps/Step3_DataSources';
import Step4_Financials from './steps/Step4_Financials';
import Step4_OrgStructure from './steps/Step4_OrgStructure';
import Step5_ProfileDraft from './steps/Step5_ProfileDraft';
import Step6_Refinement from './steps/Step6_Refinement';
import Step7_Review from './steps/Step7_Review';

// Define wizard steps
const STEPS: WizardStep[] = [
    { id: 0, title: '公司識別與資料來源' },
    { id: 1, title: 'AI 產業分類分析' },
    { id: 2, title: '重大議題識別' },
    { id: 3, title: '財務數據' },
    { id: 4, title: '組織架構' },
    { id: 5, title: '公司輪廓初稿' },
    { id: 6, title: '輪廓精煉' },
    { id: 7, title: '審閱與確認' },
];

// Step renderer component
const StepRenderer: React.FC = () => {
    const { state } = useModule();

    switch (state.currentStep) {
        case 0: return <Step0_BasicInfo />;
        case 1: return <Step1_SASBClass />; // Re-using this component, will receive major refactor
        case 2: return <Step2_Topics />;
        case 3: return <Step4_Financials />;
        case 4: return <Step4_OrgStructure />;
        case 5: return <Step5_ProfileDraft />;
        case 6: return <Step6_Refinement />;
        case 7: return <Step7_Review />;
        default: return <div>步驟未定義</div>;
    }
};

// Wizard content with navigation
const WizardContent: React.FC = () => {
    const { state, nextStep, prevStep, markAsSaving, updateLastSaved } = useModule();
    const { data } = useProfile();

    const handleSave = async () => {
        markAsSaving(true);
        // TODO: Implement actual save logic
        await new Promise(resolve => setTimeout(resolve, 500));
        updateLastSaved();
    };

    const handleNext = async () => {
        await handleSave();
        if (state.currentStep < STEPS.length - 1) {
            nextStep();
        }
    };

    const handleBack = () => {
        prevStep();
    };

    return (
        <div className="profile-wizard min-h-screen bg-slate-50">
            {/* Progress Bar */}
            <div className="bg-white border-b border-slate-200 sticky top-16 z-20">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <WizardProgressBar
                        steps={STEPS}
                        currentStep={state.currentStep}
                    />
                </div>
            </div>

            {/* Step Content */}
            <div className="max-w-4xl mx-auto px-6 py-8">
                <StepRenderer />
            </div>

            {/* Navigation */}
            <WizardNavigation
                onBack={handleBack}
                onSaveDraft={handleSave}
                onNext={handleNext}
                canGoBack={state.currentStep > 0}
                canGoNext={true}
                isSaving={state.isSaving}
                showAutoSaveIndicator={!!state.lastSaved}
                isLastStep={state.currentStep === STEPS.length - 1}
            />
        </div>
    );
};

// Main ProfileWizard component with providers
export const ProfileWizard: React.FC = () => {
    return (
        <ModuleProvider totalSteps={STEPS.length}>
            <ProfileProvider>
                <AIAssistantProvider>
                    <WizardContent />
                </AIAssistantProvider>
            </ProfileProvider>
        </ModuleProvider>
    );
};

export default ProfileWizard;
