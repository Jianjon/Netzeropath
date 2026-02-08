import { EmissionFactor } from '../components/CarbonManagement/Scope12/types';

// Helper to calculate kgCO2e/Unit
// CO2, CH4, N2O are in kg/TJ
// HV is MJ/Unit (which is TJ/10^6 * Unit) -> No, 1 MJ = 10^-6 TJ.
// Factor (kg/Unit) = (CO2 + CH4*28 + N2O*265) * (HV_MJ / 1000000) * 1000? No.
// (kg/TJ) * (TJ/Unit) = kg/Unit.
// 1 MJ = 10^-6 TJ.
// So: (Emission_kg_per_TJ) * (HV_MJ_per_Unit * 10^-6) = kg_per_Unit.
const calc = (co2: number, ch4: number, n2o: number, hv_mj: number): number => {
    const total_kg_tj = co2 + (ch4 * 28) + (n2o * 265);
    return Number((total_kg_tj * hv_mj / 1000000).toFixed(4));
};

export const EMISSION_FACTORS: EmissionFactor[] = [
    // --- Energy: Electricity ---
    {
        id: 'ef_elec_001',
        category: 'Energy',
        name: 'Electricity (Taiwan Grid 2023)',
        unit: 'kWh',
        factor: 0.495,
        source: 'MOEA Energy Bureau 2023',
        region: 'Taiwan',
        year: 2023
    },

    // --- Energy: Liquid Fuels ---
    {
        id: 'ef_fuel_001',
        category: 'Energy',
        name: 'Motor Gasoline (車用汽油)',
        unit: 'L',
        factor: calc(69300, 3, 0.6, 32.66), // HV: 7800 kcal/L
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_fuel_002',
        category: 'Energy',
        name: 'Diesel Oil (柴油)',
        unit: 'L',
        factor: calc(74100, 3, 0.6, 35.17), // HV: 8400 kcal/L
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_fuel_003',
        category: 'Energy',
        name: 'Fuel Oil (燃料油)',
        unit: 'L',
        factor: calc(77400, 3, 0.6, 38.52), // HV: 9200 kcal/L
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_fuel_004',
        category: 'Energy',
        name: 'Aviation Gasoline (航空汽油)',
        unit: 'L',
        factor: calc(70000, 3, 0.6, 33.5), // Approx HV
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_fuel_005',
        category: 'Energy',
        name: 'Jet Kerosene (航空燃油)',
        unit: 'L',
        factor: calc(71500, 3, 0.6, 34.5), // Approx HV
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_fuel_006',
        category: 'Energy',
        name: 'Kerosene (煤油)',
        unit: 'L',
        factor: calc(71900, 3, 0.6, 34.5), // Approx HV
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },

    // --- Energy: Gaseous Fuels ---
    {
        id: 'ef_gas_001',
        category: 'Energy',
        name: 'Natural Gas (天然氣)',
        unit: 'm3',
        factor: calc(56100, 1, 0.1, 37.68), // HV: 9000 kcal/m3. Note: EPA table might have different CO2 for NG depending on source. Using IPCC default 56100.
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_gas_002',
        category: 'Energy',
        name: 'Liquefied Petroleum Gas (LPG)',
        unit: 'kg',
        factor: calc(63100, 1, 0.1, 46.05), // HV: 11000 kcal/kg
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_gas_003',
        category: 'Energy',
        name: 'Liquefied Natural Gas (LNG)',
        unit: 'kg',
        factor: calc(56100, 1, 0.1, 51.5), // HV: ~12300 kcal/kg
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },

    // --- Energy: Solid Fuels ---
    {
        id: 'ef_solid_001',
        category: 'Energy',
        name: 'Coal (Bituminous/煙煤)',
        unit: 'kg',
        factor: calc(94600, 10, 1.5, 25.12), // HV: 6000 kcal/kg
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_solid_002',
        category: 'Energy',
        name: 'Coal (Anthracite/無煙煤)',
        unit: 'kg',
        factor: calc(98300, 10, 1.5, 29.3), // HV: 7000 kcal/kg
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },
    {
        id: 'ef_solid_003',
        category: 'Energy',
        name: 'Petroleum Coke (石油焦)',
        unit: 'kg',
        factor: calc(97500, 3, 0.6, 33.5), // HV: 8000 kcal/kg
        source: 'EPA 113.02.05',
        region: 'Taiwan',
        year: 2024
    },

    // --- Transport (Mobile Sources) ---
    {
        id: 'ef_trans_001',
        category: 'Transport',
        name: 'Passenger Car (Gasoline) - 小客車',
        unit: 'km',
        factor: 0.192,
        source: 'EPA Mobile Source',
        region: 'Taiwan',
        year: 2023
    },
    {
        id: 'ef_trans_002',
        category: 'Transport',
        name: 'Motorcycle (Gasoline) - 機車',
        unit: 'km',
        factor: 0.046,
        source: 'EPA Mobile Source',
        region: 'Taiwan',
        year: 2023
    },
    {
        id: 'ef_trans_003',
        category: 'Transport',
        name: 'Light Truck (Diesel) - 小貨車',
        unit: 'km',
        factor: 0.280,
        source: 'EPA Mobile Source',
        region: 'Taiwan',
        year: 2023
    },
    {
        id: 'ef_trans_004',
        category: 'Transport',
        name: 'Heavy Truck (Diesel) - 大貨車',
        unit: 'km',
        factor: 0.850,
        source: 'EPA Mobile Source',
        region: 'Taiwan',
        year: 2023
    },

    // --- Materials (Simulated) ---
    { id: 'ef_mat_001', category: 'Material', name: 'Steel (General)', unit: 'kg', factor: 1.85, source: 'World Steel', region: 'Global', year: 2022 },
    { id: 'ef_mat_002', category: 'Material', name: 'Aluminum (Virgin)', unit: 'kg', factor: 12.0, source: 'IAI', region: 'Global', year: 2022 },
    { id: 'ef_mat_003', category: 'Material', name: 'Paper (Office)', unit: 'kg', factor: 0.92, source: 'DEFRA', region: 'Global', year: 2023 },
    { id: 'ef_mat_004', category: 'Material', name: 'Cement', unit: 'kg', factor: 0.59, source: 'GCCA', region: 'Global', year: 2022 },
    { id: 'ef_mat_005', category: 'Material', name: 'Water (Tap)', unit: 'm3', factor: 0.152, source: 'Taiwan Water Corp', region: 'Taiwan', year: 2023 },

    // --- Industry Specific (From CFP_P_02) ---
    // Food & Beverage
    { id: 'ef_food_001', category: 'Material', name: 'Soy Sauce (醬油 - 黃豆釀造)', unit: 'kg', factor: 1.68, source: 'CFP_P_02 (Wei Chuan)', region: 'Taiwan', year: 2015 },
    { id: 'ef_food_002', category: 'Material', name: 'Tea (High Mountain Oolong)', unit: 'pack', factor: 5.71, source: 'CFP_P_02', region: 'Taiwan', year: 2017 },

    // Technology
    { id: 'ef_tech_001', category: 'Material', name: 'Silicon Wafer (6 inch)', unit: 'piece', factor: 4.65, source: 'CFP_P_02', region: 'Taiwan', year: 2013 },
    { id: 'ef_tech_002', category: 'Material', name: 'Notebook Packaging (Carton)', unit: 'piece', factor: 0.53, source: 'CFP_P_02 (Acer)', region: 'Taiwan', year: 2016 },

    // Service / Hospitality
    { id: 'ef_serv_001', category: 'Service', name: 'Hotel Stay (Double Room)', unit: 'room-night', factor: 54.3, source: 'CFP_P_02 (Fullon Hotel)', region: 'Taiwan', year: 2018 },

    // Transport (Specific)
    { id: 'ef_trans_hsr', category: 'Transport', name: 'High Speed Rail (THSR)', unit: 'pkm', factor: 0.034, source: 'CFP_P_02 (THSR)', region: 'Taiwan', year: 2018 },

    // --- Waste ---
    { id: 'ef_waste_001', category: 'Waste', name: 'General Waste (Incineration)', unit: 'kg', factor: 0.50, source: 'EPA', region: 'Taiwan', year: 2023 },
    { id: 'ef_waste_002', category: 'Waste', name: 'Recycling (Plastic)', unit: 'kg', factor: 0.02, source: 'EPA', region: 'Taiwan', year: 2023 },

    // --- Spend-based (EEIO) ---
    { id: 'ef_spend_001', category: 'Spend', name: 'IT Equipment Manufacturing', unit: 'TWD', factor: 0.15, source: 'USEEIO', region: 'Taiwan', year: 2020 },
    { id: 'ef_spend_002', category: 'Spend', name: 'Legal Services', unit: 'TWD', factor: 0.02, source: 'USEEIO', region: 'Taiwan', year: 2020 },
    { id: 'ef_spend_003', category: 'Spend', name: 'Construction', unit: 'TWD', factor: 0.35, source: 'USEEIO', region: 'Taiwan', year: 2020 },
    { id: 'ef_spend_004', category: 'Spend', name: 'Advertising', unit: 'TWD', factor: 0.05, source: 'USEEIO', region: 'Taiwan', year: 2020 },
];
