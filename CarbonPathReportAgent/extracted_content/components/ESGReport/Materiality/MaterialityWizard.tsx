import React, { useState } from 'react';
import { MaterialityProvider, useMateriality } from '../../../contexts/MaterialityContext';
import { WizardNavigation, WizardNavigationSpacer } from '../../shared/WizardNavigation';
import { IndustrySelection } from './steps/IndustrySelection';
import { StakeholderEngagement } from './steps/StakeholderEngagement';
import { ImpactAssessment } from './steps/ImpactAssessment';
import { DoubleMaterialityMatrix } from './steps/DoubleMaterialityMatrix';
import { GovernanceReport } from './steps/GovernanceReport';

const MATERIALITY_STEPS = [
    { number: 1, title: 'Industry Analysis', description: 'Identify potential issues' },
    { number: 2, title: 'Stakeholder Engagement', description: 'Design surveys & scenarios' },
    { number: 3, title: 'Impact Assessment', description: 'Score issues based on feedback' },
    { number: 4, title: 'Double Materiality', description: 'Integrate financial impact' },
    { number: 5, title: 'Governance & Reporting', description: 'Review and generate report' },
];

const MaterialityWizardContent: React.FC = () => {
    const { currentStep, setStep, isLoading } = useMateriality();
    const [isSaving, setIsSaving] = useState(false);

    const handleNext = () => {
        if (currentStep < MATERIALITY_STEPS.length) {
            setStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setStep(currentStep - 1);
        }
    };

    const handleSaveDraft = async () => {
        setIsSaving(true);
        // Simulate save
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSaving(false);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <IndustrySelection />;
            case 2: return <StakeholderEngagement />;
            case 3: return <ImpactAssessment />;
            case 4: return <DoubleMaterialityMatrix />;
            case 5: return <GovernanceReport />;
            default: return <IndustrySelection />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Stepper Header */}
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-center overflow-x-auto py-2">
                        {MATERIALITY_STEPS.map((step, index) => (
                            <React.Fragment key={step.number}>
                                <div className="flex flex-col items-center text-center w-32 flex-shrink-0">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${currentStep >= step.number ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-500'
                                            }`}
                                    >
                                        <span className="font-bold">{step.number}</span>
                                    </div>
                                    <p className={`mt-2 text-xs font-semibold ${currentStep >= step.number ? 'text-gray-800' : 'text-gray-500'}`}>
                                        {step.title}
                                    </p>
                                </div>
                                {index < MATERIALITY_STEPS.length - 1 && (
                                    <div className={`flex-1 h-1 mx-2 transition-colors duration-300 min-w-[20px] ${currentStep > step.number ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {renderStep()}
            </div>

            <WizardNavigationSpacer />

            <WizardNavigation
                onBack={handleBack}
                onNext={handleNext}
                onSaveDraft={handleSaveDraft}
                canGoBack={currentStep > 1}
                canGoNext={currentStep < MATERIALITY_STEPS.length}
                isSaving={isSaving}
            />
        </div>
    );
};

export const MaterialityWizard: React.FC = () => {
    return (
        <MaterialityProvider>
            <MaterialityWizardContent />
        </MaterialityProvider>
    );
};
