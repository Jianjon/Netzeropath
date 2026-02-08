# Visualization Integration Plan

## 1. Current State Review
- **Agent**: `DiagramGenerationAgent` exists in `src/agents/common/`. It can generate:
  - `mermaid` (Org charts, Process flows, Gantt)
  - `recharts` (Bar/Line charts for scenarios)
  - `custom-matrix` (Risk Heatmaps)
- **Frontend libraries**:
  - `recharts`: Installed and used in SASB Benchmarking.
  - `mermaid`: NOT installed as a dependency yet (need to add `mermaid` or `react-mermaid2`).
- **Gaps**:
  - No generalized `MermaidRenderer` component.
  - No unified `ChartRenderer` to handle dynamic agent output.
  - Agents are not currently triggering visualization automatically in most flows.

## 2. Architecture & Data Flow

### A. The Visualization Pipeline
1.  **Trigger**: User requests a chart OR Agent decides a visual is needed (e.g., "Draw an org chart").
2.  **Generation**: `DiagramGenerationAgent` processes the context -> outputs specific JSON structure.
3.  **Rendering**: UI observes the output type (`mermaid` vs `recharts`) and mounts the correct renderer.

### B. Required Components
1.  **`MermaidDiagram.tsx`**: A React component to render Mermaid strings.
2.  **`DynamicChart.tsx`**: A wrapper around Recharts to render Bar/Line/Pie charts from JSON data.
3.  **`RiskHeatmap.tsx`**: A specialized SVG/Grid component for 3x3 or 5x5 risk matrices.

## 3. Implementation Steps

### Step 1: Install Dependencies
- `npm install mermaid`

### Step 2: Create Renderer Components
- `src/components/visual/MermaidDiagram.tsx`
- `src/components/visual/DynamicChart.tsx`
- `src/components/visual/RiskMatrix.tsx`

### Step 3: Visual Opportunities by Module
| Module | Use Case | Diagram Type |
| :--- | :--- | :--- |
| **M0 (Profile)** | Org Structure, Value Chain | `mermaid` (Graph/Mindmap) |
| **M1 (SASB)** | Materiality Matrix | `custom-matrix` (Scatter/Heatmap) |
| **M2 (S1)** | Governance Structure, Risk Process | `mermaid` (Flowchart) |
| **M3 (TCFD)** | Climate Risk Heatmap | `custom-matrix` (5x5 Grid) |
| **M3 (TCFD)** | Scenario Analysis (Financial Impact) | `recharts` (Bar/Line) |
| **M4 (S2)** | GHG Emissions Breakdown | `recharts` (Pie/Bar) |

### Step 4: Integrate with AI Assistant
- Update `AIAssistantContext` or `GeminiService` to detect when `DiagramGenerationAgent` is needed.
- Allow the "Assistant Sidebar" to render these widgets inline.

## 4. User Review
- Confirm if this "Agent -> structured Code -> React Component" flow matches expectations.
