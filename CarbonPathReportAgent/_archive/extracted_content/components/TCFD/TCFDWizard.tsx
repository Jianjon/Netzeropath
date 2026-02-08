import React, { useState, useEffect } from 'react';
import { useTCFDWizard } from '../../contexts/TCFDWizardContext';
import { StepWizardTemplate } from '../templates/StepWizardTemplate';
import { TCFD_STEPS } from '../../constants/tcfdSteps';
import { Step1_Profile } from './steps/Step1_Profile';
import { Step2_RiskIdentification } from './steps/Step2_RiskIdentification';
import { Step3_RiskPrioritization } from './steps/Step3_RiskPrioritization';
import { Step4_ScenarioAnalysis } from './steps/Step4_ScenarioAnalysis';
import { Step5_Strategy } from './steps/Step5_Strategy';
import { Step6_Metrics } from './steps/Step6_Metrics';
import { Step7_Report } from './steps/Step7_Report';
import { AnimatePresence } from 'framer-motion';
import { AgentCouncil } from '../AgentCouncil/AgentCouncil';

interface TCFDWizardProps {
    isAssistantOpen: boolean;
    onCloseAssistant: () => void;
    onProjectChange?: (name: string | undefined) => void;
}

export const TCFDWizard: React.FC<TCFDWizardProps> = ({ isAssistantOpen, onCloseAssistant, onProjectChange }) => {
    const {
        currentStep,
        setCurrentStep,
        data,
        updateData,
        agentService,
        messages,
        setMessages
    } = useTCFDWizard();

    // Sync project name to parent
    useEffect(() => {
        if (onProjectChange) {
            onProjectChange(data.profile?.name);
        }
    }, [data.profile?.name, onProjectChange]);

    const [sidebarWidth, setSidebarWidth] = useState(400);

    const handleNext = () => {
        if (currentStep < TCFD_STEPS.length) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    // Determine if we can proceed to next step
    const canGoNext = () => {
        switch (currentStep) {
            case 1:
                // Basic validation for Step 1
                return !!data.profile.industry && !!data.profile.revenue;
            case 2:
                // Validation for Step 2: Ensure at least one item is selected? Or optional.
                // For now, let's say it's always valid to proceed, or check if any selection exists.
                return true;
            case 3:
                // Step 3: At least one item should be scored
                return Object.keys(data.analysisScores || {}).length > 0;
            case 4:
                // Step 4: Can proceed even without scenario analysis (optional)
                return true;
            default:
                return true;
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return <Step1_Profile key="step1" />;
            case 2:
                return <Step2_RiskIdentification key="step2" />;
            case 3:
                return <Step3_RiskPrioritization key="step3" />;
            case 4:
                return <Step4_ScenarioAnalysis key="step4" />;
            case 5:
                return <Step5_Strategy key="step5" />;
            case 6:
                return <Step6_Metrics key="step6" />;
            case 7:
                return <Step7_Report key="step7" />;
            default:
                return <div key="unknown">Unknown Step</div>;
        }
    };

    const currentStepInfo = TCFD_STEPS.find(s => s.number === currentStep) || TCFD_STEPS[0];

    // Helper to update profile (adapter for AgentCouncil)
    const setProfile = (newProfileOrUpdater: any) => {
        if (typeof newProfileOrUpdater === 'function') {
            const newProfile = newProfileOrUpdater(data.profile);
            updateData('profile', newProfile);
        } else {
            updateData('profile', newProfileOrUpdater);
        }
    };

    return (
        <>
            <StepWizardTemplate
                steps={TCFD_STEPS}
                currentStep={currentStep}
                onNext={handleNext}
                onBack={handleBack}
                canGoNext={canGoNext()}
                title={currentStepInfo.title}
                description={currentStepInfo.description}
            >
                <AnimatePresence mode="wait">
                    {renderStepContent()}
                </AnimatePresence>
            </StepWizardTemplate>

            <AgentCouncil
                isOpen={isAssistantOpen}
                onClose={onCloseAssistant || (() => { })}
                sidebarWidth={sidebarWidth}
                setSidebarWidth={setSidebarWidth}
                profile={data.profile}
                setProfile={setProfile}
                agentService={agentService!}
                currentStep={currentStep}
                contextData={data}
                messages={messages as any}
                setMessages={setMessages as any}
            />
        </>
    );
};
