import React, { useState, useEffect } from 'react';
import { IFRS_SASB_INDUSTRIES, CompanyIndustryProfile, searchIndustries } from '../../services/IndustryClassification';

interface IndustryAgentProps {
    onSelect: (profile: { companyName: string; sector: string; industry: string }) => void;
    onCancel?: () => void;
    existingProfiles?: CompanyIndustryProfile[];
    allowMultiple?: boolean;
}

export const IndustryAgent: React.FC<IndustryAgentProps> = ({
    onSelect,
    onCancel,
    existingProfiles = [],
    allowMultiple = false
}) => {
    const [mode, setMode] = useState<'select' | 'new'>('select');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProfile, setSelectedProfile] = useState<CompanyIndustryProfile | null>(null);

    // New profile creation
    const [companyName, setCompanyName] = useState('');
    const [selectedSector, setSelectedSector] = useState('');
    const [selectedIndustry, setSelectedIndustry] = useState('');
    const [customIndustry, setCustomIndustry] = useState('');

    const searchResults = searchQuery.length > 0 ? searchIndustries(searchQuery) : [];

    const handleSelectExisting = (profile: CompanyIndustryProfile) => {
        onSelect({
            companyName: profile.companyName,
            sector: profile.sector,
            industry: profile.industry
        });
    };

    const handleCreateNew = () => {
        if (companyName && selectedSector && (selectedIndustry || customIndustry)) {
            onSelect({
                companyName,
                sector: selectedSector,
                industry: selectedIndustry || customIndustry
            });
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <i className="fa-solid fa-building text-2xl"></i>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">產業分類 Agent</h2>
                            <p className="text-indigo-100 text-sm">IFRS S1 / SASB 標準 (87 個產業)</p>
                        </div>
                    </div>
                    {onCancel && (
                        <button onClick={onCancel} className="text-white/80 hover:text-white transition-colors">
                            <i className="fa-solid fa-times text-xl"></i>
                        </button>
                    )}
                </div>
            </div>

            {/* Mode Selection */}
            <div className="border-b border-gray-200 bg-gray-50">
                <div className="flex">
                    <button
                        onClick={() => setMode('select')}
                        className={`flex-1 py-4 px-6 font-bold transition-all ${mode === 'select'
                                ? 'bg-white text-indigo-600 border-b-2 border-indigo-600'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <i className="fa-solid fa-list mr-2"></i>
                        選擇現有記錄 ({existingProfiles.length})
                    </button>
                    <button
                        onClick={() => setMode('new')}
                        className={`flex-1 py-4 px-6 font-bold transition-all ${mode === 'new'
                                ? 'bg-white text-indigo-600 border-b-2 border-indigo-600'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <i className="fa-solid fa-plus mr-2"></i>
                        建立新記錄
                    </button>
                </div>
            </div>

            <div className="p-6 min-h-[400px] max-h-[600px] overflow-y-auto">
                {/* Select Existing Mode */}
                {mode === 'select' && (
                    <div className="space-y-4">
                        {existingProfiles.length === 0 ? (
                            <div className="text-center py-12">
                                <i className="fa-regular fa-folder-open text-6xl text-gray-300 mb-4"></i>
                                <p className="text-gray-500 mb-4">尚無企業記錄</p>
                                <button
                                    onClick={() => setMode('new')}
                                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700"
                                >
                                    建立第一筆記錄
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="搜尋公司名稱或產業..."
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        className="w-full p-3 pl-10 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                    />
                                    <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                </div>

                                <div className="space-y-2">
                                    {existingProfiles
                                        .filter(p =>
                                            !searchQuery ||
                                            p.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            p.industry.toLowerCase().includes(searchQuery.toLowerCase())
                                        )
                                        .map(profile => (
                                            <button
                                                key={profile.id}
                                                onClick={() => handleSelectExisting(profile)}
                                                className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all text-left group"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <div className="font-bold text-gray-900 text-lg mb-1">{profile.companyName}</div>
                                                        <div className="text-sm text-gray-600">
                                                            <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-medium mr-2">
                                                                {profile.sector.split('(')[0].trim()}
                                                            </span>
                                                            {profile.industry}
                                                        </div>
                                                        <div className="text-xs text-gray-400 mt-1">
                                                            最後更新：{new Date(profile.updatedAt).toLocaleDateString('zh-TW')}
                                                        </div>
                                                    </div>
                                                    <i className="fa-solid fa-chevron-right text-gray-400 group-hover:text-indigo-600 transition-colors"></i>
                                                </div>
                                            </button>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* Create New Mode */}
                {mode === 'new' && (
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                <i className="fa-solid fa-building mr-2 text-indigo-600"></i>
                                公司名稱
                            </label>
                            <input
                                type="text"
                                value={companyName}
                                onChange={e => setCompanyName(e.target.value)}
                                placeholder="例如：台灣積體電路製造股份有限公司"
                                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                            />
                        </div>

                        {/* Search Bar */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                <i className="fa-solid fa-search mr-2 text-indigo-600"></i>
                                快速搜尋產業
                            </label>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="輸入關鍵字搜尋（例如：半導體、銀行、餐飲）"
                                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                            />
                            {searchResults.length > 0 && (
                                <div className="mt-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg">
                                    {searchResults.map((result, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setSelectedSector(result.sector);
                                                setSelectedIndustry(result.industry);
                                                setSearchQuery('');
                                            }}
                                            className="w-full p-3 hover:bg-indigo-50 text-left border-b border-gray-100 last:border-b-0"
                                        >
                                            <div className="text-sm font-medium text-gray-900">{result.industry}</div>
                                            <div className="text-xs text-gray-500">{result.sector}</div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-3">
                                <i className="fa-solid fa-layer-group mr-2 text-indigo-600"></i>
                                產業部門 (11 個主要部門)
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {Object.keys(IFRS_SASB_INDUSTRIES).map(sector => (
                                    <button
                                        key={sector}
                                        onClick={() => { setSelectedSector(sector); setSelectedIndustry(''); }}
                                        className={`p-3 rounded-lg border-2 transition-all text-left ${selectedSector === sector
                                                ? 'border-indigo-600 bg-indigo-50 shadow-md'
                                                : 'border-gray-200 hover:border-indigo-300'
                                            }`}
                                    >
                                        <div className="font-bold text-sm text-gray-900">{sector.split('(')[0].trim()}</div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            {(IFRS_SASB_INDUSTRIES as any)[sector].length} 個細項
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {selectedSector && (
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    細項產業 ({selectedSector.split('(')[0].trim()})
                                </label>
                                <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto p-2 bg-gray-50 rounded-lg">
                                    {(IFRS_SASB_INDUSTRIES as any)[selectedSector].map((industry: string) => (
                                        <button
                                            key={industry}
                                            onClick={() => setSelectedIndustry(industry)}
                                            className={`p-3 rounded-lg border text-left transition-all ${selectedIndustry === industry
                                                    ? 'border-indigo-600 bg-indigo-50 font-bold'
                                                    : 'border-gray-200 bg-white hover:border-indigo-300'
                                                }`}
                                        >
                                            {industry}
                                        </button>
                                    ))}
                                </div>

                                <div className="mt-4">
                                    <label className="block text-sm text-gray-600 mb-2">找不到合適的分類？請自行輸入：</label>
                                    <input
                                        type="text"
                                        value={customIndustry}
                                        onChange={e => { setCustomIndustry(e.target.value); setSelectedIndustry(''); }}
                                        placeholder="例如：AI 晶片設計"
                                        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Footer */}
            {mode === 'new' && (
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                        {companyName && selectedSector && (selectedIndustry || customIndustry) ? (
                            <span className="text-green-600 font-medium">
                                <i className="fa-solid fa-check-circle mr-1"></i>
                                資料完整，可以建立
                            </span>
                        ) : (
                            <span>請填寫所有必填欄位</span>
                        )}
                    </div>
                    <button
                        onClick={handleCreateNew}
                        disabled={!companyName || !selectedSector || (!selectedIndustry && !customIndustry)}
                        className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg transition-all"
                    >
                        <i className="fa-solid fa-check mr-2"></i>
                        確認選擇
                    </button>
                </div>
            )}
        </div>
    );
};
