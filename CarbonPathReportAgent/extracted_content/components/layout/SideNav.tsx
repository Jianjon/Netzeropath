import React, { useState } from 'react';
import { View } from '../../types';

interface SideNavProps {
    activeView: View;
    onNavigate: (view: View) => void;
    userEmail?: string;
    userName?: string;
}

interface NavItem {
    id: string;
    label: string;
    icon?: string;
    children?: NavItem[];
    subItems?: NavItem[]; // Added subItems support
}

const NAV_STRUCTURE: { group: string; items: NavItem[] }[] = [
    {
        group: "Module 0: Project Nexus",
        items: [
            { id: 'profile-manager', label: '專案管理', icon: 'fa-solid fa-network-wired' }
        ]
    },
    {
        group: "Module 1: Carbon Management",
        items: [
            {
                id: 'carbon-mgmt',
                label: '碳管理',
                icon: 'fa-solid fa-smog',
                subItems: [
                    {
                        id: 'carbon-inventory',
                        label: '1.1 碳盤查 (ISO 14064-1)',
                        subItems: [
                            { id: 'carbon-inventory-scope12', label: '1.1.1 範疇一 & 二' },
                            { id: 'carbon-inventory-scope3-iso', label: '1.1.2 範疇三 (ISO)' },
                            { id: 'carbon-inventory-scope3-ghg', label: '1.1.3 範疇三 (GHG)' },
                            { id: 'carbon-inventory-verification', label: '1.1.4 盤查管理程序' }
                        ]
                    },
                    {
                        id: 'carbon-footprint',
                        label: '1.2 碳足跡 (ISO 14067)',
                        subItems: [
                            { id: 'carbon-footprint-product', label: '1.2.1 產品碳足跡' },
                            { id: 'carbon-footprint-service', label: '1.2.2 服務碳足跡' }
                        ]
                    },
                    { id: 'sbti', label: '1.3 SBTi 減量目標' },
                    { id: 'carbon-reduction', label: '1.4 碳減量 (ISO 14064-2)' },
                    { id: 'carbon-neutrality', label: '1.5 碳中和 (ISO 14068-1)' },
                    { id: 'carbon-fee', label: '1.6 碳費申報' },
                    { id: 'cbam', label: '1.7 CBAM' },
                ]
            }
        ]
    },
    {
        group: "Module 2: ESG Report",
        items: [
            {
                id: 'esg-report-group',
                label: 'ESG 報告書',
                icon: 'fa-solid fa-leaf',
                children: [
                    { id: 'esg-materiality', label: '2.1 重大議題鑑別' },
                    {
                        id: 'esg-environment-overview',
                        label: '2.2 環境 (Environment)',
                        children: [
                            { id: 'esg-environment-energy', label: '2.2.1 能源管理' },
                            { id: 'esg-environment-water', label: '2.2.2 水資源管理' },
                            { id: 'esg-environment-waste', label: '2.2.3 廢棄物管理' },
                            { id: 'esg-environment-bio', label: '2.2.4 生物多樣性' },
                        ]
                    },
                    {
                        id: 'esg-social-overview',
                        label: '2.3 社會 (Social)',
                        children: [
                            { id: 'esg-social-workplace', label: '2.3.1 幸福職場與人才' },
                            { id: 'esg-social-human-rights', label: '2.3.2 人權保障' },
                            { id: 'esg-social-participation', label: '2.3.3 社會參與' },
                            { id: 'esg-social-product', label: '2.3.4 產品責任' },
                        ]
                    },
                    {
                        id: 'esg-governance-overview',
                        label: '2.4 治理 (Governance)',
                        children: [
                            { id: 'esg-governance-corporate', label: '2.4.1 公司治理' },
                            { id: 'esg-governance-supply-chain', label: '2.4.2 供應鏈管理' },
                            { id: 'esg-governance-economic', label: '2.4.3 經濟績效與稅務' },
                        ]
                    },
                    { id: 'esg-report-integration', label: '2.5 ESG 報告書整合' },
                    { id: 'esg-performance', label: '2.6 績效與確信' },
                ]
            }
        ]
    },
    {
        group: "Module 3: Sustainability Standards",
        items: [
            {
                id: 'sustainability-standards-overview',
                label: 'SASB + IFRS S1',
                icon: 'fa-solid fa-building',
                children: [
                    { id: 'sasb', label: '3.1 SASB 產業準則' },
                    { id: 'ifrs-s1', label: '3.2 IFRS S1 一般揭露' },
                ]
            }
        ]
    },
    {
        group: "Module 4: Climate Disclosure",
        items: [
            {
                id: 'climate-disclosure',
                label: 'TCFD + IFRS S2',
                icon: 'fa-solid fa-cloud-sun-rain',
                children: [
                    { id: 'tcfd', label: '4.1 TCFD 氣候揭露' },
                    { id: 'ifrs-s2', label: '4.2 IFRS S2 財務量化' },
                ]
            }
        ]
    },
    {
        group: "Module 5: Learning",
        items: [
            { id: 'ai-learning', label: '學習中心', icon: 'fa-solid fa-graduation-cap' }
        ]
    }
];

export const SideNav: React.FC<SideNavProps> = ({
    activeView,
    onNavigate,
    userEmail,
    userName,
}) => {
    // State to track expanded items
    const [expandedItems, setExpandedItems] = useState<string[]>([]);

    // Resize state
    const [width, setWidth] = useState(280);
    const [isResizing, setIsResizing] = useState(false);
    const sidebarRef = React.useRef<HTMLDivElement>(null);

    const startResizing = React.useCallback((mouseDownEvent: React.MouseEvent) => {
        setIsResizing(true);
    }, []);

    const stopResizing = React.useCallback(() => {
        setIsResizing(false);
    }, []);

    const resize = React.useCallback(
        (mouseMoveEvent: MouseEvent) => {
            if (isResizing) {
                const newWidth = mouseMoveEvent.clientX;
                if (newWidth >= 200 && newWidth <= 480) {
                    setWidth(newWidth);
                }
            }
        },
        [isResizing]
    );

    React.useEffect(() => {
        window.addEventListener("mousemove", resize);
        window.addEventListener("mouseup", stopResizing);
        return () => {
            window.removeEventListener("mousemove", resize);
            window.removeEventListener("mouseup", stopResizing);
        };
    }, [resize, stopResizing]);

    const toggleExpand = (id: string) => {
        setExpandedItems(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    // Helper to check if any child (recursive) is active
    const isChildActive = (item: NavItem): boolean => {
        if (item.id === activeView) return true;
        const items = item.children || item.subItems;
        if (items) {
            return items.some(child => isChildActive(child));
        }
        return false;
    };

    const renderNavItem = (item: NavItem, level: number = 0) => {
        const items = item.children || item.subItems;
        const hasChildren = items && items.length > 0;
        const isActive = activeView === item.id;
        const isExpanded = expandedItems.includes(item.id);
        const childActive = isChildActive(item);

        // Indentation based on level
        const paddingLeft = level === 0 ? '0.75rem' : `${level * 1 + 0.75}rem`;

        return (
            <div key={item.id}>
                <div
                    className={`flex items-center gap-1 rounded-md ${isActive || (hasChildren && childActive && level === 0)
                        ? 'bg-gray-800'
                        : 'hover:bg-gray-800/50'
                        }`}
                >
                    {/* Main clickable area - always navigates */}
                    <button
                        onClick={() => onNavigate(item.id as View)}
                        style={{ paddingLeft }}
                        className={`flex-1 flex items-center gap-3 py-2 pr-2 text-sm font-medium transition-all duration-200 group overflow-hidden ${isActive || (hasChildren && childActive && level === 0)
                            ? 'text-white'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        {item.icon && (
                            <i className={`${item.icon} w-5 text-center transition-colors ${isActive || (hasChildren && childActive) ? 'text-primary-400' : 'text-gray-500 group-hover:text-gray-300'
                                }`}></i>
                        )}
                        <span className="truncate">{item.label}</span>
                    </button>

                    {/* Separate chevron button - toggles expand/collapse */}
                    {hasChildren && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(item.id);
                            }}
                            className={`px-3 py-2 text-xs transition-all duration-200 ${isActive || (hasChildren && childActive)
                                ? 'text-white'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <i className={`fa-solid fa-chevron-down transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}></i>
                        </button>
                    )}
                </div>

                {/* Recursive Children Rendering */}
                {hasChildren && isExpanded && (
                    <div className={`mt-1 space-y-1 ${level === 0 ? 'ml-4 border-l border-gray-700' : ''}`}>
                        {items!.map(child => renderNavItem(child, level + 1))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div
            ref={sidebarRef}
            className="bg-[#1e293b] text-gray-300 flex flex-col h-full flex-shrink-0 border-r border-gray-800 relative group"
            style={{ width: width }}
        >
            {/* Resize Handle */}
            <div
                className="absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-blue-500 transition-colors z-50"
                onMouseDown={startResizing}
            />

            {/* Logo Area */}
            <div className="h-16 px-6 flex items-center gap-3 border-b border-gray-800/50 bg-[#0f172a]">
                <div className="w-8 h-8 bg-primary-600 rounded flex items-center justify-center shadow-lg shadow-primary-900/20">
                    <i className="fa-solid fa-leaf text-white text-sm"></i>
                </div>
                <div>
                    <h1 className="font-semibold text-white text-base tracking-tight">NetZeroPath</h1>
                </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
                {NAV_STRUCTURE.map((group, groupIndex) => {
                    const [modulePrefix] = group.group.split(': ');
                    return (
                        <div key={groupIndex} className={groupIndex > 0 ? "mt-6" : ""}>
                            <div className="px-3 mb-2">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    {modulePrefix}
                                </div>
                            </div>
                            <div className="space-y-1">
                                {group.items.map(item => renderNavItem(item))}
                            </div>
                        </div>
                    );
                })}
            </nav>

            {/* User Profile (Bottom) */}
            <div className="p-4 border-t border-gray-800 bg-[#0f172a]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white font-medium text-xs border border-gray-600">
                        {userEmail?.[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                            {userName || userEmail?.split('@')[0]}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{userEmail}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
