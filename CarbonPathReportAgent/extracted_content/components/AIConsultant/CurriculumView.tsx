import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LearningCurriculum } from '../../types/learningTypes';

interface CurriculumViewProps {
    curriculum: LearningCurriculum;
    onStartLearning: () => void;
    onEditCurriculum: () => void;
    onDeleteCurriculum: () => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({ curriculum, onStartLearning, onEditCurriculum, onDeleteCurriculum }) => {
    const [expandedModules, setExpandedModules] = useState<string[]>(
        curriculum.modules.map(m => m.moduleId) // Default all expanded
    );

    const toggleModule = (moduleId: string) => {
        setExpandedModules(prev =>
            prev.includes(moduleId)
                ? prev.filter(id => id !== moduleId)
                : [...prev, moduleId]
        );
    };

    const totalUnits = curriculum.modules.reduce((acc, m) => acc + m.units.length, 0);
    const totalDuration = curriculum.modules.reduce((acc, m) => acc + m.units.reduce((uAcc, u) => uAcc + u.estimatedMinutes, 0), 0);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="max-w-4xl mx-auto p-8 pb-24">
            {/* Header Card */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl mb-8 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300 opacity-10 rounded-full -ml-10 -mb-10 blur-2xl"></div>

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{curriculum.title}</h1>
                            <p className="text-blue-100 text-lg">{curriculum.description}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                            <span className="text-2xl font-bold">{totalUnits}</span>
                            <span className="text-sm ml-2 opacity-80">個單元</span>
                            <span className="mx-2 opacity-50">|</span>
                            <span className="text-2xl font-bold">{Math.round(totalDuration / 60)}</span>
                            <span className="text-sm ml-2 opacity-80">小時</span>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onStartLearning}
                            className="px-8 py-3 bg-white text-blue-600 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                        >
                            <span>🚀 開始學習旅程</span>
                        </motion.button>
                        <button
                            onClick={onEditCurriculum}
                            className="px-6 py-3 bg-blue-700/50 hover:bg-blue-700/70 text-white rounded-xl font-medium backdrop-blur-sm transition-colors border border-white/10"
                        >
                            調整設定
                        </button>
                        <button
                            onClick={() => {
                                if (window.confirm('確定要刪除此課程嗎？刪除後將無法復原學習進度。')) {
                                    onDeleteCurriculum();
                                }
                            }}
                            className="px-6 py-3 bg-red-500/20 hover:bg-red-500/40 text-red-100 rounded-xl font-medium backdrop-blur-sm transition-colors border border-red-200/20"
                        >
                            刪除課程
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Curriculum List */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-6"
            >
                {curriculum.modules.map((module, index) => (
                    <motion.div
                        key={module.moduleId}
                        variants={itemVariants}
                        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                    >
                        <div
                            onClick={() => toggleModule(module.moduleId)}
                            className="p-6 cursor-pointer hover:bg-gray-50 transition-colors flex justify-between items-center"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg">
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{module.moduleName}</h3>
                                    <p className="text-sm text-gray-500 mt-1">{module.description}</p>
                                </div>
                            </div>
                            <motion.span
                                animate={{ rotate: expandedModules.includes(module.moduleId) ? 180 : 0 }}
                                className="text-gray-400"
                            >
                                ▼
                            </motion.span>
                        </div>

                        <AnimatePresence>
                            {expandedModules.includes(module.moduleId) && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="border-t border-gray-100 bg-gray-50/50">
                                        {module.units.map((unit) => (
                                            <div
                                                key={unit.unitId}
                                                className="p-4 pl-20 border-b border-gray-100 last:border-0 hover:bg-blue-50/30 transition-colors group"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-medium text-gray-800 group-hover:text-blue-700 transition-colors">
                                                            {unit.title}
                                                        </h4>
                                                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                                            {unit.learningObjectives.join('、')}
                                                        </p>
                                                    </div>
                                                    <span className="text-xs font-medium text-gray-400 bg-white px-2 py-1 rounded border border-gray-200 whitespace-nowrap ml-4">
                                                        {unit.estimatedMinutes} min
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};
