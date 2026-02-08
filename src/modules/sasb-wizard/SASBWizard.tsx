import React from 'react';
import { SASBProvider } from './context/SASBContext';
import { ModuleProvider, useModule } from '../../contexts/ModuleContext';
import { AIAssistantProvider } from '../../contexts/AIAssistantContext';
import { WizardProgressBar, WizardStep } from '../../components/shared/WizardProgressBar';
import { WizardNavigation } from '../../components/shared/WizardNavigation';

// Steps
// Steps
import Step1_Industry from './steps/Step1_Industry';
import Step2_Topics from './steps/Step2_Topics';
import Step3_Benchmarking from './steps/Step3_Benchmarking';
import Step4_Metrics from './steps/Step4_Metrics';
import Step5_DataCollection from './steps/Step5_DataCollection';
import Step6_Report from './steps/Step6_Report';

// Previous "Priority" and "Activity" are merged or re-ordered?
// Plan: Industry -> Topics/Priority (Merged ideally, but keeping existing files for now) -> Benchmarking -> Metrics -> Data -> Report
// Let's assume Step 3 Priority is merged into Topic Refinement or we keep it. 
// Existing file Step3_Priority exists. Let's keep it as specific refinement.
import Step_Priority from './steps/Step3_Priority'; // Renaming import to avoid clash with Benchmarking if we want comparison
// Actually, let's slot Benchmarking AFTER Priority.
// 1. Industry
// 2. Topics
// 3. Priority (Materiality Assessment part 2)
// 4. Benchmarking (NEW)
// 5. Metrics
// 6. Data Collection (NEW)
// 7. Report
// "Activity Metrics" (Old Step 5) -> We should probably keep it, maybe as Step 5b? or merge into Metrics.
import Step_Activity from './steps/Step5_Activity'; // Old Step 5

const STEPS: WizardStep[] = [
    { id: 0, title: '產業確認' },
    { id: 1, title: '重大議題' },
    { id: 2, title: '優先級' },
    { id: 3, title: '同業對標' }, // NEW
    { id: 4, title: '揭露指標' },
    { id: 5, title: '活動指標' }, // Keeping existing
    { id: 6, title: '數據盤點' }, // NEW
    { id: 7, title: '報告生成' },
];

const StepRenderer: React.FC = () => {
    const { state } = useModule();
    switch (state.currentStep) {
        case 0: return <Step1_Industry />;
        case 1: return <Step2_Topics />;
        case 2: return <Step_Priority />;
        case 3: return <Step3_Benchmarking />;
        case 4: return <Step4_Metrics />;
        case 5: return <Step_Activity />;
        case 6: return <Step5_DataCollection />;
        case 7: return <Step6_Report />;
        default: return <div>步驟未定義</div>;
    }
};

const WizardContent: React.FC = () => {
    const { state, nextStep, prevStep, markAsSaving, updateLastSaved } = useModule();

    const handleSave = async () => {
        markAsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        updateLastSaved();
    };

    const handleNext = async () => {
        await handleSave();
        if (state.currentStep < STEPS.length - 1) {
            nextStep();
        }
    };

    return (
        <div className="sasb-wizard min-h-screen bg-slate-50">
            <div className="bg-white border-b border-slate-200 sticky top-16 z-20">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <WizardProgressBar steps={STEPS} currentStep={state.currentStep} />
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-8">
                <StepRenderer />
            </div>

            <WizardNavigation
                onBack={prevStep}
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

export const SASBWizard: React.FC = () => {
    return (
        <ModuleProvider totalSteps={STEPS.length}>
            <SASBProvider>
                <AIAssistantProvider>
                    <WizardContent />
                </AIAssistantProvider>
            </SASBProvider>
        </ModuleProvider>
    );
};

export default SASBWizard;
