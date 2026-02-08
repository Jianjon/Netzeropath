import React, { useEffect } from 'react';
import { MarketingData, MARKETING_CONTENT } from '../../data/marketingContent';

interface ModuleMarketingPageProps {
    data: MarketingData;
    onBack: () => void;
    onStart: () => void;
    onModuleSelect?: (moduleId: string) => void;
}

export const ModuleMarketingPage: React.FC<ModuleMarketingPageProps> = ({ data, onBack, onStart, onModuleSelect }) => {

    // Scroll to top when data changes (module switch)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [data.id]);

    const getColorClass = (color: string) => {
        const colors: Record<string, string> = {
            teal: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
            blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
            indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
            orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
            green: 'text-green-400 bg-green-500/10 border-green-500/20',
            red: 'text-red-400 bg-red-500/10 border-red-500/20',
            cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
            violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
            fuchsia: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
            rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
        };
        return colors[color] || colors.blue;
    };

    const getGradientClass = (color: string) => {
        const gradients: Record<string, string> = {
            teal: 'from-teal-500/20 to-emerald-500/20',
            blue: 'from-blue-500/20 to-cyan-500/20',
            indigo: 'from-indigo-500/20 to-purple-500/20',
            orange: 'from-orange-500/20 to-amber-500/20',
            green: 'from-green-500/20 to-lime-500/20',
            red: 'from-red-500/20 to-orange-500/20',
            cyan: 'from-cyan-500/20 to-blue-500/20',
            violet: 'from-violet-500/20 to-fuchsia-500/20',
            fuchsia: 'from-fuchsia-500/20 to-pink-500/20',
            rose: 'from-rose-500/20 to-red-500/20',
        };
        return gradients[color] || gradients.blue;
    };

    const getOtherModules = () => {
        return Object.values(MARKETING_CONTENT).filter(m => m.id !== data.id);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white pt-20 pb-20 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className={`absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[150px] bg-gradient-to-br ${getGradientClass(data.color)} opacity-30`}></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-slate-800/50 rounded-full blur-[150px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Navigation */}
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium mb-12 group"
                >
                    <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                    返回首頁
                </button>

                {/* Hero Section */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border mb-6 ${getColorClass(data.color)}`}>
                            <i className={data.icon}></i>
                            {data.subtitle}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            {data.title}
                        </h1>
                        <p className="text-2xl text-white font-light italic mb-6">
                            "{data.slogan}"
                        </p>
                        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                            {data.coreValue}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={onStart}
                                className={`px-8 py-4 rounded-xl font-bold text-lg text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 bg-gradient-to-r ${getGradientClass(data.color).replace('/20', '')}`}
                            >
                                <i className="fa-solid fa-rocket"></i>
                                立即體驗
                            </button>
                            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                <i className="fa-solid fa-play-circle"></i>
                                觀看演示
                            </button>
                        </div>
                    </div>

                    {/* Visual Placeholder */}
                    <div className={`aspect-video rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center relative overflow-hidden group`}>
                        <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(data.color)} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                        <i className={`${data.icon} text-9xl text-white/5 group-hover:text-white/10 transition-colors duration-500 transform group-hover:scale-110`}></i>
                        <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-950/80 backdrop-blur rounded-xl border border-white/10">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`w-2 h-2 rounded-full ${getColorClass(data.color).split(' ')[0].replace('text-', 'bg-')}`}></div>
                                <span className="text-sm font-bold text-slate-300">系統預覽</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full w-3/4 mb-2"></div>
                            <div className="h-2 bg-slate-800 rounded-full w-1/2"></div>
                        </div>
                    </div>
                </div>

                {/* Pain Points Section */}
                <div className="mb-24">
                    <h2 className="text-3xl font-bold mb-12 text-center">解決您的核心痛點</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {data.painPoints.map((point, index) => (
                            <div key={index} className="p-8 rounded-2xl bg-slate-900/30 border border-white/5 relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-1 h-full bg-slate-800 group-hover:bg-red-500/50 transition-colors"></div>
                                <h3 className="text-xl font-bold mb-4 text-white">{point.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{point.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key Features Section */}
                <div className="mb-24">
                    <h2 className="text-3xl font-bold mb-12 text-center">關鍵功能亮點</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {data.features.map((feature, index) => (
                            <div key={index} className="p-8 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-white/10 transition-all group hover:-translate-y-1">
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-2xl ${getColorClass(data.color)}`}>
                                    <i className={feature.icon}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-white transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Advantage Section */}
                <div className="mb-24 relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900/50">
                    <div className={`absolute inset-0 bg-gradient-to-r ${getGradientClass(data.color)} opacity-5`}></div>
                    <div className="relative z-10 p-12 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold mb-6">
                                <i className="fa-solid fa-wand-magic-sparkles"></i>
                                AI Advantage
                            </div>
                            <h2 className="text-3xl font-bold mb-6">AI 技術優勢</h2>
                            <p className="text-slate-400 text-lg mb-8">
                                description: '作為 NetZeroPath 平台的「出版中心」，負責將各分散模組的數據與分析結果，彙整為結構嚴謹、合規且具備視覺吸引力的最終報告。',智能化體驗。
                            </p>
                        </div>
                        <div className="space-y-6">
                            {data.aiAdvantage.map((adv, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-slate-800 border border-white/10 text-white`}>
                                        <span className="font-bold">{index + 1}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">{adv.title}</h3>
                                        <p className="text-slate-400">{adv.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Business Impact & Audience */}
                <div className="grid md:grid-cols-2 gap-12 mb-24">
                    <div className="p-10 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <i className="fa-solid fa-chart-line text-green-500"></i>
                            商業影響
                        </h3>
                        <ul className="space-y-6">
                            {data.businessImpact.map((impact, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <i className={`fa-solid fa-check-circle mt-1 text-green-500`}></i>
                                    <div>
                                        <h4 className="text-lg font-bold text-white mb-1">{impact.title}</h4>
                                        <p className="text-slate-400">{impact.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="p-10 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <i className="fa-solid fa-users text-blue-500"></i>
                            適用對象
                        </h3>
                        <p className="text-lg text-slate-300 leading-relaxed mb-6">
                            本模組專為以下專業人士設計，協助您在工作中發揮最大價值：
                        </p>
                        <div className="inline-block px-6 py-3 rounded-xl bg-slate-800 text-slate-200 font-medium border border-slate-700">
                            {data.targetAudience}
                        </div>
                    </div>
                </div>

                {/* Explore Other Features */}
                <div className="pt-24 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">探索更多平台特色</h2>
                            <p className="text-slate-400 max-w-xl">
                                NetZeroPath 提供全方位的 ESG 解決方案。
                                點擊下方卡片，深入了解各項特色如何協助您的企業。
                            </p>
                        </div>
                        <button
                            onClick={onBack}
                            className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                        >
                            查看所有特色 <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>

                    {/* Intelligent Process Flow */}
                    <div className="mb-16">
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <i className="fa-solid fa-wand-magic-sparkles text-purple-400"></i>
                            智能處理流程
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {Object.values(MARKETING_CONTENT)
                                .filter(m => ['ai-data-perception', 'ai-multi-agent', 'ai-scenario-sim', 'ai-assistant'].includes(m.id) && m.id !== data.id)
                                .map((module) => (
                                    <button
                                        key={module.id}
                                        onClick={() => onModuleSelect && onModuleSelect(module.id)}
                                        className="group relative p-6 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-white/20 transition-all text-left hover:-translate-y-1 overflow-hidden h-full"
                                    >
                                        <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(module.color)} opacity-0 group-hover:opacity-10 transition-opacity`}></div>

                                        <div className="flex items-start justify-between mb-4 relative z-10">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${getColorClass(module.color)}`}>
                                                <i className={module.icon}></i>
                                            </div>
                                        </div>

                                        <div className="relative z-10">
                                            <h3 className="text-base font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                                                {module.title}
                                            </h3>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium line-clamp-1">
                                                {module.subtitle}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                        </div>
                    </div>

                    {/* Comprehensive Module Ecosystem */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <i className="fa-solid fa-cubes-stacked text-blue-400"></i>
                            全方位模組生態系
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Object.values(MARKETING_CONTENT)
                                .filter(m => !['ai-data-perception', 'ai-multi-agent', 'ai-scenario-sim', 'ai-assistant'].includes(m.id) && m.id !== data.id)
                                .map((module) => (
                                    <button
                                        key={module.id}
                                        onClick={() => onModuleSelect && onModuleSelect(module.id)}
                                        className="group relative p-6 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-white/20 transition-all text-left hover:-translate-y-1 overflow-hidden"
                                    >
                                        <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(module.color)} opacity-0 group-hover:opacity-10 transition-opacity`}></div>

                                        <div className="flex items-start justify-between mb-4 relative z-10">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${getColorClass(module.color)}`}>
                                                <i className={module.icon}></i>
                                            </div>
                                            <i className="fa-solid fa-arrow-right text-slate-600 group-hover:text-white transition-colors -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"></i>
                                        </div>

                                        <div className="relative z-10">
                                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                                                {module.title}
                                            </h3>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                                                {module.subtitle}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
