import React from 'react';
import { theme } from '../design-system/theme';

interface StepperProps {
    steps: { number: number; title: string; description: string }[];
    currentStep: number;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
    return (
        <div className="w-full overflow-x-auto pb-24 pt-4"> {/* Increased padding-bottom for labels */}
            <div className="flex items-start min-w-max px-4 justify-between"> {/* Changed items-center to items-start */}
                {steps.map((step, index) => {
                    const isCompleted = currentStep > step.number;
                    const isCurrent = currentStep === step.number;
                    const isPending = currentStep < step.number;

                    return (
                        <React.Fragment key={step.number}>
                            <div className="flex flex-col items-center relative group z-10"> {/* Added z-10 */}
                                <div
                                    className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                    ${isCompleted
                                            ? 'bg-green-600 border-green-600 text-white'
                                            : isCurrent
                                                ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110'
                                                : 'bg-white border-gray-300 text-gray-400'}
                  `}
                                >
                                    {isCompleted ? (
                                        <i className="fa-solid fa-check text-sm"></i>
                                    ) : (
                                        <span className="font-bold text-sm">{step.number}</span>
                                    )}
                                </div>

                                <div className="absolute top-12 w-32 text-center left-1/2 -translate-x-1/2"> {/* Centered absolute positioning */}
                                    <p className={`text-xs font-bold mb-1 leading-tight ${isCurrent ? 'text-blue-700' : isCompleted ? 'text-green-700' : 'text-gray-500'}`}>
                                        {step.title}
                                    </p>
                                    <p className="text-[10px] text-gray-400 hidden md:block leading-tight px-1 line-clamp-2"> {/* Changed truncate to line-clamp-2 */}
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {index < steps.length - 1 && (
                                <div className="flex-1 w-16 md:w-24 h-0.5 mx-2 relative mt-5"> {/* Added mt-5 to align with circle center */}
                                    <div className="absolute inset-0 bg-gray-200"></div>
                                    <div
                                        className={`absolute inset-0 bg-green-500 transition-all duration-500 ease-out origin-left ${isCompleted ? 'scale-x-100' : 'scale-x-0'
                                            }`}
                                    ></div>
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};
