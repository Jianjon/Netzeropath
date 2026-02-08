import React from 'react';
import { EnhancedCompanyProfile } from '../../types/CompanyProfile';

interface RichProfileCardProps {
    profile: Partial<EnhancedCompanyProfile>;
    className?: string;
}

export const RichProfileCard: React.FC<RichProfileCardProps> = ({ profile, className = '' }) => {
    return (
        <div className={`space-y-4 ${className}`}>
            {/* Company Header */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-100 rounded-xl p-6">
                <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center text-3xl">
                        🏢
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-2xl text-gray-900">{profile.companyName}</h3>
                        {profile.companyNameEn && (
                            <p className="text-sm text-gray-500 mt-1">{profile.companyNameEn}</p>
                        )}
                        <p className="text-sm text-gray-700 mt-2 leading-relaxed">{profile.businessDescription}</p>
                    </div>
                </div>

                {/* Company Basic Info Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-blue-200">
                    {profile.foundedYear && (
                        <div>
                            <div className="text-xs text-gray-500 mb-1">成立年份</div>
                            <div className="font-semibold text-gray-900">{profile.foundedYear}</div>
                        </div>
                    )}
                    {profile.employeeRange && (
                        <div>
                            <div className="text-xs text-gray-500 mb-1">員工人數</div>
                            <div className="font-semibold text-gray-900">{profile.employeeRange}</div>
                        </div>
                    )}
                    {profile.revenueRange && (
                        <div>
                            <div className="text-xs text-gray-500 mb-1">營收規模</div>
                            <div className="font-semibold text-gray-900">{profile.revenueRange}</div>
                        </div>
                    )}
                    {profile.stockCode && (
                        <div>
                            <div className="text-xs text-gray-500 mb-1">股票代碼</div>
                            <div className="font-semibold text-gray-900">{profile.stockCode}</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Industry Classification */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <span className="text-lg">🏭</span>
                    產業分類
                </h4>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="text-xs text-gray-500 mb-1">SASB 部門</div>
                        <div className="font-medium text-gray-900">{profile.sasbSector || '未指定'}</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 mb-1">SASB 產業</div>
                        <div className="font-medium text-gray-900">{profile.sasbIndustry || '未指定'}</div>
                    </div>
                </div>
            </div>

            {/* Products/Services */}
            {profile.productCategories && profile.productCategories.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-lg">📦</span>
                        產品與服務
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {profile.productCategories.map((prod, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-lg border border-blue-200 font-medium">
                                {prod}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* ESG Status */}
            {profile.esgStatus && (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-lg">🌱</span>
                        ESG 現況
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded flex items-center justify-center ${profile.esgStatus.hasSustainabilityReport ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                <i className={`fa-solid ${profile.esgStatus.hasSustainabilityReport ? 'fa-check' : 'fa-xmark'} text-xs`}></i>
                            </div>
                            <span className="text-sm text-gray-700">永續報告書</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded flex items-center justify-center ${profile.esgStatus.hasCarbonInventory ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                <i className={`fa-solid ${profile.esgStatus.hasCarbonInventory ? 'fa-check' : 'fa-xmark'} text-xs`}></i>
                            </div>
                            <span className="text-sm text-gray-700">碳盤查</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded flex items-center justify-center ${profile.esgStatus.hasNetZeroTarget ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                <i className={`fa-solid ${profile.esgStatus.hasNetZeroTarget ? 'fa-check' : 'fa-xmark'} text-xs`}></i>
                            </div>
                            <span className="text-sm text-gray-700">淨零目標</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded flex items-center justify-center ${profile.esgStatus.hasEsgDepartment ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                <i className={`fa-solid ${profile.esgStatus.hasEsgDepartment ? 'fa-check' : 'fa-xmark'} text-xs`}></i>
                            </div>
                            <span className="text-sm text-gray-700">ESG 專責部門</span>
                        </div>
                    </div>
                    {profile.esgStatus.mainChallenges && profile.esgStatus.mainChallenges.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="text-xs text-gray-500 mb-2">主要挑戰</div>
                            <div className="flex flex-wrap gap-2">
                                {profile.esgStatus.mainChallenges.map((challenge, idx) => (
                                    <span key={idx} className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded border border-orange-200">
                                        {challenge}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Energy Profile */}
            {profile.energyProfile && (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-lg">⚡</span>
                        能源概況
                    </h4>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded flex items-center justify-center ${profile.energyProfile.hasHighEnergyProcess ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'}`}>
                                <i className={`fa-solid ${profile.energyProfile.hasHighEnergyProcess ? 'fa-check' : 'fa-xmark'} text-xs`}></i>
                            </div>
                            <span className="text-sm text-gray-700">高耗能製程</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded flex items-center justify-center ${profile.energyProfile.hasRenewableEnergy ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                <i className={`fa-solid ${profile.energyProfile.hasRenewableEnergy ? 'fa-check' : 'fa-xmark'} text-xs`}></i>
                            </div>
                            <span className="text-sm text-gray-700">使用再生能源</span>
                        </div>
                        {profile.energyProfile.mainEnergyTypes && profile.energyProfile.mainEnergyTypes.length > 0 && (
                            <div>
                                <div className="text-xs text-gray-500 mb-2">主要能源類型</div>
                                <div className="flex flex-wrap gap-2">
                                    {profile.energyProfile.mainEnergyTypes.map((type, idx) => (
                                        <span key={idx} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded border border-purple-200">
                                            {type}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Tags */}
            {profile.tags && profile.tags.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-lg">🏷️</span>
                        關鍵字標籤
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {profile.tags.map((tag, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
