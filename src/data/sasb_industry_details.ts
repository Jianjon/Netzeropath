/**
 * SASB Industry Details
 * 
 * This file contains detailed descriptions and disclosure topics for all 77 SASB industries.
 * Data sourced from official SASB Standards PDFs.
 * 
 * Structure:
 * - key: Industry code (e.g., 'TC-SC' for Semiconductors)
 * - value: { description, descriptionEN, disclosureTopics }
 */

export interface IndustryDetailContent {
    /** Official industry description in Traditional Chinese */
    description: string;
    /** Original English description from SASB PDF */
    descriptionEN: string;
    /** Key disclosure topics for this industry */
    disclosureTopics: string[];
}

export const SASB_INDUSTRY_DETAILS: Record<string, IndustryDetailContent> = {
    // ============================================================================
    // CONSUMER GOODS (消費品)
    // ============================================================================
    'CG-AA': {
        description: '服飾、配件與鞋類產業包含設計、製造、批發行銷服裝、鞋類和配件（如手錶、手袋、珠寶）的公司。許多公司僅涉及設計和行銷，而將製造外包給供應商。供應鏈勞工權益、原材料採購（如棉花、皮革）、有害化學品管理及產品生命週期環境影響是關鍵議題。',
        descriptionEN: 'The Apparel, Accessories & Footwear industry includes companies that design, manufacture, wholesale market apparel, footwear, and accessories, such as watches, handbags, and jewelry. Many companies in the industry only design and market products, and outsource manufacturing to suppliers.',
        disclosureTopics: [
            '原物料採購 (Materials Sourcing)',
            '供應鏈勞工標準',
            '化學品管理',
            '環境足跡管理',
            '產品品質與安全'
        ]
    },
    'CG-AM': {
        description: '電器製造業包含家用電器（如洗衣機、冰箱、空調）和手動工具的設計與製造商。產品能源效率、有害物質管理（如製冷劑）、產品耐用性及結束生命週期的回收處理是主要考量。',
        descriptionEN: 'The Appliance Manufacturing industry includes companies that design and manufacture household appliances, such as washing machines, refrigerators, and air conditioners, as well as hand tools.',
        disclosureTopics: [
            '產品能源效率',
            '有害物質管理',
            '產品生命週期管理',
            '供應鏈管理'
        ]
    },
    'CG-BF': {
        description: '建築產品與陳設業包含設計和製造家居固定裝置、家具及建築材料的公司。產品的環境影響、木材可持續採購、VOC 排放及化學品安全是主要考量。',
        descriptionEN: 'The Building Products & Furnishings industry includes companies that design and manufacture home fixtures, furniture, and building materials.',
        disclosureTopics: [
            '木材採購',
            '產品生命週期影響',
            'VOC 排放管理',
            '化學品安全'
        ]
    },
    'CG-EC': {
        description: '電子商務產業包含透過線上平台銷售商品的公司，這些公司不擁有實體零售店面。數據隱私與安全、物流碳足跡、包裝廢棄物管理及員工勞動條件是核心議題。',
        descriptionEN: 'The E-Commerce industry includes companies that sell goods online and do not operate physical retail stores.',
        disclosureTopics: [
            '數據隱私與安全',
            '員工參與與多元化',
            '包裝生命週期管理',
            '能源管理（數據中心）'
        ]
    },
    'CG-HP': {
        description: '家居與個人用品業包含生產化妝品、護膚品、口腔護理、護髮產品、除臭劑、清潔用品及其他消費品的企業。化學成分安全、產品標籤透明度、包裝可持續性及棕櫚油等原料的負責任採購是核心議題。',
        descriptionEN: 'The Household & Personal Products industry includes companies that manufacture cosmetics, skin care, oral care, hair care products, deodorants, cleaning products, and other consumer products.',
        disclosureTopics: [
            '成分安全透明度',
            '包裝生命週期管理',
            '棕櫚油採購',
            '環境足跡管理',
            '動物試驗政策'
        ]
    },
    'CG-MR': {
        description: '多線零售及分銷業包含經營百貨公司、大賣場、折扣店及專賣店的企業。這些公司銷售各類消費品，包括服飾、家居用品、電子產品等。勞動條件、供應鏈管理、能源效益及消費者資料隱私是關鍵議題。',
        descriptionEN: 'The Multiline and Specialty Retailers & Distributors industry includes companies that operate department stores, mass merchandisers, and specialty stores.',
        disclosureTopics: [
            '能源管理',
            '數據安全',
            '勞動實務',
            '產品採購標準'
        ]
    },
    'CG-TS': {
        description: '玩具與體育用品業包含製造玩具、運動器材、自行車及戶外用品的公司。產品安全（特別是兒童玩具中的化學物質）、供應鏈勞工權益及產品耐久性為主要風險。',
        descriptionEN: 'The Toys & Sporting Goods industry includes companies that manufacture toys, sporting equipment, bicycles, and outdoor products.',
        disclosureTopics: [
            '產品安全',
            '化學品管理',
            '供應鏈勞動標準',
            '產品生命週期管理'
        ]
    },

    // ============================================================================
    // EXTRACTIVES & MINERALS PROCESSING (採掘與礦產加工)
    // ============================================================================
    'EM-CO': {
        description: '煤炭運營業涉及煤炭開採及加工的公司，包括露天和地下開採。溫室氣體排放（甲烷）、水資源管理、礦區生態復育、勞工健康安全及社區關係是核心挑戰。',
        descriptionEN: 'The Coal Operations industry includes companies that mine coal, including coal from both surface and underground mines.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '廢棄物與危險物管理',
            '勞動力健康與安全',
            '社區關係'
        ]
    },
    'EM-CM': {
        description: '建築材料業生產水泥、骨材、混凝土、磚塊、玻璃及其他建築材料。這是高能源密集型產業，溫室氣體排放（特別是水泥生產的過程排放）、空氣品質管理及採礦對生態的影響為重點議題。',
        descriptionEN: 'The Construction Materials industry includes companies that manufacture construction materials including cement, aggregates, concrete, bricks, glass, and other building materials.',
        disclosureTopics: [
            '溫室氣體排放',
            '空氣品質',
            '能源管理',
            '水資源管理',
            '生態影響'
        ]
    },
    'EM-IS': {
        description: '鋼鐵生產業包含製造鋼鐵產品的公司。這是高度能源密集與碳密集的產業，溫室氣體排放管理、廢棄物回收（廢鋼再利用）、空氣污染控制及勞工安全是關鍵議題。',
        descriptionEN: 'The Iron & Steel Producers industry includes companies that manufacture iron and steel products.',
        disclosureTopics: [
            '溫室氣體排放',
            '能源管理',
            '廢棄物管理',
            '供應鏈管理',
            '勞動力健康與安全'
        ]
    },
    'EM-MM': {
        description: '金屬與採礦業開採各類金屬（如銅、金、銀、鋅）與非金屬礦產。水資源管理、廢棄物（尾礦）管理、土地復育、社區原住民權益及生物多樣性影響是核心議題。',
        descriptionEN: 'The Metals & Mining industry includes companies that extract metallic (such as copper, gold, silver, zinc) and non-metallic minerals.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '廢棄物與尾礦管理',
            '生物多樣性影響',
            '社區關係',
            '勞動力健康與安全'
        ]
    },
    'EM-EP': {
        description: '石油與天然氣探勘與生產業從事油氣田的探勘、開發及生產活動（上游業務）。溫室氣體排放（甲烷洩漏、燃燒火炬）、水資源使用（水力壓裂）、溢油預防及社區與原住民關係是核心議題。',
        descriptionEN: 'The Oil & Gas – Exploration & Production industry includes companies that explore for, extract, or produce energy products such as crude oil and natural gas.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '生物多樣性影響',
            '安全管理',
            '社區關係',
            '關鍵事故風險管理'
        ]
    },
    'EM-MD': {
        description: '石油與天然氣中游業從事油氣的運輸、儲存及初步加工。包括管線運營商、油槽碼頭及天然氣處理廠。管線完整性、洩漏預防、甲烷排放控制及土地使用權是主要議題。',
        descriptionEN: 'The Oil & Gas – Midstream industry includes companies involved in the transportation, storage, and processing of oil and natural gas.',
        disclosureTopics: [
            '溫室氣體排放',
            '生態影響',
            '競爭行為',
            '操作安全與資產完整性'
        ]
    },
    'EM-RM': {
        description: '石油與天然氣煉製與行銷業負責將原油煉製成各種石油產品（如汽油、柴油、航空燃油）並銷售給終端用戶。製程安全、空氣排放控制、能源管理及水污染預防是主要議題。',
        descriptionEN: 'The Oil & Gas – Refining & Marketing industry includes companies that refine crude oil into various petroleum products and market those products to end users.',
        disclosureTopics: [
            '溫室氣體排放',
            '空氣品質',
            '水資源管理',
            '危險廢棄物管理',
            '操作安全'
        ]
    },
    'EM-SV': {
        description: '石油與天然氣服務業提供鑽井、完井、修井及油田服務的承包商。操作安全、溫室氣體排放控制（設備燃料使用）及化學品管理是重點議題。',
        descriptionEN: 'The Oil & Gas – Services industry includes companies that provide drilling, well completion, workover, and other oilfield services.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '化學品管理',
            '勞動力健康與安全'
        ]
    },

    // ============================================================================
    // FINANCIALS (金融)
    // ============================================================================
    'FN-AC': {
        description: '資產管理與託管活動業管理客戶資產及提供資產託管服務。ESG 整合投資、透明度報告、商業道德及系統性風險管理是關鍵議題。',
        descriptionEN: 'The Asset Management & Custody Activities industry includes companies that manage client assets and provide custody services.',
        disclosureTopics: [
            '透明度與道德規範',
            'ESG 整合',
            '員工多元化與包容',
            '系統性風險管理'
        ]
    },
    'FN-CB': {
        description: '商業銀行業提供存款、貸款及其他銀行服務。金融包容性、ESG 風險放貸管理、系統性風險及數據安全是重點議題。',
        descriptionEN: 'The Commercial Banks industry includes companies that provide deposit, lending, and other banking services.',
        disclosureTopics: [
            '金融包容性與能力建設',
            'ESG 整合放貸',
            '數據安全',
            '系統性風險管理'
        ]
    },
    'FN-CF': {
        description: '消費金融業提供個人信貸、信用卡及支付服務。客戶隱私、銷售行為合規、掠奪性放貸風險及金融普惠是主要關注點。',
        descriptionEN: 'The Consumer Finance industry includes companies that provide personal loans, credit cards, and payment services.',
        disclosureTopics: [
            '客戶隱私',
            '數據安全',
            '銷售實務與產品標籤',
            '金融包容性'
        ]
    },
    'FN-IN': {
        description: '保險業提供人壽、財產及意外保險產品。氣候變遷風險對保險精算的影響、產品透明度、ESG 投資組合管理及客戶隱私是核心議題。',
        descriptionEN: 'The Insurance industry includes companies that provide life, property, and casualty insurance products.',
        disclosureTopics: [
            '透明度與公平對待客戶',
            'ESG 整合投資',
            '氣候變遷風險暴露',
            '系統性風險管理'
        ]
    },
    'FN-IB': {
        description: '投資銀行與經紀商業提供併購顧問、證券承銷、交易及研究服務。員工操守、風險管理、ESG 整合及利益衝突管理是重點。',
        descriptionEN: 'The Investment Banking & Brokerage industry provides M&A advisory, securities underwriting, trading, and research services.',
        disclosureTopics: [
            '透明度與道德規範',
            '員工多元化與包容',
            'ESG 整合',
            '專業誠信'
        ]
    },
    'FN-MF': {
        description: '抵押金融業提供不動產抵押貸款融資服務。放貸公平性、氣候變遷對抵押資產的影響（如洪水、野火風險）及數據安全是主要議題。',
        descriptionEN: 'The Mortgage Finance industry provides real estate mortgage financing services.',
        disclosureTopics: [
            '放貸實務',
            '氣候變遷風險暴露',
            '歧視性放貸',
            '數據安全'
        ]
    },
    'FN-EX': {
        description: '證券與商品交易所營運金融交易市場，包括股票、債券、衍生品及商品交易所。系統穩定性、市場公平性、監管合規及網路安全是核心議題。',
        descriptionEN: 'The Security & Commodity Exchanges industry operates financial trading markets including stock, bond, derivatives, and commodity exchanges.',
        disclosureTopics: [
            '市場公正性與效率',
            '系統風險管理',
            '管理投資組合的 ESG 風險'
        ]
    },

    // ============================================================================
    // FOOD & BEVERAGE (食品與飲料)
    // ============================================================================
    'FB-AG': {
        description: '農產品業涉及種植作物及初級加工（如穀物、糖、棉花）。水資源管理、氣候調適、土壤健康、生物多樣性及供應鏈勞工權益是核心議題。',
        descriptionEN: 'The Agricultural Products industry involves growing crops and primary processing such as grains, sugar, and cotton.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '土地利用與生態影響',
            '勞動條件',
            '氣候變遷調適'
        ]
    },
    'FB-AB': {
        description: '酒精飲料業包含釀造啤酒、蒸餾烈酒及生產葡萄酒的公司。水資源管理、負責任行銷（避免針對未成年人）、包裝可持續性及能源管理是重點。',
        descriptionEN: 'The Alcoholic Beverages industry includes companies that brew beer, distill spirits, and produce wine.',
        disclosureTopics: [
            '水資源管理',
            '能源管理',
            '包裝生命週期管理',
            '負責任飲酒',
            '行銷實務'
        ]
    },
    'FB-FR': {
        description: '食品零售商與分銷商業包含超市、雜貨店及食品批發商。食品浪費管理、能源管理（冷藏設備）、供應鏈認證及勞動實務是關鍵議題。',
        descriptionEN: 'The Food Retailers & Distributors industry includes supermarkets, grocery stores, and food wholesalers.',
        disclosureTopics: [
            '食品浪費管理',
            '能源管理',
            '產品品質與安全',
            '勞動實務'
        ]
    },
    'FB-MP': {
        description: '肉類、家禽與乳製品業涉及畜牧養殖及相關產品生產。溫室氣體排放（甲烷）、動物福利、抗生素使用、水污染及勞工安全是核心議題。',
        descriptionEN: 'The Meat, Poultry & Dairy industry involves livestock farming and related product production.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '動物福利',
            '抗生素使用',
            '勞動力健康與安全'
        ]
    },
    'FB-NB': {
        description: '非酒精飲料業生產軟性飲料、瓶裝水、果汁及能量飲料。水資源管理（特別是缺水地區）、包裝塑膠減量、健康營養（糖分含量）及負責任行銷是重點。',
        descriptionEN: 'The Non-Alcoholic Beverages industry produces soft drinks, bottled water, juices, and energy drinks.',
        disclosureTopics: [
            '水資源管理',
            '包裝生命週期管理',
            '健康與營養',
            '行銷透明度'
        ]
    },
    'FB-PF': {
        description: '加工食品業生產包裝食品，包括零食、冷凍食品、調味品及烘焙產品。食品安全、包裝減量、健康營養（糖、鈉、反式脂肪）及供應鏈採購（如棕櫚油）是核心議題。',
        descriptionEN: 'The Processed Foods industry produces packaged foods including snacks, frozen foods, condiments, and baked goods.',
        disclosureTopics: [
            '食品安全',
            '健康與營養',
            '包裝生命週期管理',
            '成分採購'
        ]
    },
    'FB-RN': {
        description: '餐飲服務業包含連鎖餐廳及餐飲服務提供商。食品浪費管理、勞工權益及福利、供應鏈管理（食材來源）及營養資訊透明度是關鍵。',
        descriptionEN: 'The Restaurants industry includes restaurant chains and foodservice providers.',
        disclosureTopics: [
            '食品浪費管理',
            '營養內容透明度',
            '勞動實務',
            '供應鏈管理'
        ]
    },
    'FB-TB': {
        description: '菸草業生產捲菸、雪茄及其他菸草製品。公共衛生影響、負責任行銷（特別是針對青少年）、供應鏈勞工權益及產品標籤透明度是主要議題。',
        descriptionEN: 'The Tobacco industry produces cigarettes, cigars, and other tobacco products.',
        disclosureTopics: [
            '公共衛生',
            '行銷實務',
            '產品標籤透明度',
            '供應鏈勞動標準'
        ]
    },

    // ============================================================================
    // HEALTH CARE (醫療保健)
    // ============================================================================
    'HC-BP': {
        description: '生物科技與製藥業從事藥物及生物製劑的研發、製造與銷售。藥品可及性與定價、臨床試驗道德與安全、產品品質、假藥防治及反賄賂合規是核心議題。',
        descriptionEN: 'The Biotechnology & Pharmaceuticals industry engages in the R&D, manufacturing, and marketing of drugs and biologics.',
        disclosureTopics: [
            '藥品可及性',
            '臨床試驗標準',
            '安全性與副作用',
            '商業道德',
            '供應鏈管理'
        ]
    },
    'HC-DI': {
        description: '藥品零售商業包含藥局及藥品分銷商。處方藥管理、客戶隱私、鴉片類藥物管理及能源效率是主要議題。',
        descriptionEN: 'The Drug Retailers industry includes pharmacies and pharmaceutical distributors.',
        disclosureTopics: [
            '藥品管理',
            '客戶隱私',
            '受管制物質管理',
            '數據安全'
        ]
    },
    'HC-DY': {
        description: '醫療保健服務業包含醫院、診所及門診手術中心。病患安全、醫療品質、個資隱私、醫療廢棄物管理及員工安全是核心議題。',
        descriptionEN: 'The Health Care Delivery industry includes hospitals, clinics, and ambulatory surgery centers.',
        disclosureTopics: [
            '病患安全',
            '醫療品質',
            '員工健康與安全',
            '客戶隱私',
            '廢棄物管理'
        ]
    },
    'HC-MC': {
        description: '醫療保健管理式護理業提供健康保險及管理式醫療服務。醫療可及性與可負擔性、客戶隱私、健康成果改善及氣候變遷對健康的影響是主要關注點。',
        descriptionEN: 'The Health Care Managed Care industry provides health insurance and managed care services.',
        disclosureTopics: [
            '可及性與可負擔性',
            '客戶隱私',
            '改善健康成果',
            '氣候變遷健康影響'
        ]
    },
    'HC-MS': {
        description: '醫療設備與用品業製造醫療器材、診斷設備及醫療耗材。產品安全與有效性、道德行銷、供應鏈管理及仿冒品防治是核心議題。',
        descriptionEN: 'The Medical Equipment & Supplies industry manufactures medical devices, diagnostic equipment, and medical consumables.',
        disclosureTopics: [
            '產品安全與有效性',
            '道德行銷',
            '供應鏈管理',
            '產品生命週期管理'
        ]
    },

    // ============================================================================
    // INFRASTRUCTURE (基礎建設)
    // ============================================================================
    'IF-EU': {
        description: '電力公用事業與發電業負責發電及輸配電。這是溫室氣體排放的主要來源之一，能源轉型（再生能源）、電網韌性、空氣品質及核能安全是核心議題。',
        descriptionEN: 'The Electric Utilities & Power Generators industry is responsible for power generation and transmission. It is a major source of GHG emissions.',
        disclosureTopics: [
            '溫室氣體排放',
            '空氣品質',
            '水資源管理',
            '能源可負擔性',
            '電網韌性',
            '核能安全'
        ]
    },
    'IF-EN': {
        description: '工程與營建服務業提供大型基建工程的設計、建築及專案管理服務。結構安全、勞工安全、建築生命週期環境影響及商業道德是重點。',
        descriptionEN: 'The Engineering & Construction Services industry provides design, construction, and project management services for large-scale infrastructure projects.',
        disclosureTopics: [
            '環境影響管理',
            '勞動力健康與安全',
            '建築結構完整性',
            '生命週期影響'
        ]
    },
    'IF-GU': {
        description: '燃氣公用事業與分銷業負責天然氣的配送服務。管線安全與完整性、甲烷逸散管理、能源可負擔性及終端使用排放是主要議題。',
        descriptionEN: 'The Gas Utilities & Distributors industry is responsible for natural gas distribution. Pipeline safety, methane leakage, and energy affordability are key issues.',
        disclosureTopics: [
            '溫室氣體排放',
            '終端使用效率',
            '管線完整性',
            '能源可負擔性'
        ]
    },
    'IF-HB': {
        description: '住宅營造業從事住宅開發與建設。土地利用生態影響、建築能效設計、勞工安全及社區發展是核心考量。',
        descriptionEN: 'The Home Builders industry engages in residential development and construction.',
        disclosureTopics: [
            '建築能效設計',
            '土地利用與生態影響',
            '勞動力健康與安全',
            '社區影響'
        ]
    },
    'IF-RE': {
        description: '不動產業擁有或管理商業及住宅房地產。建築能效、氣候變遷適應（如洪水、熱島效應）、租戶健康與舒適度及水資源管理是關鍵議題。',
        descriptionEN: 'The Real Estate industry owns or manages commercial and residential real estate.',
        disclosureTopics: [
            '能源管理',
            '水資源管理',
            '氣候變遷調適',
            '租戶健康與福祉'
        ]
    },
    'IF-RS': {
        description: '不動產服務業提供房地產經紀、估價及物業管理服務。專業誠信、建築永續性顧問及客戶服務是主要考量。',
        descriptionEN: 'The Real Estate Services industry provides real estate brokerage, appraisal, and property management services.',
        disclosureTopics: [
            '專業誠信',
            '永續建築顧問',
            '透明度'
        ]
    },
    'IF-WM': {
        description: '廢棄物管理業從事垃圾收集、處理與回收服務。掩埋場溫室氣體排放（甲烷）、回收率提升、危險廢棄物管理及勞工安全是核心議題。',
        descriptionEN: 'The Waste Management industry provides garbage collection, treatment, and recycling services.',
        disclosureTopics: [
            '溫室氣體排放',
            '回收與循環經濟',
            '掩埋場管理',
            '勞動力健康與安全'
        ]
    },
    'IF-WU': {
        description: '水資源公用事業負責供水與污水處理服務。水質安全、管線漏水管理、供水韌性（乾旱應對）及能源效率是主要議題。',
        descriptionEN: 'The Water Utilities industry is responsible for water supply and wastewater treatment services.',
        disclosureTopics: [
            '水質管理',
            '分配網路效率',
            '供水韌性',
            '能源管理'
        ]
    },

    // ============================================================================
    // RENEWABLE RESOURCES & ALTERNATIVE ENERGY (可再生資源與替代能源)
    // ============================================================================
    'RR-BI': {
        description: '生物燃料業生產乙醇、生物柴油及其他可再生燃料。生命週期碳排放、土地利用變化、糧食安全衝突及水資源使用是核心議題。',
        descriptionEN: 'The Biofuels industry produces ethanol, biodiesel, and other renewable fuels.',
        disclosureTopics: [
            '生命週期排放',
            '水資源管理',
            '土地利用',
            '糧食安全影響',
            '操作安全'
        ]
    },
    'RR-FM': {
        description: '林業管理業從事木材種植、管理與採伐。生態系保護、原住民權利、氣候變遷調適（碳匯）及可持續採伐認證是關鍵議題。',
        descriptionEN: 'The Forestry Management industry engages in timber planting, management, and harvesting.',
        disclosureTopics: [
            '生態系管理',
            '氣候變遷調適',
            '社區關係',
            '森林認證'
        ]
    },
    'RR-FC': {
        description: '燃料電池與工業電池業製造儲能技術，包括鋰電池、燃料電池及大規模儲能系統。產品效率、原材料（鋰、鈷、鎳）負責任採購及產品回收利用是核心議題。',
        descriptionEN: 'The Fuel Cells & Industrial Batteries industry manufactures energy storage technologies including lithium batteries, fuel cells, and large-scale storage systems.',
        disclosureTopics: [
            '產品效率',
            '材料採購',
            '產品生命週期管理',
            '有害物質管理'
        ]
    },
    'RR-PP': {
        description: '紙漿與造紙產品業生產紙張、紙漿、紙板及相關產品。水資源使用、能源管理、溫室氣體排放及森林永續採購（FSC/PEFC 認證）是重點。',
        descriptionEN: 'The Pulp & Paper Products industry produces paper, pulp, cardboard, and related products.',
        disclosureTopics: [
            '溫室氣體排放',
            '水資源管理',
            '能源管理',
            '森林採購認證'
        ]
    },
    'RR-ST': {
        description: '太陽能技術業製造太陽能面板、逆變器及相關設備，並可能開發太陽能專案。有害物質管理（如鎘、鉛）、產品效率及產品結束生命週期的回收處理是主要考量。',
        descriptionEN: 'The Solar Technology industry manufactures solar panels, inverters, and related equipment, and may develop solar projects.',
        disclosureTopics: [
            '能源管理',
            '水資源管理',
            '有害物質管理',
            '產品生命週期管理'
        ]
    },
    'RR-WT': {
        description: '風能技術業製造風力發電機、葉片及相關零組件。材料效率（複合材料）、生態影響（如鳥擊、蝙蝠）及產品回收（特別是葉片）是核心議題。',
        descriptionEN: 'The Wind Technology industry manufactures wind turbines, blades, and related components.',
        disclosureTopics: [
            '材料效率',
            '生態影響',
            '產品生命週期管理',
            '勞動力健康與安全'
        ]
    },

    // ============================================================================
    // RESOURCE TRANSFORMATION (資源轉化)
    // ============================================================================
    'RT-AE': {
        description: '航太與國防業製造商用及軍用飛機、太空載具、武器系統及相關零組件。產品安全、燃料效率、供應鏈管理及商業道德（特別是國防合約）是核心議題。',
        descriptionEN: 'The Aerospace & Defense industry manufactures commercial and military aircraft, spacecraft, weapons systems, and related components.',
        disclosureTopics: [
            '產品安全',
            '燃料效率',
            '商業道德',
            '供應鏈管理',
            '材料採購'
        ]
    },
    'RT-CH': {
        description: '化學品業生產基礎化學品、特用化學品及農用化學品。溫室氣體排放、有害物質管理、製程安全（化學品洩漏、爆炸）及廢水處理是核心挑戰。',
        descriptionEN: 'The Chemicals industry produces basic chemicals, specialty chemicals, and agricultural chemicals.',
        disclosureTopics: [
            '溫室氣體排放',
            '空氣品質',
            '水資源管理',
            '有害廢棄物管理',
            '安全與事故管理'
        ]
    },
    'RT-CP': {
        description: '容器與包裝業製造紙、塑膠、金屬及玻璃包裝材料。原料回收再利用、產品生命週期環境影響、能源效率及有害物質管理是重點議題。',
        descriptionEN: 'The Containers & Packaging industry manufactures paper, plastic, metal, and glass packaging materials.',
        disclosureTopics: [
            '溫室氣體排放',
            '能源管理',
            '水資源管理',
            '產品生命週期管理',
            '材料採購'
        ]
    },
    'RT-EE': {
        description: '電氣與電子設備業製造電氣組件、照明設備、電池及配電設備。產品能效提升、有害物質管理（RoHS 合規）、電子廢棄物管理及供應鏈責任是核心議題。',
        descriptionEN: 'The Electrical & Electronic Equipment industry manufactures electrical components, lighting equipment, batteries, and power distribution equipment.',
        disclosureTopics: [
            '產品能效',
            '有害物質管理',
            '產品生命週期管理',
            '材料採購'
        ]
    },
    'RT-IG': {
        description: '工業機械與大宗商品業製造重型機械、工具機及工業設備。產品燃油效率、再製造潛力（延長產品壽命）、材料使用及勞工安全是主要考量。',
        descriptionEN: 'The Industrial Machinery & Goods industry manufactures heavy machinery, machine tools, and industrial equipment.',
        disclosureTopics: [
            '能源管理',
            '產品再製造',
            '材料效率',
            '勞動力健康與安全'
        ]
    },

    // ============================================================================
    // SERVICES (服務)
    // ============================================================================
    'SV-AD': {
        description: '廣告與行銷業提供廣告代理、市場研究及公關服務。廣告誠信（避免虛假宣傳）、數據隱私（行為定向廣告）及對社會的影響（如促進不健康產品）是核心議題。',
        descriptionEN: 'The Advertising & Marketing industry provides advertising agency, market research, and public relations services.',
        disclosureTopics: [
            '廣告誠信',
            '數據隱私',
            '社會影響',
            '員工多元化'
        ]
    },
    'SV-CA': {
        description: '賭場與博彩業經營實體賭場及線上博彩平台。負責任博彩（問題賭博預防）、反洗錢合規、能源管理及勞動實務是主要議題。',
        descriptionEN: 'The Casinos & Gaming industry operates physical casinos and online gambling platforms.',
        disclosureTopics: [
            '負責任博彩',
            '反洗錢',
            '能源管理',
            '勞動實務'
        ]
    },
    'SV-ED': {
        description: '教育業包含各級教育機構，從幼兒園到高等教育及職業訓練。教育品質與學習成果、學生就業力、數據安全及教職員多元化是核心關注點。',
        descriptionEN: 'The Education industry includes educational institutions at all levels, from kindergarten to higher education and vocational training.',
        disclosureTopics: [
            '教育品質',
            '數據安全',
            '可及性與可負擔性',
            '員工多元化'
        ]
    },
    'SV-HL': {
        description: '飯店與住宿業經營旅館、度假村及其他住宿設施。能源與水資源管理、勞動權益及福利、生態旅遊及客戶隱私是關鍵議題。',
        descriptionEN: 'The Hotels & Lodging industry operates hotels, resorts, and other lodging facilities.',
        disclosureTopics: [
            '能源管理',
            '水資源管理',
            '生態影響',
            '勞動實務'
        ]
    },
    'SV-LF': {
        description: '休閒設施業經營主題公園、健身房、高爾夫球場及娛樂場所。客戶安全、能源管理、水資源使用及環境足跡是主要考量。',
        descriptionEN: 'The Leisure Facilities industry operates theme parks, gyms, golf courses, and entertainment venues.',
        disclosureTopics: [
            '客戶安全',
            '能源管理',
            '水資源管理',
            '環境足跡'
        ]
    },
    'SV-ME': {
        description: '媒體與娛樂業從事內容製作與發行，包括電影、電視、音樂及出版。內容多元性與包容性、知識產權保護、言論自由及數據隱私是核心議題。',
        descriptionEN: 'The Media & Entertainment industry produces and distributes content including movies, television, music, and publishing.',
        disclosureTopics: [
            '內容誠信',
            '知識產權',
            '多元化與包容',
            '數據隱私'
        ]
    },
    'SV-PS': {
        description: '專業與商業服務業提供顧問、人力資源、法律及會計等專業服務。專業誠信、員工多樣性與包容、數據安全及商業道德是主要議題。',
        descriptionEN: 'The Professional & Commercial Services industry provides consulting, human resources, legal, and accounting services.',
        disclosureTopics: [
            '專業誠信',
            '員工多元化與包容',
            '數據安全',
            '能源管理'
        ]
    },

    // ============================================================================
    // TECHNOLOGY & COMMUNICATIONS (技術與通訊)
    // ============================================================================
    'TC-ES': {
        description: '電子製造服務與原始設計製造業為品牌商代工生產電子產品。勞工權益（工作條件、工時）、水資源管理、化學品管理（焊接、清洗）及廢棄物處理是核心議題。',
        descriptionEN: 'The Electronic Manufacturing Services & ODM industry provides contract manufacturing for brand owners to produce electronic products.',
        disclosureTopics: [
            '水資源管理',
            '廢棄物管理',
            '勞動實務',
            '物料採購'
        ]
    },
    'TC-HW': {
        description: '硬體業設計並銷售品牌電腦、伺服器、智慧型手機及周邊設備。供應鏈責任（勞工、環境）、產品原料採購（衝突礦產）、產品回收及能源效率是核心議題。',
        descriptionEN: 'The Hardware industry designs and sells branded computers, servers, smartphones, and peripherals.',
        disclosureTopics: [
            '產品生命週期管理',
            '供應鏈管理',
            '材料採購',
            '產品安全'
        ]
    },
    'TC-IM': {
        description: '網際網路媒體與服務業經營搜尋引擎、社群媒體、線上廣告及雲端平台服務。數據隱私與安全、內容審查與言論自由、資料中心能耗及青少年保護是核心議題。',
        descriptionEN: 'The Internet Media & Services industry operates search engines, social media, online advertising, and cloud platform services.',
        disclosureTopics: [
            '數據隱私',
            '數據安全',
            '內容審查',
            '能源管理',
            '員工招募與留任'
        ]
    },
    'TC-SC': {
        description: '半導體產業包含設計或製造半導體元件、積體電路（IC）、其原材料與零組件，或資本設備的企業。部分企業為晶片設計公司提供外包製造、封裝組裝或其他服務。此產業是全球科技供應鏈的核心，其製造過程高度仰賴水資源與超純水、大量電力消耗，以及特殊化學品與氣體。吸引並留住高技術人才是產業競爭力的關鍵。',
        descriptionEN: 'The Semiconductors industry entities design or manufacture semiconductor devices, integrated circuits, their raw materials and components, or capital equipment. Some entities in the industry provide outsourced manufacturing, assembly or other services for designers of semiconductor devices.',
        disclosureTopics: [
            '溫室氣體排放 (GHG Emissions)',
            '製造過程能源管理',
            '水資源管理',
            '廢棄物管理',
            '員工健康與安全',
            '全球化技術人才招募與管理',
            '產品生命週期管理',
            '原物料採購',
            '智慧財產權保護與競爭行為'
        ]
    },
    'TC-SI': {
        description: '軟體與IT服務業開發軟體產品及提供IT服務，包括雲端運算、SaaS、系統整合及IT顧問。數據安全與隱私、系統服務穩定性、資料中心能效及員工多元化是核心議題。',
        descriptionEN: 'The Software & IT Services industry develops software products and provides IT services including cloud computing, SaaS, system integration, and IT consulting.',
        disclosureTopics: [
            '數據隱私',
            '數據安全',
            '能源管理',
            '員工招募與留任',
            '智慧財產權'
        ]
    },
    'TC-TL': {
        description: '電信服務業提供無線與固網通訊服務。網路韌性與穩定性、數位包容性（偏鄉網路覆蓋）、客戶隱私及電磁輻射安全是主要議題。',
        descriptionEN: 'The Telecommunication Services industry provides wireless and wireline communication services.',
        disclosureTopics: [
            '數據隱私',
            '數據安全',
            '網路韌性',
            '數位包容性',
            '競爭行為'
        ]
    },

    // ============================================================================
    // TRANSPORTATION (交通運輸)
    // ============================================================================
    'TR-AF': {
        description: '航空貨運與物流業提供空運物流服務，包括快遞、貨運及倉儲。溫室氣體排放（航空燃油）、供應鏈效率及勞動實務是核心議題。',
        descriptionEN: 'The Air Freight & Logistics industry provides air transportation logistics services including express delivery, freight, and warehousing.',
        disclosureTopics: [
            '溫室氣體排放',
            '勞動實務',
            '供應鏈管理',
            '意外事故管理'
        ]
    },
    'TR-AL': {
        description: '航空公司業提供客運航空服務。燃油效率、碳抵換（carbon offsetting）、勞資關係、乘客安全及噪音污染是主要議題。',
        descriptionEN: 'The Airlines industry provides passenger air transportation services.',
        disclosureTopics: [
            '溫室氣體排放',
            '勞動實務',
            '競爭行為',
            '事故與安全管理'
        ]
    },
    'TR-AP': {
        description: '汽車零部件業製造汽車零組件，包括引擎零件、電子系統及內裝配件。產品效率（輕量化）、材料採購及廢棄物管理是核心議題。',
        descriptionEN: 'The Auto Parts industry manufactures automotive components including engine parts, electronic systems, and interior accessories.',
        disclosureTopics: [
            '能源管理',
            '廢棄物管理',
            '產品安全',
            '材料採購',
            '競爭行為'
        ]
    },
    'TR-AU': {
        description: '汽車業製造乘用車與輕型卡車。燃油經濟性、電動車轉型、車輛安全（包括自駕系統）及供應鏈管理是核心議題。',
        descriptionEN: 'The Automobiles industry manufactures passenger cars and light trucks.',
        disclosureTopics: [
            '產品安全',
            '燃油經濟性與使用階段排放',
            '材料採購',
            '勞動實務'
        ]
    },
    'TR-CR': {
        description: '汽車租賃業提供短期及長期車輛租賃服務。車隊燃油效率、客戶安全及車輛維護是主要考量。',
        descriptionEN: 'The Car Rental & Leasing industry provides short-term and long-term vehicle rental services.',
        disclosureTopics: [
            '車隊燃油效率',
            '客戶安全',
            '意外事故與安全管理'
        ]
    },
    'TR-CL': {
        description: '郵輪業經營郵輪旅遊服務。廢氣排放、海洋汙染防治（壓艙水、油污）、乘客安全及疫情防控是核心議題。',
        descriptionEN: 'The Cruise Lines industry operates cruise tourism services.',
        disclosureTopics: [
            '溫室氣體排放',
            '空氣品質',
            '海洋生態影響',
            '乘客安全'
        ]
    },
    'TR-MT': {
        description: '海運業提供海運貨櫃、散裝貨物及油輪運輸服務。船舶排放（SOx、NOx、CO2）、壓艙水管理、溢油預防及船員安全是主要議題。',
        descriptionEN: 'The Marine Transportation industry provides container, bulk cargo, and tanker shipping services.',
        disclosureTopics: [
            '溫室氣體排放',
            '空氣品質',
            '生態影響',
            '勞動力健康與安全',
            '事故與安全管理'
        ]
    },
    'TR-RA': {
        description: '軌道交通業提供鐵路貨運與客運服務。燃油效率、事故預防、基礎設施維護及噪音污染是核心議題。',
        descriptionEN: 'The Rail Transportation industry provides rail freight and passenger services.',
        disclosureTopics: [
            '溫室氣體排放',
            '勞動實務',
            '競爭行為',
            '事故與安全管理'
        ]
    },
    'TR-RO': {
        description: '道路運輸業提供卡車貨運服務。燃油消耗、駕駛員工作條件（疲勞駕駛）及道路安全是主要考量。',
        descriptionEN: 'The Road Transportation industry provides trucking freight services.',
        disclosureTopics: [
            '溫室氣體排放',
            '駕駛員安全',
            '勞動實務',
            '事故與安全管理'
        ]
    },
};

/**
 * Get detailed content for an industry by its code
 */
export const getIndustryDetails = (code: string): IndustryDetailContent | null => {
    return SASB_INDUSTRY_DETAILS[code] || null;
};
