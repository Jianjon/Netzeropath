import React, { useState } from 'react';
import { SideNav } from './SideNav';
import { TopBar } from './TopBar';
import { View } from '../../types';
import { GlobalAssistant } from '../GlobalAssistant';
import { TCFDAgentService } from '../../services/TCFDAgentService';

interface MainLayoutProps {
    children: React.ReactNode;
    activeView: View;
    onNavigate: (view: View) => void;
    onLogout: () => void;
    breadcrumbs?: string[];
    userEmail?: string;
    userName?: string;
    isAssistantOpen?: boolean;
    onToggleAssistant?: () => void;
    projectName?: string;

    // Global Assistant Props
    agentService?: TCFDAgentService;
    profile?: any;
    setProfile?: React.Dispatch<React.SetStateAction<any>>;
    assistantMessages?: { role: 'user' | 'assistant', content: string }[];
    setAssistantMessages?: React.Dispatch<React.SetStateAction<{ role: 'user' | 'assistant', content: string }[]>>;
    sidebarWidth?: number;
    setSidebarWidth?: React.Dispatch<React.SetStateAction<number>>;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
    children,
    activeView,
    onNavigate,
    onLogout,
    breadcrumbs,
    userEmail,
    userName,
    isAssistantOpen = false,
    onToggleAssistant,
    projectName,
    agentService,
    profile,
    setProfile,
    assistantMessages,
    setAssistantMessages,
    sidebarWidth,
    setSidebarWidth
}) => {
    return (
        <div className="flex h-screen bg-gray-50 font-sans antialiased text-slate-900">
            {/* Left Sidebar */}
            <SideNav
                activeView={activeView}
                onNavigate={onNavigate}
                userEmail={userEmail}
                userName={userName}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TopBar
                    activeView={activeView}
                    onToggleAssistant={onToggleAssistant || (() => { })}
                    isAssistantOpen={isAssistantOpen}
                    onLogout={onLogout}
                    breadcrumbs={breadcrumbs}
                    projectName={projectName}
                />

                <main className="flex-1 overflow-auto p-8 scroll-smooth">
                    <div className="max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>

            {/* Global Assistant */}
            {/* {agentService && profile && setProfile && assistantMessages && setAssistantMessages && sidebarWidth && setSidebarWidth && (
                <GlobalAssistant
                    isOpen={isAssistantOpen}
                    onClose={onToggleAssistant || (() => { })}
                    agentService={agentService}
                    profile={profile}
                    setProfile={setProfile}
                    messages={assistantMessages}
                    setMessages={setAssistantMessages}
                    sidebarWidth={sidebarWidth}
                    setSidebarWidth={setSidebarWidth}
                    currentStep={0} // Default or map from activeView
                    contextData={{ activeView }} // Pass active view as context
                />
            )} */}
        </div>
    );
};
