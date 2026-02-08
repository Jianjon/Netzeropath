import React from 'react';
import { Check } from 'lucide-react';

export interface WizardStep {
    id: number;
    title: string;
    description?: string;
}

export interface WizardProgressBarProps {
    steps: WizardStep[];
    currentStep: number;
    onStepClick?: (stepId: number) => void;
    className?: string;
}

export const WizardProgressBar: React.FC<WizardProgressBarProps> = ({
    steps,
    currentStep,
    onStepClick,
    className = '',
}) => {
    return (
        <div className={`wizard-progress-bar ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">
                    {steps[currentStep]?.title}
                </h2>
                <div className="text-sm text-slate-500">
                    步驟 {currentStep + 1} / {steps.length}
                </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        {/* Step Circle */}
                        <div className="flex flex-col items-center flex-1">
                            <button
                                onClick={() => onStepClick?.(step.id)}
                                disabled={!onStepClick || index > currentStep}
                                className={`
                                    w-8 h-8 rounded-full flex items-center justify-center
                                    font-medium text-sm transition-all duration-200
                                    ${index < currentStep
                                        ? 'bg-green-500 text-white cursor-pointer hover:bg-green-600'
                                        : index === currentStep
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-slate-200 text-slate-500'
                                    }
                                    ${!onStepClick || index > currentStep ? 'cursor-default' : ''}
                                `}
                            >
                                {index < currentStep ? (
                                    <Check className="w-5 h-5" />
                                ) : (
                                    index + 1
                                )}
                            </button>
                            <div
                                className={`
                                    mt-2 text-xs text-center max-w-[80px] truncate
                                    ${index === currentStep
                                        ? 'text-blue-600 font-medium'
                                        : 'text-slate-500'
                                    }
                                `}
                            >
                                {step.title}
                            </div>
                        </div>

                        {/* Connector Line */}
                        {index < steps.length - 1 && (
                            <div
                                className={`
                                    flex-1 h-0.5 mx-2 mb-6
                                    ${index < currentStep ? 'bg-green-500' : 'bg-slate-200'}
                                `}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default WizardProgressBar;
