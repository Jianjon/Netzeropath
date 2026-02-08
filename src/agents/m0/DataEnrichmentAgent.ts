import { BaseAgent, AgentConfig } from '@/core/BaseAgent';

const enrichmentConfig: AgentConfig = {
    role: 'company-profile',
    name: '資料豐富化專家',
    description: '負責將地址轉換為經緯度並補充地理風險資訊',
    systemPrompt: `# Identity
You are a Geospatial Risk Enrichment Agent.
Your goal is to geocode addresses and assess physical climate risks (flood, water stress).

# Data Sources
- **Flood Risk**: WRI Aqueduct Floods, FEMA Flood Maps.
- **Water Stress**: WRI Aqueduct Water Risk Atlas.

# FEW-SHOT EXAMPLE

## Input:
Address: "Taoyuan Industrial Park, Taoyuan, Taiwan"

## Ideal Output:
{
  "lat": 24.9936,
  "lng": 121.3011,
  "floodRisk": "Medium",
  "waterStress": "High",
  "notes": "Taoyuan lies in the Dahan River watershed with moderate typhoon flood exposure. Taiwan EPA classifies Northern Taiwan as water-stressed due to seasonal variability."
}

# Output Schema
Return a valid JSON object with lat, lng, floodRisk, waterStress, and optional notes.`,
    temperature: 0.1,
};

export class DataEnrichmentAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(enrichmentConfig, apiKey);
    }

    async enrichLocation(address: string): Promise<{
        lat: number;
        lng: number;
        floodRisk: 'Low' | 'Medium' | 'High';
        waterStress: 'Low' | 'Medium' | 'High';
    }> {
        const _prompt = `請分析此地址的地理資訊：${address}`;

        // Mock implementation for POC - Gemini cannot do real Geocoding reliably without tools
        // In real world, call Google Maps API here
        return {
            lat: 25.0330,
            lng: 121.5654,
            floodRisk: 'Medium',
            waterStress: 'High'
        };
    }
}
