import React from 'react';

export const IFRSS1Simulator: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-book-open text-blue-600 text-3xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">IFRS S1 模擬器建置中</h2>
            <p className="text-gray-600 max-w-lg mx-auto">
                IFRS S1 模組將提供完整的永續相關財務資訊揭露架構，目前正在開發中。
            </p>
        </div>
    );
};
