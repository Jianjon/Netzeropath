# IFRS S1/S2 Multi-Agent Platform

> AI-driven sustainability disclosure platform using Google ADK Multi-Agent architecture

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0 or higher
- Google Gemini API Key

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local and add your Gemini API key
# VITE_GOOGLE_API_KEY=your_key_here

# Start development server
npm run dev
```

Open browser at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── agents/           # Agent implementations
├── core/             # Core framework (BaseAgent, Orchestrator)
├── modules/          # Feature modules
│   ├── company-profile/  # Module 0: Company Profile
│   ├── sasb/            # Module 1: SASB Topics
│   ├── s1/              # Module 2: IFRS S1
│   ├── tcfd/            # Module 3: TCFD Climate
│   ├── s2/              # Module 4: IFRS S2
│   └── ai-assistant/    # Cross-module AI Assistant
├── services/         # Storage and API services
├── types/            # TypeScript definitions
├── ui/               # UI components
└── utils/            # Utility functions
```

## 🏗️ Architecture

- **Local-First**: All sensitive data stored locally (IndexedDB)
- **Multi-Agent**: Orchestrator-driven agent collaboration
- **A2A + A2UI**: Agent-to-Agent and Agent-to-UI communication

## 📖 Modules

| Module | Description | Dependencies |
|--------|-------------|--------------|
| Company Profile | SASB industry classification | - |
| SASB | Material sustainability topics | Company Profile |
| IFRS S1 | Sustainability financial disclosure | SASB |
| TCFD | Climate risk assessment | Company Profile |
| IFRS S2 | Climate financial quantification | TCFD |

## 🛠️ Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Google Gemini AI
- Dexie (IndexedDB)

## 📄 License

MIT
