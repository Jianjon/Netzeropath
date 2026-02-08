import React, { useState, useEffect } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { useModule } from '../../../contexts/ModuleContext';
import { CompanyFinancials } from '@/types';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export const Step4_Financials: React.FC = () => {
    const { sharedContext, setCompanyFinancials } = useProjectStore();
    const { state } = useModule();

    // Local state for form data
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

    // Load initial data
    useEffect(() => {
        if (sharedContext.companyFinancials) {
            setFormData(sharedContext.companyFinancials);
        }
    }, [sharedContext.companyFinancials]);

    // Auto-save when leaving or changing
    useEffect(() => {
        const timer = setTimeout(() => {
            setCompanyFinancials(formData);
        }, 500);
        return () => clearTimeout(timer);
    }, [formData, setCompanyFinancials]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'currency' ? value : Number(value)
        }));
    };

    const InputField = ({ label, name, type = "number", icon }: { label: string, name: keyof CompanyFinancials, type?: string, icon?: React.ReactNode }) => (
        <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                {icon}
                {label}
            </label>
            <input
                type={type}
                name={name}
                value={formData[name] as string | number}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-mono"
            />
        </div>
    );

    return (
        <div className="step-financials space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">財務數據輸入</h2>
                <p className="text-slate-600">
                    請輸入年度財務數據，系統將自動結合氣候風險進行量化模擬 (IFRS S2 要求)。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                        <DollarSign className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-semibold text-slate-800">基本資訊</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="報告年度" name="reportingYear" />
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">貨幣單位</label>
                            <select
                                name="currency"
                                value={formData.currency}
                                onChange={handleChange}
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="TWD">新台幣 (TWD)</option>
                                <option value="USD">美元 (USD)</option>
                                <option value="EUR">歐元 (EUR)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Climate-related Info (Highlighted) */}
                <div className="bg-emerald-50/50 p-6 rounded-xl border border-emerald-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-emerald-100 pb-3 mb-4">
                        <AlertCircle className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-semibold text-emerald-900">氣候相關財務項目</h3>
                    </div>
                    <InputField label="能源成本 (Energy Costs)" name="energyCosts" />
                    <InputField label="碳稅/碳費支出 (Carbon Tax)" name="carbonTax" />
                </div>

                {/* Income Statement */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold text-slate-800">損益表 (Income Statement)</h3>
                    </div>
                    <InputField label="年度營收 (Revenue)" name="revenue" />
                    <InputField label="營業費用 (OpEx)" name="operatingExpenses" />
                    <InputField label="淨利 (Net Income)" name="netIncome" />
                </div>

                {/* Balance Sheet */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                        <TrendingDown className="w-5 h-5 text-purple-600" />
                        <h3 className="font-semibold text-slate-800">資產負債表 (Balance Sheet)</h3>
                    </div>
                    <InputField label="總資產 (Total Assets)" name="totalAssets" />
                    <InputField label="總負債 (Total Liabilities)" name="totalLiabilities" />
                    <InputField label="資本支出 (CapEx)" name="capitalExpenditure" />
                </div>
            </div>
        </div>
    );
};

export default Step4_Financials;
