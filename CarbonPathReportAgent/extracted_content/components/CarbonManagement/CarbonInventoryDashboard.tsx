import React from 'react';
import { ModuleDashboardLayout } from '../shared/ModuleDashboardLayout';
import { MODULE_CONTENT } from '../../data/moduleContent';
import { View } from '../../types';

interface CarbonInventoryDashboardProps {
    setActiveView: (view: View) => void;
}

export const CarbonInventoryDashboard: React.FC<CarbonInventoryDashboardProps> = ({ setActiveView }) => {
    return (
        <ModuleDashboardLayout
            data={MODULE_CONTENT['carbon-inventory']}
            onNavigate={setActiveView}
        />
    );
};
