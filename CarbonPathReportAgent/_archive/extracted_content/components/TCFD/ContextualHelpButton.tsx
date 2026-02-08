import React, { useState } from 'react';
import { useTCFDWizard } from '../../contexts/TCFDWizardContext';
import { Button } from '../design-system/Button';

interface ContextualHelpButtonProps {
    step: number;
    field: string;
    value: any;
    label?: string;
    orchestrator?: any; // Optional: if passed, use this instead of context
    profile?: any;      // Optional: if passed, use this instead of context
}

export const PureContextualHelpButton: React.FC<ContextualHelpButtonProps> = ({ step, field, value, label, orchestrator, profile }) => {
    const [helpText, setHelpText] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleGetHelp = async () => {
        if (!orchestrator) return;

        if (helpText) {
            setIsOpen(!isOpen);
            return;
        }

        setIsLoading(true);
        try {
            const result = await orchestrator.consultant.provideContextualHelp(
                step,
                field,
                value,
                profile
            );

            if (result.success && result.data) {
                setHelpText(result.data);
                setIsOpen(true);
            }
        } catch (error) {
            console.error("Failed to get help", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative inline-block ml-2">
            <button
                onClick={handleGetHelp}
                className="text-gray-400 hover:text-blue-500 transition-colors focus:outline-none"
                title={label || "取得 AI 建議"}
            >
                {isLoading ? (
                    <i className="fa-solid fa-circle-notch fa-spin"></i>
                ) : (
                    <i className="fa-regular fa-circle-question"></i>
                )}
            </button>

            {isOpen && helpText && (
                <div className="absolute z-50 w-64 p-3 mt-2 -ml-32 text-sm text-left bg-white border border-blue-100 rounded-lg shadow-lg top-full">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-blue-600">
                            <i className="fa-solid fa-robot mr-1"></i>
                            顧問建議
                        </span>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <i className="fa-solid fa-times"></i>
                        </button>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-xs">
                        {helpText}
                    </p>
                </div>
            )}
        </div>
    );
};

export const ContextualHelpButton: React.FC<ContextualHelpButtonProps> = (props) => {
    // If orchestrator is provided via props, use it (Pure mode)
    if (props.orchestrator) {
        return <PureContextualHelpButton {...props} />;
    }

    // Otherwise, try to use TCFD context
    try {
        const { orchestrator, data } = useTCFDWizard();
        return <PureContextualHelpButton {...props} orchestrator={orchestrator} profile={data.profile} />;
    } catch (e) {
        // Fallback or error if context is missing and no props provided
        console.error("ContextualHelpButton: Missing context or props");
        return null;
    }
};
