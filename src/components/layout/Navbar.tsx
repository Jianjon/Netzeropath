import { useLocation, Link } from 'react-router-dom';
import { Menu, Search, Bot, Bell, LogOut, ChevronRight } from 'lucide-react';

interface NavbarProps {
    onMenuClick: () => void;
    onAIToggle: () => void;
    isAIOpen: boolean;
}

export function Navbar({ onMenuClick, onAIToggle, isAIOpen }: NavbarProps) {
    const location = useLocation();

    // Breadcrumb Logic
    const generateBreadcrumbs = () => {
        const pathnames = location.pathname.split('/').filter((x) => x);

        return (
            <div className="flex items-center space-x-2 text-sm text-slate-500">
                <Link to="/" className="hover:text-primary-600 transition-colors">專案管理</Link>
                {pathnames.length > 0 && <ChevronRight className="w-4 h-4 text-slate-300" />}

                {pathnames.map((value, index) => {
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;

                    // Simple map for readable names
                    const nameMap: Record<string, string> = {
                        'modules': 'Modules',
                        'company-profile': 'profile-manager',
                        'sasb': 'sasb-wizard',
                        'tcfd': 'tcfd-wizard',
                        'settings': 'system-settings',
                    };

                    const displayName = nameMap[value] || value;

                    return (
                        <div key={to} className="flex items-center space-x-2">
                            {isLast ? (
                                <span className="font-medium text-slate-700">{displayName}</span>
                            ) : (
                                <>
                                    <Link to={to} className="hover:text-primary-600 transition-colors">
                                        {displayName}
                                    </Link>
                                    <ChevronRight className="w-4 h-4 text-slate-300" />
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <nav className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-full">

                {/* Left: Mobile Menu & Breadcrumbs */}
                <div className="flex items-center flex-1">
                    <button
                        onClick={onMenuClick}
                        className="md:hidden p-2 mr-4 text-slate-500 hover:bg-slate-100 rounded-lg"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <div className="hidden md:block">
                        {generateBreadcrumbs()}
                    </div>
                </div>

                {/* Center: Search (Optional/Visual) */}
                <div className="hidden md:flex flex-1 max-w-lg mx-4">
                    <div className="relative w-full group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                        />
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center space-x-2">
                    <button
                        onClick={onAIToggle}
                        className={`
                            flex items-center space-x-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all
                            ${isAIOpen
                                ? 'bg-primary-50 border-primary-200 text-primary-600'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }
                        `}
                    >
                        <Bot className="w-4 h-4" />
                        <span className="hidden sm:inline">AI Assistant</span>
                    </button>

                    <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>

                    <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                        <LogOut className="w-5 h-5 flip-x" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
