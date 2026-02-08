import React from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { UnknownItem } from '../../contexts/ModuleContext';

export interface GapSummaryPanelProps {
    items: UnknownItem[];
    onItemClick?: (item: UnknownItem) => void;
    onExport?: () => void;
    className?: string;
}

export const GapSummaryPanel: React.FC<GapSummaryPanelProps> = ({
    items,
    onItemClick,
    onExport,
    className = '',
}) => {
    const sortedItems = [...items].sort((a, b) => a.stepId - b.stepId);
    const hasGaps = items.length > 0;

    return (
        <div className={`gap-summary-panel bg-white rounded-xl border border-slate-200 overflow-hidden ${className}`}>
            {/* Header */}
            <div className={`p-4 border-b ${hasGaps ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'}`}>
                <div className="flex items-center gap-3">
                    {hasGaps ? (
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                    ) : (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                    )}
                    <div>
                        <h3 className={`font-semibold ${hasGaps ? 'text-amber-900' : 'text-green-900'}`}>
                            {hasGaps ? `發現 ${items.length} 個策略盲點` : '沒有標記的盲點'}
                        </h3>
                        <p className={`text-sm ${hasGaps ? 'text-amber-700' : 'text-green-700'}`}>
                            {hasGaps
                                ? '這些是您標記為「不確定」的項目，建議後續跟進。'
                                : '所有欄位都已填寫完整，做得好！'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Gap List */}
            {hasGaps && (
                <div className="divide-y divide-slate-100">
                    {sortedItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onItemClick?.(item)}
                            className="w-full p-4 text-left hover:bg-slate-50 transition-colors flex items-center justify-between group"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                                        步驟 {item.stepId + 1}
                                    </span>
                                    <span className="text-sm font-medium text-slate-800">
                                        {item.field}
                                    </span>
                                </div>
                                {item.reason && (
                                    <p className="text-xs text-slate-500 mt-1">{item.reason}</p>
                                )}
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                        </button>
                    ))}
                </div>
            )}

            {/* Footer Actions */}
            {hasGaps && onExport && (
                <div className="p-4 border-t border-slate-100 bg-slate-50">
                    <button
                        onClick={onExport}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                        <FileText className="w-4 h-4" />
                        匯出盲點清單
                    </button>
                </div>
            )}
        </div>
    );
};

export default GapSummaryPanel;
