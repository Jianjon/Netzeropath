import React from 'react';
import { ChevronLeft, ChevronRight, Save, Check } from 'lucide-react';

export interface WizardNavigationProps {
    onBack: () => void;
    onSaveDraft: () => void;
    onNext: () => void;
    canGoBack?: boolean;
    canGoNext?: boolean;
    isSaving?: boolean;
    showAutoSaveIndicator?: boolean;
    nextLabel?: string;
    isLastStep?: boolean;
    className?: string;
}

export const WizardNavigation: React.FC<WizardNavigationProps> = ({
    onBack,
    onSaveDraft,
    onNext,
    canGoBack = true,
    canGoNext = true,
    isSaving = false,
    showAutoSaveIndicator = false,
    nextLabel = '下一步',
    isLastStep = false,
    className = '',
}) => {
    return (
        <>
            {/* Spacer to prevent content from being hidden */}
            <div className="h-20" aria-hidden="true" />

            {/* Fixed Bottom Navigation */}
            <div
                className={`
                    fixed bottom-0 left-0 right-0
                    bg-white border-t border-slate-200
                    shadow-lg z-40
                    ${className}
                `}
            >
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        {/* Left: Back Button */}
                        <div>
                            <button
                                onClick={onBack}
                                disabled={!canGoBack}
                                className={`
                                    px-6 py-2 text-sm font-medium
                                    text-slate-700 bg-white
                                    border border-slate-300
                                    hover:bg-slate-50 hover:text-slate-900
                                    disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
                                    rounded-lg transition-colors flex items-center gap-2
                                    ${!canGoBack ? 'invisible' : ''} 
                                `}
                            >
                                <ChevronLeft className="w-4 h-4" />
                                上一步
                            </button>
                        </div>

                        {/* Center: Auto-Save Indicator + Save Draft */}
                        <div className="flex items-center gap-3">
                            {showAutoSaveIndicator && (
                                <div className="flex items-center gap-2 text-sm text-slate-500 hidden md:flex">
                                    <Check className="w-4 h-4 text-green-500" />
                                    已自動儲存
                                </div>
                            )}

                            <button
                                onClick={onSaveDraft}
                                disabled={isSaving}
                                className={`
                                    px-4 py-2 text-sm font-medium
                                    text-slate-700 bg-white
                                    border border-slate-300
                                    hover:bg-slate-50 hover:border-slate-400
                                    disabled:bg-slate-100 disabled:cursor-not-allowed
                                    rounded-lg transition-colors flex items-center gap-2
                                `}
                            >
                                {isSaving ? (
                                    <>
                                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                                            <circle
                                                className="opacity-25"
                                                cx="12" cy="12" r="10"
                                                stroke="currentColor" strokeWidth="4" fill="none"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            />
                                        </svg>
                                        儲存中...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        暫存
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Right: Next Button */}
                        <div>
                            <button
                                onClick={onNext}
                                disabled={!canGoNext || isSaving}
                                className={`
                                    px-6 py-2 text-sm font-medium
                                    text-white bg-blue-600
                                    hover:bg-blue-700
                                    disabled:bg-slate-300 disabled:cursor-not-allowed
                                    rounded-lg transition-colors flex items-center gap-2
                                `}
                            >
                                {isLastStep ? '完成' : nextLabel}
                                {!isLastStep && <ChevronRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default WizardNavigation;
