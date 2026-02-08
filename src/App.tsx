/**
 * IFRS S1/S2 Multi-Agent Platform - Main App Component
 */
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CompanyProfilePage, ProfileWizard } from './modules/company-profile';
import { SASBWizard } from './modules/sasb-wizard';
import { TCFDWizard } from './modules/tcfd-wizard';
import { S1Wizard } from './modules/ifrs-s1-wizard';
import { S2Wizard } from './modules/ifrs-s2-wizard';
import { TNFDWizard } from './modules/tnfd-wizard/TNFDWizard';
import { SettingsPage } from './modules/settings';
import { ModuleProvider } from './contexts/ModuleContext';
import { AIAssistantProvider } from './contexts/AIAssistantContext';
import { AgentProvider } from './contexts/AgentContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import {
    Building2,
    FileText,
    Cloud,
    Calculator,
    Bot,
    Factory,
    ChevronRight,
    Leaf,
} from 'lucide-react';

// Module Status Types
type ModuleStatus = 'locked' | 'available' | 'in-progress' | 'complete';

interface ModuleInfo {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    status: ModuleStatus;
    path: string;
    dependencies: string[];
}



// Module Card Component
function ModuleCard({ module }: { module: ModuleInfo }) {
    const statusStyles = {
        locked: 'bg-slate-700/50 text-slate-500 cursor-not-allowed',
        available: 'bg-slate-800 hover:bg-slate-700 text-white cursor-pointer',
        'in-progress': 'bg-accent-600/20 border-accent-500 text-accent-400',
        complete: 'bg-primary-600/20 border-primary-500 text-primary-400',
    };

    const statusLabels = {
        locked: '尚未解鎖',
        available: '可開始',
        'in-progress': '進行中',
        complete: '已完成',
    };

    return (
        <Link
            to={module.status !== 'locked' ? module.path : '#'}
            className={`block p-6 rounded-2xl border transition-all duration-300 animate-slide-up ${statusStyles[module.status]
                } ${module.status !== 'locked' ? 'hover:scale-[1.02] hover:shadow-xl hover:shadow-primary-500/10' : ''}`}
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${module.status === 'locked' ? 'bg-slate-700' : 'gradient-primary'
                    }`}>
                    {module.icon}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${module.status === 'complete' ? 'bg-primary-500/20 text-primary-400' :
                    module.status === 'in-progress' ? 'bg-accent-500/20 text-accent-400' :
                        'bg-slate-700 text-slate-400'
                    }`}>
                    {statusLabels[module.status]}
                </span>
            </div>
            <h3 className="text-lg font-semibold mb-2">{module.name}</h3>
            <p className="text-sm text-slate-400 mb-4">{module.description}</p>
            {module.status !== 'locked' && (
                <div className="flex items-center text-sm text-primary-400">
                    <span>開始</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                </div>
            )}
        </Link>
    );
}

// Home Page
function HomePage() {
    const modules: ModuleInfo[] = [
        {
            id: 'company-profile',
            name: 'M0 企業輪廓',
            description: '建立企業基本資料與財務邊界',
            icon: <Building2 className="w-6 h-6 text-white" />,
            status: 'complete',
            path: '/modules/company-profile',
            dependencies: [],
        },
        {
            id: 'sasb',
            name: 'M1 SASB 標準',
            description: '識別行業重大永續議題與指標',
            icon: <Factory className="w-6 h-6 text-white" />,
            status: 'available',
            path: '/modules/sasb',
            dependencies: ['company-profile'],
        },
        {
            id: 'ifrs-s1',
            name: 'M2 IFRS S1',
            description: '一般性永續財務揭露要求 (治理與策略)',
            icon: <FileText className="w-6 h-6 text-white" />,
            status: 'available',
            path: '/modules/ifrs-s1',
            dependencies: ['sasb'],
        },
        {
            id: 'tcfd',
            name: 'M3 TCFD 氣候風險',
            description: '氣候風險識別、情境分析與財務量化',
            icon: <Cloud className="w-6 h-6 text-white" />,
            status: 'available',
            path: '/modules/tcfd',
            dependencies: ['ifrs-s1'],
        },
        {
            id: 'tnfd',
            name: 'M3.5 TNFD 自然風險',
            description: '自然相關風險評估 (LEAP 方法學)',
            icon: <Leaf className="w-6 h-6 text-white" />,
            status: 'available',
            path: '/modules/tnfd',
            dependencies: ['tcfd'],
        },
        {
            id: 'ifrs-s2',
            name: 'M4 IFRS S2',
            description: '氣候相關揭露整合與財務衝擊量化',
            icon: <Calculator className="w-6 h-6 text-white" />,
            status: 'available',
            path: '/modules/ifrs-s2',
            dependencies: ['tcfd'],
        },
    ];

    return (
        <div className="min-h-screen gradient-mesh">
            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-6 animate-fade-in">
                        <Bot className="w-4 h-4 mr-2" />
                        Multi-Agent AI 驅動
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
                        IFRS S1/S2
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
                            永續財務揭露平台
                        </span>
                    </h1>
                    <p className="text-lg text-slate-400 mb-8 max-w-3xl mx-auto animate-slide-up leading-relaxed">
                        本平台採用 Google ADK Multi-Agent 架構，內建 60+ 個專業 AI Agent，
                        協助您從 SASB 開始，循序漸進完成 TCFD、TNFD 與 IFRS S1/S2 的整合性揭露。
                        資料全程在地化加密存儲，確保最高等級的隱私安全。
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up mb-16">
                        <Link
                            to="/modules/company-profile"
                            className="px-8 py-3 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/20"
                        >
                            開始專案
                        </Link>
                        <Link
                            to="/assistant"
                            className="px-8 py-3 rounded-xl glass hover:bg-slate-700 text-white font-semibold transition-colors border border-slate-600"
                        >
                            AI 諮詢
                        </Link>
                    </div>

                    {/* Feature Highlights (3 Key Points) */}
                    <div className="grid md:grid-cols-3 gap-6 text-left animate-slide-up">
                        <div className="p-6 rounded-2xl glass border border-slate-700/50 hover:border-slate-600 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                                <FileText className="w-6 h-6 text-blue-400" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">合法合規 (Compliant)</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                嚴格遵循 IFRS S1/S2、TCFD 與 TNFD 國際準則，內建合規檢核 Agent，確保揭露內容符合金管會與國際要求。
                            </p>
                        </div>
                        <div className="p-6 rounded-2xl glass border border-slate-700/50 hover:border-slate-600 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                                <Bot className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">多重代理人 (Multi-Agents)</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                模擬真實顧問團隊，由「研究員」、「策略師」與「稽核員」三種 AI 角色協作，提供專業且具邏輯的建議。
                            </p>
                        </div>
                        <div className="p-6 rounded-2xl glass border border-slate-700/50 hover:border-slate-600 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4">
                                <Building2 className="w-6 h-6 text-green-400" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">資料安全 (Local Security)</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                採用 Hybrid 架構，敏感財務數據僅存於本地 (Local DB)，僅將必要的去識別化資訊傳送至雲端進行 AI 運算。
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Workflow Visualization Section */}
            <section className="py-20 px-4 bg-slate-800/20 border-y border-slate-800">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-white">智慧數據生態系 (Data Ecosystem)</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            NetZeroPath 透過兩條並行數據流，將企業基礎資料轉化為合規與財務雙重產出。
                        </p>
                    </div>

                    <div className="relative p-8 rounded-3xl bg-slate-900/50 border border-slate-700/50 overflow-hidden">
                        {/* Background Decoration */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

                        {/* 
                            Layout Strategy:
                            Col 1 (Foundation): M0 -> M1
                            Col 2 (Risk Engines): M3 & M3.5 (The Core)
                            Col 3 (Reporting): M2 (Governance) & M4 (Financials)
                        */}
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

                            {/* Column 1: Foundation (M0 & M1) */}
                            <div className="lg:col-span-3 flex flex-col gap-6">
                                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 relative group transition-colors hover:border-blue-500/30 flex-1">
                                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 hidden lg:block z-20">
                                        <ChevronRight className="w-6 h-6 text-slate-600 group-hover:text-blue-500 transition-colors" />
                                    </div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                                            <Building2 className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-bold text-lg text-white">M0 企業輪廓</h3>
                                    </div>
                                    <div className="text-xs text-slate-400 mb-2">基礎設施 (Infrastructure)</div>
                                    <ul className="space-y-2">
                                        <li className="flex items-start text-xs text-slate-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 mr-2 shrink-0"></span>
                                            定義財務邊界與營運據點
                                        </li>
                                        <li className="flex items-start text-xs text-slate-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 mr-2 shrink-0"></span>
                                            整合 ERP/財務基礎數據
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 relative group transition-colors hover:border-indigo-500/30 flex-1">
                                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 hidden lg:block z-20">
                                        <ChevronRight className="w-6 h-6 text-slate-600 group-hover:text-indigo-500 transition-colors" />
                                    </div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                                            <Factory className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-bold text-lg text-white">M1 SASB 標準</h3>
                                    </div>
                                    <div className="text-xs text-slate-400 mb-2">產業定位 (Industry)</div>
                                    <ul className="space-y-2">
                                        <li className="flex items-start text-xs text-slate-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 mr-2 shrink-0"></span>
                                            識別 SICS 行業分類
                                        </li>
                                        <li className="flex items-start text-xs text-slate-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 mr-2 shrink-0"></span>
                                            定義重大性永續議題
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Column 2: Risk Analysis Engines (M3 + M3.5) */}
                            <div className="lg:col-span-5 flex flex-col justify-center relative">
                                <div className="absolute inset-0 border-x border-slate-800/50 -mx-3 hidden lg:block"></div>

                                <div className="p-6 rounded-3xl bg-slate-900 border border-purple-500/30 shadow-2xl shadow-purple-900/10 relative z-10 h-full flex flex-col">
                                    <div className="absolute -right-3 top-2/3 -translate-y-1/2 hidden lg:block z-20">
                                        <ChevronRight className="w-8 h-8 text-slate-600 animate-pulse text-purple-500" />
                                    </div>

                                    <h3 className="text-purple-400 font-bold mb-6 flex items-center gap-2 text-xl">
                                        <Cloud className="w-6 h-6" />
                                        風險模擬引擎 (Risk Engine)
                                    </h3>

                                    <div className="flex-1 space-y-4">
                                        {/* M3 Card */}
                                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 transition-colors">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="font-bold text-white text-lg">M3 TCFD 氣候風險</span>
                                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/20">Climate</span>
                                            </div>
                                            <p className="text-sm text-slate-300 mb-3">實體風險與轉型風險財務衝擊模擬</p>
                                            <div className="p-2 rounded bg-slate-950/50 text-xs text-slate-500 font-mono border border-slate-800">
                                                Input: M0 Location + M1 Topics
                                            </div>
                                        </div>

                                        {/* M3.5 Card */}
                                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-green-500/50 transition-colors">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="font-bold text-white text-lg">M3.5 TNFD 自然風險</span>
                                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/20">Nature</span>
                                            </div>
                                            <p className="text-sm text-slate-300 mb-3">LEAP 方法學與自然依賴度分析</p>
                                            <div className="p-2 rounded bg-slate-950/50 text-xs text-slate-500 font-mono border border-slate-800">
                                                Input: ENCORE Data + Biomes
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Column 3: Output & Governance (M2 & M4) */}
                            <div className="lg:col-span-4 flex flex-col gap-6">

                                {/* M2: Governance & Strategy (Final Output 1) */}
                                <div className="flex-1 p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-slate-900 border border-blue-500/40 relative shadow-lg shadow-blue-500/5 group">
                                    <div className="absolute top-0 right-0 px-3 py-1 bg-blue-500 text-white text-[10px] font-bold rounded-bl-xl rounded-tr-xl">
                                        FINAL OUTPUT 1
                                    </div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2.5 rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/20">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-white">M2 IFRS S1 總綱</h3>
                                            <div className="text-xs text-blue-400">治理與策略 (Governance)</div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-300 leading-relaxed mb-3">
                                        整合全組織的永續治理架構、策略韌性與風險管理流程。
                                    </p>
                                    <div className="p-3 rounded-xl bg-slate-950/50 border border-blue-500/20">
                                        <div className="text-xs text-slate-400 mb-1">關鍵產出 (Key Deliverables)</div>
                                        <div className="flex flex-wrap gap-2">
                                            <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-300 text-[10px] border border-blue-500/20">Board Oversight</span>
                                            <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-300 text-[10px] border border-blue-500/20">Risk Mgmt Process</span>
                                        </div>
                                    </div>
                                </div>

                                {/* M4: Financial Impact (Final Output 2) */}
                                <div className="flex-1 p-6 rounded-2xl bg-gradient-to-br from-emerald-900/20 to-slate-900 border border-emerald-500/40 relative shadow-lg shadow-emerald-500/5 group">
                                    <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-bl-xl rounded-tr-xl">
                                        FINAL OUTPUT 2
                                    </div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
                                            <Calculator className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-xl text-white">M4 IFRS S2 氣候揭露</h3>
                                            <div className="text-sm text-emerald-400">財務量化 (Financials)</div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-slate-950/80 p-3 rounded-xl border border-emerald-500/20 text-center group-hover:border-emerald-500/40 transition-colors">
                                            <div className="text-emerald-400 font-mono font-bold text-lg mb-1">CapEx</div>
                                            <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">資產重估/減損</div>
                                        </div>
                                        <div className="bg-slate-950/80 p-3 rounded-xl border border-emerald-500/20 text-center group-hover:border-emerald-500/40 transition-colors">
                                            <div className="text-emerald-400 font-mono font-bold text-lg mb-1">OpEx</div>
                                            <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">碳價/營運成本</div>
                                        </div>

                                        <div className="col-span-2 bg-slate-950/80 p-4 rounded-xl border border-emerald-500/20 group-hover:border-emerald-500/40 transition-colors">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm text-slate-300">營收風險 (Revenue at Risk)</span>
                                                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">Analyzed</span>
                                            </div>
                                            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                                <div className="h-full w-[85%] bg-gradient-to-r from-emerald-600 to-emerald-400 animate-pulse"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Modules Checkpoints Section */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl font-bold mb-8 text-center">專案進度管理</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {modules.map((module, index) => (
                            <div key={module.id} style={{ animationDelay: `${index * 100}ms` }}>
                                <ModuleCard module={module} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

// Modules Page (placeholder)
function ModulesPage() {
    return (
        <div className="min-h-screen gradient-mesh py-16 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-3xl font-bold mb-4">模組總覽</h1>
                <p className="text-slate-400">選擇一個模組開始您的永續揭露旅程</p>
            </div>
        </div>
    );
}

// Main App
function App() {
    return (
        <ModuleProvider>
            <AgentProvider>
                <AIAssistantProvider>
                    <Router>
                        <DashboardLayout>
                            <Routes>
                                <Route path="/" element={<HomePage />} />
                                <Route path="/modules" element={<ModulesPage />} />
                                <Route path="/modules/company-profile" element={<ProfileWizard />} />
                                <Route path="/modules/company-profile/wizard" element={<ProfileWizard />} />
                                <Route path="/modules/sasb" element={<SASBWizard />} />
                                <Route path="/modules/sasb/wizard" element={<SASBWizard />} />
                                <Route path="/modules/tcfd" element={<TCFDWizard />} />
                                <Route path="/modules/tcfd/wizard" element={<TCFDWizard />} />
                                <Route path="/modules/ifrs-s1" element={<S1Wizard />} />
                                <Route path="/modules/ifrs-s1/wizard" element={<S1Wizard />} />
                                <Route path="/modules/ifrs-s2" element={<S2Wizard />} />
                                <Route path="/modules/ifrs-s2/wizard" element={<S2Wizard />} />
                                <Route path="/modules/tnfd" element={<TNFDWizard />} />
                                <Route path="/assistant" element={
                                    <div className="p-8 text-center text-slate-500">
                                        <h3>AI Assistant has moved to the sidebar!</h3>
                                        <p>Click the "AI Assistant" button in the top right to open.</p>
                                    </div>
                                } />
                                <Route path="/settings" element={<SettingsPage />} />
                            </Routes>
                        </DashboardLayout>
                    </Router>
                </AIAssistantProvider>
            </AgentProvider>
        </ModuleProvider>
    );
}

export default App;
