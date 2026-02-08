import React from 'react';

interface WizardNavigationProps {
    onBack: () => void;
    onSaveDraft: () => void;
    onNext: () => void;
    canGoBack?: boolean;
    canGoNext?: boolean;
    isSaving?: boolean;
    showAutoSaveIndicator?: boolean;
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
    className = '',
}) => {
    return (
        <div
            className={`
        wizard-navigation
        fixed bottom-0 left-0 right-0
        bg-white border-t border-gray-200
        shadow-lg
        z-50
        ${className}
      `}
        >
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left: Back Button */}
                    <button
                        onClick={onBack}
                        disabled={!canGoBack}
                        className={`
              px-4 py-2 text-sm font-medium
              text-gray-700 hover:text-gray-900
              disabled:text-gray-400 disabled:cursor-not-allowed
              transition-colors
              flex items-center gap-2
            `}
                        aria-label="Back"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        上一步
                    </button>

                    {/* Center: Auto-Save Indicator */}
                    <div className="flex items-center gap-3">
                        {showAutoSaveIndicator && (
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <svg
                                    className="w-4 h-4 text-green-500 animate-pulse"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                已自動儲存
                            </div>
                        )}

                        {/* Save Draft Button */}
                        <button
                            onClick={onSaveDraft}
                            disabled={isSaving}
                            className={`
                px-4 py-2 text-sm font-medium
                text-gray-700 bg-white
                border border-gray-300
                hover:bg-gray-50 hover:border-gray-400
                disabled:bg-gray-100 disabled:cursor-not-allowed
                rounded-md transition-colors
                flex items-center gap-2
              `}
                            aria-label="Save Draft"
                        >
                            {isSaving ? (
                                <>
                                    <svg
                                        className="w-4 h-4 animate-spin"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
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
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                                        />
                                    </svg>
                                    暫存
                                </>
                            )}
                        </button>
                    </div>

                    {/* Right: Next Button */}
                    <button
                        onClick={onNext}
                        disabled={!canGoNext || isSaving}
                        className={`
              px-6 py-2 text-sm font-medium
              text-white bg-blue-600
              hover:bg-blue-700
              disabled:bg-gray-300 disabled:cursor-not-allowed
              rounded-md transition-colors
              flex items-center gap-2
            `}
                        aria-label="Next"
                    >
                        下一步
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

// Spacer component to prevent content from being hidden behind fixed navigation
export const WizardNavigationSpacer: React.FC = () => {
    return <div className="h-20" aria-hidden="true" />;
};
