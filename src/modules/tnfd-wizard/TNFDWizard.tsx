import React from 'react';
import { useModule } from '@/contexts/ModuleContext';
import { WizardProgressBar, WizardNavigation } from '@/components/shared';
// New TCFD-aligned Steps
import Step0_ImportData from './steps/Step0_ImportData';
import Step1_Governance from './steps/Step1_Governance';
import Step2_LocateEvaluate from './steps/Step2_LocateEvaluate';
import Step3_Assess from './steps/Step3_Assess';
import Step4_Scenario from './steps/Step4_Scenario';
import Step5_MetricsTargets from './steps/Step5_MetricsTargets';
import Step6_StrategyPrepare from './steps/Step6_StrategyPrepare';
import Step7_Report from './steps/Step7_Report';

const STEPS = [
    { id: 0, title: '專案導入', description: 'M0/M1 資料匯入' },
    { id: 1, title: '治理架構', description: 'Governance' },
    { id: 2, title: '定位與評價', description: 'Locate & Evaluate' },
    { id: 3, title: '重大性評估', description: 'Assess (Materiality)' },
    { id: 4, title: '情境分析', description: 'Scenario Analysis' },
    { id: 5, title: '指標與目標', description: 'Metrics & Targets' },
    { id: 6, title: '策略與準備', description: 'Strategy & Prepare' },
    { id: 7, title: '報告生成', description: 'Report' }
];

// Import TNFDProvider
import { TNFDProvider } from './context/TNFDContext';

export const TNFDWizard: React.FC = () => {
    // Wrap the inner component logic
    return (
        <TNFDProvider>
            <TNFDWizardContent />
        </TNFDProvider>
    );
};

const TNFDWizardContent: React.FC = () => {
    const { state, nextStep, prevStep, markAsSaving, updateLastSaved } = useModule();
    const currentStep = state.currentStep;

    const handleNext = () => {
        nextStep();
    };

    const handleBack = () => {
        prevStep();
    };

    const handleSave = () => {
        markAsSaving(true);
        // Simulate save delay
        setTimeout(() => {
            updateLastSaved();
            markAsSaving(false);
        }, 1000);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 0: return <Step0_ImportData />;
            case 1: return <Step1_Governance />;
            case 2: return <Step2_LocateEvaluate />;
            case 3: return <Step3_Assess />;
            case 4: return <Step4_Scenario />;
            case 5: return <Step5_MetricsTargets />;
            case 6: return <Step6_StrategyPrepare />;
            case 7: return <Step7_Report />;
            default: return <Step0_ImportData />;
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-8">
            <div className="mb-8">
                <WizardProgressBar
                    steps={STEPS}
                    currentStep={currentStep}
                />
            </div>

            <div className="bg-slate-50 min-h-[600px] rounded-2xl p-8 border border-slate-200 shadow-sm relative pb-24">
                {renderStep()}

                <div className="absolute bottom-0 left-0 right-0 p-8 bg-slate-50 rounded-b-2xl border-t border-slate-100">
                    <WizardNavigation
                        onBack={handleBack}
                        onNext={handleNext}
                        onSaveDraft={handleSave}
                        canGoBack={currentStep > 0}
                        canGoNext={currentStep < STEPS.length - 1}
                        isLastStep={currentStep === STEPS.length - 1}
                        isSaving={state.isSaving}
                    />
                </div>
            </div>
        </div>
    );
};
