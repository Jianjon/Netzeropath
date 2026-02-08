import React, { useState } from 'react';
import { TCFDIntro } from './TCFDIntro';
import { TCFDSimulator as TCFDSimulatorCore } from './TCFDSimulator';

export const TCFDSimulator: React.FC<{ initialProfile?: any }> = ({ initialProfile }) => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <TCFDIntro onStart={() => setShowIntro(false)} />;
    }

    return <TCFDSimulatorCore initialProfile={initialProfile} />;
};
