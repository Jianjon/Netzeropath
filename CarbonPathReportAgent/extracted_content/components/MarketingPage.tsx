import React, { useState, useEffect } from 'react';
import { MODULE_CONTENT } from '../data/moduleContent';
import { ModuleDashboardLayout } from './shared/ModuleDashboardLayout';
import { ModuleMarketingPage } from './shared/ModuleMarketingPage';
import { MARKETING_CONTENT } from '../data/marketingContent';

interface MarketingPageProps {
    onLogin: () => void;
    onGetStarted: () => void;
}

// Assuming 'View' type is defined elsewhere or can be inferred from activeModuleId
type View = string;

export const MarketingPage: React.FC<MarketingPageProps> = ({ onLogin, onGetStarted }) => {
    const [scrolled, setScrolled] = useState(false);
    const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
    const [activeNode, setActiveNode] = useState<string | null>(null);
    const [activeComparisonTab, setActiveComparisonTab] = useState<string>('efficiency');
    const [hoveredStep, setHoveredStep] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollPositionRef = React.useRef(0);

    // Handle module selection: save scroll position, set active module, scroll to top
    const handleModuleSelect = (moduleId: string) => {
        scrollPositionRef.current = window.scrollY;
        setActiveModuleId(moduleId);
        window.scrollTo(0, 0);
    };

    // Handle back to home: clear active module
    const handleBackToHome = () => {
        setActiveModuleId(null);
    };

    // Restore scroll position when returning to home view
    React.useLayoutEffect(() => {
        if (!activeModuleId) {
            window.scrollTo(0, scrollPositionRef.current);
        }
    }, [activeModuleId]);

    // Module Preview View (Marketing Content)
    if (activeModuleId) {
        const marketingData = MARKETING_CONTENT[activeModuleId as keyof typeof MARKETING_CONTENT];

        // Fallback to operational dashboard if no marketing content (shouldn't happen if all 10 are defined)
        if (!marketingData) {
            // Original fallback logic or just return null
            const moduleData = MODULE_CONTENT[activeModuleId as keyof typeof MODULE_CONTENT];
            if (moduleData) {
                return (
                    <div className="min-h-screen bg-slate-950 text-white">
                        <div className="fixed top-4 left-4 z-50">
                            <button
                                onClick={handleBackToHome}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 border border-slate-700"
                            >
                                <i className="fa-solid fa-arrow-left"></i>
                                Back to Home
                            </button>
                        </div>
                        <ModuleDashboardLayout
                            data={moduleData}
                            onStart={onLogin}
                            subNavigation={null}
                        />
                    </div>
                );
            }
            return null;
        }

        return (
            <ModuleMarketingPage
                data={marketingData}
                onBack={handleBackToHome}
                onStart={onLogin}
                onModuleSelect={handleModuleSelect}
            />
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-green-500 selection:text-white overflow-x-hidden">
            <>
                {/* Background Grid & Effects */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-950 via-transparent to-slate-950"></div>
                    <div className="absolute top-[-10%] left-[20%] w-[40%] h-[40%] bg-green-500/5 rounded-full blur-[150px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[150px] animate-pulse-slow delay-1000"></div>
                </div>

                {/* Navbar */}
                <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
                    <div className="container mx-auto px-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                                <i className="fa-solid fa-leaf text-white text-xl"></i>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                    NetZeroPath
                                </span>
                                <span className="text-lg font-medium text-slate-400 border-l border-slate-700 pl-3 tracking-wide">
                                    ESG x Agent
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onLogin}
                                className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-4 py-2"
                            >
                                登入
                            </button>
                            <button
                                onClick={onGetStarted}
                                className="text-sm font-bold bg-white text-slate-950 px-5 py-2.5 rounded-lg hover:bg-slate-100 transition-all transform hover:scale-105 shadow-lg shadow-white/10"
                            >
                                開始使用
                            </button>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative z-10 pt-48 pb-32 px-6">
                    <div className="container mx-auto max-w-6xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="text-left">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 backdrop-blur-sm mb-8 animate-fade-in-up">
                                    <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                                    <span className="text-sm font-medium text-green-400 tracking-wide">AI-POWERED SUSTAINABILITY INTELLIGENCE</span>
                                </div>

                                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight animate-fade-in-up delay-100">
                                    數據驅動的 <br />
                                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
                                        ESG 決策核心
                                    </span>
                                </h1>

                                <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-xl animate-fade-in-up delay-200">
                                    告別繁瑣的人工填報。NetZeroPath 運用先進 AI Agent 技術，自動化整合 IFRS S1/S2、GRI 與 TCFD 揭露，將合規轉化為企業的策略優勢。
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
                                    <button
                                        onClick={onGetStarted}
                                        className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-green-500/25 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                                    >
                                        <i className="fa-solid fa-rocket"></i>
                                        啟動智能轉型
                                    </button>
                                    <button
                                        onClick={() => document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' })}
                                        className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center gap-2"
                                    >
                                        <i className="fa-solid fa-scale-balanced"></i>
                                        查看效能比較
                                    </button>
                                </div>
                            </div>

                            {/* Abstract Data Visualization */}
                            <div className="relative animate-fade-in-up delay-500 hidden lg:block">
                                <div className="relative w-full aspect-square max-w-lg mx-auto group">
                                    {/* Central Core (Brain) */}
                                    <div
                                        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-500 cursor-pointer ${activeNode ? 'opacity-10 scale-90 blur-sm' : 'opacity-100 scale-100'}`}
                                        onMouseEnter={() => setActiveNode('brain')}
                                        onMouseLeave={() => setActiveNode(null)}
                                    >
                                        <div className="relative w-40 h-40 flex items-center justify-center">
                                            {/* Rotating Rings */}
                                            <div className="absolute inset-0 border border-green-500/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                                            <div className="absolute inset-4 border border-blue-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                                            <div className="absolute inset-8 border border-dashed border-green-500/30 rounded-full animate-[spin_20s_linear_infinite]"></div>

                                            {/* Core Glow */}
                                            <div className="absolute inset-0 bg-green-500/5 rounded-full blur-xl"></div>

                                            {/* Brain Icon */}
                                            <div className="relative z-10 w-20 h-20 bg-slate-900 rounded-full border border-green-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                                                <i className="fa-solid fa-brain text-3xl text-green-400"></i>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Nodes Container */}
                                    <div className="absolute inset-0">
                                        <PlanetNode
                                            id="report"
                                            icon="fa-solid fa-file-contract"
                                            color="blue"
                                            title="報告生成"
                                            positionClass="top-0 left-1/2 -translate-x-1/2"
                                            activeNode={activeNode}
                                            onHover={setActiveNode}
                                        />
                                        <PlanetNode
                                            id="analytics"
                                            icon="fa-solid fa-chart-pie"
                                            color="purple"
                                            title="數據分析"
                                            positionClass="bottom-0 left-1/2 -translate-x-1/2"
                                            activeNode={activeNode}
                                            onHover={setActiveNode}
                                        />
                                        <PlanetNode
                                            id="global"
                                            icon="fa-solid fa-globe"
                                            color="orange"
                                            title="全球合規"
                                            positionClass="left-0 top-1/2 -translate-y-1/2"
                                            activeNode={activeNode}
                                            onHover={setActiveNode}
                                        />
                                        <PlanetNode
                                            id="carbon"
                                            icon="fa-solid fa-leaf"
                                            color="teal"
                                            title="碳排管理"
                                            positionClass="right-0 top-1/2 -translate-y-1/2"
                                            activeNode={activeNode}
                                            onHover={setActiveNode}
                                        />
                                    </div>

                                    {/* Connecting Lines (SVG) */}
                                    <svg className={`absolute inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-500 ${activeNode ? 'opacity-20' : 'opacity-100'}`}>
                                        <ConnectionLine start={{ x: '50%', y: '15%' }} end={{ x: '50%', y: '40%' }} active={activeNode === 'report'} color="blue" />
                                        <ConnectionLine start={{ x: '50%', y: '85%' }} end={{ x: '50%', y: '60%' }} active={activeNode === 'analytics'} color="purple" />
                                        <ConnectionLine start={{ x: '15%', y: '50%' }} end={{ x: '40%', y: '50%' }} active={activeNode === 'global'} color="orange" />
                                        <ConnectionLine start={{ x: '85%', y: '50%' }} end={{ x: '60%', y: '50%' }} active={activeNode === 'carbon'} color="teal" />
                                    </svg>

                                    {/* Central Info Text (Dynamic Node Description) */}
                                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 text-center transition-all duration-500 z-40 ${activeNode ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
                                        <div className="bg-slate-900/95 backdrop-blur-xl p-6 rounded-2xl border border-green-500/30 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                                            <h4 className="text-2xl font-bold text-white mb-3">
                                                {activeNode === 'brain' && 'AI 智能驅動'}
                                                {activeNode === 'report' && '智能報告生成'}
                                                {activeNode === 'analytics' && '即時數據分析'}
                                                {activeNode === 'global' && '全球合規架構'}
                                                {activeNode === 'carbon' && '全方位碳管理'}
                                            </h4>
                                            <p className="text-base text-slate-300 leading-relaxed">
                                                {activeNode === 'brain' && '以數據為核心，驅動全方位 ESG 決策與自動化管理，實現企業永續轉型。'}
                                                {activeNode === 'report' && 'AI 自動產出符合 IFRS S1/S2 與 GRI 標準的合規報告書，大幅縮短編製時間。'}
                                                {activeNode === 'analytics' && '透過視覺化儀表板即時監控碳排放數據，並提供趨勢預測與異常警示。'}
                                                {activeNode === 'global' && '支援多國語言與法規架構，協助跨國企業輕鬆滿足各地區的 ESG 申報需求。'}
                                                {activeNode === 'carbon' && '涵蓋 ISO 14064-1 組織型溫室氣體盤查與範疇三數據計算，精準掌握碳帳本。'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Comparison Section (Interactive Tabs) */}
                <section id="comparison" className="relative z-10 py-24 bg-slate-900/50 border-y border-white/5">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">為什麼選擇 NetZeroPath？</h2>
                            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                                traditional的人工盤查已無法應對日益嚴格的國際法規。
                                NetZeroPath 透過 AI 自動化，為您帶來指數級的效率提升。
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-12">
                            {/* Left Column: Themes Navigation */}
                            <div className="lg:col-span-4 space-y-4">
                                <ComparisonTab
                                    id="efficiency"
                                    title="效率與速度"
                                    subtitle="Efficiency & Speed"
                                    icon="fa-solid fa-bolt"
                                    active={activeComparisonTab === 'efficiency'}
                                    onClick={() => setActiveComparisonTab('efficiency')}
                                />
                                <ComparisonTab
                                    id="cost"
                                    title="成本與效益"
                                    subtitle="Cost & Benefit"
                                    icon="fa-solid fa-coins"
                                    active={activeComparisonTab === 'cost'}
                                    onClick={() => setActiveComparisonTab('cost')}
                                />
                                <ComparisonTab
                                    id="data"
                                    title="數據與合規"
                                    subtitle="Data & Compliance"
                                    icon="fa-solid fa-database"
                                    active={activeComparisonTab === 'data'}
                                    onClick={() => setActiveComparisonTab('data')}
                                />
                                <ComparisonTab
                                    id="capability"
                                    title="能力與傳承"
                                    subtitle="Capability & Legacy"
                                    icon="fa-solid fa-user-graduate"
                                    active={activeComparisonTab === 'capability'}
                                    onClick={() => setActiveComparisonTab('capability')}
                                />
                            </div>

                            {/* Right Column: Visual Comparison Display */}
                            <div className="lg:col-span-8">
                                <div className="relative h-full min-h-[400px] rounded-3xl bg-slate-950 border border-white/10 overflow-hidden p-8 flex items-center">
                                    {/* Background Effects */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-950"></div>
                                    <div className="absolute top-0 right-0 w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                                    {/* Content Container */}
                                    <div className="relative z-10 w-full grid md:grid-cols-2 gap-8 items-center">

                                        {/* Traditional Side */}
                                        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 opacity-70 grayscale transition-all duration-500">
                                            <div className="text-center mb-4">
                                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Traditional</span>
                                                <h3 className="text-xl font-bold text-slate-300 mt-1">傳統人工模式</h3>
                                            </div>
                                            <div className="space-y-3">
                                                {getComparisonContent(activeComparisonTab).traditional.map((item, idx) => (
                                                    <div key={idx} className="flex items-start gap-3 text-slate-400">
                                                        <i className="fa-solid fa-xmark mt-1 text-red-500/50"></i>
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* NetZeroPath Side */}
                                        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-green-500/30 shadow-2xl shadow-green-500/10 relative transform scale-105 transition-all duration-500">
                                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600"></div>
                                            <div className="text-center mb-4">
                                                <span className="text-xs font-bold text-green-400 uppercase tracking-wider">AI-Powered</span>
                                                <div className="flex items-center justify-center gap-2 mt-1">
                                                    <i className="fa-solid fa-leaf text-green-500"></i>
                                                    <h3 className="text-2xl font-bold text-white">NetZeroPath</h3>
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                {getComparisonContent(activeComparisonTab).netZeroPath.map((item, idx) => (
                                                    <div key={idx} className="flex items-start gap-3">
                                                        <i className={`fa-solid fa-check-circle mt-1 ${getComparisonContent(activeComparisonTab).colorClass}`}></i>
                                                        <span className="text-white font-medium">{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* VS Badge */}
                                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center font-bold text-slate-500 text-xs z-20 hidden md:flex">
                                            VS
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process Visualization Section */}
                <section className="relative z-10 py-24 px-6 overflow-hidden">
                    <div className="container mx-auto max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">智能處理流程</h2>
                            <p className="text-slate-400">從原始數據到合規報告，全程自動化與透明化</p>
                        </div>

                        <div className="relative">
                            {/* Connecting Line */}
                            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 hidden md:block"></div>

                            <div className="grid md:grid-cols-4 gap-8 relative z-10">
                                <ProcessStep
                                    step="01"
                                    title="全域數據感知"
                                    icon="fa-solid fa-network-wired"
                                    description="AI 自動解析 ERP、IoT 與非結構化單據，即時構建企業 ESG 數據圖譜"
                                    active={hoveredStep === '01'}
                                    onMouseEnter={() => setHoveredStep('01')}
                                    onMouseLeave={() => setHoveredStep(null)}
                                    onClick={() => handleModuleSelect('ai-data-perception')}
                                />
                                <ProcessStep
                                    step="02"
                                    title="多重 Agent 協作"
                                    icon="fa-solid fa-people-group"
                                    description="碳盤查、風險與合規 Agent 交叉驗證，模擬人類專家團隊的決策邏輯"
                                    active={hoveredStep === '02'}
                                    onMouseEnter={() => setHoveredStep('02')}
                                    onMouseLeave={() => setHoveredStep(null)}
                                    onClick={() => handleModuleSelect('ai-multi-agent')}
                                />
                                <ProcessStep
                                    step="03"
                                    title="動態情境模擬"
                                    icon="fa-solid fa-chess-board"
                                    description="結合氣候模型與財務數據，預測未來風險並主動推薦最佳轉型策略"
                                    active={hoveredStep === '03'}
                                    onMouseEnter={() => setHoveredStep('03')}
                                    onMouseLeave={() => setHoveredStep(null)}
                                    onClick={() => handleModuleSelect('ai-scenario-sim')}
                                />
                                <ProcessStep
                                    step="04"
                                    title="專屬 AI 助理"
                                    icon="fa-solid fa-robot"
                                    description="深度理解企業背景與專案脈絡，提供個性化的即時問答與策略建議"
                                    active={hoveredStep === '04'}
                                    onMouseEnter={() => setHoveredStep('04')}
                                    onMouseLeave={() => setHoveredStep(null)}
                                    onClick={() => handleModuleSelect('ai-assistant')}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Module Ecosystem */}
                <section id="features" className="relative z-10 py-24 bg-slate-900/30">
                    <div className="container mx-auto max-w-6xl px-6">
                        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-4">全方位模組生態系</h2>
                                <p className="text-slate-400 max-w-xl">
                                    模組化架構設計，讓企業能根據發展階段靈活配置。
                                    從基礎盤查到高階財務揭露，一站式滿足所有需求。
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-400">IFRS S1/S2</span>
                                <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-400">GRI Standards</span>
                                <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-400">TCFD</span>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <ModuleCard
                                title="碳資產管理"
                                subtitle="Carbon Management"
                                icon="fa-solid fa-smog"
                                features={['ISO 14064-1 盤查', '範疇三排放計算', '減量目標設定']}
                                status="Active"
                                onClick={() => handleModuleSelect('carbon-mgmt')}
                            />
                            <ModuleCard
                                title="ESG 報告書"
                                subtitle="Sustainability Reporting"
                                icon="fa-solid fa-book-open"
                                features={['GRI 準則對應', '重大主題鑑別', '利害關係人議合']}
                                status="Active"
                                onClick={() => handleModuleSelect('esg-report-group')}
                            />
                            <ModuleCard
                                title="永續會計準則"
                                subtitle="SASB + IFRS S1"
                                icon="fa-solid fa-scale-unbalanced"
                                features={['產業特定指標', 'S1 一般揭露', '價值鏈分析']}
                                status="Active"
                                onClick={() => handleModuleSelect('sustainability-standards-overview')}
                            />
                            <ModuleCard
                                title="氣候財務揭露"
                                subtitle="Climate Disclosure"
                                icon="fa-solid fa-temperature-arrow-up"
                                features={['TCFD 架構分析', '氣候情境模擬', '財務衝擊量化']}
                                status="Active"
                                onClick={() => handleModuleSelect('climate-disclosure')}
                            />
                            <ModuleCard
                                title="績效與確信"
                                subtitle="Performance & Assurance"
                                icon="fa-solid fa-clipboard-check"
                                features={['KPI 數據管理', '合規自動檢核', '確信證據準備']}
                                status="Beta"
                                onClick={() => handleModuleSelect('esg-performance')}
                            />
                            <ModuleCard
                                title="風險管理"
                                subtitle="Risk Management"
                                icon="fa-solid fa-shield-halved"
                                features={['ERM 風險架構', '新興風險識別', '風險熱點分析']}
                                status="Planning"
                                onClick={() => handleModuleSelect('esg-governance-risk')}
                            />
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="relative z-10 py-32 px-6">
                    <div className="container mx-auto max-w-4xl">
                        <div className="relative rounded-3xl overflow-hidden p-12 text-center border border-white/10 bg-slate-900/50 shadow-2xl backdrop-blur-xl group hover:border-green-500/30 transition-colors duration-500">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">準備好升級您的永續策略了嗎？</h2>
                            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto relative z-10">
                                加入 NetZeroPath，體驗數據驅動的精準決策。
                                讓合規成為起點，永續成為競爭力。
                            </p>

                            <button
                                onClick={onGetStarted}
                                className="relative z-10 px-10 py-4 bg-white text-slate-950 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-lg hover:shadow-white/20 transform hover:-translate-y-1"
                            >
                                填寫需求單
                            </button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="relative z-10 pt-20 pb-10 border-t border-white/10 bg-slate-950 text-slate-400 text-sm">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
                            {/* Brand Column */}
                            <div className="lg:col-span-2">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                                        <i className="fa-solid fa-leaf text-white text-sm"></i>
                                    </div>
                                    <span className="text-xl font-bold text-white">NetZeroPath</span>
                                </div>
                                <p className="mb-6 leading-relaxed max-w-xs">
                                    賦能企業實現淨零轉型的 AI 智慧平台。讓數據成為驅動永續決策的核心動力。
                                </p>
                                <div className="flex gap-4">
                                    <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                                        <i className="fa-brands fa-linkedin-in"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                                        <i className="fa-brands fa-twitter"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                                        <i className="fa-brands fa-github"></i>
                                    </a>
                                </div>
                            </div>

                            {/* Links Columns */}
                            <div>
                                <h4 className="font-bold text-white mb-6">產品服務</h4>
                                <ul className="space-y-4">
                                    <li><a href="#" className="hover:text-green-400 transition-colors">功能特色</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">解決方案</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">價格方案</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">客戶案例</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold text-white mb-6">資源中心</h4>
                                <ul className="space-y-4">
                                    <li><a href="#" className="hover:text-green-400 transition-colors">說明文件</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">API 參考</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">部落格</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">社群論壇</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold text-white mb-6">關於我們</h4>
                                <ul className="space-y-4">
                                    <li><a href="#" className="hover:text-green-400 transition-colors">公司簡介</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">加入我們</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">聯絡我們</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">合作夥伴</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold text-white mb-6">法律條款</h4>
                                <ul className="space-y-4">
                                    <li><a href="#" className="hover:text-green-400 transition-colors">隱私權政策</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">服務條款</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">Cookie 政策</a></li>
                                    <li><a href="#" className="hover:text-green-400 transition-colors">資安聲明</a></li>
                                </ul>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                            <p>&copy; {new Date().getFullYear()} NetZeroPath. All rights reserved.</p>
                            <div className="flex items-center gap-6 text-xs">
                                <span className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    System Operational
                                </span>
                                <span>v2.5.0 (Beta)</span>
                            </div>
                        </div>
                    </div>
                </footer>
            </>
        </div>
    );
};

// Sub-components
const ComparisonItem: React.FC<{ label: string; value: string; icon: string; positive: boolean; highlight?: string }> = ({ label, value, icon, positive, highlight }) => (
    <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${positive ? 'bg-slate-800' : 'bg-slate-800/50'}`}>
            <i className={`${icon} ${positive ? highlight || 'text-white' : 'text-slate-600'}`}></i>
        </div>
        <div>
            <div className="text-sm text-slate-500 mb-1">{label}</div>
            <div className={`font-bold text-lg ${positive ? highlight || 'text-white' : 'text-slate-400'}`}>{value}</div>
        </div>
    </div>
);

const ProcessStep: React.FC<{ step: string; title: string; icon: string; description: string; active?: boolean; onClick?: () => void; onMouseEnter?: () => void; onMouseLeave?: () => void }> = ({ step, title, icon, description, active, onClick, onMouseEnter, onMouseLeave }) => {
    return (
        <div
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={`relative p-6 rounded-2xl border transition-all duration-300 group cursor-pointer hover:-translate-y-1 ${active ? 'bg-green-500/10 border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.1)]' : 'bg-slate-900 border-white/5 hover:border-green-500/20'}`}
        >
            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-lg bg-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-slate-400">
                {step}
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-xl transition-colors ${active ? 'bg-green-500/20 text-green-400' : 'bg-slate-800 text-slate-400 group-hover:text-green-400 group-hover:bg-green-500/10'}`}>
                <i className={icon}></i>
            </div>
            <h3 className="text-lg font-bold mb-2 group-hover:text-green-400 transition-colors">{title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
                {description}
            </p>
        </div>
    );
};

const ComparisonTab: React.FC<{ id: string; title: string; subtitle: string; icon: string; active: boolean; onClick: () => void }> = ({ id, title, subtitle, icon, active, onClick }) => (
    <div
        onClick={onClick}
        className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center gap-4 group ${active ? 'bg-slate-800 border-green-500/50 shadow-lg shadow-green-500/10 translate-x-2' : 'bg-slate-900/50 border-white/5 hover:bg-slate-800 hover:border-white/10'}`}
    >
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-colors ${active ? 'bg-green-500 text-white' : 'bg-slate-800 text-slate-500 group-hover:text-slate-300'}`}>
            <i className={icon}></i>
        </div>
        <div>
            <h3 className={`font-bold transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>{title}</h3>
            <p className="text-xs text-slate-500 uppercase tracking-wider">{subtitle}</p>
        </div>
        <i className={`fa-solid fa-chevron-right ml-auto transition-all ${active ? 'text-green-500 opacity-100' : 'text-slate-600 opacity-0 group-hover:opacity-50'}`}></i>
    </div>
);

const getComparisonContent = (tab: string) => {
    const content = {
        efficiency: {
            traditional: ['報告產出需 3-6 個月', '人工蒐集數據耗時費力', '跨部門溝通成本高昂'],
            netZeroPath: ['AI 即時生成合規報告', '自動化串接異質數據源', '縮短 90% 作業時間'],
            colorClass: 'text-green-400'
        },
        cost: {
            traditional: ['顧問費用高昂且逐年增加', '隱形溝通成本難以估算', '重複性投入無累積效益'],
            netZeroPath: ['訂閱制節省 70% 以上成本', '將預算轉投入實質減碳', '資產化流程長期受益'],
            colorClass: 'text-blue-400'
        },
        data: {
            traditional: ['數據散落於 Excel 難管理', '人工計算易有人為錯誤', '缺乏完整數據溯源軌跡'],
            netZeroPath: ['單一真相來源 (SSOT)', 'AI 雙重驗證確保準確', '完整數位軌跡一鍵確信'],
            colorClass: 'text-purple-400'
        },
        capability: {
            traditional: ['高度依賴外部顧問', '人員離職導致經驗斷層', '被動因應法規變動'],
            netZeroPath: ['AI 賦能內部團隊', '知識內化建立永續體質', '主動預警與策略建議'],
            colorClass: 'text-orange-400'
        }
    };
    return content[tab as keyof typeof content] || content.efficiency;
};

const ModuleCard: React.FC<{ title: string; subtitle: string; icon: string; features: string[]; status: string; onClick?: () => void }> = ({ title, subtitle, icon, features, status, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="p-6 rounded-2xl bg-slate-900 border border-white/5 hover:border-green-500/30 transition-all group hover:-translate-y-1 cursor-pointer"
        >
            <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                    <i className={`${icon} text-xl text-slate-400 group-hover:text-green-400`}></i>
                </div>
                <span className={`text-xs px-2 py-1 rounded border ${status === 'Active' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-slate-700 border-slate-600 text-slate-400'}`}>
                    {status}
                </span>
            </div>

            <h3 className="text-lg font-bold mb-1">{title}</h3>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">{subtitle}</p>

            <ul className="space-y-2">
                {features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                        <i className="fa-solid fa-check text-green-500/50 text-xs"></i>
                        {feature}
                    </li>
                ))}
            </ul>
        </div>
    );
};

const ConnectionLine: React.FC<{ start: { x: string; y: string }; end: { x: string; y: string }; active: boolean; color: string }> = ({ start, end, active, color }) => {
    const colorClasses: Record<string, string> = {
        blue: 'text-blue-500',
        purple: 'text-purple-500',
        orange: 'text-orange-500',
        teal: 'text-teal-500',
    };

    return (
        <line
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke="currentColor"
            strokeWidth={active ? "2" : "1"}
            strokeDasharray="4 8"
            className={`transition-all duration-500 ${active ? `${colorClasses[color]} opacity-100` : 'text-slate-700 opacity-30'}`}
        >
            {active && (
                <animate attributeName="stroke-dashoffset" from="12" to="0" dur="1s" repeatCount="indefinite" />
            )}
        </line>
    );
};

const PlanetNode: React.FC<{
    id: string;
    icon: string;
    color: string;
    title: string;
    positionClass: string;
    activeNode: string | null;
    onHover: (id: string | null) => void;
}> = ({ id, icon, color, title, positionClass, activeNode, onHover }) => {
    const isActive = activeNode === id;
    const isOtherActive = activeNode !== null && !isActive;

    const colorClasses: Record<string, string> = {
        blue: 'border-blue-500/50 text-blue-400 shadow-blue-500/20 bg-blue-500/10',
        purple: 'border-purple-500/50 text-purple-400 shadow-purple-500/20 bg-purple-500/10',
        orange: 'border-orange-500/50 text-orange-400 shadow-orange-500/20 bg-orange-500/10',
        teal: 'border-teal-500/50 text-teal-400 shadow-teal-500/20 bg-teal-500/10',
    };

    return (
        <>
            {/* Hitbox (Transparent, stays in orbit) */}
            <div
                className={`absolute ${positionClass} w-28 h-28 z-30 cursor-pointer rounded-full`}
                onMouseEnter={() => onHover(id)}
                onMouseLeave={() => onHover(null)}
            ></div>

            {/* Visual Node (Stays in place, scales on hover) */}
            <div className={`absolute ${positionClass} transition-all duration-500 pointer-events-none z-20 ${isActive ? 'scale-125' : isOtherActive ? 'opacity-20 scale-90 grayscale' : 'scale-100'}`}>
                {/* Planet Icon */}
                <div className={`w-24 h-24 rounded-full border-2 flex items-center justify-center backdrop-blur-md transition-all duration-300 ${isActive ? colorClasses[color] : 'bg-slate-900/80 border-white/10 text-slate-400'}`}>
                    <i className={`${icon} text-3xl`}></i>
                </div>

                {/* Label (Always visible, fades out when other active) */}
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap transition-all duration-300 ${isActive ? 'opacity-0 translate-y-1' : isOtherActive ? 'opacity-0' : 'opacity-70 text-slate-400'}`}>
                    <span className="text-sm font-bold">{title}</span>
                </div>
            </div>
        </>
    );
};
