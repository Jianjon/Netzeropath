export interface CourseFlowItem {
  step: string;
  activity: string;
  aiTool: string;
  output: string;
  details?: CourseFlowDetail;
}

export interface CourseFlowDetail {
  explanation: string;
  method?: string[];
  aiUsage?: {
    tool: string;
    instructions: string[];
  };
  resources?: {
    title: string;
    url: string;
  }[];
}


export interface AIPrompt {
  title: string;
  prompt: string;
}

export interface Assessment {
  evaluation: string[];
  nextSteps: string;
}

export interface ESGTheory {
  coreConcept: string;
  standards: {
    name: string;
    description: string;
  }[];
  caseStudy: {
    title: string;
    content: string;
  };
}

export interface DataRequirements {
  requiredFields: {
    name: string;
    definition: string;
    unit: string;
    source: string;
    frequency: string;
  }[];
  dataSources: {
    internal: string[];
    external: {
      name: string;
      url: string;
    }[];
  };
  alternativeSolutions: string;
}

export interface AIStrategy {
  toolchain: {
    step: string;
    description: string;
  }[];
  rationale: string;
  alternatives: string;
}

export interface PresentationSection {
  title: string;
  duration: string;
  pages: string;
  details: string[];
  notes?: string[];
}

export interface PresentationContent {
  title: string;
  totalTime: string;
  totalSlides: string;
  sections: PresentationSection[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  // Legacy content for modules not yet updated
  learningContent?: string;
  aiPromptTemplate?: string;
  // New structured content for detailed lessons
  learningObjectives?: string[];
  deliverables?: string[];
  courseFlow?: CourseFlowItem[];
  aiPrompts?: AIPrompt[];
  practicalGuide?: string[];
  assessment?: Assessment;
  // New deep dive content based on user's framework
  esgTheory?: ESGTheory;
  dataRequirements?: DataRequirements;
  aiStrategy?: AIStrategy;
  qaChecklist?: string[];
  presentationContent?: PresentationContent;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  modules: Module[];
}

export type View = 'home' | 'materiality' | 'materiality_new' | 'editor' | 'regulations' | 'tcfd' | 'tcfd_agent' | 'carbon_inventory' | 'scope_1_2' | 'scope_3_ghg' | 'scope_3_iso' | 'management_procedures';

// Types for Report Editor
export interface ReportSection {
  id: string;
  title: string;
  formId?: string;
  content: string;
  children?: ReportSection[];
}

export interface SimpleFormField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'textarea' | 'select';
  options?: string[];
  placeholder?: string;
  description?: string;
  rows?: number;
}

export interface ListFormField {
  id: string;
  label: string;
  type: 'list';
  description?: string;
  itemFields: SimpleFormField[];
  buttonLabel?: string;
}

export type FormField = SimpleFormField | ListFormField;

export interface DataFormGroup {
  title: string;
  description?: string;
  fields: FormField[];
}

export interface DataForm {
  id: string;
  title: string;
  description: string;
  griReference?: string;
  groups: DataFormGroup[];
}

export type FormListItem = Record<string, string | number>;
export type FormData = Record<string, string | number | FormListItem[]>;

// New types for versioning and content health
export interface ContentHealth {
  score: number;
  suggestions: string[];
}

export interface ReportContentState {
  versions: string[];
  activeVersion: number;
}

export type ReportContents = Record<string, ReportContentState>;

// Type for Regulations Explorer
export interface RegulationMap {
  id: string;
  category: '通用準則' | '經濟' | '環境' | '社會' | '職業安全衛生';
  griStandard: string;
  description: string;
  taiwanLaw?: string;
  internationalStandard?: string;
  practicalPoints?: string;
  suggestedKPIs?: string;
  responsibleDepartments?: string;
}

// Type for Materiality Editor
export interface MaterialIssue {
  id: string;
  name: string;
  description: string;
  category: '治理面' | '環境面' | '社會面';
  gri: string;
  primaryStakeholders: string;
  secondaryStakeholders: string;
  nonGRI: string;
}

export interface StakeholderGroup {
  id: string;
  name: string;
  count: number;
}

// FIX: Exported ImpactScores type to be used in multiple components related to the Materiality Editor.
export type ImpactScores = Record<string, {
  posL?: number;
  posI?: number;
  negL?: number;
  negI?: number;
}>;

export type FinancialImpactScores = Record<string, {
  opportunity?: number; // Financial opportunity
  risk?: number;       // Financial risk
}>;