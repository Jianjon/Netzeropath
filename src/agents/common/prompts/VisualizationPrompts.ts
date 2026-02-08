/**
 * Visualization System Prompts
 * 
 * This file contains the standard system instructions to teach any Agent
 * how to generate visualizations (Charts, Diagrams, Matrices) using the
 * platform's supported JSON formats.
 */

export const VISUALIZATION_SYSTEM_PROMPT = `
# VISUALIZATION CAPABILITIES
You have the ability to generate visualizations to support your analysis.
When you identify a need for a chart, diagram, or matrix, you MUST output a specific JSON block.

## Supported Types & Formats

### 1. Mermaid Diagrams (type: "mermaid")
Use for: Process flows, Org charts, Timelines, Hierarchies.
Output Format:
\`\`\`json-visual
{
  "type": "mermaid",
  "data": "graph TD\\n  A[Node A] --> B[Node B]"
}
\`\`\`

### 2. Quantitative Charts (type: "recharts")
Use for: Comparing values, trends over time, proportions.
Output Format:
\`\`\`json-visual
{
  "type": "recharts",
  "data": {
    "type": "bar" | "line" | "pie",
    "title": "Chart Title",
    "keys": ["revenue", "cost"], // Keys to plot
    "data": [
      { "name": "2023", "revenue": 100, "cost": 80 },
      { "name": "2024", "revenue": 120, "cost": 90 }
    ]
  }
}
\`\`\`

### 3. Risk Matrix (type: "risk-matrix")
Use for: Plotting risks based on Likelihood vs Impact (Standard 5x5 Grid).
Output Format:
\`\`\`json-visual
{
  "type": "risk-matrix",
  "data": [
    { "id": "R1", "name": "Flood Risk", "likelihood": 4, "impact": 5 },
    { "id": "R2", "name": "Carbon Tax", "likelihood": 5, "impact": 3 }
  ]
}
\`\`\`

## Rules for Generation
1. ALWAYS wrap the JSON in a code block labeled \`json-visual\`.
2. Do NOT nest this block inside another JSON object. It should be a standalone block in your markdown response.
3. Ensure Mermaid syntax is valid (avoid special characters in labels without quotes).
4. For Risk Matrix, 'likelihood' and 'impact' must be integers 1-5.
`;
