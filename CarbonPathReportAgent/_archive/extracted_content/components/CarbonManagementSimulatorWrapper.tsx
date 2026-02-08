import React, { useState } from 'react';
import { CarbonManagementIntro } from './CarbonManagementIntro';
import { CarbonManagementSimulator as CarbonManagementSimulatorCore } from './CarbonManagementSimulator';

export const CarbonManagementSimulator: React.FC = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <CarbonManagementIntro onStart={() => setShowIntro(false)} />;
    }

    return <CarbonManagementSimulatorCore />;
};
