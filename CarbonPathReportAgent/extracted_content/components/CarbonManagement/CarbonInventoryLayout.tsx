import React from 'react';

export const CarbonInventoryLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Content */}
            <main className="flex-1 max-w-7xl mx-auto w-full p-8">
                {children}
            </main>
        </div>
    );
};
