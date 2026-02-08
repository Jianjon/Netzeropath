import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './Card';

interface AdaptiveCardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    isLoading?: boolean;
    isActive?: boolean;
}

export const AdaptiveCard: React.FC<AdaptiveCardProps> = ({
    children,
    className = '',
    onClick,
    isLoading = false,
    isActive = false
}) => {
    if (isLoading) {
        return (
            <Card className={`relative overflow-hidden ${className}`}>
                <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                    <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <motion.div
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            <Card
                className={`
                    transition-all duration-300 border
                    ${onClick ? 'cursor-pointer' : ''}
                    ${isActive
                        ? 'border-primary-500 ring-2 ring-primary-500/20 shadow-lg shadow-primary-500/10'
                        : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
                    }
                    ${className}
                `}
                onClick={onClick}
            >
                {children}
            </Card>
        </motion.div>
    );
};
