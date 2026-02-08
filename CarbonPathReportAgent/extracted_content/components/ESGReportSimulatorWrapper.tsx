import React, { useState } from 'react';
import { ESGReportIntro } from './ESGReportIntro';
import { ESGReportSimulator as ESGReportSimulatorCore } from './ESGReportSimulator';

export const ESGReportSimulator: React.FC = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <ESGReportIntro onStart={() => setShowIntro(false)} />;
    }

    return <ESGReportSimulatorCore />;
};
