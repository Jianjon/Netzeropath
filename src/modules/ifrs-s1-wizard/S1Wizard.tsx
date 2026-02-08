import React from 'react';
import { S1Provider } from './context/S1Context';
import { ModuleProvider, useModule } from '../../contexts/ModuleContext';
import { AIAssistantProvider } from '../../contexts/AIAssistantContext';
import { WizardProgressBar, WizardStep } from '../../components/shared/WizardProgressBar';
import { WizardNavigation } from '../../components/shared/WizardNavigation';

// Steps
import Step1_ImportProject from './steps/Step1_ImportProject';
import Step2_Governance from './steps/Step2_Governance';
import Step3_Risks from './steps/Step3_Risks';
import Step4_Materiality from './steps/Step4_Materiality';
import Step6_Metrics from './steps/Step6_Metrics';
import Step8_Report from './steps/Step8_Report';

// Mock placeholders
const MockStep = ({ title }: { title: string }) => <div className="p-8 text-center text-slate-500"><h3>{title} (待實作)</h3></div>;

const STEPS: WizardStep[] = [
    { id: 0, title: '專案導入' },
    { id: 1, title: '治理架構' },
    { id: 2, title: '風險識別' },
    { id: 3, title: '重大性評估' },
    { id: 4, title: '策略制定' },
    { id: 5, title: '指標目標' },
    { id: 6, title: '風險管理' },
    { id: 7, title: '報告生成' },
];

const StepRenderer: React.FC = () => {
    const { state } = useModule();
    switch (state.currentStep) {
        case 0: return <Step1_ImportProject />;
        case 1: return <Step2_Governance />;
        case 2: return <Step3_Risks />;
        case 3: return <Step4_Materiality />;
        case 4: return <MockStep title="Step 5: 策略制定" />;
        case 5: return <Step6_Metrics />;
        case 6: return <MockStep title="Step 7: 風險管理" />;
        case 7: return <Step8_Report />;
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
        <div className="s1-wizard min-h-screen bg-slate-50">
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

export const S1Wizard: React.FC = () => {
    return (
        <ModuleProvider totalSteps={STEPS.length}>
            <S1Provider>
                <AIAssistantProvider>
                    <WizardContent />
                </AIAssistantProvider>
            </S1Provider>
        </ModuleProvider>
    );
};

export default S1Wizard;
