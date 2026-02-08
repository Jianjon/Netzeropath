import React, { useEffect, useState } from 'react';
import { IndustryKey, Scope3Standard } from '../types';
import { Factory, Building2, Truck, Monitor, ShoppingBag, CheckCircle2, Sparkles } from 'lucide-react';

interface Props {
    industry: IndustryKey; // This is now the mapped IndustryKey
    onUpdate: (industry: IndustryKey) => void;
    onNext: () => void;
    standard: Scope3Standard;
}

// Map broad keys back to display info
const INDUSTRY_DISPLAY: Record<IndustryKey, { label: string; icon: any; description: string }> = {
    'Manufacturing': { label: '製造業 (Manufacturing)', icon: Factory, description: '重點關注：原物料採購 (Cat.1)、上游運輸 (Cat.4)、產品廢棄 (Cat.12)' },
    'Service': { label: '一般服務業 (Service)', icon: ShoppingBag, description: '重點關注：電力 (Scope 2)、採購服務 (Cat.1)、員工通勤 (Cat.7)' },
    'Office': { label: '辦公室/金融 (Office)', icon: Building2, description: '重點關注：商務旅行 (Cat.6)、IT設備採購 (Cat.2)、投資 (Cat.15)' },
    'Logistics': { label: '物流運輸業 (Logistics)', icon: Truck, description: '重點關注：燃料 (Scope 1)、外包運輸 (Cat.4/9)、車輛維修' },
    'IT': { label: '軟體/科技業 (IT)', icon: Monitor, description: '重點關注：雲端服務 (Cat.1)、電力 (Scope 2)、硬體資產 (Cat.2)' },
};

export const IndustrySetting: React.FC<Props> = ({ industry, onNext, standard }) => {
    // In new flow, 'industry' is already set by Context based on Project SASB type.
    // We just display it and allow user to confirm.

    const displayInfo = INDUSTRY_DISPLAY[industry] || INDUSTRY_DISPLAY['Manufacturing'];
    const Icon = displayInfo.icon;

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                        產業類型確認 (Industry Confirmation)
                    </h2>
                    <p className="text-gray-500">
                        系統已根據您的專案設定，自動鎖定產業類型並載入對應的 GHG 盤查模組。
                    </p>
                </div>

                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8 max-w-lg mx-auto relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                        AUTO MATCHED
                    </div>

                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-blue-600">
                        <Icon className="w-10 h-10" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{displayInfo.label}</h3>

                    <div className="bg-white/60 rounded-lg p-4 mt-4 text-left">
                        <div className="flex items-center text-blue-700 font-bold mb-2 text-sm">
                            <Sparkles className="w-4 h-4 mr-1" />
                            AI Recommendation
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            {displayInfo.description}
                        </p>
                    </div>
                </div>

                <div className="mt-8 flex flex-col items-center">
                    <p className="text-sm text-gray-500 mb-6">
                        <CheckCircle2 className="w-4 h-4 inline-block mr-1 text-green-500" />
                        已自動套用相關性係數與排放熱點預測
                    </p>

                    <button
                        onClick={onNext}
                        className="bg-blue-600 text-white px-12 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 font-bold text-lg flex items-center"
                    >
                        開始類別鑑別
                        <i className="fa-solid fa-arrow-right ml-2 opacity-80"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};
