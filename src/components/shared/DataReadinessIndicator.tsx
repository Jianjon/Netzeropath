/**
 * Data Readiness Indicator Component
 * 
 * Displays a visual indicator of data readiness for a module.
 * Shows progress, missing fields, and blockers.
 */

import React from 'react';
import { CheckCircle, AlertCircle, Circle, ChevronRight } from 'lucide-react';
import { useProjectStore } from '@/stores/projectStore';
import { validateModuleReadiness, canStartModule, type DataReadinessResult } from '@/lib/dataReadinessUtils';
import type { ModuleId } from '@/types';

interface DataReadinessIndicatorProps {
    moduleId: ModuleId;
    showDetails?: boolean;
    compact?: boolean;
}

export function DataReadinessIndicator({
    moduleId,
    showDetails = false,
    compact = false
}: DataReadinessIndicatorProps) {
    const sharedContext = useProjectStore(state => state.sharedContext);

    const readiness = validateModuleReadiness(moduleId, sharedContext);
    const { canStart, blockedBy } = canStartModule(moduleId, sharedContext);

    // Determine status color
    const getStatusColor = () => {
        if (readiness.readinessScore >= 80) return 'text-emerald-400';
        if (readiness.readinessScore >= 50) return 'text-amber-400';
        return 'text-red-400';
    };

    const getStatusIcon = () => {
        if (readiness.isReady && readiness.readinessScore >= 80) {
            return <CheckCircle className={`w-4 h-4 ${getStatusColor()}`} />;
        }
        if (readiness.readinessScore >= 50) {
            return <AlertCircle className={`w-4 h-4 ${getStatusColor()}`} />;
        }
        return <Circle className={`w-4 h-4 ${getStatusColor()}`} />;
    };

    if (compact) {
        return (
            <div className="flex items-center gap-1" title={`${readiness.readinessScore}% ready`}>
                {getStatusIcon()}
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {/* Progress Bar */}
            <div className="flex items-center gap-2">
                {getStatusIcon()}
                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                        className={`h-full transition-all duration-300 ${readiness.readinessScore >= 80 ? 'bg-emerald-500' :
                            readiness.readinessScore >= 50 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                        style={{ width: `${readiness.readinessScore}%` }}
                    />
                </div>
                <span className={`text-sm font-medium ${getStatusColor()}`}>
                    {readiness.readinessScore}%
                </span>
            </div>

            {/* Blockers */}
            {!canStart && blockedBy.length > 0 && (
                <div className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    需先完成: {blockedBy.join(', ')}
                </div>
            )}

            {/* Details */}
            {showDetails && (
                <div className="space-y-1 text-xs">
                    {readiness.missingRequired.length > 0 && (
                        <div className="text-red-400">
                            <span className="font-medium">缺少必填:</span>
                            <ul className="list-disc list-inside ml-2">
                                {readiness.missingRequired.map(req => (
                                    <li key={req.field}>{req.labelTW}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {readiness.missingOptional.length > 0 && (
                        <div className="text-amber-400">
                            <span className="font-medium">建議填寫:</span>
                            <ul className="list-disc list-inside ml-2">
                                {readiness.missingOptional.map(req => (
                                    <li key={req.field}>{req.labelTW}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {readiness.populatedFields.length > 0 && (
                        <div className="text-emerald-400">
                            <span className="font-medium">已完成:</span>
                            <ul className="list-disc list-inside ml-2">
                                {readiness.populatedFields.map(req => (
                                    <li key={req.field}>{req.labelTW}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

/**
 * Module Navigation Card with Data Readiness
 */
interface ModuleNavCardProps {
    moduleId: ModuleId;
    title: string;
    titleTW: string;
    description: string;
    onClick: () => void;
}

export function ModuleNavCard({ moduleId, title, titleTW, description, onClick }: ModuleNavCardProps) {
    const sharedContext = useProjectStore(state => state.sharedContext);
    const { canStart, blockedBy } = canStartModule(moduleId, sharedContext);
    const readiness = validateModuleReadiness(moduleId, sharedContext);

    return (
        <button
            onClick={onClick}
            disabled={!canStart}
            className={`w-full p-4 rounded-xl border transition-all text-left ${canStart
                ? 'bg-slate-800 border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800/80'
                : 'bg-slate-900/50 border-slate-800 cursor-not-allowed opacity-60'
                }`}
        >
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="font-semibold text-white">{titleTW}</h3>
                    <p className="text-xs text-slate-500">{title}</p>
                </div>
                <DataReadinessIndicator moduleId={moduleId} compact />
            </div>
            <p className="text-sm text-slate-400 mb-3">{description}</p>

            {!canStart && blockedBy.length > 0 && (
                <div className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    需先完成: {blockedBy.map(id => id.toUpperCase()).join(', ')}
                </div>
            )}

            {canStart && (
                <div className="flex items-center text-xs text-emerald-400">
                    <span>進入模組</span>
                    <ChevronRight className="w-3 h-3 ml-1" />
                </div>
            )}
        </button>
    );
}

export default DataReadinessIndicator;
