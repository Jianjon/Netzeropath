import React, { useState } from 'react';
import { SASBIntro } from './SASBIntro';
import { SASBSimulator as SASBSimulatorCore } from './SASBSimulator';

export const SASBSimulator: React.FC = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <SASBIntro onStart={() => setShowIntro(false)} />;
    }

    return <SASBSimulatorCore />;
};
