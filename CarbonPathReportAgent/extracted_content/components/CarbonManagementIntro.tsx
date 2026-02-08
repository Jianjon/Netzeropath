import React from 'react';
import { ModuleIntro } from './shared/ModuleIntro';

interface CarbonManagementIntroProps {
    onStart: () => void;
}

export const CarbonManagementIntro: React.FC<CarbonManagementIntroProps> = ({ onStart }) => {
    return (
        <ModuleIntro
            title="全方位碳管理模擬器"
            description="整合範疇一、二、三排放盤查與碳費管理。支援 ISO 14064-1 標準、SBTi 科學基礎減量目標設定，以及內部碳定價機制，協助企業精準掌握碳資產。"
            icon="fa-smog"
            color="emerald"
            buttonText="進入碳管理系統"
            onStart={onStart}
            features={[
                {
                    title: "範疇一 (Scope 1)",
                    description: "管理來自製程、固定燃燒、移動燃燒及逸散源的直接溫室氣體排放。",
                    icon: "fa-fire"
                },
                {
                    title: "範疇二 (Scope 2)",
                    description: "計算外購電力、熱或蒸汽所產生的能源間接排放，支援市場基礎與位置基礎雙軌計算。",
                    icon: "fa-bolt"
                },
                {
                    title: "範疇三 & 碳費管理",
                    description: "涵蓋價值鏈上下游 15 類排放計算，並整合碳費/碳稅試算與內部碳定價機制。",
                    icon: "fa-truck-fast"
                }
            ]}
        />
    );
};
