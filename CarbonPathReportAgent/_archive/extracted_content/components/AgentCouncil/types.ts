export type AgentRole = 'coordinator' | 'risk_detective' | 'compliance_officer' | 'editor' | 'data_analyst' | 'financial_analyst';

export interface AgentPersona {
    id: AgentRole;
    name: string;
    title: string;
    description: string;
    avatarIcon: string;
    color: string; // Tailwind color class prefix, e.g., 'blue', 'red'
    bgColor: string; // Hex or Tailwind class
}

export const AGENT_PERSONAS: Record<AgentRole, AgentPersona> = {
    coordinator: {
        id: 'coordinator',
        name: '專案經理',
        title: 'Project Coordinator',
        description: '負責引導流程、管理進度與分派任務。',
        avatarIcon: 'fa-user-tie',
        color: 'blue',
        bgColor: 'bg-blue-100'
    },
    risk_detective: {
        id: 'risk_detective',
        name: '風險偵探',
        title: 'Risk Detective',
        description: '專精於識別潛在氣候風險與產業盲點。',
        avatarIcon: 'fa-magnifying-glass-chart',
        color: 'amber',
        bgColor: 'bg-amber-100'
    },
    compliance_officer: {
        id: 'compliance_officer',
        name: '合規審查員',
        title: 'Compliance Officer',
        description: '確保內容符合 TCFD、IFRS S2 等揭露準則。',
        avatarIcon: 'fa-scale-balanced',
        color: 'emerald',
        bgColor: 'bg-emerald-100'
    },
    editor: {
        id: 'editor',
        name: '報告潤飾師',
        title: 'Content Editor',
        description: '優化文字語氣，提升報告的專業度與可讀性。',
        avatarIcon: 'fa-pen-nib',
        color: 'purple',
        bgColor: 'bg-purple-100'
    },
    data_analyst: {
        id: 'data_analyst',
        name: '數據分析師',
        title: 'Data Analyst',
        description: '驗證數據邏輯，提供量化分析建議。',
        avatarIcon: 'fa-chart-line',
        color: 'cyan',
        bgColor: 'bg-cyan-100'
    },
    financial_analyst: {
        id: 'financial_analyst',
        name: '財務分析師',
        title: 'Financial Analyst',
        description: '量化氣候風險的財務影響 (IFRS S2)。',
        avatarIcon: 'fa-calculator',
        color: 'emerald',
        bgColor: 'bg-emerald-100'
    }
};

export interface InsightItem {
    id: string;
    agentId: AgentRole;
    type: 'missing_info' | 'blind_spot' | 'suggestion' | 'validation';
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    importance: 'critical' | 'high' | 'medium' | 'low';
}
