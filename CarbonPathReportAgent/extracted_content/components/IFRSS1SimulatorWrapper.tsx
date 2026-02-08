import React, { useState } from 'react';
import { IFRSS1Intro } from './IFRSS1Intro';
import { IFRSS1Simulator as IFRSS1SimulatorCore } from './IFRSS1Simulator';

export const IFRSS1Simulator: React.FC = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <IFRSS1Intro onStart={() => setShowIntro(false)} />;
    }

    return <IFRSS1SimulatorCore />;
};
