import React from 'react';
import { S2Provider, useS2 } from './context/S2Context';
import { ModuleProvider, useModule } from '../../contexts/ModuleContext';
import { AIAssistantProvider } from '../../contexts/AIAssistantContext';
import { WizardProgressBar, WizardStep } from '../../components/shared/WizardProgressBar';
import { WizardNavigation } from '../../components/shared/WizardNavigation';

// Step Components
import Step0_ImportTCFD from './steps/Step0_ImportTCFD';
import Step1_AssetData from './steps/Step1_AssetData';
import Step2_FinancialImpact from './steps/Step2_FinancialImpact';
import Step3_StrategyCost from './steps/Step3_StrategyCost';
import Step4_Opportunity from './steps/Step4_Opportunity';
import Step5_CarbonCredit from './steps/Step5_CarbonCredit';
import Step5_ValueChain from './steps/Step5_ValueChain';
import Step6_Report from './steps/Step6_Report';

// Define wizard steps
const STEPS: WizardStep[] = [
    { id: 0, title: 'TCFD 導入' },
    { id: 1, title: '資產財務' },
    { id: 2, title: '影響量化' },
    { id: 3, title: '策略成本' },
    { id: 4, title: '機會評價' }, // NEW
    { id: 5, title: '碳權與轉型' }, // NEW
    { id: 6, title: '價值鏈' },
    { id: 7, title: '報告生成' },
];

// Step renderer
const StepRenderer: React.FC = () => {
    const { state } = useModule();

    switch (state.currentStep) {
        case 0: return <Step0_ImportTCFD />;
        case 1: return <Step1_AssetData />;
        case 2: return <Step2_FinancialImpact />;
        case 3: return <Step3_StrategyCost />;
        case 4: return <Step4_Opportunity />; // NEW
        case 5: return <Step5_CarbonCredit />; // NEW
        case 6: return <Step5_ValueChain />; // Was Step 5
        case 7: return <Step6_Report />; // Was Step 6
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
        <div className="s2-wizard min-h-screen bg-slate-50">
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

// Main S2Wizard component with providers
export const S2Wizard: React.FC = () => {
    return (
        <ModuleProvider totalSteps={STEPS.length}>
            <S2Provider>
                <AIAssistantProvider>
                    <WizardContent />
                </AIAssistantProvider>
            </S2Provider>
        </ModuleProvider>
    );
};

export default S2Wizard;
