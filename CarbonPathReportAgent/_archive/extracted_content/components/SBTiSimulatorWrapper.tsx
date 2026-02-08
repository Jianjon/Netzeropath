import React, { useState } from 'react';
import { SBTiIntro } from './SBTiIntro';
import { SBTiSimulator as SBTiSimulatorCore } from './SBTiSimulator';

export const SBTiSimulator: React.FC = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <SBTiIntro onStart={() => setShowIntro(false)} />;
    }

    return <SBTiSimulatorCore />;
};
