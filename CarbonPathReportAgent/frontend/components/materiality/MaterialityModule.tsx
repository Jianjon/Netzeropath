import React from 'react';
import { MaterialityProvider } from '../../contexts/MaterialityContext';
import { MaterialityWizard } from './MaterialityWizard';

export const MaterialityModule: React.FC = () => {
    return (
        <MaterialityProvider>
            <MaterialityWizard />
        </MaterialityProvider>
    );
};
