import React from 'react';
import { AgentRole, AGENT_PERSONAS } from './types';

interface AgentAvatarProps {
    role: AgentRole;
    size?: 'sm' | 'md' | 'lg';
    showBadge?: boolean;
    className?: string;
}

export const AgentAvatar: React.FC<AgentAvatarProps> = ({
    role,
    size = 'md',
    showBadge = false,
    className = ''
}) => {
    const persona = AGENT_PERSONAS[role];

    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base'
    };

    const iconSizeClasses = {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-lg'
    };

    // Map color names to actual Tailwind classes for background and text
    const colorMap: Record<string, { bg: string, text: string, ring: string }> = {
        blue: { bg: 'bg-blue-100', text: 'text-blue-600', ring: 'ring-blue-100' },
        amber: { bg: 'bg-amber-100', text: 'text-amber-600', ring: 'ring-amber-100' },
        emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', ring: 'ring-emerald-100' },
        purple: { bg: 'bg-purple-100', text: 'text-purple-600', ring: 'ring-purple-100' },
        cyan: { bg: 'bg-cyan-100', text: 'text-cyan-600', ring: 'ring-cyan-100' },
    };

    const colors = colorMap[persona.color] || colorMap.blue;

    return (
        <div className={`relative inline-block ${className}`}>
            <div
                className={`
                    ${sizeClasses[size]} 
                    ${colors.bg} 
                    ${colors.text} 
                    rounded-full flex items-center justify-center 
                    shadow-sm border-2 border-white ring-2 ${colors.ring}
                    transition-transform hover:scale-105
                `}
                title={`${persona.name} - ${persona.title}`}
            >
                <i className={`fa-solid ${persona.avatarIcon} ${iconSizeClasses[size]}`}></i>
            </div>
            {showBadge && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            )}
        </div>
    );
};
