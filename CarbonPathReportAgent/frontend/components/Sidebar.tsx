import React, { useState } from 'react';
import type { View } from '../types';

interface SidebarProps {
    activeView: View;
    setActiveView: (view: View) => void;
}

interface MenuItem {
    id: string;
    label: string;
    icon: string;
    view?: View;
    subItems?: MenuItem[];
    isNew?: boolean;
    inProgress?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
    const [expandedModules, setExpandedModules] = useState<string[]>(['module2', 'module4']);

    const toggleModule = (moduleId: string) => {
        setExpandedModules(prev =>
            prev.includes(moduleId)
                ? prev.filter(id => id !== moduleId)
                : [...prev, moduleId]
        );
    };

    const menuItems: MenuItem[] = [
        {
            id: 'module0',
            label: 'MODULE 0: 專案儀表板',
            icon: 'fa-solid fa-gauge-high',
            view: 'home' // Mapping 'dashboard' to 'home' for now as dashboard view isn't fully defined in App.tsx switch
        },
        {
            id: 'module1',
            label: 'MODULE 1: 組織與邊界',
            icon: 'fa-solid fa-building',
            // No view defined yet, placeholder
        },
        {
            id: 'module2',
            label: 'MODULE 2: ESG 報告書',
            icon: 'fa-solid fa-file-lines',
            subItems: [
                {
                    id: 'materiality',
                    label: '重大議題編輯器',
                    icon: 'fa-solid fa-sitemap',
                    view: 'materiality'
                },
                {
                    id: 'materiality_new',
                    label: '重大議題鑑別',
                    icon: 'fa-solid fa-list-check',
                    view: 'materiality_new',
                    isNew: true
                },
                {
                    id: 'editor',
                    label: '報告書編輯器',
                    icon: 'fa-solid fa-pen-to-square',
                    view: 'editor'
                },
                {
                    id: 'regulations',
                    label: '法規標準對照',
                    icon: 'fa-solid fa-scale-balanced',
                    view: 'regulations'
                }
            ]
        },
        {
            id: 'module3',
            label: 'MODULE 3: 溫室氣體盤查',
            icon: 'fa-solid fa-smog',
            view: 'carbon_inventory'
        },
        {
            id: 'module4',
            label: 'MODULE 4: TCFD + IFRS S2',
            icon: 'fa-solid fa-cloud-sun-rain',
            subItems: [
                {
                    id: 'tcfd',
                    label: 'TCFD 模擬器',
                    icon: 'fa-solid fa-chart-line',
                    view: 'tcfd',
                    inProgress: true
                },
                {
                    id: 'tcfd_agent',
                    label: 'TCFD (NEW)',
                    icon: 'fa-solid fa-robot',
                    view: 'tcfd_agent',
                    isNew: true
                }
            ]
        },
        {
            id: 'module5',
            label: 'MODULE 5: 學習中心',
            icon: 'fa-solid fa-graduation-cap',
            // view: 'learning' // Placeholder
        }
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen flex-shrink-0 transition-all duration-300">
            {/* Logo Area */}
            <div className="p-6 border-b border-slate-700 flex items-center gap-3">
                <div className="bg-green-500 p-2 rounded-lg">
                    <i className="fa-solid fa-leaf text-white text-xl"></i>
                </div>
                <span className="text-xl font-bold tracking-wide">CarbonPath</span>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-grow overflow-y-auto py-6 px-3 space-y-2 custom-scrollbar">
                {menuItems.map((item) => (
                    <div key={item.id} className="space-y-1">
                        {/* Main Menu Item */}
                        <button
                            onClick={() => {
                                if (item.subItems) {
                                    toggleModule(item.id);
                                } else if (item.view) {
                                    setActiveView(item.view);
                                }
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors duration-200 group ${(item.view && activeView === item.view) || (item.subItems && expandedModules.includes(item.id))
                                    ? 'bg-slate-800 text-green-400'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <i className={`${item.icon} w-5 text-center ${(item.view && activeView === item.view) ? 'text-green-400' : 'text-slate-400 group-hover:text-white'
                                    }`}></i>
                                <span className="font-medium text-sm">{item.label}</span>
                            </div>
                            {item.subItems && (
                                <i className={`fa-solid fa-chevron-down text-xs transition-transform duration-200 ${expandedModules.includes(item.id) ? 'transform rotate-180' : ''
                                    }`}></i>
                            )}
                        </button>

                        {/* Submenu */}
                        {item.subItems && expandedModules.includes(item.id) && (
                            <div className="pl-4 space-y-1 animate-fadeIn">
                                {item.subItems.map((subItem) => (
                                    <button
                                        key={subItem.id}
                                        onClick={() => subItem.view && setActiveView(subItem.view)}
                                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-colors duration-200 ${activeView === subItem.view
                                                ? 'bg-green-600/20 text-green-400'
                                                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <i className={`${subItem.icon} w-4 text-center text-xs`}></i>
                                            <span>{subItem.label}</span>
                                        </div>
                                        {subItem.isNew && (
                                            <span className="text-[10px] bg-blue-500 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                                NEW
                                            </span>
                                        )}
                                        {subItem.inProgress && (
                                            <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border border-yellow-500/30">
                                                DEV
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            {/* User Profile / Footer */}
            <div className="p-4 border-t border-slate-700 bg-slate-900">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
                        JC
                    </div>
                    <div className="flex-grow overflow-hidden">
                        <p className="text-sm font-medium text-white truncate">Jon Chang</p>
                        <p className="text-xs text-slate-400 truncate">jon@carbonpath.ai</p>
                    </div>
                    <i className="fa-solid fa-gear text-slate-400 hover:text-white transition-colors"></i>
                </div>
            </div>
        </aside>
    );
};
