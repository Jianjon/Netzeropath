import React, { useState, useEffect } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { CompanyFinancials } from '@/types';
import { Save, AlertCircle } from 'lucide-react';

export function FinancialDataInput() {
    const { sharedContext, setCompanyFinancials } = useProjectStore();
    const [formData, setFormData] = useState<CompanyFinancials>({
        reportingYear: new Date().getFullYear(),
        currency: 'TWD',
        revenue: 0,
        operatingExpenses: 0,
        netIncome: 0,
        totalAssets: 0,
        totalLiabilities: 0,
        capitalExpenditure: 0,
        energyCosts: 0,
        carbonTax: 0
    });
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        if (sharedContext.companyFinancials) {
            setFormData(sharedContext.companyFinancials);
        }
    }, [sharedContext.companyFinancials]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'currency' ? value : Number(value)
        }));
        setIsSaved(false);
    };

    const handleSave = () => {
        setCompanyFinancials(formData);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    const InputField = ({ label, name, type = "number" }: { label: string, name: keyof CompanyFinancials, type?: string }) => (
        <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">{label}</label>
            <input
                type={type}
                name={name}
                value={formData[name] as string | number}
                onChange={handleChange}
                className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
        </div>
    );

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">財務數據輸入 (Financials)</h2>
                    <p className="text-sm text-slate-500">輸入年度財務數據以進行重大量化評估 (IFRS S2)</p>
                </div>
                <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
                >
                    <Save className="w-4 h-4" />
                    <span>{isSaved ? '已儲存' : '儲存數據'}</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h3 className="font-medium text-slate-900 border-b pb-2">基本資訊</h3>
                    <InputField label="報告年度" name="reportingYear" />
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">貨幣單位</label>
                        <select
                            name="currency"
                            value={formData.currency}
                            onChange={handleChange}
                            className="w-full p-2 border border-slate-300 rounded-md"
                        >
                            <option value="TWD">新台幣 (TWD)</option>
                            <option value="USD">美元 (USD)</option>
                            <option value="EUR">歐元 (EUR)</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-medium text-slate-900 border-b pb-2">損益表項目 (Income Statement)</h3>
                    <InputField label="年度營收 (Revenue)" name="revenue" />
                    <InputField label="營業費用 (OpEx)" name="operatingExpenses" />
                    <InputField label="淨利 (Net Income)" name="netIncome" />
                </div>

                <div className="space-y-4">
                    <h3 className="font-medium text-slate-900 border-b pb-2">資產負債表項目 (Balance Sheet)</h3>
                    <InputField label="總資產 (Total Assets)" name="totalAssets" />
                    <InputField label="總負債 (Total Liabilities)" name="totalLiabilities" />
                    <InputField label="資本支出 (CapEx)" name="capitalExpenditure" />
                </div>

                <div className="space-y-4 bg-slate-50 p-4 rounded-md">
                    <h3 className="font-medium text-slate-900 border-b pb-2 flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-emerald-600" />
                        <span>氣候相關財務項目 (Climate-related)</span>
                    </h3>
                    <InputField label="能源成本 (Energy Costs)" name="energyCosts" />
                    <InputField label="碳稅/碳費支出 (Carbon Tax)" name="carbonTax" />
                </div>
            </div>
        </div>
    );
}
