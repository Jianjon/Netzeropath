import React, { useEffect, useState } from 'react';
import { ActivityLogItem, ModuleType } from '../../types/ProjectMemory';
import { ProjectMemoryService } from '../../services/ProjectMemoryService';
import {
    CheckCircle2,
    FileText,
    BarChart3,
    AlertTriangle,
    GraduationCap,
    Clock,
    ArrowRight
} from 'lucide-react';

interface ProjectTimelineProps {
    companyId: string;
}

const getModuleIcon = (type: ModuleType) => {
    switch (type) {
        case 'CARBON_MGMT': return <BarChart3 className="w-5 h-5 text-green-500" />;
        case 'ESG_REPORT': return <FileText className="w-5 h-5 text-blue-500" />;
        case 'TCFD_S2': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
        case 'AI_LEARNING': return <GraduationCap className="w-5 h-5 text-purple-500" />;
        default: return <CheckCircle2 className="w-5 h-5 text-gray-500" />;
    }
};

const getModuleLabel = (type: ModuleType) => {
    switch (type) {
        case 'CARBON_MGMT': return '碳管理';
        case 'ESG_REPORT': return 'ESG 報告';
        case 'TCFD_S2': return 'TCFD 氣候揭露';
        case 'AI_LEARNING': return 'AI 教學';
        case 'PROJECT_NEXUS': return '專案管理';
        default: return type;
    }
};

export const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ companyId }) => {
    const [activities, setActivities] = useState<ActivityLogItem[]>([]);

    useEffect(() => {
        // Load initial data
        const data = ProjectMemoryService.getActivities(companyId);
        setActivities(data);

        // Poll for updates (simple reactivity for now)
        const interval = setInterval(() => {
            const freshData = ProjectMemoryService.getActivities(companyId);
            if (JSON.stringify(freshData) !== JSON.stringify(data)) {
                setActivities(freshData);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [companyId]);

    if (activities.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                <Clock className="w-12 h-12 mb-2 opacity-50" />
                <p>尚無活動紀錄</p>
                <p className="text-sm">當您開始使用各模組時，關鍵活動將會顯示於此。</p>
            </div>
        );
    }

    // Group by Date (YYYY-MM-DD)
    const groupedActivities = activities.reduce((acc, activity) => {
        const dateKey = new Date(activity.timestamp).toLocaleDateString('zh-TW');
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(activity);
        return acc;
    }, {} as Record<string, ActivityLogItem[]>);

    return (
        <div className="relative pl-4 border-l-2 border-gray-200 space-y-8">
            {Object.entries(groupedActivities).map(([date, items]) => (
                <div key={date} className="relative">
                    <div className="absolute -left-[21px] top-0 bg-white border border-gray-200 px-2 py-1 rounded-full text-xs font-medium text-gray-500">
                        {date}
                    </div>

                    <div className="mt-4 space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-3">
                                        <div className="mt-1 p-2 bg-gray-50 rounded-full">
                                            {getModuleIcon(item.moduleId)}
                                        </div>
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                                    {getModuleLabel(item.moduleId)}
                                                </span>
                                                <span className="text-xs text-gray-300">•</span>
                                                <span className="text-xs text-gray-400">
                                                    {new Date(item.timestamp).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                            <h4 className="text-base font-medium text-gray-900 mt-1">{item.title}</h4>
                                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>

                                            {item.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mt-3">
                                                    {item.tags.map(tag => (
                                                        <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {item.linkTo && (
                                        <button className="text-gray-400 hover:text-blue-600 transition-colors">
                                            <ArrowRight className="w-5 h-5" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
