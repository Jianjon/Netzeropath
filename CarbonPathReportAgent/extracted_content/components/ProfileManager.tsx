import React, { useState, useEffect } from 'react';
import { EnhancedCompanyProfile } from '../types/CompanyProfile';
import { EnhancedCompanyProfileService } from '../services/EnhancedCompanyProfileService';
import { EnhancedProfileAgent } from './shared/EnhancedProfileAgent';
import { ProjectTimeline } from './ProjectNexus/ProjectTimeline';
import { ModuleSummaryCards } from './ProjectNexus/ModuleSummaryCards';

type ViewMode = 'list' | 'create' | 'edit' | 'view';

export const ProfileManager: React.FC = () => {
    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [profiles, setProfiles] = useState<EnhancedCompanyProfile[]>([]);
    const [selectedProfile, setSelectedProfile] = useState<EnhancedCompanyProfile | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterSector, setFilterSector] = useState('');

    useEffect(() => {
        loadProfiles();
    }, []);

    const loadProfiles = () => {
        const allProfiles = EnhancedCompanyProfileService.getProfiles();
        setProfiles(allProfiles);
    };

    const handleCreateProfile = (profile: EnhancedCompanyProfile) => {
        loadProfiles();
        setViewMode('list');
    };

    const handleUpdateProfile = (profile: EnhancedCompanyProfile) => {
        loadProfiles();
        setViewMode('list');
        setSelectedProfile(null);
    };

    const handleSetActive = (id: string) => {
        EnhancedCompanyProfileService.setActiveProfile(id);
        loadProfiles();
        // Dispatch event to notify App.tsx to update global state immediately
        window.dispatchEvent(new Event('project-changed'));
        alert('專案已切換！所有模組（碳管理、TCFD、ESG報告等）現在將使用此專案的資料。');
    };

    const handleDelete = (id: string) => {
        if (confirm('確定要刪除此企業輪廓嗎？')) {
            EnhancedCompanyProfileService.deleteProfile(id);
            loadProfiles();
        }
    };

    const handleExport = (id: string) => {
        const json = EnhancedCompanyProfileService.exportProfile(id);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `company-profile-${id}.json`;
        a.click();
    };

    const filteredProfiles = profiles.filter(p => {
        const matchesSearch = p.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.sasbIndustry.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSector = !filterSector || p.sasbSector === filterSector;
        return matchesSearch && matchesSector;
    });

    const stats = EnhancedCompanyProfileService.getStatistics();
    const activeProfile = EnhancedCompanyProfileService.getActiveProfile();

    const getQualityBadge = (quality: string) => {
        const badges = {
            high: { color: 'bg-green-100 text-green-700', label: '高品質' },
            medium: { color: 'bg-yellow-100 text-yellow-700', label: '中等' },
            low: { color: 'bg-red-100 text-red-700', label: '待完善' }
        };
        return badges[quality as keyof typeof badges] || badges.low;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 p-8">
            {viewMode === 'list' && (
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                                    <i className="fa-solid fa-network-wired mr-3 text-indigo-600"></i>
                                    專案管理中心 (Project Nexus)
                                </h1>
                                <p className="text-gray-600">管理客戶專案與全域資料上下文</p>
                            </div>
                            <button
                                onClick={() => setViewMode('create')}
                                className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl"
                            >
                                <i className="fa-solid fa-plus mr-2"></i>
                                建立新專案
                            </button>
                        </div>

                        {/* Statistics */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-gray-600 mb-1">總專案數</div>
                                        <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
                                    </div>
                                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                                        <i className="fa-solid fa-folder-open text-indigo-600 text-xl"></i>
                                    </div>
                                </div>
                            </div>

                            <div className={`rounded-xl p-4 border shadow-sm transition-all ${activeProfile ? 'bg-green-50 border-green-200 ring-2 ring-green-500 ring-opacity-50' : 'bg-white border-gray-200'}`}>
                                <div className="flex items-center justify-between">
                                    <div className="overflow-hidden">
                                        <div className="text-sm text-gray-600 mb-1 font-bold flex items-center gap-1">
                                            當前專案
                                            {activeProfile && <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>}
                                        </div>
                                        <div className="text-xl font-bold text-green-700 truncate" title={activeProfile?.companyName}>
                                            {activeProfile?.companyName || '未選擇專案'}
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <i className="fa-solid fa-diagram-project text-green-600 text-xl"></i>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-gray-600 mb-1">平均完整度</div>
                                        <div className="text-3xl font-bold text-blue-600">
                                            {stats.averageCompleteness.toFixed(0)}%
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                        <i className="fa-solid fa-chart-line text-blue-600 text-xl"></i>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-gray-600 mb-1">高品質專案</div>
                                        <div className="text-3xl font-bold text-purple-600">
                                            {stats.byDataQuality.high || 0}
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                        <i className="fa-solid fa-star text-purple-600 text-xl"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Search & Filter */}
                        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <div className="relative">
                                        <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={e => setSearchQuery(e.target.value)}
                                            placeholder="搜尋專案名稱或產業..."
                                            className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500"
                                        />
                                    </div>
                                </div>
                                <select
                                    value={filterSector}
                                    onChange={e => setFilterSector(e.target.value)}
                                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500"
                                >
                                    <option value="">所有部門</option>
                                    {Object.keys(stats.bySector).map(sector => (
                                        <option key={sector} value={sector}>
                                            {sector} ({stats.bySector[sector]})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Profile List */}
                    {filteredProfiles.length === 0 ? (
                        <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fa-solid fa-folder-plus text-gray-400 text-4xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">尚無專案</h3>
                            <p className="text-gray-600 mb-6">建立第一個客戶專案，開始使用所有模組功能</p>
                            <button
                                onClick={() => setViewMode('create')}
                                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700"
                            >
                                <i className="fa-solid fa-plus mr-2"></i>
                                建立新專案
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProfiles.map(profile => {
                                const badge = getQualityBadge(profile.dataQuality);
                                return (
                                    <div
                                        key={profile.id}
                                        className={`bg-white rounded-2xl p-6 border-2 transition-all hover:shadow-xl ${profile.isActive ? 'border-green-500 shadow-lg ring-4 ring-green-50' : 'border-gray-200'
                                            }`}
                                    >
                                        {/* Header */}
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                                                    {profile.companyName}
                                                    {profile.isActive && (
                                                        <span className="px-2 py-1 bg-green-600 text-white text-xs rounded-full flex items-center gap-1">
                                                            <i className="fa-solid fa-check-circle"></i>
                                                            當前專案
                                                        </span>
                                                    )}
                                                </h3>
                                                <div className="text-sm text-gray-600">{profile.sasbIndustry}</div>
                                            </div>
                                            <span className={`px-2 py-1 text-xs rounded-full ${badge.color}`}>
                                                {badge.label}
                                            </span>
                                        </div>

                                        {/* Info */}
                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <i className="fa-solid fa-users w-5 mr-2"></i>
                                                {profile.employeeRange}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <i className="fa-solid fa-chart-line w-5 mr-2"></i>
                                                {profile.revenueRange}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <i className="fa-solid fa-building w-5 mr-2"></i>
                                                {profile.orgType === 'single' && '單一法人'}
                                                {profile.orgType === 'group' && '集團企業'}
                                                {profile.orgType === 'holding' && '控股公司'}
                                                {profile.orgType === 'joint' && '合資企業'}
                                            </div>
                                        </div>

                                        {/* Completeness */}
                                        <div className="mb-4">
                                            <div className="flex items-center justify-between text-sm mb-1">
                                                <span className="text-gray-600">資料完整度</span>
                                                <span className="font-bold text-gray-900">{profile.profileCompleteness}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-indigo-600 h-2 rounded-full transition-all"
                                                    style={{ width: `${profile.profileCompleteness}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        {/* Data Sources */}
                                        {profile.dataSources.website && (
                                            <div className="mb-4 p-2 bg-blue-50 rounded-lg text-xs text-blue-700">
                                                <i className="fa-solid fa-globe mr-1"></i>
                                                已使用 AI 網站分析
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <div className="flex gap-2">
                                            {!profile.isActive && (
                                                <button
                                                    onClick={() => handleSetActive(profile.id)}
                                                    className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
                                                >
                                                    <i className="fa-solid fa-check mr-1"></i>
                                                    設為使用中
                                                </button>
                                            )}
                                            <button
                                                onClick={() => {
                                                    setSelectedProfile(profile);
                                                    setViewMode('view');
                                                }}
                                                className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200"
                                            >
                                                <i className="fa-solid fa-eye mr-1"></i>
                                                檢視
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedProfile(profile);
                                                    setViewMode('edit');
                                                }}
                                                className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-200"
                                            >
                                                <i className="fa-solid fa-edit"></i>
                                            </button>
                                            <button
                                                onClick={() => handleExport(profile.id)}
                                                className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200"
                                            >
                                                <i className="fa-solid fa-download"></i>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(profile.id)}
                                                className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>

                                        {/* Timestamp */}
                                        <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500">
                                            最後更新：{new Date(profile.updatedAt).toLocaleDateString('zh-TW')}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            {viewMode === 'create' && (
                <EnhancedProfileAgent
                    onComplete={handleCreateProfile}
                    onCancel={() => setViewMode('list')}
                />
            )}

            {viewMode === 'edit' && selectedProfile && (
                <EnhancedProfileAgent
                    onComplete={handleUpdateProfile}
                    onCancel={() => {
                        setViewMode('list');
                        setSelectedProfile(null);
                    }}
                    existingProfileId={selectedProfile.id}
                />
            )}

            {viewMode === 'view' && selectedProfile && (
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-3xl font-bold mb-2">{selectedProfile.companyName}</h2>
                                    <p className="text-indigo-100">{selectedProfile.sasbIndustry}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        setViewMode('list');
                                        setSelectedProfile(null);
                                    }}
                                    className="text-white/80 hover:text-white"
                                >
                                    <i className="fa-solid fa-times text-2xl"></i>
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 space-y-8">
                            {/* Dashboard Section [NEW] */}
                            <div className="border-b border-gray-200 pb-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                    <i className="fa-solid fa-gauge-high mr-3 text-indigo-600"></i>
                                    專案進度儀表板 (Project Dashboard)
                                </h3>

                                {/* Key Metrics Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">總體完成度</p>
                                                <h3 className="text-2xl font-bold text-gray-800 mt-1">35%</h3>
                                            </div>
                                            <div className="p-2 bg-blue-50 rounded-lg">
                                                <i className="fa-solid fa-chart-pie text-blue-600"></i>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                                        </div>
                                    </div>

                                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">重大議題</p>
                                                <h3 className="text-2xl font-bold text-gray-800 mt-1">80%</h3>
                                            </div>
                                            <div className="p-2 bg-green-50 rounded-lg">
                                                <i className="fa-solid fa-sitemap text-green-600"></i>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div className="bg-green-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                                        </div>
                                    </div>

                                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">TCFD 模擬</p>
                                                <h3 className="text-2xl font-bold text-gray-800 mt-1">15%</h3>
                                            </div>
                                            <div className="p-2 bg-yellow-50 rounded-lg">
                                                <i className="fa-solid fa-cloud-sun-rain text-yellow-600"></i>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                                        </div>
                                    </div>

                                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">報告編撰</p>
                                                <h3 className="text-2xl font-bold text-gray-800 mt-1">10%</h3>
                                            </div>
                                            <div className="p-2 bg-purple-50 rounded-lg">
                                                <i className="fa-solid fa-pen-to-square text-purple-600"></i>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div className="bg-purple-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <button className="p-4 border border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all group text-left flex items-center">
                                        <div className="bg-green-100 p-3 rounded-lg mr-3 group-hover:bg-green-200 transition-colors">
                                            <i className="fa-solid fa-plus text-green-700"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 group-hover:text-green-800 text-sm">新增重大議題</h4>
                                            <p className="text-xs text-gray-500">繼續鑑別流程</p>
                                        </div>
                                    </button>

                                    <button className="p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group text-left flex items-center">
                                        <div className="bg-blue-100 p-3 rounded-lg mr-3 group-hover:bg-blue-200 transition-colors">
                                            <i className="fa-solid fa-bolt text-blue-700"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 group-hover:text-blue-800 text-sm">分析氣候風險</h4>
                                            <p className="text-xs text-gray-500">進入 TCFD 模擬</p>
                                        </div>
                                    </button>

                                    <button className="p-4 border border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all group text-left flex items-center">
                                        <div className="bg-purple-100 p-3 rounded-lg mr-3 group-hover:bg-purple-200 transition-colors">
                                            <i className="fa-solid fa-book text-purple-700"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 group-hover:text-purple-800 text-sm">查閱 SASB</h4>
                                            <p className="text-xs text-gray-500">產業準則對照</p>
                                        </div>
                                    </button>
                                </div>
                            </div>
                            <div className="border-b border-gray-200 pb-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                    <i className="fa-solid fa-history mr-3 text-indigo-600"></i>
                                    專案動態與記憶 (Project Memory)
                                </h3>

                                {/* Summary Cards */}
                                <ModuleSummaryCards companyId={selectedProfile.id} />

                                {/* Timeline */}
                                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                        活動時間軸
                                    </h4>
                                    <ProjectTimeline companyId={selectedProfile.id} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">組織類型</div>
                                    <div className="font-bold text-gray-900">
                                        {selectedProfile.orgType === 'single' && '單一法人實體'}
                                        {selectedProfile.orgType === 'group' && '集團企業'}
                                        {selectedProfile.orgType === 'holding' && '控股公司'}
                                        {selectedProfile.orgType === 'joint' && '合資企業'}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">員工人數</div>
                                    <div className="font-bold text-gray-900">{selectedProfile.employeeRange}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">年營收</div>
                                    <div className="font-bold text-gray-900">{selectedProfile.revenueRange}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-600 mb-1">上市狀態</div>
                                    <div className="font-bold text-gray-900">
                                        {selectedProfile.listingStatus === 'private' && '未上市'}
                                        {selectedProfile.listingStatus === 'listed' && '上市'}
                                        {selectedProfile.listingStatus === 'otc' && '上櫃'}
                                        {selectedProfile.listingStatus === 'emerging' && '興櫃'}
                                    </div>
                                </div>
                            </div>

                            {selectedProfile.businessDescription && (
                                <div>
                                    <div className="text-sm text-gray-600 mb-2">業務描述</div>
                                    <div className="text-gray-900 bg-gray-50 p-4 rounded-lg">
                                        {selectedProfile.businessDescription}
                                    </div>
                                </div>
                            )}

                            {selectedProfile.energyProfile && (
                                <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4">
                                    <h4 className="font-bold text-gray-900 mb-3">
                                        <i className="fa-solid fa-bolt mr-2 text-orange-600"></i>
                                        能源使用特性
                                    </h4>
                                    <div className="space-y-2 text-sm">
                                        <div>
                                            高耗能製程：{selectedProfile.energyProfile.hasHighEnergyProcess ? '是' : '否'}
                                        </div>
                                        {selectedProfile.energyProfile.mainEnergyTypes.length > 0 && (
                                            <div>
                                                主要能源：{selectedProfile.energyProfile.mainEnergyTypes.join(', ')}
                                            </div>
                                        )}
                                        <div>
                                            再生能源：{selectedProfile.energyProfile.hasRenewableEnergy ? '有' : '無'}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {selectedProfile.esgStatus && (
                                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                                    <h4 className="font-bold text-gray-900 mb-3">
                                        <i className="fa-solid fa-leaf mr-2 text-green-600"></i>
                                        ESG 現況
                                    </h4>
                                    <div className="space-y-2 text-sm">
                                        <div>
                                            永續報告書：{selectedProfile.esgStatus.hasSustainabilityReport ? '已發布' : '未發布'}
                                        </div>
                                        <div>
                                            碳盤查：{selectedProfile.esgStatus.hasCarbonInventory ? '已進行' : '未進行'}
                                        </div>
                                        <div>
                                            淨零目標：{selectedProfile.esgStatus.hasNetZeroTarget ? '已設定' : '未設定'}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
