import React from 'react';

interface ModuleIntroProps {
    title: string;
    description: string;
    icon: string;
    color: 'indigo' | 'emerald' | 'teal' | 'blue' | 'cyan' | 'purple' | 'orange' | 'gray';
    features: {
        title: string;
        description: string;
        icon: string;
    }[];
    onStart: () => void;
    buttonText?: string;
}

export const ModuleIntro: React.FC<ModuleIntroProps> = ({
    title,
    description,
    icon,
    color,
    features,
    onStart,
    buttonText = "進入模組"
}) => {
    const colorClasses = {
        indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-100', hover: 'hover:border-indigo-200', iconBg: 'bg-indigo-100', btn: 'bg-indigo-600 hover:bg-indigo-700' },
        emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100', hover: 'hover:border-emerald-200', iconBg: 'bg-emerald-100', btn: 'bg-emerald-600 hover:bg-emerald-700' },
        teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100', hover: 'hover:border-teal-200', iconBg: 'bg-teal-100', btn: 'bg-teal-600 hover:bg-teal-700' },
        blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', hover: 'hover:border-blue-200', iconBg: 'bg-blue-100', btn: 'bg-blue-600 hover:bg-blue-700' },
        cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-100', hover: 'hover:border-cyan-200', iconBg: 'bg-cyan-100', btn: 'bg-cyan-600 hover:bg-cyan-700' },
        purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100', hover: 'hover:border-purple-200', iconBg: 'bg-purple-100', btn: 'bg-purple-600 hover:bg-purple-700' },
        orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100', hover: 'hover:border-orange-200', iconBg: 'bg-orange-100', btn: 'bg-orange-600 hover:bg-orange-700' },
        gray: { bg: 'bg-gray-50', text: 'text-gray-600', border: 'border-gray-100', hover: 'hover:border-gray-200', iconBg: 'bg-gray-100', btn: 'bg-gray-800 hover:bg-gray-900' },
    };

    const theme = colorClasses[color];

    return (
        <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
            <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left: Content */}
                    <div className="p-12 flex flex-col justify-center">
                        <div className={`w-16 h-16 ${theme.iconBg} rounded-2xl flex items-center justify-center ${theme.text} text-3xl mb-8 shadow-sm`}>
                            <i className={`fa-solid ${icon}`}></i>
                        </div>
                        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                            {title}
                        </h1>
                        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                            {description}
                        </p>

                        <button
                            onClick={onStart}
                            className={`w-full sm:w-auto px-8 py-4 ${theme.btn} text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3`}
                        >
                            {buttonText}
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>

                    {/* Right: Features Grid */}
                    <div className={`${theme.bg} p-12 border-l ${theme.border}`}>
                        <h3 className={`text-sm font-bold ${theme.text} uppercase tracking-wider mb-8`}>
                            模組功能亮點
                        </h3>
                        <div className="grid gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-start gap-4">
                                        <div className={`mt-1 w-8 h-8 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.text} text-sm flex-shrink-0`}>
                                            <i className={`fa-solid ${feature.icon}`}></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                                            <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
