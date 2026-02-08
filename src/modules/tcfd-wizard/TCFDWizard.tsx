import React from 'react';
import { TCFDProvider, useTCFD } from './context/TCFDContext';
import { ModuleProvider, useModule } from '../../contexts/ModuleContext';
import { AIAssistantProvider } from '../../contexts/AIAssistantContext';
import { WizardProgressBar, WizardStep } from '../../components/shared/WizardProgressBar';
import { WizardNavigation } from '../../components/shared/WizardNavigation';

// Step Components
import Step0_ImportData from './steps/Step0_ImportData';
import Step1_Governance from './steps/Step1_Governance';
import Step2_RiskIdentify from './steps/Step2_RiskIdentify';
import Step3_Materiality from './steps/Step3_Materiality';
import Step4_Scenario from './steps/Step4_Scenario';
import Step5_Metrics from './steps/Step5_Metrics';
import Step6_RiskMgmt from './steps/Step6_RiskMgmt';
import Step7_Report from './steps/Step7_Report';

// Define wizard steps
const STEPS: WizardStep[] = [
    { id: 0, title: '專案導入' },
    { id: 1, title: '治理架構' },
    { id: 2, title: '風險識別' },
    { id: 3, title: '重大性評估' },
    { id: 4, title: '情境分析' },
    { id: 5, title: '指標與目標' },
    { id: 6, title: '風險管理' },
    { id: 7, title: '報告生成' },
];

// Step renderer
const StepRenderer: React.FC = () => {
    const { state } = useModule();

    switch (state.currentStep) {
        case 0: return <Step0_ImportData />;
        case 1: return <Step1_Governance />;
        case 2: return <Step2_RiskIdentify />;
        case 3: return <Step3_Materiality />;
        case 4: return <Step4_Scenario />;
        case 5: return <Step5_Metrics />;
        case 6: return <Step6_RiskMgmt />;
        case 7: return <Step7_Report />;
        default: return <div>步驟未定義</div>;
    }
};

// Wizard content with navigation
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

    const handleBack = () => {
        prevStep();
    };

    return (
        <div className="tcfd-wizard min-h-screen bg-slate-50">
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

// Main TCFDWizard component with providers
export const TCFDWizard: React.FC = () => {
    return (
        <ModuleProvider totalSteps={STEPS.length}>
            <TCFDProvider>
                <AIAssistantProvider>
                    <WizardContent />
                </AIAssistantProvider>
            </TCFDProvider>
        </ModuleProvider>
    );
};

export default TCFDWizard;
