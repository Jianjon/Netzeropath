import React from 'react';
import { ModuleIntro } from './shared/ModuleIntro';

interface SASBIntroProps {
    onStart: () => void;
}

export const SASBIntro: React.FC<SASBIntroProps> = ({ onStart }) => {
    return (
        <ModuleIntro
            title="SASB 永續會計準則模擬器"
            description="依據永續行業分類系統 (SICS)，協助企業識別對財務有重大影響的 ESG 議題。提供 77 個行業的標準化揭露指標，促進與投資人的有效溝通。"
            icon="fa-scale-balanced"
            color="indigo"
            buttonText="開始 SASB 評估"
            onStart={onStart}
            features={[
                {
                    title: "產業分類確認 (SICS)",
                    description: "精準定位企業所屬產業，獲取專屬的揭露標準與會計指標。",
                    icon: "fa-industry"
                },
                {
                    title: "財務重大性聚焦",
                    description: "專注於對企業財務狀況與營運績效有實質影響的 ESG 議題。",
                    icon: "fa-magnifying-glass-dollar"
                },
                {
                    title: "同業比較分析",
                    description: "提供同產業的指標基準數據，協助評估自身績效水平。",
                    icon: "fa-chart-simple"
                }
            ]}
        />
    );
};
