import React from 'react';
import { InsightItem, AGENT_PERSONAS } from './types';
import { AgentAvatar } from './AgentAvatar';
import { motion, AnimatePresence } from 'framer-motion';

interface InsightDashboardProps {
    insights: InsightItem[];
    onDismiss: (id: string) => void;
    onAction: (id: string) => void;
}

export const InsightDashboard: React.FC<InsightDashboardProps> = ({
    insights,
    onDismiss,
    onAction
}) => {
    if (insights.length === 0) return null;

    return (
        <div className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
            <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Council Insights ({insights.length})
                    </h3>
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-medium">
                        Active Monitoring
                    </span>
                </div>

                <div className="space-y-3">
                    <AnimatePresence>
                        {insights.map((insight) => (
                            <motion.div
                                key={insight.id}
                                initial={{ opacity: 0, height: 0, y: -10 }}
                                animate={{ opacity: 1, height: 'auto', y: 0 }}
                                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className={`
                                    relative bg-white rounded-xl p-3 shadow-sm border-l-4 
                                    ${insight.importance === 'critical' ? 'border-red-500' :
                                        insight.importance === 'high' ? 'border-amber-500' : 'border-blue-500'}
                                    hover:shadow-md transition-shadow
                                `}
                            >
                                <div className="flex items-start gap-3">
                                    {/* Agent Avatar */}
                                    <div className="flex-shrink-0 mt-0.5">
                                        <AgentAvatar role={insight.agentId} size="sm" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-xs font-semibold text-gray-900">
                                                {AGENT_PERSONAS[insight.agentId].name}
                                            </span>
                                            <span className="text-[10px] text-gray-400">Just now</span>
                                        </div>
                                        <h4 className="text-sm font-medium text-gray-800 mb-1 leading-tight">
                                            {insight.title}
                                        </h4>
                                        <p className="text-xs text-gray-600 leading-relaxed mb-2">
                                            {insight.description}
                                        </p>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2 mt-2">
                                            {insight.actionLabel && (
                                                <button
                                                    onClick={() => onAction(insight.id)}
                                                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                                                >
                                                    {insight.actionLabel}
                                                </button>
                                            )}
                                            <button
                                                onClick={() => onDismiss(insight.id)}
                                                className="text-xs text-gray-400 hover:text-gray-600 px-2 py-1"
                                            >
                                                Dismiss
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};
