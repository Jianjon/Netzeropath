import React from 'react';
import { TOPIC_CARBON } from '../../constants/carbon_inventory';

interface CarbonInventoryDashboardProps {
    setActiveView: (view: string) => void;
}

export const CarbonInventoryDashboard: React.FC<CarbonInventoryDashboardProps> = ({ setActiveView }) => {
    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{TOPIC_CARBON.title}</h1>
                <p className="text-lg text-gray-600">{TOPIC_CARBON.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {TOPIC_CARBON.modules.map((module) => (
                    <div
                        key={module.id}
                        className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow p-6 cursor-pointer group flex flex-col"
                        onClick={() => {
                            if (module.id === 'C1_2') setActiveView('scope_1_2');
                            if (module.id === 'C3_GHG') setActiveView('scope_3_ghg');

                            if (module.id === 'C3_ISO') setActiveView('scope_3_iso');
                            if (module.id === 'C_Mgmt_Proc') setActiveView('management_procedures');
                            // if (module.id === 'C_Report') setActiveView('carbon_report');
                        }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                                <i className={`${module.icon} text-xl`}></i>
                            </div>
                            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                {module.id}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {module.title}
                        </h3>

                        <p className="text-gray-600 mb-4 flex-grow">
                            {module.description}
                        </p>

                        <div className="border-t border-gray-100 pt-4 mt-auto">
                            <div className="flex items-center text-sm text-gray-500 mb-2">
                                <i className="fa-solid fa-bullseye mr-2 text-gray-400"></i>
                                <span className="font-medium">學習目標：</span>
                            </div>
                            <ul className="space-y-1">
                                {module.learningObjectives?.slice(0, 2).map((obj, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                                        <span className="mr-2">•</span>
                                        <span className="line-clamp-1">{obj}</span>
                                    </li>
                                ))}
                                {(module.learningObjectives?.length || 0) > 2 && (
                                    <li className="text-xs text-gray-400 pl-3">
                                        + 其他 {(module.learningObjectives?.length || 0) - 2} 項
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
