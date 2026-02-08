// services/courseTemplates.ts
import type { Course } from '../types';

/**
 * Pre-defined, universal course structures.
 * These are personalized by the AI based on user input.
 * The structure is now designed to build an SOP (Standard Operating Procedure).
 * Units are now more granular to allow for role-based customization (e.g., combining units for managers, showing all for specialists).
 */
export const courseTemplates: Record<string, Course> = {
  'ISO 14064-1: 溫室氣體盤查': [
    {
      title: '第一章：建立溫室氣體 (GHG) 管理方案',
      isCompleted: false,
      units: [
        { 
          title: '設定管理方案的目標與範疇', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '為何需要設定目標', points: ['確保與公司策略連結', '提供明確的盤查方向', '利於資源分配與利害關係人溝通'] },
                { title: '範疇的核心概念', points: ['範疇是盤查的「邊界」', '包含組織邊界、營運邊界與報告邊界', '設定錯誤會導致數據不具可比性'] }
            ],
            prompt: { type: 'strategic', question: '基於貴公司的現況，設定溫室氣體管理方案的首要目標是什麼？' }
          }
        },
        { 
          title: '定義 GHG 盤查團隊的角色與職責', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '為何需要專責團隊', points: ['盤查是跨部門的協作', '明確的職責分工是成功的關鍵', '確保資訊流暢通'] },
                { title: '關鍵角色 R&R', points: ['專案負責人 (高階支持)', '數據收集員 (各部門接口)', '數據彙整/計算員 (核心技術)', '內部稽核員 (品質保證)'] }
            ],
            prompt: { type: 'procedural', question: '在貴公司，哪個部門最適合擔任溫室氣體盤查的數據收集總窗口？' }
          }
        },
        { title: '規劃利害關係人溝通機制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：界定 GHG 盤查邊界',
      isCompleted: false,
      units: [
        { title: '選擇組織邊界設定方法 (控制權或股權比例)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '界定營運邊界 (鑑別範疇一、二)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立重大性準則以評估範疇三排放', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '選擇基準年及其重新計算政策', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：建立數據收集與量化程序',
      isCompleted: false,
      units: [
        { title: '建立直接排放源清冊 (範疇一)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立間接排放源清冊 (範疇二)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '鑑別重大間接排放源 (範疇三)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '設計活動數據收集表單與流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '選擇與管理排放係數', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立 GHG 排放量化方法論', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：建立品質管理與報告程序',
      isCompleted: false,
      units: [
        { title: '建立 GHG 數據品質管制作業', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立 GHG 資訊管理程序 (清冊)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '規劃內部審核與管理審查流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '準備第三方查證的流程與文件', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    }
  ],
  'ISO 14064-2: 溫室氣體減量專案': [
      {
          title: '第一章：建立 GHG 專案管理框架',
          isCompleted: false,
          units: [
              { 
                title: '定義專案目標與評估可行性', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                      { title: '專案目標的重要性', points: ['確保專案與減碳策略一致', '作為評估專案成功的基礎', '吸引投資或支持'] },
                      { title: '可行性評估要點', points: ['技術可行性', '財務可行性', '法律與法規符合性', '社會與環境衝擊'] }
                  ],
                  prompt: { type: 'strategic', question: '您的減量專案最主要的驅動力是什麼（例如：成本節省、法規要求、企業形象）？' }
                }
              },
              { 
                title: '設定專案邊界與適用性', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                      { title: '專案邊界的定義', points: ['界定專案所包含的溫室氣體源、庫、流', '時間邊界（起始與信用期）', '地理邊界'] },
                      { title: '標準適用性判斷', points: ['確認專案類型是否符合 ISO 14064-2 範疇', '排除不適用的活動'] }
                  ],
                  prompt: { type: 'procedural', question: '您的專案主要涉及哪些溫室氣體排放源的減量？' }
                }
              },
              { title: '核心原則導入：基準線、額外性、永久性', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：設計基準線與額外性論證程序',
          isCompleted: false,
          units: [
              { title: '鑑別與選擇基準線情境', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立基準線情境的量化模型', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立額外性論證的作業流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立 GHG 減量/移除的量化與監測程序',
          isCompleted: false,
          units: [
              { title: '建立基準線與專案排放的量化流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '設計數據品質管理與監測計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立文件化與紀錄保存程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：建立報告與審查程序',
          isCompleted: false,
          units: [
              { title: '撰寫 GHG 專案報告書的作業流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '準備專案審定 (Validation) 的流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '準備績效查證 (Verification) 的流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'ISO 50001: 能源管理系統': [
    {
      title: '第一章：建立能源管理系統 (EnMS) 框架',
      isCompleted: false,
      units: [
        { 
          title: '制定能源政策與高階承諾', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '能源政策的目的', points: ['展現高階管理層的承諾', '為能源管理提供方向', '作為設定目標的基礎'] },
                { title: '一份好的能源政策應包含', points: ['持續改善能源績效的承諾', '提供必要資源的承諾', '遵守法規的承諾'] }
            ],
            prompt: { type: 'strategic', question: '貴公司在能源管理上，最重視的面向是什麼（例如：降低成本、穩定供應、符合法規）？' }
          }
        },
        { 
          title: '定義能源管理團隊的角色與職責', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '為何需要管理團隊', points: ['能源管理是跨部門工作', '確保系統的執行與維護', '推動能源績效改善'] },
                { title: '關鍵角色', points: ['管理代表 (確保資源)', '能源經理 (技術核心)', '各部門協調員 (數據提供者)'] }
            ],
            prompt: { type: 'procedural', question: '在貴公司，哪個職位或部門最適合主導能源管理團隊？' }
          }
        },
        { title: '分析組織背景與利害關係人需求', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：規劃能源審查與數據收集程序',
      isCompleted: false,
      units: [
        { title: '建立能源審查與重大能源使用 (SEUs) 鑑別流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立能源基線 (EnBs) 與能源績效指標 (EnPIs) 的方法', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '設定能源目標、標的與行動計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立能源數據收集計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：建立營運管制與支援程序',
      isCompleted: false,
      units: [
        { title: '建立 SEUs 的操作與維護標準', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立具能源效益的設計與採購流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立能力、訓練與認知程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：建立績效評估與改善程序',
      isCompleted: false,
      units: [
        { title: '建立能源績效監測與量測計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立內部稽核作業程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立管理審查作業程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立不符合事項與矯正措施程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 14001: 環境管理系統': [
    {
      title: '第一章：系統規劃與領導統御',
      isCompleted: false,
      units: [
        { 
          title: 'ISO 14001 與 PDCA 循環', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: 'PDCA 循環核心', points: ['Plan (規劃)', 'Do (執行)', 'Check (檢查)', 'Act (行動)'] },
                { title: '為何 PDCA 對 EMS 很重要', points: ['確保系統性管理', '驅動持續改善', '將環境管理整合至日常營運'] }
            ],
            prompt: { type: 'knowledge-check', question: '您認為貴公司目前在環境管理的哪個 PDCA 環節最需要加強？' }
          }
        },
        { 
          title: '了解組織背景與利害關係人需求', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '組織背景分析 (Context)', points: ['分析內部與外部議題', '例如：法規趨勢、供應鏈壓力、社區期望'] },
                { title: '利害關係人需求', points: ['鑑別關鍵利害關係人 (客戶、員工、政府等)', '了解他們對公司環境表現的期望與要求'] }
            ],
            prompt: { type: 'strategic', question: '對貴公司而言，最重要的外部環境議題是什麼？' }
          }
        },
        { title: '高階領導的角色與承諾', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '制定環境政策', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：風險、機會與目標規劃',
      isCompleted: false,
      units: [
        { title: '鑑別環境考量面與相關衝擊', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '鑑別法規與其他要求事項', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '規劃應對風險與機會的措施', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '設定環境目標與達成方案', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：支援與營運管制',
      isCompleted: false,
      units: [
        { title: '資源、能力與認知', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '內部與外部溝通', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '文件化資訊管理', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '營運規劃與管制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '緊急事件準備與應變', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：績效評估與持續改善',
      isCompleted: false,
      units: [
        { title: '監督、量測、分析與評估', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '內部稽核計畫與執行', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '管理階層審查', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '不符合事項與矯正措施', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 14067: 產品碳足跡': [
    {
      title: '第一章：產品碳足跡與生命週期評估 (LCA) 基礎',
      isCompleted: false,
      units: [
        { 
          title: '何謂產品碳足跡 (PCF)？', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: 'PCF 的定義', points: ['計算一項產品或服務在其整個生命週期中的溫室氣體排放總和', '單位通常是公斤或噸 CO2e'] },
                { title: '為何要計算 PCF', points: ['識別減碳熱點', '與消費者溝通產品的環境績效', '滿足供應鏈要求'] }
            ],
            prompt: { type: 'strategic', question: '貴公司計算產品碳足跡的主要動機是什麼？' }
          }
        },
        { 
          title: 'ISO 14067 標準框架與原則', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '標準核心原則', points: ['生命週期視角', '相關性', '完整性', '透明度'] },
                { title: '標準與其他標準的關係', points: ['基於 LCA (ISO 14040/14044) 的原則', '與組織層級盤查 (ISO 14064-1) 的區別'] }
            ],
            prompt: { type: 'knowledge-check', question: '在導入產品碳足跡時，您認為哪個原則對貴公司最具挑戰性？' }
          }
        },
        { title: '生命週期評估 (LCA) 四階段概論', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：目標與範疇界定',
      isCompleted: false,
      units: [
        { title: '設定研究的目標與預期應用', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '定義功能單位與參考流', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '界定產品系統邊界 (搖籃到大門 vs. 搖籃到墳墓)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '設定截斷準則', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：生命週期盤查分析 (LCI)',
      isCompleted: false,
      units: [
        { title: '數據收集計畫與方法', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '初級數據 vs. 次級數據', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '多產品系統的分配程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '數據品質要求與評估', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：衝擊評估 (LCIA) 與報告',
      isCompleted: false,
      units: [
        { title: '選擇氣候變遷衝擊評估方法', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '計算產品碳足跡結果', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '撰寫 PCF 研究報告與限制說明', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '第三方批判性審查的角色', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 14068: 碳中和': [
    {
      title: '第一章：碳中和原則與策略',
      isCompleted: false,
      units: [
        { 
          title: 'ISO 14068 標準介紹與核心原則', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '標準目標', points: ['提供一個可信的、可查證的碳中和宣告路徑', '強調「減量優先」'] },
                { title: '核心原則', points: ['透明度', '保守性', '避免重複計算', '企圖心'] }
            ],
            prompt: { type: 'strategic', question: '貴公司追求碳中和的主要目標是？' }
          }
        },
        { 
          title: '碳中和管理層級：量化、減量、抵換、報告', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '管理層級的重要性', points: ['這是一個不可顛倒的優先順序', '確保碳中和宣告的公信力'] },
                { title: '各層級活動', points: ['量化 (Quantify): 依標準盤查碳足跡', '減量 (Reduce): 制定並執行減量計畫', '抵換 (Offset): 抵銷無法避免的剩餘排放', '報告 (Report): 透明揭露所有過程'] }
            ],
            prompt: { type: 'procedural', question: '目前貴公司在哪一個碳中和管理層級投入最多資源？' }
          }
        },
        { title: '建立碳中和承諾與長期路徑圖', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：主體界定與碳足跡量化',
      isCompleted: false,
      units: [
        { title: '界定宣告碳中和的主體 (組織或產品)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '量化碳足跡 (依循 14064-1 或 14067)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '處理重大性與不確定性', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：碳管理計畫與減量層級',
      isCompleted: false,
      units: [
        { title: '制定具體、可衡量的減量目標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '規劃並執行溫室氣體減量行動', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '追蹤減量績效與計畫更新', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：碳抵換與碳中和宣告',
      isCompleted: false,
      units: [
        { title: '優質碳權的準則 (額外性、永久性等)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '抵換剩餘排放量', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '撰寫碳中和報告與公開宣告', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '準備外部查證', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 20400: 永續採購': [
    {
      title: '第一章：永續採購基礎',
      isCompleted: false,
      units: [
        { 
          title: '何謂永續採購及其對企業的重要性', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '永續採購定義', points: ['在採購決策中整合環境、社會與經濟考量', '不僅看價格，也看總體擁有成本與衝擊'] },
                { title: '為何重要', points: ['降低供應鏈風險', '提升品牌形象', '滿足客戶與投資人期望', '驅動創新'] }
            ],
            prompt: { type: 'strategic', question: '推動永續採購，對貴公司最大的潛在好處是什麼？' }
          }
        },
        { 
          title: 'ISO 20400 標準核心概念與七大原則', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '標準定位', points: ['這是一份指南標準，而非驗證標準', '提供「怎麼做」的框架'] },
                { title: '七大原則', points: ['當責性', '透明度', '道德行為', '尊重利害關係人利益', '尊重法治', '尊重國際行為規範', '尊重人權'] }
            ],
            prompt: { type: 'knowledge-check', question: '哪一個永續採購原則，您認為在實務中最難落實？' }
          }
        },
        { title: '鑑別利害關係人及其期望', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：整合永續性至採購策略',
      isCompleted: false,
      units: [
        { title: '高階管理層的承諾與角色', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '制定永續採購政策與目標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '提升採購團隊的永續職能', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：管理供應鏈風險與機會',
      isCompleted: false,
      units: [
        { title: '供應鏈透明度與盡職調查', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '鑑別與評估永續風險 (環境、社會、經濟)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '與供應商合作創造永續機會', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：執行永續採購流程',
      isCompleted: false,
      units: [
        { title: '在採購需求中納入永續規格', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '建立供應商永續性評選準則', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '合約管理中的永續條款', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '供應商績效管理與稽核', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 20121: 活動永續性管理': [
    {
      title: '第一章：規劃永續活動',
      isCompleted: false,
      units: [
        { 
          title: 'ISO 20121 簡介與永續活動的價值', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '標準是什麼', points: ['一個管理系統框架，協助活動主辦方在活動生命週期中整合永續性', '適用於任何類型、規模的活動'] },
                { title: '價值所在', points: ['降低成本 (如節能、減廢)', '提升品牌聲譽', '吸引贊助商與參與者'] }
            ],
            prompt: { type: 'strategic', question: '您希望透過導入永續性，為您的活動帶來什麼樣的核心價值？' }
          }
        },
        { 
          title: '界定活動範疇與建立管理系統', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
                { title: '範疇界定', points: ['明確定義管理系統所涵蓋的活動、產品、服務與地理位置', '考慮您能直接控制與影響的範圍'] },
                { title: '建立系統', points: ['採用 PDCA 模式', '整合至現有的活動規劃流程中'] }
            ],
            prompt: { type: 'procedural', question: '您的活動管理中，最難以控制的永續衝擊是什麼（例如：參與者交通、供應商行為）？' }
          }
        },
        { title: '領導力承諾與制定永續發展政策', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：鑑別關鍵議題與利害關係人',
      isCompleted: false,
      units: [
        { title: '鑑別與分析利害關係人', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '評估活動的重大永續議題 (環境、社會、經濟)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '設定可衡量的永續目標與指標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：執行與運營',
      isCompleted: false,
      units: [
        { title: '資源管理與能力建構', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '永續供應鏈管理與採購', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '活動期間的監控與溝通', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：績效評估與改善',
      isCompleted: false,
      units: [
        { title: '監測、衡量與分析活動績效', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '內部稽核與管理審查', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '持續改善與活動後報告', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO IWA-48: ESG 關鍵績效指標': [
    {
      title: '第一章：IWA 48 基礎與 ESG 成熟度模型',
      isCompleted: false,
      units: [
        { 
          title: 'IWA 48 介紹：為何需要標準化的 ESG 指標？', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: 'IWA 48 的目的', points: ['提供一套通用的ESG關鍵績效指標(KPI)', '幫助組織衡量、報告和改善其ESG績效', '促進不同組織間的可比性'] },
              { title: '標準化的好處', points: ['提升報告可信度', '簡化數據收集流程', '回應利害關係人需求'] }
            ],
            prompt: { type: 'strategic', question: '貴公司在ESG數據管理上，目前面臨的最大挑戰是什麼？' }
          }
        },
        { 
          title: '評估您的起點：ESG 成熟度四階段解析', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '成熟度四階段', points: ['起步期 (Ad hoc)', '參與期 (Engaged)', '整合期 (Integrated)', '價值引導期 (Value-driven)'] },
              { title: '如何評估', points: ['檢視數據收集流程', '評估高階主管參與度', '分析ESG與核心業務的連結程度'] }
            ],
            prompt: { type: 'procedural', question: '根據您的初步判斷，貴公司目前處於哪個ESG成熟度階段？' }
          }
        },
        { title: '如何選擇與應用 KPI：第一優先 vs. 第二優先指標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：環境面 (E) 關鍵績效指標',
      isCompleted: false,
      units: [
        { title: '核心資源管理指標 (廢棄物、水、能源)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '溫室氣體排放指標 (範疇 1, 2, 3)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '進階環境指標 (氣候韌性、永續採購、生物多樣性)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：社會面 (S) 關鍵績效指標',
      isCompleted: false,
      units: [
        { title: '職場公平與多元性指標 (薪資差距、高階代表性)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '員工發展與福祉指標 (績效回顧、育嬰假)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '進階社會指標 (社區貢獻、志願服務)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第四章：治理面 (G) 關鍵績效指標',
      isCompleted: false,
      units: [
        { title: '法規遵循與倫理指標 (賄賂、隱私、環境法規)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '風險管理與供應鏈盡職調查指標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '進階治理指標 (資訊安全、業務持續性)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
     {
      title: '第五章：實踐與報告',
      isCompleted: false,
      units: [
        { title: '建立您的 ESG 儀表板：從數據收集到視覺化', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '整合 IWA 48 於您的永續報告中', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '邁向「價值引導」的 ESG：持續改善路徑圖', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 59004: 循環經濟 — 架構與原則': [
    {
      title: '第一章：循環經濟基礎',
      isCompleted: false,
      units: [
        { 
          title: '從線性經濟到循環經濟的轉變', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '線性經濟的挑戰', points: ['資源耗竭', '廢棄物問題', '價格波動風險'] },
              { title: '循環經濟的願景', points: ['設計排除廢棄物與汙染', '保持產品與材料的使用', '再生自然系統'] }
            ],
            prompt: { type: 'strategic', question: '貴公司目前的營運模式中，哪個環節最接近「線性經濟」的特徵？' }
          }
        },
        { 
          title: '循環經濟的商業驅動力與效益', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '主要驅動力', points: ['資源稀缺性與價格上漲', '法規推動 (如延伸生產者責任)', '消費者對永續產品的偏好'] },
              { title: '潛在效益', points: ['降低原料成本', '開創新收入來源', '增強客戶忠誠度', '提升供應鏈韌性'] }
            ],
            prompt: { type: 'strategic', question: '對貴公司而言，轉向循環經濟最大的潛在商機是什麼？' }
          }
        },
        { title: '循環經濟中的價值創造與保存', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：核心原則與價值循環',
      isCompleted: false,
      units: [
        { title: '解析 ISO 59004 的核心原則 (系統思考、價值優化等)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '價值循環：物質流、資訊流與資金流', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '實踐原則：從理論到組織應用', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
     {
      title: '第三章：導入通用框架',
      isCompleted: false,
      units: [
        { title: '設定循環經濟的策略目標與願景', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '應用 ISO 59004 通用框架於組織', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '利害關係人議合與協作', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 59010: 循環經濟 — 商業模式與價值網絡': [
    {
      title: '第一章：循環商業模式概論',
      isCompleted: false,
      units: [
        { 
          title: '盤點現有商業模式的循環潛力', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '為何要盤點', points: ['從現有基礎上創新，降低風險', '識別低垂的果實 (Quick wins)', '了解轉型的起點'] },
              { title: '盤點方法', points: ['分析產品生命週期中的資源浪費點', '檢視與客戶的互動模式', '評估供應鏈的合作潛力'] }
            ],
            prompt: { type: 'procedural', question: '在您的產品或服務中，哪個環節最容易導入循環經濟原則？' }
          }
        },
        { 
          title: '循環商業模式的分類與特徵', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '主要分類', points: ['循環供應模式', '資源回收模式', '產品壽命延長模式', '共享平台模式', '產品即服務模式'] },
              { title: '共同特徵', points: ['從銷售產品轉向提供價值', '重視客戶關係與長期互動', '需要跨領域合作'] }
            ],
            prompt: { type: 'strategic', question: '哪一種類型的循環商業模式最符合貴公司的核心能力？' }
          }
        },
        { title: '激發創新：設計循環商業模式的方法', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：關鍵商業模式解析',
      isCompleted: false,
      units: [
        { title: '產品即服務 (PaaS) 模式', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '資源回收再利用模式', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '產品壽命延長模式', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：建立循環價值網絡',
      isCompleted: false,
      units: [
        { title: '打造合作共創的價值生態系', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '逆物流與資訊透明度的重要性', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '數位科技在價值網絡中的應用', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO 59020: 循環經濟 — 衡量與評估': [
    {
      title: '第一章：循環績效衡量基礎',
      isCompleted: false,
      units: [
        { 
          title: '為何需要衡量？ISO 59020 的目的與範疇', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '衡量的目的', points: ['將模糊的循環概念轉化為具體數據', '追蹤進度，支持決策', '向利害關係人溝通成效'] },
              { title: 'ISO 59020 的範疇', points: ['提供一個選擇與應用指標的框架', '涵蓋組織、產品、供應鏈等多個層級'] }
            ],
            prompt: { type: 'strategic', question: '您希望透過衡量循環績效，來回答哪個最關鍵的商業問題？' }
          }
        },
        { 
          title: '循環績效衡量的原則', isUnlocked: false, isCompleted: false, interactionBlocks: [],
          contentOutline: {
            learningFocus: [
              { title: '關鍵原則', points: ['與目標相關', '數據可得且可靠', '具備可比性', '易於理解與溝通'] },
              { title: '避免的陷阱', points: ['只衡量容易衡量的部分', '忽略間接影響', '指標與實際營運脫節'] }
            ],
            prompt: { type: 'procedural', question: '在數據收集方面，貴公司目前最大的挑戰是什麼？' }
          }
        },
        { title: '連結衡量與商業策略', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第二章：循環度指標選擇與應用',
      isCompleted: false,
      units: [
        { title: '循環度指標的分類 (物質、經濟、環境、社會)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '選擇適合貴公司的循環度指標 (KPIs)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '設定循環績效目標與基線', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
    {
      title: '第三章：數據收集、評估與報告',
      isCompleted: false,
      units: [
        { title: '數據收集與品質管理流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '評估與解讀循環績效', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
        { title: '成果溝通：如何呈現您的循環效益報告', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
      ]
    },
  ],
  'ISO/IEC 42001: AI 管理系統 (AIMS)': [
      {
          title: '第一章：建立 AI 管理系統 (AIMS) 框架',
          isCompleted: false,
          units: [
              { 
                title: '定義 AIMS 範疇與 AI 政策', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: 'AIMS 範疇的重要性', points: ['界定管理系統涵蓋哪些 AI 應用', '確保資源集中在關鍵領域', '明確管理界線'] },
                    { title: 'AI 政策的要素', points: ['展現高階承諾', '闡明 AI 倫理原則', '作為設定 AI 目標的依據'] }
                  ],
                  prompt: { type: 'strategic', question: '貴公司發展或應用 AI 的首要目標是什麼？' }
                }
              },
              { 
                title: '建立 AI 治理角色與職責', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何需要治理架構', points: ['確保 AI 開發與應用符合倫理與法規', '平衡創新與風險', '建立跨部門的監督機制'] },
                    { title: '可能的角色', points: ['AI 倫理委員會', 'AI 產品負責人', '資料保護官 (DPO)', '風險管理人員'] }
                  ],
                  prompt: { type: 'procedural', question: '在貴公司，哪個部門最適合負責監督 AI 應用的倫理與合規性？' }
                }
              },
              { title: '了解組織背景與利害關係人需求', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：規劃 AI 目標與風險應對',
          isCompleted: false,
          units: [
              { title: '執行 AI 系統衝擊評估', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: 'AI 風險評鑑與處理計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '設定 AI 目標與管理方案', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：支援與營運流程管制',
          isCompleted: false,
          units: [
              { title: 'AI 系統生命週期管理流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: 'AI 系統的資源、能力與認知', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '文件化資訊與溝通機制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：績效評估與持續改善',
          isCompleted: false,
          units: [
              { title: '監控、量測、分析與評估 AI 系統', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '內部稽核與管理審查', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '不符合事項與持續改善', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'ISO/IEC 23894: 人工智慧風險管理': [
      {
          title: '第一章：建立 AI 風險管理框架',
          isCompleted: false,
          units: [
              { 
                title: '整合 AI 風險至企業風險管理 (ERM)', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何要整合', points: ['避免管理孤島', '從企業全局視角看待 AI 風險', '利用現有的 ERM 流程與資源'] },
                    { title: '整合的挑戰', points: ['AI 風險的獨特性 (如：模型漂移)', '傳統 ERM 人員的技術知識差距', '風險變化的速度快'] }
                  ],
                  prompt: { type: 'strategic', question: '貴公司現有的風險管理框架，是否已考慮到技術或軟體相關的風險？' }
                }
              },
              { 
                title: '制定 AI 風險管理政策與流程', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '政策的功用', points: ['定義風險管理的範疇與目標', '明確角色與職責', '建立統一的風險語言'] },
                    { title: '流程的關鍵步驟', points: ['風險鑑別', '風險分析', '風險評估', '風險應對'] }
                  ],
                  prompt: { type: 'procedural', question: '在 AI 風險管理流程中，您認為哪個步驟最需要跨部門的共同投入？' }
                }
              },
              { title: '定義 AI 風險偏好與容忍度', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：AI 風險鑑別與分析作業流程',
          isCompleted: false,
          units: [
              { title: '建立 AI 風險來源與場景清冊', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '分析 AI 風險的衝擊與可能性', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '考量 AI 系統的社會與倫理風險', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：AI 風險評估與應對措施規劃',
          isCompleted: false,
          units: [
              { title: '評估風險等級與優先順序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '選擇並規劃風險處理措施 (如：模型可解釋性)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立風險處理計畫與控制措施', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：風險監控、報告與審查程序',
          isCompleted: false,
          units: [
              { title: '建立 AI 風險指標 (KRIs) 與監控機制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立 AI 風險報告與溝通流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '定期審查與改善風險管理框架', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'ISO/IEC 23053: AI 系統生命週期流程框架': [
      {
          title: '第一章：AI 系統開發生命週期框架建立',
          isCompleted: false,
          units: [
              { 
                title: '定義組織的 AI 系統生命週期模型', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何需要生命週期模型', points: ['標準化開發流程', '確保各階段的品質', '提升開發效率與可預測性'] },
                    { title: '常見階段', points: ['概念發想', '資料準備', '模型開發', '驗證與測試', '部署', '維運', '退役'] }
                  ],
                  prompt: { type: 'procedural', question: '貴公司的 AI 開發流程中，哪個階段目前最缺乏標準化？' }
                }
              },
              { 
                title: '建立各階段的治理與決策點', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '治理的意義', points: ['在關鍵節點進行審查，確保專案方向正確', '也被稱為「階段關卡」(Stage-Gate)'] },
                    { title: '常見決策點', points: ['專案啟動審查', '模型開發完成審查', '部署前審查'] }
                  ],
                  prompt: { type: 'strategic', question: '在 AI 專案中，您認為最重要的決策點應該設在哪個階段之後？' }
                }
              },
              { title: '規劃跨職能團隊的角色與職責', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：概念與開發階段作業流程',
          isCompleted: false,
          units: [
              { title: '需求定義與可行性分析程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '資料收集、準備與驗證程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '模型設計、訓練與驗證程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：營運與維護階段作業流程',
          isCompleted: false,
          units: [
              { title: '模型部署與整合程序 (MLOps)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '系統監控、效能維護與模型再訓練程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '系統退役與資料歸檔程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：框架治理與持續改善',
          isCompleted: false,
          units: [
              { title: '建立生命週期文件化與可追溯性要求', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '品質保證與流程稽核程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '生命週期框架的審查與改善機制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'ISO/IEC 22989: 人工智慧 — 概念與術語': [
      {
          title: '第一章：AI 核心概念與術語建立',
          isCompleted: false,
          units: [
              { 
                title: '建立公司內部統一的 AI 術語庫', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何需要統一術語', points: ['避免跨部門溝通誤解', '提升會議效率', '建立共同的知識基礎'] },
                    { title: '如何開始', points: ['參考 ISO/IEC 22989 標準', '從最常用的 10-20 個術語開始', '建立一個內部共享的文件或 Wiki'] }
                  ],
                  prompt: { type: 'procedural', question: '在貴公司，哪個 AI 相關的詞彙最常被誤用或混淆？' }
                }
              },
              { 
                title: '區分 AI、機器學習與深度學習', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '層級關係', points: ['AI 是最廣泛的概念', '機器學習是實現 AI 的一種方法', '深度學習是機器學習中的一種特定技術'] },
                    { title: '簡單比喻', points: ['AI 是「智慧」的目標', '機器學習是讓電腦「學習」的過程', '深度學習是模仿大腦神經網路的「深度學習」'] }
                  ],
                  prompt: { type: 'knowledge-check', question: '您能用一句話向非技術同事解釋機器學習嗎？' }
                }
              },
              { title: '理解 AI 系統中的關鍵角色 (如：資料科學家)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：AI 系統特性與生命週期理解',
          isCompleted: false,
          units: [
              { title: '學習 AI 系統的技術特性 (如：自主性、適應性)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '了解 AI 系統的社會特性 (如：偏見、透明度)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立對 AI 生命週期各階段的基本認識', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立內部 AI 術語共識與溝通機制',
          isCompleted: false,
          units: [
              { title: '規劃跨部門的 AI 知識分享會', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立技術與非技術人員的溝通橋樑', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '將標準術語應用於專案文件與報告中', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：術語庫維運與應用',
          isCompleted: false,
          units: [
              { title: '建立術語庫的定期更新與審查流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '利用術語庫進行新進員工培訓', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '評估術語標準化對專案效率的影響', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'OECD AI Principles / EU AI Act 導入指南': [
      {
          title: '第一章：建立 AI 治理原則導入框架',
          isCompleted: false,
          units: [
              { 
                title: '將 OECD AI 原則轉化為內部政策', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: 'OECD 五大原則', points: ['包容性增長與永續發展', '以人為本的價值與公平', '透明度與可解釋性', '穩健性、安全性與可靠性', '當責性'] },
                    { title: '轉化為政策', points: ['將原則語言轉化為具體的內部行為準則', '連結到現有的公司政策 (如：人權、資安)'] }
                  ],
                  prompt: { type: 'strategic', question: '哪一個 OECD AI 原則對貴公司的品牌價值最為重要？' }
                }
              },
              { 
                title: '建立 AI 倫理與治理委員會', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '委員會的目的', points: ['提供跨部門的監督', '審查高風險的 AI 專案', '處理倫理相關的申訴'] },
                    { title: '成員組成', points: ['應包含法務、技術、業務、人資等多方代表', '可考慮邀請外部專家'] }
                  ],
                  prompt: { type: 'procedural', question: '您認為在貴公司，AI 倫理委員會應該向哪個單位報告（例如：法務長、技術長、CEO）？' }
                }
              },
              { title: '規劃原則導入的溝通與訓練計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：執行 AI 系統風險分級評估流程',
          isCompleted: false,
          units: [
              { title: '建立公司內部 AI 應用清冊', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '依據 EU AI Act 準則進行風險分級', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '文件化風險分級的理由與證據', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立高風險 AI 系統合規要求作業程序',
          isCompleted: false,
          units: [
              { title: '建立資料品質與治理程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立技術文件與紀錄保存程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '確保適當的人為監督機制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：文件化、透明度與監督機制',
          isCompleted: false,
          units: [
              { title: '建立對使用者的透明度溝通程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立上市後監控與事件報告流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '準備符合性評鑑與主管機關應對', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'ISO/IEC 27001: 資訊安全管理系統': [
      {
          title: '第一章：建立資訊安全管理系統 (ISMS) 框架',
          isCompleted: false,
          units: [
              { 
                title: '定義 ISMS 範疇與資安政策', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: 'ISMS 範疇', points: ['決定 ISMS 要保護的範圍（例如：特定部門、服務或地點）', '範疇必須與組織目標一致'] },
                    { title: '資安政策', points: ['展現管理階層對資安的承諾', '提供資安管理的總體方向'] }
                  ],
                  prompt: { type: 'strategic', question: '貴公司最重要的資訊資產是什麼？' }
                }
              },
              { 
                title: '建立資訊安全治理角色與職責', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何需要治理', points: ['確保資安責任明確', '推動資安政策的落實', '監督 ISMS 的有效性'] },
                    { title: '常見角色', points: ['資安長 (CISO)', '資安委員會', '資產擁有者', 'IT 管理員'] }
                  ],
                  prompt: { type: 'procedural', question: '在貴公司，誰應該對資訊安全負最終責任？' }
                }
              },
              { title: '了解組織背景與利害關係人資安需求', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：資訊安全風險評鑑與處理程序',
          isCompleted: false,
          units: [
              { title: '建立資訊資產清冊', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '執行資訊安全風險評鑑 (鑑別、分析、評估)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '制定資訊安全風險處理計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立資訊安全控制措施與適用性聲明',
          isCompleted: false,
          units: [
              { title: '選擇並實施 Annex A 控制措施', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '撰寫並維護適用性聲明 (SoA)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立能力、訓練與認知程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：監控、審核與持續改善',
          isCompleted: false,
          units: [
              { title: '建立資安績效監控與量測計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '規劃並執行內部稽核', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '執行管理審查', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '管理資安事件、不符合事項與矯正措施', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'ISO/IEC 27701: 隱私資訊管理': [
      {
          title: '第一章：建立隱私資訊管理系統 (PIMS) 框架',
          isCompleted: false,
          units: [
              { 
                title: '擴充 ISMS 範疇以包含隱私管理', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何要擴充', points: ['ISO 27701 是 ISO 27001 的延伸，而非獨立標準', '利用現有 ISMS 的流程與控制措施'] },
                    { title: '擴充的重點', points: ['在資安政策中加入隱私保護承諾', '將隱私風險納入風險評鑑流程'] }
                  ],
                  prompt: { type: 'procedural', question: '貴公司是否已經有 ISO 27001 認證或實施 ISMS？' }
                }
              },
              { 
                title: '制定隱私保護政策', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '政策核心', points: ['遵循隱私保護原則（如：目的限制、資料最小化）', '保障當事人權利', '確保個資處理的合法性'] },
                    { title: '政策的溝通', points: ['向所有處理個資的員工傳達', '向客戶與合作夥伴展現承諾'] }
                  ],
                  prompt: { type: 'strategic', question: '對貴公司而言，保護客戶隱私最重要的商業價值是什麼？' }
                }
              },
              { title: '釐清組織作為 PII 管控者 vs. 處理者的角色', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：PII 管控者的特定要求',
          isCompleted: false,
          units: [
              { title: '建立個資蒐集與處理的合法基礎', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '執行隱私衝擊評估 (PIA) 程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立當事人權利行使的回應程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：PII 處理者的特定要求',
          isCompleted: false,
          units: [
              { title: '確保客戶合約中的隱私保護條款', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立個資外洩時的客戶通知程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '限制對 PII 的處理活動', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：PIMS 擴充控制措施與持續改善',
          isCompleted: false,
          units: [
              { title: '實施 ISO/IEC 27701 的擴充控制措施', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '將隱私考量納入內部稽核計畫', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '在管理審查中報告 PIMS 績效', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'TCFD / IFRS S2: 氣候相關財務揭露': [
      {
          title: '第一章：建立氣候治理架構',
          isCompleted: false,
          units: [
              { 
                title: '建立董事會對氣候風險的監督流程', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '董事會的角色', points: ['將氣候議題納入董事會層級的監督', '確保氣候策略與公司總體策略一致', '審查氣候相關的重大投資與風險'] },
                    { title: '實踐方式', points: ['成立專責的永續委員會', '在董事會議程中安排固定時間討論氣候議題', '提供董事相關培訓'] }
                  ],
                  prompt: { type: 'strategic', question: '貴公司的董事會目前對氣候議題的參與程度如何？' }
                }
              },
              { 
                title: '定義管理階層在評估與管理氣候風險的角色', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '管理階層的責任', points: ['負責鑑別、評估與管理氣候相關風險與機會', '向董事會報告', '將氣候考量整合至日常營運'] },
                    { title: '職責分配', points: ['指定特定高階主管（如：永續長、風險長）負責氣候議題', '建立跨部門工作小組'] }
                  ],
                  prompt: { type: 'procedural', question: '在貴公司，哪個管理職位最適合負責推動氣候相關事務？' }
                }
              },
              { title: '建立跨部門的氣候工作小組', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：氣候相關風險與機會鑑別與評估流程',
          isCompleted: false,
          units: [
              { title: '鑑別轉型風險與實體風險', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '鑑別氣候相關機會', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '評估風險與機會對業務的財務衝擊', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立氣候情境分析與策略韌性評估程序',
          isCompleted: false,
          units: [
              { title: '選擇合適的氣候情境 (如：1.5°C, 2°C)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '分析不同情境下的營運與財務影響', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '評估並規劃提升策略韌性的行動', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：指標、目標設定與揭露報告流程',
          isCompleted: false,
          units: [
              { title: '設定溫室氣體排放的量測指標 (Scope 1, 2, 3)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '設定氣候相關的績效目標與追蹤流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立年度氣候相關財務揭露報告的編制流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'TNFD: 自然相關財務揭露': [
      {
          title: '第一章：建立自然相關治理與策略框架',
          isCompleted: false,
          units: [
              { 
                title: '建立董事會對自然相關議題的監督流程', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何治理很重要', points: ['自然議題（如：生物多樣性、水資源）是新的企業風險領域', '確保公司能前瞻性地管理這些風險'] },
                    { title: '與 TCFD 的連結', points: ['可以借鑑 TCFD 的治理架構', '將「氣候」議題擴展至更廣泛的「自然」議題'] }
                  ],
                  prompt: { type: 'strategic', question: '貴公司的營運對哪一種自然資源的依賴程度最高？' }
                }
              },
              { 
                title: '評估自然對組織策略與資源分配的影響', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '策略整合', points: ['分析自然相關風險如何影響您的商業模式', '識別因保護或再生自然而產生的新商機'] },
                    { title: '資源分配', points: ['將資金、人力投入到管理自然相關風險的項目中', '例如：投資於永續農業、水源地保護'] }
                  ],
                  prompt: { type: 'strategic', question: '保護自然環境是否可能為貴公司帶來新的產品或服務機會？' }
                }
              },
              { title: '建立人權政策與利害關係人議合機制', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：自然相關依賴、衝擊、風險與機會評估流程 (LEAP)',
          isCompleted: false,
          units: [
              { title: '定位 (Locate) 與自然的介面', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '評估 (Evaluate) 依賴與衝擊', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '評鑑 (Assess) 重大風險與機會', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '準備 (Prepare) 回應與報告', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立 TNFD 風險管理整合流程',
          isCompleted: false,
          units: [
              { title: '將自然相關風險納入企業整體風險管理', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立價值鏈中自然風險的管理程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立申訴機制與回應流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：指標、目標設定與揭露報告流程',
          isCompleted: false,
          units: [
              { title: '設定評估依賴與衝擊的指標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '設定評估風險與機會的指標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '設定自然相關的績效目標與追蹤流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立 TNFD 揭露報告的編制流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'SBTi / Net-Zero Standard: 科學基礎減量目標': [
      {
          title: '第一章：建立 SBTi 目標設定框架',
          isCompleted: false,
          units: [
              { 
                title: '承諾設定科學基礎減量目標', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: 'SBTi 是什麼', points: ['一個全球倡議，協助企業設定符合氣候科學的減量目標', '確保減碳路徑與《巴黎協定》溫控目標一致'] },
                    { title: '公開承諾的意義', points: ['向市場與利害關係人展現您的減碳決心', '啟動為期 24 個月的目標設定與提交流程'] }
                  ],
                  prompt: { type: 'strategic', question: '對貴公司而言，加入 SBTi 最重要的價值是什麼？' }
                }
              },
              { 
                title: '選擇目標設定方法與雄心等級', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '雄心等級', points: ['近期目標至少需符合「遠低於 2°C」情境', '建議選擇更積極的「1.5°C」情境'] },
                    { title: '設定方法', points: ['絕對排放量縮減法', '行業別減量法 (SDA)'] }
                  ],
                  prompt: { type: 'strategic', question: '貴公司在設定減碳目標時，傾向於保守還是積極的策略？' }
                }
              },
              { title: '建立目標設定的內部治理架構', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：建立基準年排放盤查與邊界設定流程',
          isCompleted: false,
          units: [
              { title: '選擇基準年並完成 GHG 盤查 (Scope 1, 2)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '執行範疇三篩選並鑑別重大類別', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '設定組織與營運邊界', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：短期與長期減量目標設定與提交流程',
          isCompleted: false,
          units: [
              { title: '計算短期 (5-10年) 減量目標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '依據 Net-Zero Standard 設定長期淨零目標', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '準備並提交目標至 SBTi 進行審核', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：建立減量路徑圖與績效追蹤程序',
          isCompleted: false,
          units: [
              { title: '規劃達成目標的減量行動方案', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立年度排放數據追蹤與報告流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '溝通目標與進度給利害關係人', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
  'GRI Standards (2021): 永續報告標準': [
      {
          title: '第一章：建立 GRI 永續報告流程與治理架構',
          isCompleted: false,
          units: [
              { 
                title: '建立永續報告的治理與核決流程', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '為何需要治理', points: ['確保報告內容的準確性與可信度', '展現高階管理層對報告的重視', '明確各部門在報告流程中的職責'] },
                    { title: '常見架構', points: ['成立永續報告委員會或工作小組', '建立數據收集、審核與簽核的標準作業程序'] }
                  ],
                  prompt: { type: 'procedural', question: '在貴公司，哪個部門最適合主導永續報告書的編制？' }
                }
              },
              { 
                title: '定義報告邊界與利害關係人', isUnlocked: false, isCompleted: false, interactionBlocks: [],
                contentOutline: {
                  learningFocus: [
                    { title: '報告邊界', points: ['決定報告應涵蓋哪些營運據點或子公司', '考量組織對外部實體的影響力'] },
                    { title: '利害關係人', points: ['鑑別對您有影響或受您影響的內外部群體', '例如：員工、客戶、供應商、投資人、社區'] }
                  ],
                  prompt: { type: 'strategic', question: '除了客戶與員工，誰是貴公司最重要的利害關係人？' }
                }
              },
              { title: '導入 GRI 通用準則', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第二章：重大性議題鑑別與利害關係人議合流程',
          isCompleted: false,
          units: [
              { title: '建立利害關係人議合的作業程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '執行衝擊的鑑別與顯著性評估', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '決定重大主題 (Material Topics) 並排序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第三章：建立各重大主題的管理方針揭露程序',
          isCompleted: false,
          units: [
              { title: '建立描述管理方針的作業流程 (GRI 3)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '選擇並應用相關的 GRI 主題準則', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '建立政策、承諾與目標的揭露程序', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
      {
          title: '第四章：數據收集、報告撰寫與品質保證',
          isCompleted: false,
          units: [
              { title: '建立永續績效數據的收集與確信流程', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '編制 GRI 內容索引', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
              { title: '規劃報告書的外部保證 (Assurance)', isUnlocked: false, isCompleted: false, interactionBlocks: [] },
          ]
      },
  ],
};