import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ModuleDashboardLayout } from '../../shared/ModuleDashboardLayout';
import { MODULE_CONTENT } from '../../../data/moduleContent';

export const ESGReportIntegrationDashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <ModuleDashboardLayout
            data={MODULE_CONTENT['esg-report-integration']}
            onStart={() => navigate('/esg-report-integration/edit')}
        />
    );
};
