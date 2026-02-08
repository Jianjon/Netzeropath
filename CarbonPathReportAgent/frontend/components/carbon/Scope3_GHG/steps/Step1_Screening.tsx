import React, { useState } from 'react';
import { useScope3GHG } from '../hooks/useScope3GHG';

export const Step1_Screening: React.FC = () => {
    const { context, toggleRelevance, runSpendAnalysis, loading } = useScope3GHG();

    if (!context) return <div>Loading Screening Data...</div>;

    const relevantCount = context.categories.filter(c => c.relevance === 'RELEVANT').length;

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">Category Relevance Screening</h2>
                        <p className="text-gray-500 text-sm">Select the 15 categories relevant to your business operations.</p>
                    </div>
                    <div className="text-right">
                        <span className="text-2xl font-bold text-blue-600">{relevantCount}</span>
                        <span className="text-gray-400"> / 15 Relevant</span>
                    </div>
                </div>

                <div className="flex space-x-3 mb-6">
                    <button
                        onClick={runSpendAnalysis}
                        disabled={loading}
                        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 flex items-center"
                    >
                        {loading ? 'Analyzing...' : '⚡ Run Spend-based Hotspot Analysis'}
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-gray-700">
                        Import from ISO 14064-1
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {context.categories.map(cat => (
                        <div key={cat.code} className={`p-4 border rounded-lg flex items-start justify-between transition-colors ${cat.relevance === 'RELEVANT' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100'}`}>
                            <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                    <h3 className="font-medium text-gray-900">{cat.code}: {cat.name}</h3>
                                    {cat.priority === 'HIGH' && (
                                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full font-bold">PRIORITY</span>
                                    )}
                                    {cat.prioritizedBySpend && (
                                        <span className="text-xs text-gray-500">(Spend Est: {cat.estimatedEmissions} tCO2e)</span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-500 mt-1">{cat.description}</p>
                            </div>

                            <div className="ml-4 flex items-center">
                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={cat.relevance === 'RELEVANT'}
                                        onChange={(e) => toggleRelevance(cat.code, e.target.checked)}
                                    />
                                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                    <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300">{cat.relevance === 'RELEVANT' ? 'Relevant' : 'Not Relevant'}</span>
                                </label>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
