/**
 * Type definitions for Jira Ticket Analysis
 * 
 * These types define the structure of the AI-generated analysis output
 * for Jira tickets, including acceptance criteria, edge cases, and testing scenarios.
 */

export interface AcceptanceCriteria {
  id: string;
  description: string;
  priority: 'must-have' | 'should-have' | 'nice-to-have';
  category: 'functional' | 'non-functional' | 'technical';
}

export interface EdgeCase {
  id: string;
  scenario: string;
  expectedBehavior: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  category: 'input-validation' | 'boundary' | 'error-handling' | 'concurrency' | 'performance' | 'security';
}

export interface TestingScenario {
  id: string;
  name: string;
  description: string;
  type: 'positive' | 'negative' | 'exploratory' | 'regression' | 'smoke' | 'integration';
  preconditions: string[];
  steps: string[];
  expectedResult: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface SecurityConcern {
  id: string;
  title: string;
  description: string;
  category: 'authentication' | 'authorization' | 'data-exposure' | 'injection' | 'xss' | 'csrf' | 'data-validation' | 'encryption' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  mitigation: string;
}

export interface AccessibilityConsideration {
  id: string;
  guideline: string;
  wcagLevel: 'A' | 'AA' | 'AAA';
  description: string;
  implementation: string;
}

export interface DataValidationScenario {
  id: string;
  field: string;
  validationType: 'required' | 'format' | 'range' | 'length' | 'type' | 'business-rule';
  validInput: string;
  invalidInputs: string[];
  errorMessage: string;
}

export interface FunctionalScenario {
  id: string;
  feature: string;
  scenario: string;
  givenContext: string;
  whenAction: string;
  thenOutcome: string;
  additionalNotes?: string;
}

export interface JiraTicketInput {
  title?: string;
  description: string;
  acceptanceCriteriaText?: string;
  attachments?: string[];
  ticketType?: 'story' | 'bug' | 'task' | 'epic' | 'feature';
  priority?: 'low' | 'medium' | 'high' | 'critical';
  labels?: string[];
}

export interface JiraAnalysisResult {
  ticketSummary: string;
  acceptanceCriteria: AcceptanceCriteria[];
  functionalScenarios: FunctionalScenario[];
  edgeCases: EdgeCase[];
  testingScenarios: TestingScenario[];
  negativeTestCases: TestingScenario[];
  securityConcerns: SecurityConcern[];
  accessibilityConsiderations: AccessibilityConsideration[];
  dataValidationScenarios: DataValidationScenario[];
  developerChecklist: string[];
  qaHandoffChecklist: string[];
  estimatedTestingEffort: {
    unit: string;
    value: number;
    breakdown: {
      category: string;
      effort: string;
    }[];
  };
  generatedAt: Date;
  version: string;
}

export interface AnalysisRequest {
  content: string;
  contentType: 'text' | 'json' | 'markdown';
  options?: {
    includeSecurityAnalysis?: boolean;
    includeAccessibilityAnalysis?: boolean;
    detailLevel?: 'basic' | 'detailed' | 'comprehensive';
    focusAreas?: string[];
  };
}

export interface AnalysisState {
  isAnalyzing: boolean;
  result: JiraAnalysisResult | null;
  error: string | null;
  history: JiraAnalysisResult[];
}
