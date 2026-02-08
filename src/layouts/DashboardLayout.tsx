import { useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { AIAssistantSidebar } from '../components/layout/AIAssistantSidebar';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isAIOpen, setIsAIOpen] = useState(false);

    // Close mobile sidebar on route change? (Handled inside sidebar links usually)

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Left Sidebar */}
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            {/* Main Content Area */}
            <div className="md:pl-64 flex flex-col min-h-screen transition-all duration-300">

                {/* Top Navbar */}
                <Navbar
                    onMenuClick={() => setIsSidebarOpen(true)}
                    onAIToggle={() => setIsAIOpen(!isAIOpen)}
                    isAIOpen={isAIOpen}
                />

                {/* Content Canvas */}
                <main className={`
                    flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden relative
                    transition-all duration-300 ease-in-out
                    ${isAIOpen ? 'mr-96' : ''}
                `}>
                    {children}
                </main>
            </div>

            {/* Right AI Sidebar */}
            <AIAssistantSidebar isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
        </div>
    );
}
