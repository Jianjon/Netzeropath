import React from 'react';
import { motion } from 'framer-motion';
import { H2, Text } from './Typography';

interface StepWrapperProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    className?: string;
    currentStep?: number;
    totalSteps?: number;
    onNext?: () => void;
    onPrev?: () => void;
    isNextDisabled?: boolean;
}

export const StepWrapper: React.FC<StepWrapperProps> = ({
    title,
    description,
    children,
    className = '',
    currentStep,
    totalSteps,
    onNext,
    onPrev,
    isNextDisabled = false
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`space-y-6 ${className}`}
        >
            <div className="space-y-2 mb-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                >
                    <H2 className="text-2xl font-bold text-gray-900">{title}</H2>
                </motion.div>

                {description && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                    >
                        <Text className="text-gray-500 max-w-3xl leading-relaxed">
                            {description}
                        </Text>
                    </motion.div>
                )}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
            >
                {children}
            </motion.div>

            {/* Navigation Buttons */}
            {(onNext || onPrev) && (
                <div className="flex justify-between items-center pt-8 border-t border-gray-200 mt-8">
                    <div>
                        {onPrev && (
                            <button
                                onClick={onPrev}
                                className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors flex items-center"
                            >
                                <i className="fa-solid fa-arrow-left mr-2"></i>
                                上一步
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {currentStep && totalSteps && (
                            <span className="text-sm text-gray-500 font-medium">
                                步驟 {currentStep} / {totalSteps}
                            </span>
                        )}

                        {onNext && (
                            <button
                                onClick={onNext}
                                disabled={isNextDisabled}
                                className={`px-6 py-2.5 rounded-lg text-white font-medium flex items-center shadow-sm transition-all
                                    ${isNextDisabled
                                        ? 'bg-gray-300 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:shadow-md'
                                    }`}
                            >
                                {currentStep === totalSteps ? '完成報告' : '下一步'}
                                <i className={`fa-solid ${currentStep === totalSteps ? 'fa-check' : 'fa-arrow-right'} ml-2`}></i>
                            </button>
                        )}
                    </div>
                </div>
            )}
        </motion.div>
    );
};
