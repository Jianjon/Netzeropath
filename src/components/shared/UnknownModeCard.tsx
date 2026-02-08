import React from 'react';
import { HelpCircle, AlertTriangle, Lightbulb, ArrowRight } from 'lucide-react';

export interface UnknownModeCardProps {
    fieldName: string;
    reason?: string;
    aiExplanation?: string;
    suggestedAction?: string;
    onDismiss?: () => void;
    onLearnMore?: () => void;
    className?: string;
}

export const UnknownModeCard: React.FC<UnknownModeCardProps> = ({
    fieldName,
    reason,
    aiExplanation,
    suggestedAction,
    onDismiss,
    onLearnMore,
    className = '',
}) => {
    return (
        <div className={`unknown-mode-card bg-blue-50 border border-blue-200 rounded-lg p-4 ${className}`}>
            {/* Header */}
            <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-full">
                    <HelpCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                    <h4 className="font-medium text-blue-900">
                        已標記：{fieldName}
                    </h4>
                    <p className="text-sm text-blue-700 mt-1">
                        您標記此欄位為「我不確定」。這是一個重要的策略盲點！
                    </p>
                </div>
            </div>

            {/* Reason */}
            {reason && (
                <div className="flex items-start gap-2 mb-3 pl-11">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-slate-700">{reason}</p>
                </div>
            )}

            {/* AI Explanation */}
            {aiExplanation && (
                <div className="bg-white/60 rounded-md p-3 mb-3 ml-11">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-800 mb-2">
                        <Lightbulb className="w-4 h-4" />
                        為什麼這很重要？
                    </div>
                    <p className="text-sm text-slate-700">{aiExplanation}</p>
                </div>
            )}

            {/* Suggested Action */}
            {suggestedAction && (
                <div className="flex items-center gap-2 text-sm text-blue-700 pl-11 mb-3">
                    <ArrowRight className="w-4 h-4" />
                    <span>建議：{suggestedAction}</span>
                </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pl-11">
                {onDismiss && (
                    <button
                        onClick={onDismiss}
                        className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
                    >
                        關閉提示
                    </button>
                )}
                {onLearnMore && (
                    <button
                        onClick={onLearnMore}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 transition-colors"
                    >
                        瞭解更多
                        <ArrowRight className="w-3 h-3" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default UnknownModeCard;
