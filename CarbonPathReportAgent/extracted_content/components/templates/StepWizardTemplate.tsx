import React from 'react';
import { Button } from '../design-system/Button';
import { Stepper } from '../design-system/Stepper';
import { H1, Text } from '../design-system/Typography';

interface StepWizardTemplateProps {
    steps: { number: number; title: string; description: string }[];
    currentStep: number;
    onNext: () => void;
    onBack: () => void;
    canGoNext: boolean;
    title: string;
    description?: string;
    children: React.ReactNode;
    isNextLoading?: boolean;
}

export const StepWizardTemplate: React.FC<StepWizardTemplateProps> = ({
    steps,
    currentStep,
    onNext,
    onBack,
    canGoNext,
    title,
    description,
    children,
    isNextLoading = false,
}) => {
    return (
        <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="border-b border-gray-100 bg-white p-6 pb-8">
                <div className="mb-8 text-center max-w-2xl mx-auto">
                    <H1 className="mb-2">{title}</H1>
                    {description && <Text className="text-gray-500">{description}</Text>}
                </div>
                <div className="flex justify-center">
                    <Stepper steps={steps} currentStep={currentStep} />
                </div>
            </div>

            {/* Content (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50">
                <div className="max-w-5xl mx-auto">
                    {children}
                </div>
            </div>

            {/* Footer (Fixed) */}
            <div className="border-t border-gray-200 bg-white p-4 md:p-6 flex justify-between items-center z-10">
                <Button
                    variant="secondary"
                    onClick={onBack}
                    disabled={currentStep === 1 || isNextLoading}
                    leftIcon={<i className="fa-solid fa-arrow-left"></i>}
                >
                    上一步
                </Button>

                <div className="text-sm text-gray-400 hidden md:block">
                    步驟 {currentStep} / {steps.length}
                </div>

                <Button
                    variant="primary"
                    onClick={onNext}
                    disabled={!canGoNext}
                    isLoading={isNextLoading}
                    rightIcon={!isNextLoading && <i className="fa-solid fa-arrow-right"></i>}
                >
                    {currentStep === steps.length ? '完成' : '下一步'}
                </Button>
            </div>
        </div>
    );
};
