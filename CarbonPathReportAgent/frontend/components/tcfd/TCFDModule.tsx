import React from 'react';
import { TCFDProvider } from '../../contexts/TCFDContext';
import { TCFDWizard } from './TCFDWizard';

export const TCFDModule: React.FC = () => {
    // In a real app, projectId might come from route params or selection
    // For now, we can let the user create/select in the first step of Wizard
    // or pass a default one if we want to test a specific project.

    return (
        <TCFDProvider>
            <TCFDWizard />
        </TCFDProvider>
    );
};
