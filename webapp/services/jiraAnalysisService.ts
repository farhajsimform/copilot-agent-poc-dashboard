/**
 * Jira Ticket Analysis Service
 * 
 * This service provides AI-powered analysis of Jira tickets to generate:
 * - Acceptance Criteria
 * - Functional Scenarios
 * - Edge Cases
 * - Testing Scenarios
 * - Negative Test Cases
 * - Security Concerns
 * - Accessibility Considerations
 * - Data Validation Scenarios
 * 
 * Note: This is a demonstration service that generates structured analysis
 * based on the ticket content. In a production environment, this would
 * integrate with an AI/LLM service like OpenAI, Azure OpenAI, or Claude.
 */

import {
  JiraTicketInput,
  JiraAnalysisResult,
  AcceptanceCriteria,
  EdgeCase,
  TestingScenario,
  SecurityConcern,
  AccessibilityConsideration,
  DataValidationScenario,
  FunctionalScenario,
  AnalysisRequest,
} from '../types/jiraAnalysis';

/**
 * Generates a unique ID for each analysis item
 */
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * Extracts key features and requirements from the ticket content
 */
const extractFeatures = (content: string): string[] => {
  const features: string[] = [];
  
  // Extract bullet points
  const bulletMatches = content.match(/[-•*]\s*(.+)/g);
  if (bulletMatches) {
    features.push(...bulletMatches.map(m => m.replace(/^[-•*]\s*/, '').trim()));
  }
  
  // Extract numbered items
  const numberedMatches = content.match(/\d+[.)]\s*(.+)/g);
  if (numberedMatches) {
    features.push(...numberedMatches.map(m => m.replace(/^\d+[.)]\s*/, '').trim()));
  }
  
  // Extract sentences that mention "should", "must", "shall", "need to"
  const requirementKeywords = /(?:should|must|shall|need to|required to|has to|have to)\s+(.+?)[.!?\n]/gi;
  let match;
  while ((match = requirementKeywords.exec(content)) !== null) {
    features.push(match[0].trim());
  }
  
  return [...new Set(features)];
};

/**
 * Identifies potential data fields mentioned in the ticket
 */
const extractDataFields = (content: string): string[] => {
  const fields: string[] = [];
  
  // Common field patterns
  const fieldPatterns = [
    /(?:field|input|textbox|dropdown|select|checkbox|radio)[\s:]+["']?(\w+)["']?/gi,
    /(?:enter|input|type|fill|select)[\s]+(?:the|a|an)?[\s]*(\w+)/gi,
    /(\w+)[\s]+(?:field|input|textbox|dropdown|select)/gi,
  ];
  
  fieldPatterns.forEach(pattern => {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      fields.push(match[1]);
    }
  });
  
  // Common field names
  const commonFields = ['email', 'password', 'username', 'name', 'phone', 'address', 'date', 'amount', 'quantity', 'price'];
  commonFields.forEach(field => {
    if (content.toLowerCase().includes(field)) {
      fields.push(field);
    }
  });
  
  return [...new Set(fields)];
};

/**
 * Generates acceptance criteria based on the ticket content
 */
const generateAcceptanceCriteria = (content: string, features: string[]): AcceptanceCriteria[] => {
  const criteria: AcceptanceCriteria[] = [];
  
  // Generate criteria from extracted features
  features.slice(0, 5).forEach((feature, index) => {
    criteria.push({
      id: generateId(),
      description: `Given a user has appropriate permissions, when they ${feature.toLowerCase().replace(/^(user|system|the)\s*/i, '')}, then the system should complete the action successfully`,
      priority: index === 0 ? 'must-have' : index < 3 ? 'should-have' : 'nice-to-have',
      category: 'functional',
    });
  });
  
  // Add standard acceptance criteria
  criteria.push(
    {
      id: generateId(),
      description: 'The feature should be accessible via keyboard navigation',
      priority: 'should-have',
      category: 'non-functional',
    },
    {
      id: generateId(),
      description: 'Error messages should be clear, actionable, and displayed prominently',
      priority: 'must-have',
      category: 'functional',
    },
    {
      id: generateId(),
      description: 'The feature should maintain consistent UI/UX with the existing application',
      priority: 'should-have',
      category: 'non-functional',
    },
    {
      id: generateId(),
      description: 'Performance should not degrade with typical data volumes',
      priority: 'must-have',
      category: 'non-functional',
    }
  );
  
  return criteria;
};

/**
 * Generates edge cases based on the ticket content
 */
const generateEdgeCases = (content: string, fields: string[]): EdgeCase[] => {
  const edgeCases: EdgeCase[] = [];
  
  // Generic edge cases
  edgeCases.push(
    {
      id: generateId(),
      scenario: 'User submits form with empty required fields',
      expectedBehavior: 'System should display validation errors for all empty required fields',
      riskLevel: 'medium',
      category: 'input-validation',
    },
    {
      id: generateId(),
      scenario: 'User enters maximum allowed characters in text fields',
      expectedBehavior: 'System should either accept the input or show character limit warning',
      riskLevel: 'low',
      category: 'boundary',
    },
    {
      id: generateId(),
      scenario: 'Network connection drops during data submission',
      expectedBehavior: 'System should handle gracefully with retry option or saved draft',
      riskLevel: 'high',
      category: 'error-handling',
    },
    {
      id: generateId(),
      scenario: 'Multiple users access the same resource simultaneously',
      expectedBehavior: 'System should handle concurrent access with proper locking or versioning',
      riskLevel: 'high',
      category: 'concurrency',
    },
    {
      id: generateId(),
      scenario: 'User performs rapid repeated clicks on submit button',
      expectedBehavior: 'System should prevent duplicate submissions',
      riskLevel: 'medium',
      category: 'concurrency',
    }
  );
  
  // Add field-specific edge cases
  if (fields.includes('email')) {
    edgeCases.push({
      id: generateId(),
      scenario: 'User enters email with special characters or unusual format',
      expectedBehavior: 'System should validate according to RFC 5322 standard',
      riskLevel: 'medium',
      category: 'input-validation',
    });
  }
  
  if (fields.includes('password')) {
    edgeCases.push({
      id: generateId(),
      scenario: 'User enters password with only spaces or special characters',
      expectedBehavior: 'System should enforce password complexity requirements',
      riskLevel: 'high',
      category: 'security',
    });
  }
  
  if (fields.includes('date')) {
    edgeCases.push({
      id: generateId(),
      scenario: 'User enters date in different timezone',
      expectedBehavior: 'System should handle timezone conversion consistently',
      riskLevel: 'medium',
      category: 'boundary',
    });
  }
  
  // Add performance edge case
  edgeCases.push({
    id: generateId(),
    scenario: 'System handles large data set with pagination',
    expectedBehavior: 'System should load efficiently with appropriate page size limits',
    riskLevel: 'medium',
    category: 'performance',
  });
  
  return edgeCases;
};

/**
 * Generates functional scenarios in BDD format
 */
const generateFunctionalScenarios = (content: string, features: string[]): FunctionalScenario[] => {
  const scenarios: FunctionalScenario[] = [];
  
  // Generate scenarios from features
  features.slice(0, 4).forEach((feature, index) => {
    scenarios.push({
      id: generateId(),
      feature: `Feature ${index + 1}`,
      scenario: feature,
      givenContext: 'User is logged in and has appropriate permissions',
      whenAction: `User performs action: ${feature.toLowerCase().substring(0, 100)}`,
      thenOutcome: 'The system should process the request and display appropriate feedback',
      additionalNotes: 'Consider both success and failure paths',
    });
  });
  
  // Add standard scenarios
  scenarios.push(
    {
      id: generateId(),
      feature: 'Authentication',
      scenario: 'User session expires during operation',
      givenContext: 'User is logged in with an active session',
      whenAction: 'Session expires while user is performing an action',
      thenOutcome: 'System should prompt for re-authentication without losing data',
    },
    {
      id: generateId(),
      feature: 'Error Handling',
      scenario: 'System encounters unexpected error',
      givenContext: 'User is performing a standard operation',
      whenAction: 'An unexpected system error occurs',
      thenOutcome: 'System should display user-friendly error message and log details for debugging',
    }
  );
  
  return scenarios;
};

/**
 * Generates testing scenarios including positive and negative tests
 */
const generateTestingScenarios = (content: string, features: string[], fields: string[]): TestingScenario[] => {
  const scenarios: TestingScenario[] = [];
  
  // Positive test scenarios
  scenarios.push(
    {
      id: generateId(),
      name: 'Happy Path - Complete Flow',
      description: 'Verify the complete feature works with valid inputs',
      type: 'positive',
      preconditions: ['User is authenticated', 'Required data exists in the system'],
      steps: [
        'Navigate to the feature',
        'Enter all required valid data',
        'Submit the form/action',
        'Verify success message',
        'Verify data is saved correctly',
      ],
      expectedResult: 'Feature completes successfully with appropriate confirmation',
      priority: 'critical',
    },
    {
      id: generateId(),
      name: 'Verify UI Elements',
      description: 'Verify all UI elements are present and functional',
      type: 'smoke',
      preconditions: ['User is authenticated'],
      steps: [
        'Navigate to the feature',
        'Verify all expected elements are visible',
        'Verify elements are properly labeled',
        'Verify tooltips/help text if applicable',
      ],
      expectedResult: 'All UI elements are present and properly configured',
      priority: 'high',
    }
  );
  
  // Add field-specific scenarios
  fields.forEach(field => {
    scenarios.push({
      id: generateId(),
      name: `Validate ${field} Field`,
      description: `Verify ${field} field validation and behavior`,
      type: 'positive',
      preconditions: ['User is on the form'],
      steps: [
        `Enter valid ${field} value`,
        'Move to next field or submit',
        'Verify no validation errors appear',
      ],
      expectedResult: `${field} field accepts valid input without errors`,
      priority: 'medium',
    });
  });
  
  // Integration scenarios
  scenarios.push({
    id: generateId(),
    name: 'Integration with Backend',
    description: 'Verify data is properly sent to and received from backend',
    type: 'integration',
    preconditions: ['Backend service is available', 'User is authenticated'],
    steps: [
      'Perform the action that triggers backend call',
      'Monitor network requests',
      'Verify request payload format',
      'Verify response handling',
    ],
    expectedResult: 'Data is correctly transmitted and processed',
    priority: 'high',
  });
  
  return scenarios;
};

/**
 * Generates negative test cases
 */
const generateNegativeTestCases = (fields: string[]): TestingScenario[] => {
  const testCases: TestingScenario[] = [];
  
  // Generic negative tests
  testCases.push(
    {
      id: generateId(),
      name: 'Submit with Empty Required Fields',
      description: 'Verify validation when required fields are empty',
      type: 'negative',
      preconditions: ['User is on the form'],
      steps: [
        'Leave all required fields empty',
        'Attempt to submit the form',
      ],
      expectedResult: 'Validation errors are displayed for all required fields',
      priority: 'critical',
    },
    {
      id: generateId(),
      name: 'Invalid Data Format',
      description: 'Verify validation for incorrectly formatted data',
      type: 'negative',
      preconditions: ['User is on the form'],
      steps: [
        'Enter data in incorrect format (e.g., text in numeric field)',
        'Attempt to submit',
      ],
      expectedResult: 'Format validation error is displayed',
      priority: 'high',
    },
    {
      id: generateId(),
      name: 'Unauthorized Access',
      description: 'Verify access control for unauthorized users',
      type: 'negative',
      preconditions: ['User is logged out or lacks permissions'],
      steps: [
        'Attempt to access the feature directly via URL',
        'Attempt to perform the action',
      ],
      expectedResult: 'Access is denied with appropriate message',
      priority: 'critical',
    },
    {
      id: generateId(),
      name: 'SQL Injection Attempt',
      description: 'Verify system handles malicious input',
      type: 'negative',
      preconditions: ['User is on the form'],
      steps: [
        'Enter SQL injection payload in text fields',
        'Attempt to submit',
      ],
      expectedResult: 'Input is sanitized and no SQL injection occurs',
      priority: 'critical',
    },
    {
      id: generateId(),
      name: 'XSS Attack Attempt',
      description: 'Verify system handles script injection',
      type: 'negative',
      preconditions: ['User is on the form'],
      steps: [
        'Enter script tags in text fields',
        'Submit and view the data',
      ],
      expectedResult: 'Scripts are escaped and not executed',
      priority: 'critical',
    }
  );
  
  return testCases;
};

/**
 * Generates security concerns based on content analysis
 */
const generateSecurityConcerns = (content: string, fields: string[]): SecurityConcern[] => {
  const concerns: SecurityConcern[] = [];
  
  // Standard security concerns
  concerns.push(
    {
      id: generateId(),
      title: 'Input Validation',
      description: 'All user inputs must be validated on both client and server side',
      category: 'data-validation',
      severity: 'high',
      mitigation: 'Implement comprehensive input validation, sanitization, and encoding',
    },
    {
      id: generateId(),
      title: 'Authentication Check',
      description: 'Verify user is authenticated before allowing access to protected resources',
      category: 'authentication',
      severity: 'critical',
      mitigation: 'Implement robust authentication checks at API and page level',
    },
    {
      id: generateId(),
      title: 'Authorization Verification',
      description: 'Verify user has permission to perform the requested action',
      category: 'authorization',
      severity: 'critical',
      mitigation: 'Implement role-based or attribute-based access control',
    }
  );
  
  // Field-specific security concerns
  if (fields.includes('password')) {
    concerns.push({
      id: generateId(),
      title: 'Password Handling',
      description: 'Passwords must be securely handled, hashed, and never logged',
      category: 'encryption',
      severity: 'critical',
      mitigation: 'Use bcrypt or Argon2 for password hashing, never store plain text',
    });
  }
  
  if (fields.includes('email') || content.toLowerCase().includes('personal')) {
    concerns.push({
      id: generateId(),
      title: 'PII Protection',
      description: 'Personal Identifiable Information must be protected',
      category: 'data-exposure',
      severity: 'high',
      mitigation: 'Encrypt PII at rest and in transit, implement data masking where appropriate',
    });
  }
  
  // API security
  if (content.toLowerCase().includes('api') || content.toLowerCase().includes('endpoint')) {
    concerns.push({
      id: generateId(),
      title: 'API Security',
      description: 'API endpoints must be protected against common attacks',
      category: 'other',
      severity: 'high',
      mitigation: 'Implement rate limiting, CORS policies, and API authentication',
    });
  }
  
  concerns.push({
    id: generateId(),
    title: 'CSRF Protection',
    description: 'State-changing requests must be protected against CSRF attacks',
    category: 'csrf',
    severity: 'high',
    mitigation: 'Implement CSRF tokens for all state-changing requests',
  });
  
  return concerns;
};

/**
 * Generates accessibility considerations
 */
const generateAccessibilityConsiderations = (content: string): AccessibilityConsideration[] => {
  const considerations: AccessibilityConsideration[] = [];
  
  considerations.push(
    {
      id: generateId(),
      guideline: 'WCAG 2.1 - 1.1.1 Non-text Content',
      wcagLevel: 'A',
      description: 'All images and icons must have appropriate alt text',
      implementation: 'Add descriptive alt attributes to all img elements and aria-labels to icon buttons',
    },
    {
      id: generateId(),
      guideline: 'WCAG 2.1 - 2.1.1 Keyboard',
      wcagLevel: 'A',
      description: 'All functionality must be accessible via keyboard',
      implementation: 'Ensure all interactive elements can be reached and activated using Tab and Enter keys',
    },
    {
      id: generateId(),
      guideline: 'WCAG 2.1 - 2.4.7 Focus Visible',
      wcagLevel: 'AA',
      description: 'Keyboard focus indicator must be visible',
      implementation: 'Maintain or enhance default focus styles, ensure high contrast focus indicators',
    },
    {
      id: generateId(),
      guideline: 'WCAG 2.1 - 1.4.3 Contrast (Minimum)',
      wcagLevel: 'AA',
      description: 'Text must have sufficient color contrast',
      implementation: 'Ensure 4.5:1 contrast ratio for normal text, 3:1 for large text',
    },
    {
      id: generateId(),
      guideline: 'WCAG 2.1 - 4.1.2 Name, Role, Value',
      wcagLevel: 'A',
      description: 'Form elements must have accessible names and roles',
      implementation: 'Use proper labels, ARIA attributes, and semantic HTML',
    },
    {
      id: generateId(),
      guideline: 'WCAG 2.1 - 1.3.1 Info and Relationships',
      wcagLevel: 'A',
      description: 'Information structure must be programmatically determined',
      implementation: 'Use proper heading hierarchy, lists, and landmarks',
    }
  );
  
  return considerations;
};

/**
 * Generates data validation scenarios
 */
const generateDataValidationScenarios = (fields: string[]): DataValidationScenario[] => {
  const scenarios: DataValidationScenario[] = [];
  
  // Generate scenarios for common field types
  const fieldValidations: Record<string, Partial<DataValidationScenario>> = {
    email: {
      validationType: 'format',
      validInput: 'user@example.com',
      invalidInputs: ['invalid', '@example.com', 'user@', 'user @example.com', 'user@example'],
      errorMessage: 'Please enter a valid email address',
    },
    password: {
      validationType: 'format',
      validInput: 'SecurePass123!',
      invalidInputs: ['short', '12345678', 'nouppercaseornumber', 'NO SPECIAL CHAR123'],
      errorMessage: 'Password must contain uppercase, lowercase, number, and special character',
    },
    phone: {
      validationType: 'format',
      validInput: '+1-555-123-4567',
      invalidInputs: ['abc', '123', '555-abc-1234', '1234567890123456'],
      errorMessage: 'Please enter a valid phone number',
    },
    date: {
      validationType: 'format',
      validInput: '2024-01-15',
      invalidInputs: ['32/01/2024', '2024-13-01', 'not a date', '01-32-2024'],
      errorMessage: 'Please enter a valid date',
    },
    amount: {
      validationType: 'range',
      validInput: '100.00',
      invalidInputs: ['-100', 'abc', '1000000000', ''],
      errorMessage: 'Please enter a valid amount',
    },
    username: {
      validationType: 'format',
      validInput: 'john_doe123',
      invalidInputs: ['a', 'user name with spaces', '!@#$%^', 'very_long_username_that_exceeds_limit'],
      errorMessage: 'Username must be 3-20 characters, alphanumeric with underscores',
    },
  };
  
  fields.forEach(field => {
    const validation = fieldValidations[field.toLowerCase()];
    if (validation) {
      scenarios.push({
        id: generateId(),
        field,
        validationType: validation.validationType || 'format',
        validInput: validation.validInput || '',
        invalidInputs: validation.invalidInputs || [],
        errorMessage: validation.errorMessage || `Invalid ${field}`,
      });
    } else {
      // Generic validation for unknown fields
      scenarios.push({
        id: generateId(),
        field,
        validationType: 'required',
        validInput: 'Valid value',
        invalidInputs: ['', '   '],
        errorMessage: `${field} is required`,
      });
    }
  });
  
  return scenarios;
};

/**
 * Generates developer checklist
 */
const generateDeveloperChecklist = (fields: string[]): string[] => {
  const checklist = [
    '☐ Unit tests written and passing',
    '☐ Integration tests covering main flows',
    '☐ Error handling implemented for all failure scenarios',
    '☐ Loading states implemented for async operations',
    '☐ Form validation implemented (client and server side)',
    '☐ Accessibility attributes added (aria-labels, roles)',
    '☐ Keyboard navigation tested',
    '☐ Screen reader compatibility verified',
    '☐ Responsive design tested on mobile and desktop',
    '☐ Browser compatibility verified (Chrome, Firefox, Safari, Edge)',
    '☐ API error responses handled gracefully',
    '☐ Security headers configured',
    '☐ Input sanitization implemented',
    '☐ Console errors/warnings cleared',
    '☐ Code reviewed by peer',
    '☐ Documentation updated if needed',
  ];
  
  if (fields.includes('password')) {
    checklist.push('☐ Password field masking implemented');
    checklist.push('☐ Password strength indicator added');
  }
  
  if (fields.some(f => ['email', 'phone', 'address'].includes(f.toLowerCase()))) {
    checklist.push('☐ PII handling follows data protection guidelines');
  }
  
  return checklist;
};

/**
 * Generates QA handoff checklist
 */
const generateQAHandoffChecklist = (): string[] => {
  return [
    '☐ All acceptance criteria reviewed and met',
    '☐ Happy path tested and working',
    '☐ Error scenarios tested',
    '☐ Edge cases identified and documented',
    '☐ Test data/accounts prepared for QA',
    '☐ Known issues documented',
    '☐ Test environment deployed and accessible',
    '☐ API documentation updated',
    '☐ Feature flags configured (if applicable)',
    '☐ Database migrations completed',
    '☐ Third-party service integrations verified',
    '☐ Performance baseline established',
  ];
};

/**
 * Calculates estimated testing effort
 */
const calculateTestingEffort = (
  scenarios: TestingScenario[],
  edgeCases: EdgeCase[],
  securityConcerns: SecurityConcern[]
): JiraAnalysisResult['estimatedTestingEffort'] => {
  const breakdown = [
    { category: 'Functional Testing', effort: `${Math.max(2, Math.ceil(scenarios.length * 0.5))} hours` },
    { category: 'Edge Case Testing', effort: `${Math.max(1, Math.ceil(edgeCases.length * 0.25))} hours` },
    { category: 'Security Testing', effort: `${Math.max(1, Math.ceil(securityConcerns.length * 0.5))} hours` },
    { category: 'Accessibility Testing', effort: '1-2 hours' },
    { category: 'Cross-browser Testing', effort: '2 hours' },
    { category: 'Regression Testing', effort: '1-2 hours' },
  ];
  
  const totalHours = breakdown.reduce((sum, item) => {
    const match = item.effort.match(/(\d+)/);
    return sum + (match ? parseInt(match[1]) : 2);
  }, 0);
  
  return {
    unit: 'hours',
    value: totalHours,
    breakdown,
  };
};

/**
 * Main analysis function that processes Jira ticket content
 */
export const analyzeJiraTicket = async (
  request: AnalysisRequest
): Promise<JiraAnalysisResult> => {
  // Simulate AI processing time
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const { content, options = {} } = request;
  const {
    includeSecurityAnalysis = true,
    includeAccessibilityAnalysis = true,
    detailLevel = 'comprehensive',
  } = options;
  
  // Extract features and fields from content
  const features = extractFeatures(content);
  const fields = extractDataFields(content);
  
  // Generate all analysis components
  const acceptanceCriteria = generateAcceptanceCriteria(content, features);
  const functionalScenarios = generateFunctionalScenarios(content, features);
  const edgeCases = generateEdgeCases(content, fields);
  const testingScenarios = generateTestingScenarios(content, features, fields);
  const negativeTestCases = generateNegativeTestCases(fields);
  const securityConcerns = includeSecurityAnalysis ? generateSecurityConcerns(content, fields) : [];
  const accessibilityConsiderations = includeAccessibilityAnalysis ? generateAccessibilityConsiderations(content) : [];
  const dataValidationScenarios = generateDataValidationScenarios(fields);
  const developerChecklist = generateDeveloperChecklist(fields);
  const qaHandoffChecklist = generateQAHandoffChecklist();
  const estimatedTestingEffort = calculateTestingEffort(testingScenarios, edgeCases, securityConcerns);
  
  // Generate summary
  const ticketSummary = `Analysis of ${features.length} features identified. Found ${fields.length} data fields requiring validation. Generated ${acceptanceCriteria.length} acceptance criteria, ${edgeCases.length} edge cases, and ${testingScenarios.length + negativeTestCases.length} test scenarios.`;
  
  return {
    ticketSummary,
    acceptanceCriteria,
    functionalScenarios,
    edgeCases,
    testingScenarios,
    negativeTestCases,
    securityConcerns,
    accessibilityConsiderations,
    dataValidationScenarios,
    developerChecklist,
    qaHandoffChecklist,
    estimatedTestingEffort,
    generatedAt: new Date(),
    version: '1.0.0',
  };
};

/**
 * Formats the analysis result as Markdown for easy copy/paste
 */
export const formatAnalysisAsMarkdown = (result: JiraAnalysisResult): string => {
  let markdown = `# Jira Ticket Analysis\n\n`;
  markdown += `> ${result.ticketSummary}\n\n`;
  markdown += `*Generated at: ${result.generatedAt.toISOString()}*\n\n`;
  
  // Acceptance Criteria
  markdown += `## 📋 Acceptance Criteria\n\n`;
  result.acceptanceCriteria.forEach((ac, i) => {
    markdown += `${i + 1}. **[${ac.priority.toUpperCase()}]** ${ac.description}\n`;
    markdown += `   - Category: ${ac.category}\n\n`;
  });
  
  // Functional Scenarios
  markdown += `## 🎯 Functional Scenarios (BDD Format)\n\n`;
  result.functionalScenarios.forEach((fs, i) => {
    markdown += `### Scenario ${i + 1}: ${fs.scenario}\n\n`;
    markdown += `**Given** ${fs.givenContext}\n`;
    markdown += `**When** ${fs.whenAction}\n`;
    markdown += `**Then** ${fs.thenOutcome}\n`;
    if (fs.additionalNotes) {
      markdown += `\n*Note: ${fs.additionalNotes}*\n`;
    }
    markdown += '\n';
  });
  
  // Edge Cases
  markdown += `## ⚠️ Edge Cases\n\n`;
  markdown += `| Scenario | Expected Behavior | Risk Level | Category |\n`;
  markdown += `|----------|-------------------|------------|----------|\n`;
  result.edgeCases.forEach(ec => {
    markdown += `| ${ec.scenario} | ${ec.expectedBehavior} | ${ec.riskLevel} | ${ec.category} |\n`;
  });
  markdown += '\n';
  
  // Testing Scenarios
  markdown += `## 🧪 Testing Scenarios\n\n`;
  result.testingScenarios.forEach((ts, i) => {
    markdown += `### Test ${i + 1}: ${ts.name}\n\n`;
    markdown += `**Type:** ${ts.type} | **Priority:** ${ts.priority}\n\n`;
    markdown += `${ts.description}\n\n`;
    markdown += `**Preconditions:**\n`;
    ts.preconditions.forEach(p => markdown += `- ${p}\n`);
    markdown += `\n**Steps:**\n`;
    ts.steps.forEach((s, j) => markdown += `${j + 1}. ${s}\n`);
    markdown += `\n**Expected Result:** ${ts.expectedResult}\n\n---\n\n`;
  });
  
  // Negative Test Cases
  markdown += `## ❌ Negative Test Cases\n\n`;
  result.negativeTestCases.forEach((tc, i) => {
    markdown += `### Negative Test ${i + 1}: ${tc.name}\n\n`;
    markdown += `**Priority:** ${tc.priority}\n\n`;
    markdown += `${tc.description}\n\n`;
    markdown += `**Steps:**\n`;
    tc.steps.forEach((s, j) => markdown += `${j + 1}. ${s}\n`);
    markdown += `\n**Expected Result:** ${tc.expectedResult}\n\n`;
  });
  
  // Security Concerns
  if (result.securityConcerns.length > 0) {
    markdown += `## 🔒 Security Concerns\n\n`;
    result.securityConcerns.forEach((sc, i) => {
      markdown += `### ${i + 1}. ${sc.title}\n\n`;
      markdown += `**Severity:** ${sc.severity} | **Category:** ${sc.category}\n\n`;
      markdown += `${sc.description}\n\n`;
      markdown += `**Mitigation:** ${sc.mitigation}\n\n`;
    });
  }
  
  // Accessibility
  if (result.accessibilityConsiderations.length > 0) {
    markdown += `## ♿ Accessibility Considerations\n\n`;
    markdown += `| Guideline | Level | Description | Implementation |\n`;
    markdown += `|-----------|-------|-------------|----------------|\n`;
    result.accessibilityConsiderations.forEach(ac => {
      markdown += `| ${ac.guideline} | ${ac.wcagLevel} | ${ac.description} | ${ac.implementation} |\n`;
    });
    markdown += '\n';
  }
  
  // Data Validation
  if (result.dataValidationScenarios.length > 0) {
    markdown += `## ✅ Data Validation Scenarios\n\n`;
    result.dataValidationScenarios.forEach((dv, i) => {
      markdown += `### ${dv.field}\n\n`;
      markdown += `- **Type:** ${dv.validationType}\n`;
      markdown += `- **Valid Input:** \`${dv.validInput}\`\n`;
      markdown += `- **Invalid Inputs:** ${dv.invalidInputs.map(i => `\`${i}\``).join(', ')}\n`;
      markdown += `- **Error Message:** "${dv.errorMessage}"\n\n`;
    });
  }
  
  // Developer Checklist
  markdown += `## 👨‍💻 Developer Checklist\n\n`;
  result.developerChecklist.forEach(item => markdown += `- ${item}\n`);
  markdown += '\n';
  
  // QA Handoff Checklist
  markdown += `## 📤 QA Handoff Checklist\n\n`;
  result.qaHandoffChecklist.forEach(item => markdown += `- ${item}\n`);
  markdown += '\n';
  
  // Estimated Effort
  markdown += `## ⏱️ Estimated Testing Effort\n\n`;
  markdown += `**Total:** ${result.estimatedTestingEffort.value} ${result.estimatedTestingEffort.unit}\n\n`;
  markdown += `| Category | Effort |\n`;
  markdown += `|----------|--------|\n`;
  result.estimatedTestingEffort.breakdown.forEach(b => {
    markdown += `| ${b.category} | ${b.effort} |\n`;
  });
  
  return markdown;
};

/**
 * Formats the analysis result as JSON for API responses
 */
export const formatAnalysisAsJSON = (result: JiraAnalysisResult): string => {
  return JSON.stringify(result, null, 2);
};
