import {
    Zap, Building2, FileText, Cloud, Factory, Calculator,
    Settings, LogOut, ChevronRight, LayoutDashboard, Leaf
} from 'lucide-react';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

import type { ModuleId } from '@/types';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

interface MenuItem {
    name: string;
    path: string;
    icon: React.ReactNode;
    disabled?: boolean;
    moduleId?: ModuleId;
}

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
    const location = useLocation();

    const menuItems = [
        {
            title: "MAIN",
            items: [
                { name: '專案管理', path: '/', icon: <LayoutDashboard className="w-5 h-5" /> },
            ] as MenuItem[]
        },
        {
            title: "MODULES",
            items: [
                { name: 'Company Profile (M0)', path: '/modules/company-profile', icon: <Building2 className="w-5 h-5" />, moduleId: 'company-profile' as ModuleId },
                { name: 'SASB Standards (M1)', path: '/modules/sasb', icon: <Factory className="w-5 h-5" />, moduleId: 'sasb' as ModuleId },
                { name: 'IFRS S1 General (M2)', path: '/modules/ifrs-s1', icon: <FileText className="w-5 h-5" />, moduleId: 's1' as ModuleId },
                { name: 'TCFD Climate (M3)', path: '/modules/tcfd', icon: <Cloud className="w-5 h-5" />, moduleId: 'tcfd' as ModuleId },
                { name: 'TNFD Nature (M3.5)', path: '/modules/tnfd', icon: <Leaf className="w-5 h-5" />, moduleId: 'tnfd' as ModuleId },
                { name: 'IFRS S2 Climate (M4)', path: '/modules/ifrs-s2', icon: <Calculator className="w-5 h-5" />, moduleId: 's2' as ModuleId },
            ] as MenuItem[]
        },
        {
            title: "SYSTEM",
            items: [
                { name: '系統設定', path: '/settings', icon: <Settings className="w-5 h-5" /> },
            ] as MenuItem[]
        }
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden glass-backdrop"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
                fixed top-0 left-0 z-50 h-screen w-64 bg-[#0f172a] text-slate-300 border-r border-slate-800
                transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                {/* Logo Section */}
                <div className="h-16 flex items-center px-6 border-b border-slate-800">
                    <Link to="/" className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg text-white">NetZeroPath</span>
                    </Link>
                </div>

                {/* Navigation Links */}
                <div className="overflow-y-auto h-[calc(100vh-4rem)] py-6 px-4 space-y-8">
                    {menuItems.map((section, idx) => (
                        <div key={idx}>
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">
                                {section.title}
                            </h3>
                            <div className="space-y-1">
                                {section.items.map((item, itemIdx) => {
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <Link
                                            key={itemIdx}
                                            to={item.path}
                                            className={`
                                                flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                                                ${isActive
                                                    ? 'bg-primary-600/10 text-primary-400 border-l-2 border-primary-500 rounded-l-none pl-[10px]'
                                                    : item.disabled
                                                        ? 'opacity-50 cursor-not-allowed'
                                                        : 'hover:bg-slate-800/50 hover:text-white'
                                                }
                                            `}
                                        >
                                            <div className="flex items-center space-x-3">
                                                {item.icon}
                                                <span>{item.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {(isActive || !item.disabled) && <ChevronRight className={`w-4 h-4 ${isActive ? 'text-primary-500' : 'text-slate-600'}`} />}
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* User Profile (Bottom) */}
                <div className="absolute bottom-0 left-0 w-full p-4 border-t border-slate-800 bg-[#0f172a]">
                    <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                            TU
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">Test User</p>
                            <p className="text-xs text-slate-500 truncate">test@example.com</p>
                        </div>
                        <LogOut className="w-4 h-4 text-slate-500 hover:text-red-400 transition-colors" />
                    </div>
                </div>
            </aside>
        </>
    );
}

function WeatherIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M17.5 19c0-1.7-1.3-3-3-3c-1.7 0-3 1.3-3 3" />
            <path d="M14 16v-2" />
            <path d="M10 16v-2" />
            <path d="M12 14v-2" />
            <path d="M12 12a3 3 0 0 1-2.8-2h-0.4" />
            <path d="M14 12V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
            <path d="M10 8a2 2 0 0 0-2 2v2" />
        </svg>
    )
}
