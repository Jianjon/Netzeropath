# NetZeroPath UI Standards & Design System

This document establishes the **strict** design rules for the NetZeroPath platform. All new development must adhere to these standards to ensure a cohesive user experience.

## 1. Core Design System

### A. Color Palette
We use a semantic color system based on Tailwind CSS variables used in `index.css`.

| Variable | Tailwind Class | Hex Code | Use Case |
| :--- | :--- | :--- | :--- |
| **Primary** | `text-primary-500` / `bg-green-500` | `#22c55e` | Success states, primary actions, completion indicators. |
| **Accent** | `text-blue-600` / `bg-blue-600` | `#3b82f6` | Active states, links, AI interactions, focus rings. |
| **Background** | `bg-slate-900` / `bg-slate-50` | `#0f172a` | App background (Dark mode sidebar, Light mode content). |
| **Surface** | `bg-white` / `bg-slate-800` | `#ffffff` | Card backgrounds, inputs, sticky headers. |
| **Text Main** | `text-slate-900` | `#0f172a` | Primary headings and body text. |
| **Text Muted** | `text-slate-500` | `#64748b` | Secondary text, descriptions, placeholders. |
| **Error** | `text-red-500` | `#ef4444` | Validation errors, critical alerts. |

### B. Typography
- **Font Family**: `Inter`, system-ui, sans-serif.
- **Headings**: `font-bold` (600/700).
    - H1: `text-3xl` (Page Titles)
    - H2: `text-xl` (Section Headers)
    - H3: `text-lg` (Card Titles)
- **Body**: `text-sm` (Default UI text), `text-base` (Long form content).

### C. Icons
- **Library**: `lucide-react`
- **Size**: Standard icon size is `w-5 h-5` (20px). Small icons `w-4 h-4` (16px).
- **Style**: Stroke width `2px`.

---

## 2. Module Layout & Navigation Flow

Every module (M0-M4) must follow this exact layout structure.

### A. Breadcrumb / Progress Bar (`WizardProgressBar`)
**Location**: Sticky header at the top of the content area (`top-16`).

**Visual States**:
1.  **Completed Step**:
    -   **Icon**: Checkmark (`<Check />`)
    -   **Color**: Green (`bg-green-500 text-white`)
    -   **Connector Line**: Green (`bg-green-500`)
2.  **Current Step**:
    -   **Icon**: Step Number
    -   **Color**: Blue (`bg-blue-600 text-white`)
    -   **Connector Line**: Gray (`bg-slate-200`)
3.  **Future Step**:
    -   **Icon**: Step Number
    -   **Color**: Gray (`bg-slate-200 text-slate-500`)

### B. Standard Page Flow
1.  **Header**: Module Title & Current Step Breadcrumb.
2.  **Description**: Brief instruction for the current step under the header.
3.  **Content Area**:
    -   **Forms**: `SmartTextInput`, `SmartTextArea`
    -   **AI Analysis**: Placeholders for Agent output.
    -   **Tables**: Data entry grids.
4.  **Action Footer**: Sticky bottom bar (managed by `WizardNavigation`).

### C. Navigation Bar (`WizardNavigation`)
**Location**: Fixed at bottom of screen or end of form.

**Buttons**:
-   **Left**: `< ChevronLeft` "上一步" (Ghost/Outline style)
-   **Center**: "儲存草稿" (Secondary/Outline, optional)
-   **Right**: "下一步" `ChevronRight >` (Primary Solid Blue/Green)

---

## 3. UI Component Specifications

### A. Buttons (`<Button />`)
-   **Primary (Next/Submit)**: `bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2`
-   **Secondary (Cancel/Back)**: `border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg px-4 py-2`
-   **Ghost (Icon only/Tertiary)**: `text-slate-500 hover:text-slate-700`

### B. AI Input Fields (`<SmartTextArea />`)
Used for all text inputs where AI assistance is available.

**Features**:
-   **Sparkle Icon**: `<Sparkles className="text-blue-600" />` inside the input (top-right) indicates AI-enabled.
-   **Ghost Text**: Light gray text overlay showing the AI suggestion.
-   **Interaction**: User presses `Tab` to accept the suggestion.
-   **Focus State**: Blue border ring (`ring-2 ring-blue-500/20`).

### C. Option Cards (Selection)
Used for multiple-choice selections (e.g., Industry selection).

-   **Container**: `border rounded-xl p-4 cursor-pointer transition-all`
-   **Selected State**: `border-blue-500 bg-blue-50/50 ring-1 ring-blue-500`
-   **Unselected State**: `border-slate-200 hover:border-blue-300 hover:bg-slate-50`
-   **Icon**: Top-left of card, colored when selected.

### D. "I Don't Know" Pattern
For complex questions where the user might lack data.
-   **UI Element**: Small link/button to the right of the label.
-   **Style**: `text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1`
-   **Icon**: `<HelpCircle className="w-3 h-3" />`
-   **Action**: Opens modal or AI assistant chat for help.

---

## 4. AI Integration Patterns

### A. Inline Suggestions
-   **Behavior**: Non-intrusive. Appears as ghost text in fields.
-   **Trigger**: Automatic based on previous context or explicitly via "Generate" button.

### B. Agent Status
-   **Thinking**: "Thinking..." with spinner or pulse animation.
-   **Success**: Green notification or text filling.
-   **Error**: Red inline text describing the failure.

### C. Side Assistant (`AIAssistantSidebar`)
-   **Role**: Global chat, deep dive analysis, and cross-module help.
-   **Connection**: Can read current module context (via `useModule`) but does not disrupt the main form flow.

---

## 5. Sidebar Rules
-   **No Percentages**: Progress is shown only via visual indicator (e.g., filled ring) or removed entirely for cleaner look.
-   **Module Names**: Must include ID (e.g., "M1").
-   **Icons**: Consistent set from `lucide-react` (Building, Factory, FileText, Cloud, Leaf, Calculator).
