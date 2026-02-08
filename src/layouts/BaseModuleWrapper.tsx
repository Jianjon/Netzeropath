import React, { useEffect, ReactNode } from 'react';
import { ModuleProvider, useModule } from '../contexts/ModuleContext';
import { AIAssistantProvider } from '../contexts/AIAssistantContext';
import { WizardProgressBar, WizardStep } from '../components/shared/WizardProgressBar';
import { WizardNavigation } from '../components/shared/WizardNavigation';

export interface BaseModuleWrapperProps {
    children: ReactNode;
    moduleId: string;
    moduleName: string;
    steps: WizardStep[];
    onSave?: () => Promise<void>;
    onComplete?: () => void;
    className?: string;
}

// Inner component that uses the module context
const ModuleContent: React.FC<{
    children: ReactNode;
    steps: WizardStep[];
    onSave?: () => Promise<void>;
    onComplete?: () => void;
    className?: string;
}> = ({ children, steps, onSave, onComplete, className = '' }) => {
    const {
        state,
        nextStep,
        prevStep,
        markAsSaving,
        updateLastSaved,
        markAsComplete,
    } = useModule();

    const handleSave = async () => {
        if (!onSave) return;
        markAsSaving(true);
        try {
            await onSave();
            updateLastSaved();
        } catch (error) {
            console.error('Save failed:', error);
            markAsSaving(false);
        }
    };

    const handleNext = async () => {
        // Auto-save before next
        if (onSave) {
            await handleSave();
        }

        if (state.currentStep < state.totalSteps - 1) {
            nextStep();
        } else {
            // Last step - complete the module
            markAsComplete();
            onComplete?.();
        }
    };

    const handleBack = () => {
        prevStep();
    };

    return (
        <div className={`base-module-wrapper min-h-screen bg-slate-50 ${className}`}>
            {/* Progress Bar */}
            <div className="bg-white border-b border-slate-200 sticky top-16 z-20">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <WizardProgressBar
                        steps={steps}
                        currentStep={state.currentStep}
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {children}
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
                isLastStep={state.currentStep === state.totalSteps - 1}
            />
        </div>
    );
};

// Main wrapper with providers
export const BaseModuleWrapper: React.FC<BaseModuleWrapperProps> = ({
    children,
    moduleId,
    moduleName,
    steps,
    onSave,
    onComplete,
    className,
}) => {
    // Log module entry
    useEffect(() => {
        console.log(`[${moduleId}] Entered module: ${moduleName}`);
        return () => {
            console.log(`[${moduleId}] Exited module: ${moduleName}`);
        };
    }, [moduleId, moduleName]);

    return (
        <ModuleProvider totalSteps={steps.length}>
            <AIAssistantProvider>
                <ModuleContent
                    steps={steps}
                    onSave={onSave}
                    onComplete={onComplete}
                    className={className}
                >
                    {children}
                </ModuleContent>
            </AIAssistantProvider>
        </ModuleProvider>
    );
};

export default BaseModuleWrapper;
