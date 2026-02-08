import React, { useState } from 'react';
import { IFRSS2Intro } from './IFRSS2Intro';
import { IFRSS2Simulator as IFRSS2SimulatorCore } from './IFRSS2Simulator';

export const IFRSS2Simulator: React.FC = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <IFRSS2Intro onStart={() => setShowIntro(false)} />;
    }

    return <IFRSS2SimulatorCore />;
};
