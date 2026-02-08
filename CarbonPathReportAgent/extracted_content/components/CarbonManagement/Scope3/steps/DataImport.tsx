import React, { useState, useEffect } from 'react';
import { CheckCircle, Download, FileText, ArrowRight, Loader2, Database } from 'lucide-react';

interface DataImportProps {
    onNext: () => void;
    onBack?: () => void;
    onImportComplete?: (data: any) => void;
}

export const DataImport: React.FC<DataImportProps> = ({ onNext, onBack, onImportComplete }) => {
    const [isImporting, setIsImporting] = useState(false);
    const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [sc12Data, setSc12Data] = useState<any>(null);

    // Mock retrieving Scope 1 & 2 data availability
    const [availableData, setAvailableData] = useState<{ hasScope12: boolean, lastUpdated: string } | null>(null);

    useEffect(() => {
        // Simulate checking for existing Scope 1 & 2 data
        setTimeout(() => {
            setAvailableData({
                hasScope12: true,
                lastUpdated: new Date().toLocaleDateString()
            });
        }, 800);
    }, []);

    const handleImport = () => {
        setIsImporting(true);

        // Simulate API call to fetch Scope 1 & 2 data
        setTimeout(() => {
            setIsImporting(false);
            setImportStatus('success');
            const mockData = {
                imported: true,
                sources: 15,
                emissions: 1250.5,
                categoriesMapped: ['Category 3', 'Category 5']
            };
            setSc12Data(mockData);
            if (onImportComplete) {
                onImportComplete(mockData);
            }
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center mb-10">
                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Database className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">數據導入 (Data Import)</h2>
                    <p className="text-gray-500 mt-2">
                        從範疇一 & 二模組導入基礎數據，以協助識別相關的範疇三類別
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    {/* Option 1: Import from Scope 1 & 2 */}
                    <div className={`border-2 rounded-xl p-6 transition-all duration-300 ${importStatus === 'success' ? 'border-green-500 bg-green-50' : 'border-blue-100 hover:border-blue-300 hover:shadow-md'}`}>
                        <div className="flex items-start justify-between mb-4">
                            <div className="bg-blue-100 p-3 rounded-lg">
                                <FileText className="w-6 h-6 text-blue-600" />
                            </div>
                            {importStatus === 'success' && <CheckCircle className="w-6 h-6 text-green-600" />}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">匯入範疇一二數據</h3>
                        <p className="text-sm text-gray-500 mb-6">
                            自動載入已完成的組織邊界、營運據點與活動數據，並預先對應相關的範疇三類別（如類別 3 能源相關活動）。
                        </p>

                        {availableData ? (
                            <div className="mb-4 text-xs bg-gray-100 p-2 rounded text-gray-600">
                                <p><i className="fa-solid fa-check-circle text-green-500 mr-1"></i>偵測到可用數據</p>
                                <p className="mt-1">最後更新: {availableData.lastUpdated}</p>
                            </div>
                        ) : (
                            <div className="mb-4 text-xs bg-gray-100 p-2 rounded text-gray-400 h-14 flex items-center justify-center">
                                <span className="animate-pulse">檢查數據中...</span>
                            </div>
                        )}

                        <button
                            onClick={handleImport}
                            disabled={!availableData || isImporting || importStatus === 'success'}
                            className={`w-full py-3 rounded-lg font-medium flex items-center justify-center transition-colors
                                ${importStatus === 'success'
                                    ? 'bg-green-600 text-white cursor-default'
                                    : 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed'
                                }`}
                        >
                            {isImporting ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    導入中...
                                </>
                            ) : importStatus === 'success' ? (
                                <>
                                    <CheckCircle className="w-5 h-5 mr-2" />
                                    導入完成
                                </>
                            ) : (
                                <>
                                    <Download className="w-5 h-5 mr-2" />
                                    開始導入
                                </>
                            )}
                        </button>
                    </div>

                    {/* Option 2: Manual Start */}
                    <div className="border-2 border-gray-100 rounded-xl p-6 hover:border-gray-300 hover:shadow-md transition-all duration-300 opacity-80 hover:opacity-100">
                        <div className="flex items-start justify-between mb-4">
                            <div className="bg-gray-100 p-3 rounded-lg">
                                <i className="fa-solid fa-pen-to-square text-xl text-gray-600"></i>
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">手動建立盤查</h3>
                        <p className="text-sm text-gray-500 mb-6">
                            若尚未完成範疇一二盤查，您可以選擇手動輸入組織基本資料並開始範疇三盤查。
                        </p>
                        <div className="h-14 mb-4"></div> {/* Spacer to match height */}
                        <button
                            onClick={onNext}
                            className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center"
                        >
                            跳過導入，直接開始
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>

                {importStatus === 'success' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8 flex items-start animate-fade-in-up">
                        <i className="fa-solid fa-circle-info text-green-600 mt-1 mr-3"></i>
                        <div>
                            <p className="text-sm font-bold text-green-800">數據導入分析報告：</p>
                            <ul className="text-sm text-green-700 mt-1 list-disc list-inside">
                                <li>已成功匯入 15 個範疇一二排放源數據 (總量: {sc12Data?.emissions} tCO2e)。</li>
                                <li>系統建議納入 <strong>類別 3 (能源相關活動)</strong> 與 <strong>類別 4 (上游運輸)</strong>。</li>
                                <li>已同步組織邊界設定 (營運控制權法)。</li>
                            </ul>
                        </div>
                    </div>
                )}

                <div className="flex justify-between pt-6 border-t border-gray-100">
                    <button
                        onClick={onBack}
                        className="px-6 py-2 text-gray-500 hover:text-gray-700 font-medium"
                    >
                        返回
                    </button>
                    <button
                        onClick={onNext}
                        disabled={isImporting}
                        className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md flex items-center"
                    >
                        下一步
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};
