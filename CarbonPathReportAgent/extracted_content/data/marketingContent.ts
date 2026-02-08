export interface MarketingFeature {
    title: string;
    description: string;
    icon: string;
}

export interface MarketingData {
    id: string;
    title: string;
    subtitle: string;
    slogan: string;
    description: string;
    coreValue: string;
    painPoints: {
        title: string;
        description: string;
    }[];
    icon: string;
    color: string;
    features: MarketingFeature[];
    aiAdvantage: {
        title: string;
        description: string;
    }[];
    businessImpact: {
        title: string;
        description: string;
    }[];
    targetAudience: string;
}

export const MARKETING_CONTENT: Record<string, MarketingData> = {
    // ==================== 6 Core Modules ====================
    'carbon-mgmt': {
        id: 'carbon-mgmt',
        title: '碳資產管理',
        subtitle: 'Carbon Management',
        slogan: '從合規盤查到資產增值，精準掌握每一噸碳的流向。',
        description: '從組織型溫室氣體盤查 (ISO 14064-1) 到產品碳足跡 (ISO 14067)，全方位掌握企業碳帳本。自動化數據採集與係數匹配，讓碳管理變得精準且輕鬆。',
        coreValue: '這不僅是一套碳盤查工具，而是企業的「碳資產 ERP」。NetZeroPath 顛覆傳統「一年一盤」的被動合規模式，透過全自動化數據串接與即時運算，協助企業將「碳排放」視為關鍵資產進行精細化管理。從組織邊界設定、排放源鑑別到係數匹配，全程由 AI 輔助，確保數據的精準度與可追溯性，讓企業在面對碳稅與供應鏈要求時，能從容應對並發掘減量紅利。',
        painPoints: [
            { title: '數據蒐集耗時費力', description: '傳統盤查依賴人工蒐集水電單、發票與物流單據，跨部門溝通成本極高，且容易因人為疏失導致數據錯誤。' },
            { title: '係數引用標準不一', description: '各國係數資料庫（IPCC, EPA, 能源局）更新頻繁，人工維護係數表容易過時或引用錯誤，導致合規風險。' },
            { title: '範疇三數據黑箱', description: '供應鏈排放數據難以取得，往往只能使用粗略的估算值，無法真實反映減碳成效，也難以回應客戶要求。' }
        ],
        icon: 'fa-solid fa-smog',
        color: 'teal',
        features: [
            { title: '全自動化盤查引擎', description: '無縫串接企業 ERP、IoT 設備與能源管理系統 (EMS)，自動擷取活動數據並計算範疇一、二排放量，消除 90% 人工輸入錯誤。', icon: 'fa-solid fa-robot' },
            { title: '智慧係數匹配系統', description: '內建全球主流係數資料庫 (IPCC, EPA, EFDB, 台灣環境部)，AI 依據活動數據特徵自動推薦最適係數，並自動更新版本。', icon: 'fa-solid fa-calculator' },
            { title: '供應鏈碳足跡平台', description: '提供供應商專屬填報入口，支援 API 串接與 Excel 批次匯入，自動計算上游運輸、採購與廢棄物處理之範疇三排放。', icon: 'fa-solid fa-truck-fast' },
            { title: '多維度數據儀表板', description: '支援按部門、據點、產品線或排放源類別進行數據鑽取 (Drill-down)，即時呈現碳排熱點與趨勢分析。', icon: 'fa-solid fa-chart-pie' },
            { title: 'ISO 14064-1 合規報告', description: '一鍵生成符合 ISO 14064-1:2018 標準的溫室氣體盤查報告書，包含完整的清冊、係數來源與計算方法說明。', icon: 'fa-solid fa-file-contract' }
        ],
        aiAdvantage: [
            { title: '異常偵測演算法', description: 'AI 24/7 監控排放數據，自動識別與歷史趨勢偏離的異常值（如：假日用電異常），即時發送警示，避免年度查證時才發現錯誤。' },
            { title: '智慧邊界建議', description: '根據企業股權結構與營運控制權，AI 自動建議最適的組織邊界設定，確保盤查範圍符合法規要求。' }
        ],
        businessImpact: [
            { title: '降低合規成本', description: '自動化流程節省 80% 的盤查人力與時間成本，讓團隊專注於減量策略。' },
            { title: '提升數據公信力', description: '完整的數位軌跡與 AI 驗證機制，大幅降低第三方查證的卡關風險，提升利害關係人信任。' }
        ],
        targetAudience: '永續長、環安衛部門、廠務經理'
    },
    'esg-report-group': {
        id: 'esg-report-group',
        title: 'ESG 報告書',
        subtitle: 'Sustainability Reporting',
        slogan: '讓數據說話。一鍵生成符合國際標準的動人永續故事。',
        description: '一鍵生成符合 GRI、SASB、TCFD 等國際標準的 ESG 報告書。透過 AI 智慧編撰，將複雜的數據轉化為動人的永續故事，提升利害關係人溝通成效。',
        coreValue: '將繁瑣的數據填報轉化為自動化的內容生成，打造企業的「智能報告編撰中心」。NetZeroPath 解決了企業面對多重標準（GRI, SASB, TCFD）時的重複作業困擾，透過底層數據的標準化映射，實現「一次輸入，多處揭露」。AI 不僅協助撰寫草稿，更能根據產業標竿提供洞察，讓 ESG 報告書不再只是合規文件，而是展現企業永續競爭力的溝通利器。',
        painPoints: [
            { title: '多重標準疲於奔命', description: 'GRI、SASB、TCFD 架構各異，企業需針對不同標準重複整理數據與撰寫內容，版本控管混亂且效率低落。' },
            { title: '內容撰寫缺乏亮點', description: '報告內容往往流於流水帳式的數據堆疊，缺乏深度的策略論述與產業洞察，難以打動投資人與客戶。' },
            { title: '確信過程痛苦漫長', description: '面對第三方確信時，需耗費大量時間回溯數據來源、計算邏輯與佐證文件，往往導致發布時程延宕。' }
        ],
        icon: 'fa-solid fa-book-open',
        color: 'blue',
        features: [
            { title: '多準則一鍵切換', description: '獨家的數據映射技術，將底層指標自動對應至 GRI、SASB、TCFD 等不同標準，同一份數據可產出多種版本的報告書。', icon: 'fa-solid fa-check-double' },
            { title: 'AI 智慧撰寫助手', description: '根據數據趨勢與企業活動紀錄，AI 自動生成各章節的文字草稿、圖表說明與績效分析，大幅縮短撰寫時間。', icon: 'fa-solid fa-pen-nib' },
            { title: '重大性分析數位化', description: '內建利害關係人問卷系統，自動統計並產出重大性矩陣 (Materiality Matrix)，直接連動報告揭露重點與策略目標。', icon: 'fa-solid fa-bullseye' },
            { title: '協作編輯與版本控管', description: '支援多人同時在線編輯，針對不同章節設定權限，並完整記錄所有修訂歷程，確保內容的一致性與正確性。', icon: 'fa-solid fa-users-gear' },
            { title: '確信預審功能', description: '在報告生成過程中，系統自動標註每一筆數據的來源、計算公式與引用依據，一鍵產出確信索引表。', icon: 'fa-solid fa-magnifying-glass-plus' }
        ],
        aiAdvantage: [
            { title: '標竿內容分析', description: 'AI 自動分析同產業領先企業的 ESG 報告，提供寫作風格建議與關鍵字優化，提升報告的專業度與可讀性。' },
            { title: '自動化圖表生成', description: '根據數據特性自動推薦最適合的視覺化圖表（如：Sankey Diagram, Waterfall Chart），讓複雜數據一目瞭然。' }
        ],
        businessImpact: [
            { title: '縮短發布週期', description: '將報告編製週期從 6 個月縮短至 1 個月，確保資訊的即時性，搶佔市場話語權。' },
            { title: '降低確信費用', description: '完善的數位軌跡與確信準備度，可減少查證員的作業時間，進而降低第三方確信費用。' }
        ],
        targetAudience: '投資人關係 (IR)、公關部門、永續委員會'
    },
    'esg-report-integration': {
        id: 'esg-report-integration',
        title: 'ESG 報告書整合',
        subtitle: 'ESG Report Integration',
        slogan: '整合全平台數據，一鍵生成合規報告。',
        description: '作為 NetZeroPath 平台的「出版中心」，負責將各分散模組的數據與分析結果，彙整為結構嚴謹、合規且具備視覺吸引力的最終報告。',
        coreValue: '解決企業面對多重標準（GRI, SASB, TCFD）時的重複作業困擾，透過底層數據的標準化映射，實現「一次輸入，多處揭露」。確保報告書中的每一數據皆直接連結至底層模組，避免人工謄寫錯誤。',
        painPoints: [
            { title: '數據整合困難', description: '碳盤查、氣候風險、重大性分析等數據分散在不同部門與檔案，彙整過程耗時且易錯。' },
            { title: '版本控管混亂', description: '報告書修訂過程缺乏系統化管理，難以追溯數據來源與變更歷程。' },
            { title: '排版耗時', description: '需花費大量時間進行排版與美編，且一旦數據更新，排版需重頭再來。' }
        ],
        icon: 'fa-solid fa-file-signature',
        color: 'blue',
        features: [
            { title: '數據整合中心', description: '自動從碳管理、氣候揭露、重大性分析等模組提取關鍵資訊，確保數據一致性。', icon: 'fa-solid fa-database' },
            { title: '智慧報告編輯器', description: '內建 GRI/SASB/TCFD 標準章節架構，AI 輔助生成文字草稿與趨勢分析。', icon: 'fa-solid fa-pen-to-square' },
            { title: '確信軌跡標註', description: '自動標記每一數據的來源路徑與計算邏輯，方便第三方查證。', icon: 'fa-solid fa-check-circle' },
            { title: '多格式匯出', description: '支援 PDF、Word 與 HTML 格式匯出，滿足不同場景需求。', icon: 'fa-solid fa-file-export' },
            { title: 'GRI 索引表生成', description: '自動生成 GRI/SASB 對照表，標示揭露頁碼與省略理由。', icon: 'fa-solid fa-list' }
        ],
        aiAdvantage: [
            { title: '自動化內容生成', description: 'AI 根據匯入的數據自動撰寫各章節的分析報告，大幅縮短撰寫時間。' },
            { title: '合規性檢核', description: 'AI 自動檢查報告內容是否符合金管會與國際準則的揭露要求，提示缺漏項目。' }
        ],
        businessImpact: [
            { title: '提升報告品質', description: '確保數據精準、內容合規且具備專業洞察，提升利害關係人信任。' },
            { title: '縮短編製週期', description: '自動化流程將報告編製時間縮短 50% 以上，讓團隊能更專注於溝通與策略。' }
        ],
        targetAudience: '永續報告書編製小組、IR 部門'
    },
    'sustainability-standards-overview': {
        id: 'sustainability-standards-overview',
        title: '永續會計準則',
        subtitle: 'SASB + IFRS S1',
        slogan: '用財務語言說 ESG。接軌國際資本市場的通行證。',
        description: '接軌國際資本市場的語言。專為財務揭露設計，整合 IFRS S1 一般揭露與 SASB 產業特定指標，協助企業量化 ESG 對財務的實質影響。',
        coreValue: '專為財務揭露設計的模組，協助企業跨越「非財務資訊」與「財務資訊」的鴻溝。NetZeroPath 深度整合 IFRS S1 與 SASB 架構，協助企業識別並量化 ESG 議題對財務狀況、經營績效與現金流量的實質影響。透過精準的產業特定指標揭露，讓企業能用投資人聽得懂的語言，展現永續經營的韌性與長期價值，成為資本市場眼中的優質標的。',
        painPoints: [
            { title: '缺乏財務連結', description: '傳統 ESG 報告偏重質性描述與公益活動，缺乏與財務績效的量化連結，難以說服投資人 ESG 投入的具體回報。' },
            { title: '產業指標難以掌握', description: 'SASB 針對 77 個行業訂定不同指標，企業難以精準判斷適用標準，容易遺漏關鍵揭露項目。' },
            { title: '價值鏈資訊不透明', description: 'IFRS S1 要求揭露價值鏈上下游的永續風險與機會，企業缺乏有效的工具來蒐集與評估這些外部資訊。' }
        ],
        icon: 'fa-solid fa-scale-unbalanced',
        color: 'indigo',
        features: [
            { title: 'IFRS S1 完整框架', description: '全面覆蓋治理、策略、風險管理與指標目標四大支柱，建立符合國際資本市場標準的揭露架構。', icon: 'fa-solid fa-layer-group' },
            { title: 'SASB 產業特定指標庫', description: '內建 77 行業特定指標，系統依據企業產業分類自動推薦適用指標，確保揭露內容聚焦於對財務有重大影響的議題。', icon: 'fa-solid fa-industry' },
            { title: '財務連結分析模組', description: '視覺化呈現 ESG 績效（如：碳排放強度、員工流動率）與財務指標（如：ROE, EBITDA, 營運成本）的相關性分析。', icon: 'fa-solid fa-coins' },
            { title: '價值鏈衝擊評估', description: '協助企業盤點上下游價值鏈的依賴度與衝擊，識別潛在的供應鏈中斷風險或原物料價格波動風險。', icon: 'fa-solid fa-link' },
            { title: '投資人視角儀表板', description: '專為投資人關係 (IR) 部門設計的儀表板，重點呈現 ESG 評級機構關注的關鍵數據與長期趨勢。', icon: 'fa-solid fa-chart-line' }
        ],
        aiAdvantage: [
            { title: '財務衝擊預測模型', description: 'AI 分析歷史數據與市場趨勢，預測特定 ESG 事件（如：碳稅開徵、極端氣候）對未來財務報表的潛在衝擊金額。' },
            { title: '同業財報對標', description: '自動抓取同業公開財報與 ESG 數據，進行多維度的績效對標分析，協助企業定位自身的市場競爭力。' }
        ],
        businessImpact: [
            { title: '提升企業估值', description: '清晰的 ESG 財務連結能降低投資人的風險溢價預期，有助於提升股價與企業估值。' },
            { title: '優化資本取得', description: '符合國際標準的揭露品質，能增加被納入 ESG 投資組合與指數的機會，吸引更多長期資金挹注。' }
        ],
        targetAudience: '財務長 (CFO)、會計部門、投資人關係'
    },
    'climate-disclosure': {
        id: 'climate-disclosure',
        title: '氣候財務揭露',
        subtitle: 'Climate Disclosure (TCFD/IFRS S2)',
        slogan: '預見氣候風險，打造氣候韌性企業。',
        description: '深入評估氣候變遷對企業的財務衝擊。依循 TCFD 與 IFRS S2 架構，進行實體風險與轉型風險的量化分析，並模擬不同氣候情境下的財務韌性。',
        coreValue: '將氣候科學轉化為商業策略的企業級風險量化平台。NetZeroPath 依循 TCFD 與 IFRS S2 架構，協助企業科學化地評估氣候變遷帶來的實體風險與轉型風險。透過先進的情境模擬技術，我們將抽象的氣候模型轉化為具體的財務數字，協助企業在面對極端氣候與低碳轉型時，能提前佈局調適策略，化危機為轉機，展現卓越的氣候韌性。',
        painPoints: [
            { title: '氣候專業門檻高', description: '氣候風險評估涉及複雜的氣候科學模型 (GCMs) 與財務估算，一般企業缺乏相關專業人才與工具。' },
            { title: '財務影響難以量化', description: '難以具體估算氣候災害（如：淹水、乾旱）或政策變動（如：碳費）對資產減損與營收的實際衝擊金額。' },
            { title: '缺乏前瞻性策略', description: '多數企業僅停留在風險識別階段，缺乏基於數據的情境分析來支持長期的氣候調適與轉型策略制定。' }
        ],
        icon: 'fa-solid fa-temperature-arrow-up',
        color: 'orange',
        features: [
            { title: '多重氣候情境模擬', description: '內建 NGFS (綠色金融體系網路) 與 IPCC 氣候情境，模擬 1.5°C、2°C、>3°C 等不同升溫路徑下的營運衝擊。', icon: 'fa-solid fa-globe-americas' },
            { title: '實體風險地圖 (GIS)', description: '結合地理資訊系統，精準定位企業全球據點，評估洪水、乾旱、熱浪、海平面上升等實體風險的發生機率與預期損失。', icon: 'fa-solid fa-map-location-dot' },
            { title: '轉型風險財務量化', description: '自動計算碳定價機制、能源價格波動、技術轉型成本與市場需求改變對財務報表的潛在影響 (Value at Risk)。', icon: 'fa-solid fa-money-bill-trend-up' },
            { title: '氣候機會識別引擎', description: '協助識別低碳轉型過程中的新市場機會、資源效率提升潛力與綠色產品開發方向，平衡風險與機會。', icon: 'fa-solid fa-lightbulb' },
            { title: 'IFRS S2 合規報告', description: '自動產出符合 IFRS S2 要求的氣候相關財務揭露報告，包含治理架構、策略韌性、風險管理與指標目標。', icon: 'fa-solid fa-file-shield' }
        ],
        aiAdvantage: [
            { title: '氣候資產壓力測試', description: 'AI 模擬極端氣候事件對特定資產（如：沿海工廠）的破壞力，進行資產價值的壓力測試與減損預測。' },
            { title: '最佳調適路徑推薦', description: '演算法分析不同調適措施（如：興建防洪設施、購買綠電）的成本效益 (ROI)，推薦最佳的資源配置方案。' }
        ],
        businessImpact: [
            { title: '強化營運韌性', description: '提前識別高風險據點並採取調適措施，降低氣候災害造成的營運中斷損失與供應鏈斷鏈風險。' },
            { title: '滿足監管要求', description: '符合金管會與國際供應鏈對氣候相關財務揭露的嚴格要求，避免合規風險與訂單流失。' }
        ],
        targetAudience: '風險管理部門、策略規劃部門、董事會'
    },
    'esg-performance': {
        id: 'esg-performance',
        title: '績效與確信',
        subtitle: 'Performance & Assurance',
        slogan: '數據品質的守門員。隨時準備好面對最嚴格的審查。',
        description: '數據品質的守門員。作為中央品管中心，負責彙整各模組數據，進行合規性檢核，並準備確信所需的證據文件，確保資訊的可靠性與可信度。',
        coreValue: '企業 ESG 數據的中央品管中心，致力於打造「無懈可擊」的數據品質。NetZeroPath 透過全時監控與數位化稽核軌跡，確保每一筆 ESG 數據都具備完整性、準確性與可追溯性。我們協助企業從源頭建立嚴謹的數據治理機制，讓確信過程從繁瑣的「抽樣檢查」升級為高效的「全量驗證」，大幅降低確信成本與風險，讓數據成為企業最堅實的資產。',
        painPoints: [
            { title: '確信準備效率低', description: '面對查證員時，常因數據缺漏、原始憑證遺失或計算邏輯不清，導致反覆補件，嚴重拖延查證進度。' },
            { title: '數據品質不穩定', description: '缺乏系統化的檢核機制，容易因人為疏失或系統錯誤導致數據異常，影響報告的可信度與企業聲譽。' },
            { title: '目標管理缺乏工具', description: 'KPI 設定後缺乏即時追蹤工具，往往等到年底才發現未達標，錯失進行修正與改善的黃金時機。' }
        ],
        icon: 'fa-solid fa-clipboard-check',
        color: 'green',
        features: [
            { title: '全時數據品質監控', description: 'AI 24/7 監控全平台數據流，即時偵測異常值、缺漏、邏輯錯誤或重複輸入，並主動發送警示通知負責人。', icon: 'fa-solid fa-magnifying-glass-chart' },
            { title: '一鍵確信證據包', description: '系統自動打包所有原始憑證、計算底稿、係數來源、審核紀錄與系統日誌，提供查證員完整的數位審計軌跡。', icon: 'fa-solid fa-box-archive' },
            { title: 'ESG KPI 戰情室', description: '即時燈號顯示各項永續績效指標 (KPIs) 的達成率、與去年同期比較 (YoY) 及與目標差距，讓管理層一目瞭然。', icon: 'fa-solid fa-gauge-high' },
            { title: '數據溯源瀏覽器', description: '支援從最終報告數據層層下鑽 (Drill-down) 至最原始的單據影像與輸入紀錄，實現 100% 的數據透明度。', icon: 'fa-solid fa-sitemap' },
            { title: '內部稽核管理模組', description: '提供內部稽核計畫排程、缺失改善追蹤與稽核報告生成功能，協助企業建立完善的內部控制制度。', icon: 'fa-solid fa-list-check' }
        ],
        aiAdvantage: [
            { title: '智慧抽樣預測', description: 'AI 模擬查證員的抽樣邏輯，提前針對高風險數據進行重點檢核，預測可能的查證缺失並建議修正。' },
            { title: '異常根因分析', description: '當數據出現異常時，AI 自動分析可能的根本原因（如：設備故障、人員操作錯誤），縮短問題排查時間。' }
        ],
        businessImpact: [
            { title: '降低確信成本', description: '高品質的數據與完善的準備度，可減少查證員的作業時間與溝通成本，直接降低第三方確信費用。' },
            { title: '提升管理效能', description: '即時的績效監控讓管理層能快速反應，確保永續目標的達成，落實 PDCA 管理循環。' }
        ],
        targetAudience: '稽核部門、品管部門、外部確信機構'
    },
    'esg-governance-risk': {
        id: 'esg-governance-risk',
        title: '風險管理',
        subtitle: 'Risk Management',
        slogan: '將 ESG 風險納入企業 DNA。從被動防禦到主動免疫。',
        description: '將 ESG 風險納入企業整體風險管理 (ERM) 體系。識別、評估並監控環境、社會與治理面向的新興風險，建立強韌的企業防護網。',
        coreValue: '整合式的 ESG 風險智慧平台，協助企業構建全方位的風險防護網。NetZeroPath 打破 ESG 風險與企業整體風險管理 (ERM) 的藩籬，將環境、社會與治理風險納入企業核心決策體系。透過 AI 驅動的動態監控與預警機制，我們協助企業從被動應對轉為主動防禦，在風險發生前即採取行動，確保企業在動盪環境中的穩健營運與永續發展。',
        painPoints: [
            { title: '風險管理孤島化', description: 'ESG 風險常被視為獨立議題，未與企業財務、營運與策略風險整合，導致資源配置失當與決策斷層。' },
            { title: '新興風險反應慢', description: '面對法規變動、地緣政治與氣候變遷等快速演變的新興風險，缺乏有效的監控機制，往往措手不及。' },
            { title: '供應鏈風險不透明', description: '難以掌握供應鏈深處的 ESG 風險（如：強迫勞動、環境污染），一旦爆發將對品牌聲譽造成重創。' }
        ],
        icon: 'fa-solid fa-shield-halved',
        color: 'red',
        features: [
            { title: '新興風險雷達', description: 'AI 全天候掃描全球法規資料庫、新聞媒體與 NGO 報告，即時預警潛在的 ESG 風險（如：歐盟碳邊境稅、綠色貿易壁壘）。', icon: 'fa-solid fa-radar' },
            { title: '動態風險熱點圖', description: '視覺化呈現各項風險的發生機率、衝擊程度與控制成效，協助管理層直觀判斷風險優先順序與資源投入方向。', icon: 'fa-solid fa-map' },
            { title: '供應鏈風險穿透', description: '整合第三方數據與供應商問卷，評估一階、二階供應商的 ESG 風險等級，識別供應鏈中的高風險脆弱點。', icon: 'fa-solid fa-link' },
            { title: '回應策略追蹤管理', description: '針對各項風險建立緩解措施 (Mitigation Plan)，系統自動追蹤執行進度、負責人與成效，確保風險控制在可接受範圍。', icon: 'fa-solid fa-list-check' },
            { title: '聲譽風險監測', description: '監控社群媒體與新聞論壇中關於企業的 ESG 負面輿情，進行情緒分析與影響力評估，協助公關危機處理。', icon: 'fa-solid fa-bullhorn' }
        ],
        aiAdvantage: [
            { title: '風險傳導模擬', description: 'AI 模擬單一風險事件（如：主要供應商因環保違規停工）對企業營運、財務與聲譽的連鎖反應與擴散路徑。' },
            { title: '法規衝擊預測', description: '自然語言處理 (NLP) 技術分析法規草案文本，自動標註對企業營運可能產生影響的條文與合規缺口。' }
        ],
        businessImpact: [
            { title: '保障營運連續性', description: '主動識別並緩解供應鏈與營運風險，減少突發事件造成的停工損失與違約賠償。' },
            { title: '維護品牌聲譽', description: '即時掌握輿情與潛在爭議，快速回應利害關係人關注，維護企業負責任的品牌形象。' }
        ],
        targetAudience: '風險長 (CRO)、風控部門、稽核室'
    },

    // ==================== 4 AI Modules ====================
    'ai-data-perception': {
        id: 'ai-data-perception',
        title: '全域數據感知',
        subtitle: 'Global Data Perception',
        slogan: '打破數據孤島。讓企業的每一個角落都成為 ESG 數據節點。',
        description: '打破數據孤島，AI 主動感知並連結企業內外部的 ESG 資訊。從 ERP 財務數據到 IoT 設備讀數，甚至是非結構化的供應商單據，皆能自動解析與整合。',
        coreValue: '解決 ESG 數據蒐集「最後一哩路」的終極方案。NetZeroPath 透過先進的數據整合技術，打破企業內部系統與外部供應鏈的數據孤島。無論是結構化的 ERP 數據、非結構化的單據影像，或是即時的 IoT 訊號，都能被精準感知、擷取並轉化為標準化的 ESG 數據資產。這不僅大幅降低了數據蒐集的成本，更確保了數據的即時性與完整性，為上層的分析與決策提供最堅實的基礎。',
        painPoints: [
            { title: '數據來源破碎雜亂', description: 'ESG 數據散落在 ERP、HR 系統、Excel 表格、紙本單據與外部網站，整合難度極高且耗時。' },
            { title: '手工輸入錯誤率高', description: '大量依賴人工抄寫與輸入數據，容易產生鍵入錯誤、單位換算錯誤，嚴重影響數據品質。' },
            { title: '數據更新缺乏即時性', description: '傳統方式往往一個月甚至一年才更新一次數據，管理層無法掌握即時狀況，導致決策延遲。' }
        ],
        icon: 'fa-solid fa-network-wired',
        color: 'cyan',
        features: [
            { title: '異質數據融合引擎', description: '內建 50+ 種連接器，無縫串接 SAP, Oracle, Salesforce, MES, BMS 等主流系統，自動排程抓取數據。', icon: 'fa-solid fa-plug' },
            { title: '智能 OCR 單據辨識', description: '運用深度學習技術，精準辨識水電單、發票、物流單據等紙本或 PDF 文件，自動擷取關鍵欄位並驗證準確性。', icon: 'fa-solid fa-eye' },
            { title: 'IoT 設備直連', description: '支援 MQTT, Modbus 等通訊協定，直接連接智慧電表、水表與感測器，實現高頻率的即時數據採集。', icon: 'fa-solid fa-wifi' },
            { title: '即時數據清洗管線', description: '數據進入系統的瞬間即進行格式統一、單位換算、異常剔除與缺值填補，確保「垃圾進，垃圾出 (GIGO)」不再發生。', icon: 'fa-solid fa-broom' },
            { title: '非結構化文本解析', description: 'AI 自動閱讀並解析合約、稽核報告與會議記錄等非結構化文本，提取與 ESG 相關的關鍵資訊。', icon: 'fa-solid fa-file-lines' }
        ],
        aiAdvantage: [
            { title: '自適應欄位對應', description: 'AI 自動分析來源數據的結構與語意，智慧推薦與標準 ESG 指標的對應關係，大幅縮短系統導入與設定時間。' },
            { title: '模糊比對與去重', description: '智慧識別不同來源但指涉同一實體的數據（如：不同拼寫的供應商名稱），自動進行整併與去重。' }
        ],
        businessImpact: [
            { title: '釋放人力價值', description: '將員工從繁瑣的數據搬運工作中解放出來，轉而投入更高價值的分析與改善工作。' },
            { title: '決策零時差', description: '即時獲取全域 ESG 數據，讓管理層能隨時掌握現況，做出最快速、精準的決策。' }
        ],
        targetAudience: '資訊部門 (IT)、數位轉型辦公室'
    },
    'ai-multi-agent': {
        id: 'ai-multi-agent',
        title: '多重 Agent 協作',
        subtitle: 'Multi-Agent Collaboration',
        slogan: '您的 24/7 虛擬專家團隊。比人類更專注，比單一 AI 更周延。',
        description: '模擬人類專家團隊的運作模式。由碳盤查專家、法規顧問、風險分析師等不同角色的 AI Agent 協同工作，透過交叉驗證與辯證，產出最周延的決策建議。',
        coreValue: '重新定義企業的工作模式，打造人機協作的未來。NetZeroPath 獨創的多重 Agent 架構，模擬了人類專家團隊的分工與協作模式。每個 Agent 都具備特定的專業知識與角色職責，它們不僅能獨立完成任務，更能透過對話與辯證進行協作。這不僅解決了 ESG 跨領域人才難尋的困境，更透過 AI 之間的交叉驗證，大幅提升了產出的品質與可靠度，讓企業以極低的成本擁有頂尖的 ESG 專家團隊。',
        painPoints: [
            { title: '跨域人才招募困難', description: 'ESG 涉及環境工程、會計、法律、風險管理等多個專業領域，企業難以組建並養得起如此全面的專家團隊。' },
            { title: '單一 AI 容易產生幻覺', description: '依賴單一大型語言模型 (LLM) 處理複雜任務時，容易出現邏輯錯誤或無中生有的「幻覺」問題。' },
            { title: '複雜任務難以自動化', description: '傳統自動化工具僅能執行固定規則的任務，無法處理需要判斷、推理與多方考量的複雜 ESG 專案。' }
        ],
        icon: 'fa-solid fa-people-group',
        color: 'violet',
        features: [
            { title: '角色化 Agent 團隊', description: '內建碳盤查專家、法規合規顧問、風險分析師、報告撰寫員等多元角色 Agent，各司其職，專業分工。', icon: 'fa-solid fa-user-tag' },
            { title: '自動化任務拆解與分派', description: '中央指揮官 (Orchestrator) Agent 自動將複雜的用戶需求（如：完成一份 TCFD 報告）拆解為子任務，分派給適合的 Agent 執行。', icon: 'fa-solid fa-sitemap' },
            { title: '交叉辯證與自我修正', description: 'Agent 之間會互相檢查產出內容（例如：法規 Agent 糾正盤查 Agent 的係數引用），透過多輪對話優化結果，模擬人類專家會議。', icon: 'fa-solid fa-comments' },
            { title: '人機協作介面', description: '用戶可隨時介入 Agent 的工作流程，提供反饋、調整方向或審核關鍵決策，保持人類在迴路中 (Human-in-the-loop)。', icon: 'fa-solid fa-hand-point-up' },
            { title: '持續學習與進化', description: 'Agent 會從用戶的反饋與修正中學習，不斷優化自身的知識庫與決策邏輯，越用越聰明。', icon: 'fa-solid fa-brain' }
        ],
        aiAdvantage: [
            { title: '思維鏈 (Chain-of-Thought) 推理', description: 'Agent 運用先進的推理技術，將複雜問題逐步拆解分析，並在回應中展示思考過程，提升透明度與可解釋性。' },
            { title: '動態角色扮演', description: '根據任務情境，Agent 能動態調整自身的語氣、觀點與關注重點，提供更貼合需求的服務。' }
        ],
        businessImpact: [
            { title: '指數級效率提升', description: '多 Agent 平行處理與協作，能以超越人類數十倍的速度完成複雜任務，大幅縮短專案週期。' },
            { title: '降低專業門檻', description: '企業無需組建龐大的專家團隊，即可透過 AI Agent 獲得頂尖的 ESG 專業支援，降低人力成本。' }
        ],
        targetAudience: '專案經理、部門主管'
    },
    'ai-scenario-sim': {
        id: 'ai-scenario-sim',
        title: '動態情境模擬',
        subtitle: 'Dynamic Scenario Simulation',
        slogan: '決策不再憑感覺。用數據預演未來，在不確定性中找到最佳路徑。',
        description: '預見未來的數位水晶球。結合氣候科學模型與企業財務數據，動態模擬各種減碳路徑與外部衝擊對企業的長短期影響，協助制定最佳轉型策略。',
        coreValue: '將 ESG 從「合規成本」轉化為「策略投資」的關鍵決策輔助工具。NetZeroPath 的動態情境模擬模組，賦予企業預知未來的能力。透過建立高擬真的數位雙生 (Digital Twin) 模型，我們協助企業在虛擬環境中預演各種減碳策略與外部變數的交互作用。這讓決策者能在投入實際資源前，就清楚掌握不同方案的成本、效益與風險，從而在充滿不確定性的未來中，精準鎖定最佳的轉型路徑。',
        painPoints: [
            { title: '決策缺乏數據支撐', description: '減碳投資往往金額龐大且回收期長，決策者缺乏量化數據來評估不同方案的 ROI，導致決策猶豫或錯誤。' },
            { title: '外部環境變動劇烈', description: '碳價波動、能源價格漲跌、法規趨嚴等外部變數難以預測，靜態的規劃無法應對動態的環境變化。' },
            { title: '策略目標難以落地', description: '設定了 2050 淨零目標，但缺乏具體的路徑圖與階段性里程碑，導致目標淪為口號。' }
        ],
        icon: 'fa-solid fa-chess-board',
        color: 'fuchsia',
        features: [
            { title: '多變數連動模型', description: '同時考量碳價、能源成本、設備效率、法規罰款、綠色融資利率等多重內部與外部因子，建立連動的財務預測模型。', icon: 'fa-solid fa-sliders' },
            { title: '減量措施 (SBTi) 模擬', description: '模擬導入太陽能、更換高效設備、購買碳權等不同減量措施的減碳潛力與財務成本，評估對 SBTi 目標的貢獻度。', icon: 'fa-solid fa-chart-simple' },
            { title: '財務敏感度分析', description: '一鍵分析關鍵變數（如：碳費從 300 元漲至 500 元）對企業 EPS、ROE、現金流與償債能力的敏感度影響。', icon: 'fa-solid fa-chart-area' },
            { title: '最佳解路徑推薦', description: '運用最佳化演算法，在滿足減碳目標與預算限制的前提下，自動計算成本效益最高 (Cost-Benefit Analysis) 的轉型路徑。', icon: 'fa-solid fa-route' },
            { title: '視覺化情境比較', description: '透過直觀的圖表對比不同情境下的排放軌跡與財務績效，協助管理層快速達成共識。', icon: 'fa-solid fa-code-compare' }
        ],
        aiAdvantage: [
            { title: '蒙地卡羅模擬', description: '運用蒙地卡羅方法進行數萬次的隨機模擬，評估不同策略在極端情況下的表現，量化風險分佈。' },
            { title: '強化學習優化', description: 'AI Agent 透過強化學習不斷試錯與優化，在天文數字般的策略組合中尋找全域最佳解。' }
        ],
        businessImpact: [
            { title: '優化資本配置', description: '確保每一分減碳預算都花在刀口上，最大化投資效益 (ROI)，避免無效投資。' },
            { title: '增強策略信心', description: '基於科學數據與嚴謹模擬的決策，能增強董事會與投資人對企業轉型策略的信心與支持。' }
        ],
        targetAudience: '策略長 (CSO)、財務長、董事會'
    },
    'ai-assistant': {
        id: 'ai-assistant',
        title: '專屬 AI 助理',
        subtitle: 'Personalized AI Assistant',
        slogan: '最懂您的貼身顧問。從法規諮詢到操作引導，隨問隨答。',
        description: '最懂您的 ESG 貼身顧問。具備上下文理解能力，能根據您的企業背景、產業特性與過往專案，提供高度個性化的即時問答、法規諮詢與操作引導。',
        coreValue: '讓 ESG 專業知識民主化，成為每一位員工的賦能工具。NetZeroPath 的專屬 AI 助理不僅是一個問答機器人，更是深度理解企業脈絡的智慧夥伴。它打破了專業知識的壁壘，讓非 ESG 專業的員工也能輕鬆參與永續事務。透過主動式的洞察與引導，AI 助理將 ESG 融入企業的日常營運流程，從而形塑全員參與的永續文化，讓轉型動力源源不絕。',
        painPoints: [
            { title: '學習曲線陡峭', description: 'ESG 法規繁雜且更新迅速，員工教育訓練成本高，且往往學完即忘，難以應用於實際工作。' },
            { title: '系統操作複雜', description: '功能強大的平台往往伴隨著複雜的操作介面，使用者容易產生抗拒感，導致系統推動困難。' },
            { title: '資訊檢索困難', description: '面對龐大的法規文件與內部資料，員工難以快速找到所需的資訊，浪費大量時間在搜尋上。' }
        ],
        icon: 'fa-solid fa-robot',
        color: 'rose',
        features: [
            { title: '上下文脈絡記憶', description: 'AI 能記住您的企業背景、產業特性、過往對話與專案進度，無需重複說明背景，即可提供客製化的精準建議。', icon: 'fa-solid fa-memory' },
            { title: '主動式風險洞察', description: '不只是被動回答問題，AI 會全時監控數據，主動發現潛在風險（如：某工廠排放異常、供應商評級下降）並推播提醒。', icon: 'fa-solid fa-bell' },
            { title: '全球知識庫檢索', description: '即時連結全球最新的 ESG 法規、標準 (IFRS, GRI)、案例與學術研究，確保提供的建議永遠符合最新趨勢。', icon: 'fa-solid fa-book' },
            { title: '對話式操作導航', description: '用戶只需用自然語言下達指令（如：「幫我產生上個月的碳排報表」），AI 即可自動操作系統並交付結果。', icon: 'fa-solid fa-terminal' },
            { title: '多語言即時翻譯', description: '支援全球主要語言的即時互譯，協助跨國團隊克服語言障礙，順暢溝通 ESG 議題。', icon: 'fa-solid fa-language' }
        ],
        aiAdvantage: [
            { title: 'RAG (檢索增強生成)', description: '結合企業內部私有數據與外部公開知識庫，提供既準確又具備企業專屬情境的高品質回答，避免 AI 幻覺。' },
            { title: '意圖識別與槽位填充', description: '精準理解用戶模糊的指令意圖，並透過追問補全必要資訊，流暢地完成複雜任務。' }
        ],
        businessImpact: [
            { title: '提升全員生產力', description: '大幅降低資訊檢索與系統操作的時間成本，讓員工能更專注於核心業務與創新。' },
            { title: '加速文化落地', description: '透過低門檻、高互動的 AI 助理，降低員工對 ESG 的排斥感，加速企業永續文化的形成與擴散。' }
        ],
        targetAudience: '所有平台使用者'
    }
};
