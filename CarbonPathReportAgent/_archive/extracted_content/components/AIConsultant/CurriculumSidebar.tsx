import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LearningCurriculum } from '../../types/learningTypes';

interface CurriculumSidebarProps {
    curriculum: LearningCurriculum;
    currentUnitId: string;
    completedUnits: string[];
    onUnitClick: (unitId: string) => void;
}

export const CurriculumSidebar: React.FC<CurriculumSidebarProps> = ({
    curriculum,
    currentUnitId,
    completedUnits,
    onUnitClick
}) => {
    // Find which module contains the current unit to expand it by default
    const activeModuleId = curriculum.modules.find(m =>
        m.units.some(u => u.unitId === currentUnitId)
    )?.moduleId;

    const [expandedModules, setExpandedModules] = useState<string[]>(
        activeModuleId ? [activeModuleId] : [curriculum.modules[0]?.moduleId]
    );

    const toggleModule = (moduleId: string) => {
        setExpandedModules(prev =>
            prev.includes(moduleId)
                ? prev.filter(id => id !== moduleId)
                : [...prev, moduleId]
        );
    };

    const totalProgress = Math.round((completedUnits.length / curriculum.totalUnits) * 100);

    return (
        <div className="h-full flex flex-col bg-white">
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 mb-2">課程目錄</h2>
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-500">學習進度</span>
                    <span className="font-bold text-blue-600">{totalProgress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <motion.div
                        className="bg-blue-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${totalProgress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            {/* Module List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="p-4 space-y-2">
                    {curriculum.modules.map((module, index) => (
                        <div key={module.moduleId} className="rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleModule(module.moduleId)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${expandedModules.includes(module.moduleId)
                                        ? 'bg-gray-50 text-gray-900'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${expandedModules.includes(module.moduleId)
                                            ? 'bg-blue-100 text-blue-600'
                                            : 'bg-gray-100 text-gray-500'
                                        }`}>
                                        {index + 1}
                                    </span>
                                    <span className="font-medium text-sm text-left">{module.moduleName}</span>
                                </div>
                                <motion.span
                                    animate={{ rotate: expandedModules.includes(module.moduleId) ? 180 : 0 }}
                                    className="text-xs text-gray-400"
                                >
                                    ▼
                                </motion.span>
                            </button>

                            <AnimatePresence>
                                {expandedModules.includes(module.moduleId) && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="pl-3 pr-1 py-1 space-y-1">
                                            {module.units.map((unit) => {
                                                const isActive = unit.unitId === currentUnitId;
                                                const isCompleted = completedUnits.includes(unit.unitId);

                                                return (
                                                    <button
                                                        key={unit.unitId}
                                                        onClick={() => onUnitClick(unit.unitId)}
                                                        className={`w-full flex items-center gap-3 p-2 rounded-lg text-sm transition-all ${isActive
                                                                ? 'bg-blue-50 text-blue-700 font-medium border-l-4 border-blue-500 pl-2'
                                                                : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent pl-2'
                                                            }`}
                                                    >
                                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${isCompleted
                                                                ? 'bg-green-500 border-green-500'
                                                                : isActive
                                                                    ? 'border-blue-500 bg-white'
                                                                    : 'border-gray-300'
                                                            }`}>
                                                            {isCompleted && (
                                                                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            )}
                                                            {isActive && !isCompleted && (
                                                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                                            )}
                                                        </div>
                                                        <span className="truncate text-left">{unit.title}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
