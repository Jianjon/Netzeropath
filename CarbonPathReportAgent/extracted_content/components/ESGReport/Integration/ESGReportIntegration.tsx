import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Types for the Multi-Agent System
interface AgentStatus {
    id: string;
    name: string;
    role: 'Editor' | 'DataIntegrator' | 'Writer' | 'Auditor' | 'Assurance';
    status: 'idle' | 'working' | 'completed' | 'error';
    message?: string;
}

interface ReportSection {
    id: string;
    title: string;
    content: string;
    status: 'pending' | 'drafting' | 'review' | 'approved';
    assignedAgent: string;
}

export const ESGReportIntegration: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'overview' | 'data' | 'editor' | 'assurance'>('overview');
    const [isGenerating, setIsGenerating] = useState(false);

    // Mock Agents State
    const [agents, setAgents] = useState<AgentStatus[]>([
        { id: 'editor', name: '總編輯 (Editor-in-Chief)', role: 'Editor', status: 'idle', message: '等待指令...' },
        { id: 'integrator', name: '數據整合師 (Data Integrator)', role: 'DataIntegrator', status: 'idle', message: '準備同步數據...' },
        { id: 'writer', name: '內容撰稿人 (Content Writer)', role: 'Writer', status: 'idle', message: '等待大綱...' },
        { id: 'auditor', name: '合規稽核員 (Compliance Auditor)', role: 'Auditor', status: 'idle', message: '待命...' },
    ]);

    // Mock Report Sections
    const [sections, setSections] = useState<ReportSection[]>([
        { id: 's1', title: '1. 關於本報告書', content: '本報告書依循 GRI 準則編製...', status: 'approved', assignedAgent: 'writer' },
        { id: 's2', title: '2. 永續經營策略', content: '...', status: 'drafting', assignedAgent: 'writer' },
        { id: 's3', title: '3. 重大主題分析', content: '...', status: 'pending', assignedAgent: 'integrator' },
        { id: 's4', title: '4. 環境績效 (E)', content: '...', status: 'pending', assignedAgent: 'integrator' },
        { id: 's5', title: '5. 社會共融 (S)', content: '...', status: 'pending', assignedAgent: 'integrator' },
        { id: 's6', title: '6. 公司治理 (G)', content: '...', status: 'pending', assignedAgent: 'integrator' },
    ]);

    const handleStartProject = () => {
        // Simulate Agent Workflow
        setAgents(prev => prev.map(a => a.id === 'editor' ? { ...a, status: 'working', message: '正在規劃報告架構...' } : a));
        setTimeout(() => {
            setAgents(prev => prev.map(a => a.id === 'editor' ? { ...a, status: 'completed', message: '架構規劃完成' } : a));
            setActiveTab('data');
        }, 1500);
    };

    const handleSyncData = () => {
        setAgents(prev => prev.map(a => a.id === 'integrator' ? { ...a, status: 'working', message: '正在從 M1, M2, M3 模組提取數據...' } : a));
        setTimeout(() => {
            setAgents(prev => prev.map(a => a.id === 'integrator' ? { ...a, status: 'completed', message: '數據同步完成 (100%)' } : a));
            // Update sections status
            setSections(prev => prev.map(s => s.assignedAgent === 'integrator' ? { ...s, status: 'drafting', assignedAgent: 'writer' } : s));
        }, 2000);
    };

    const handleExportPdf = async () => {
        setIsGenerating(true);
        const input = document.getElementById('report-preview');
        if (input) {
            try {
                const canvas = await html2canvas(input, { scale: 2 });
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const imgHeight = (canvas.height * pdfWidth) / canvas.width;

                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;

                while (heightLeft >= 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                    heightLeft -= pdfHeight;
                }

                pdf.save('ESG_Report_2024.pdf');
            } catch (error) {
                console.error('PDF Export failed', error);
            }
        }
        setIsGenerating(false);
    };

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar / Agent Status Panel */}
            <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                        <i className="fa-solid fa-robot mr-3 text-blue-600"></i>
                        AI 協作中心
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">Multi-Agent System</p>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {agents.map(agent => (
                        <div key={agent.id} className={`p-4 rounded-lg border ${agent.status === 'working' ? 'border-blue-400 bg-blue-50' : 'border-gray-200 bg-white'}`}>
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-semibold text-gray-700 text-sm">{agent.name}</span>
                                {agent.status === 'working' && <i className="fa-solid fa-spinner fa-spin text-blue-500"></i>}
                                {agent.status === 'completed' && <i className="fa-solid fa-check-circle text-green-500"></i>}
                            </div>
                            <p className="text-xs text-gray-500">{agent.message}</p>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <button onClick={() => navigate('/')} className="w-full py-2 text-gray-600 hover:text-gray-900 text-sm">
                        <i className="fa-solid fa-arrow-left mr-2"></i>返回首頁
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Navigation */}
                <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
                    <div className="flex space-x-6">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            專案總覽
                        </button>
                        <button
                            onClick={() => setActiveTab('data')}
                            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'data' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            數據整合
                        </button>
                        <button
                            onClick={() => setActiveTab('editor')}
                            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'editor' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            報告編輯
                        </button>
                        <button
                            onClick={() => setActiveTab('assurance')}
                            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'assurance' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            確信預備
                        </button>
                    </div>
                    <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-500">上次儲存: 剛剛</span>
                        <button
                            onClick={handleExportPdf}
                            disabled={isGenerating}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center shadow-sm"
                        >
                            {isGenerating ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : <i className="fa-solid fa-file-export mr-2"></i>}
                            匯出報告
                        </button>
                    </div>
                </header>

                {/* Tab Content */}
                <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
                    {activeTab === 'overview' && (
                        <div className="max-w-4xl mx-auto space-y-6">
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                                <h1 className="text-2xl font-bold text-gray-900 mb-4">2024 永續報告書編製專案</h1>
                                <p className="text-gray-600 mb-6">
                                    歡迎使用 NetZeroPath 智能報告編製系統。本模組將協助您整合來自碳管理、重大性分析與氣候揭露模組的數據，
                                    並透過 AI Agent 協作，高效產出符合 GRI 與 SASB 標準的永續報告書。
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                        <div className="text-blue-600 font-bold mb-1">目標準則</div>
                                        <div className="text-gray-900">GRI 2021, SASB</div>
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                                        <div className="text-green-600 font-bold mb-1">報告邊界</div>
                                        <div className="text-gray-900">合併財務報表範疇</div>
                                    </div>
                                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                                        <div className="text-purple-600 font-bold mb-1">確信等級</div>
                                        <div className="text-gray-900">有限確信 (Limited)</div>
                                    </div>
                                </div>
                                <button
                                    onClick={handleStartProject}
                                    className="w-full bg-gray-900 hover:bg-black text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    開始執行專案
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'data' && (
                        <div className="max-w-5xl mx-auto">
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="text-lg font-bold text-gray-900">數據來源整合</h3>
                                    <button
                                        onClick={handleSyncData}
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                                    >
                                        <i className="fa-solid fa-sync mr-2"></i>同步最新數據
                                    </button>
                                </div>
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-3 font-medium">模組來源</th>
                                            <th className="px-6 py-3 font-medium">數據項目</th>
                                            <th className="px-6 py-3 font-medium">狀態</th>
                                            <th className="px-6 py-3 font-medium">最後更新</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        <tr>
                                            <td className="px-6 py-4">M1 碳管理</td>
                                            <td className="px-6 py-4">範疇一/二/三排放量</td>
                                            <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">已同步</span></td>
                                            <td className="px-6 py-4 text-gray-500">2024/05/20</td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">M2 重大性分析</td>
                                            <td className="px-6 py-4">重大主題矩陣、利害關係人</td>
                                            <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">已同步</span></td>
                                            <td className="px-6 py-4 text-gray-500">2024/05/18</td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">M4 氣候揭露</td>
                                            <td className="px-6 py-4">TCFD 實體/轉型風險財務影響</td>
                                            <td className="px-6 py-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">待更新</span></td>
                                            <td className="px-6 py-4 text-gray-500">2024/04/30</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'editor' && (
                        <div className="flex gap-6 h-full">
                            {/* Outline */}
                            <div className="w-1/4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-y-auto">
                                <div className="p-4 border-b border-gray-100 font-bold text-gray-800">章節大綱</div>
                                <div className="p-2">
                                    {sections.map(section => (
                                        <div key={section.id} className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer text-sm text-gray-700">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="font-medium">{section.title}</span>
                                                {section.status === 'approved' && <i className="fa-solid fa-check text-green-500 text-xs"></i>}
                                            </div>
                                            <div className="text-xs text-gray-400">{section.assignedAgent === 'writer' ? 'AI 撰寫中...' : '待處理'}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Editor Area */}
                            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-8 overflow-y-auto" id="report-preview">
                                <div className="max-w-3xl mx-auto prose prose-slate">
                                    <h1>2024 永續報告書</h1>
                                    <p className="lead">本報告書依循全球永續性報告協會 (GRI) 發布之通用準則 2021 版編製...</p>

                                    <h2>1. 關於本報告書</h2>
                                    <p>
                                        NetZeroPath 致力於透過科技創新，協助企業達成淨零轉型。本年度報告書範疇涵蓋...
                                    </p>

                                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 my-6 not-prose">
                                        <h4 className="text-blue-800 font-bold mb-2">AI 數據洞察</h4>
                                        <p className="text-sm text-blue-700">
                                            根據 M1 模組數據，本年度範疇一排放量較基準年下降 12%，主要歸因於鍋爐設備電氣化專案的成功執行。
                                        </p>
                                    </div>

                                    <h2>2. 重大主題分析</h2>
                                    <p>
                                        本公司透過雙重重大性分析 (Double Materiality)，鑑別出 8 項對公司營運及外部環境最具影響力之議題...
                                    </p>
                                    {/* Placeholder for Matrix */}
                                    <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center text-gray-400 my-6">
                                        [重大主題矩陣圖表區]
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'assurance' && (
                        <div className="max-w-5xl mx-auto">
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">確信預備 (Assurance Readiness)</h2>
                                <p className="text-gray-600 mb-8">
                                    本系統已為您建立完整的數據履歷 (Data Lineage)。點擊下方項目即可查看原始憑證與計算邏輯，
                                    並可直接匯出給第三方查證單位。
                                </p>

                                <div className="space-y-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4">
                                                <i className="fa-solid fa-file-contract"></i>
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-medium text-gray-900">GRI 305-1 直接 (範疇一) 溫室氣體排放</div>
                                                <div className="text-sm text-gray-500">數據來源: M1 碳管理模組 | 憑證數量: 24 份</div>
                                            </div>
                                            <div className="text-right">
                                                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                                    資料完整
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};
