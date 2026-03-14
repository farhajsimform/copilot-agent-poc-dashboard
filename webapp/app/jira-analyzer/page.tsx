'use client';

import React, { useState, useCallback } from 'react';
import {
  analyzeJiraTicket,
  formatAnalysisAsMarkdown,
} from '../../services/jiraAnalysisService';
import { JiraAnalysisResult, AnalysisRequest } from '../../types/jiraAnalysis';

type TabType = 'acceptance' | 'functional' | 'edgeCases' | 'testing' | 'negative' | 'security' | 'accessibility' | 'validation' | 'checklists';

const JiraAnalyzerPage = () => {
  const [ticketContent, setTicketContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<JiraAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('acceptance');
  const [includeSecurityAnalysis, setIncludeSecurityAnalysis] = useState(true);
  const [includeAccessibilityAnalysis, setIncludeAccessibilityAnalysis] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleAnalyze = useCallback(async () => {
    if (!ticketContent.trim()) {
      setError('Please enter Jira ticket content to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const request: AnalysisRequest = {
        content: ticketContent,
        contentType: 'text',
        options: {
          includeSecurityAnalysis,
          includeAccessibilityAnalysis,
          detailLevel: 'comprehensive',
        },
      };

      const analysisResult = await analyzeJiraTicket(request);
      setResult(analysisResult);
    } catch (err) {
      setError('Failed to analyze ticket. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  }, [ticketContent, includeSecurityAnalysis, includeAccessibilityAnalysis]);

  const handleCopyMarkdown = useCallback(async () => {
    if (!result) return;

    try {
      const markdown = formatAnalysisAsMarkdown(result);
      await navigator.clipboard.writeText(markdown);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [result]);

  const handleClear = useCallback(() => {
    setTicketContent('');
    setResult(null);
    setError(null);
  }, []);

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'acceptance', label: 'Acceptance Criteria', icon: '📋' },
    { id: 'functional', label: 'Functional Scenarios', icon: '🎯' },
    { id: 'edgeCases', label: 'Edge Cases', icon: '⚠️' },
    { id: 'testing', label: 'Test Scenarios', icon: '🧪' },
    { id: 'negative', label: 'Negative Tests', icon: '❌' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'accessibility', label: 'Accessibility', icon: '♿' },
    { id: 'validation', label: 'Data Validation', icon: '✅' },
    { id: 'checklists', label: 'Checklists', icon: '📝' },
  ];

  const sampleTicket = `User Story: Implement User Registration

As a new user, I want to register for an account so that I can access the platform's features.

Description:
- User should be able to enter their email address
- User should create a secure password
- User should confirm their password
- System should validate email format
- System should check password strength requirements
- User should receive a confirmation email after registration
- Registration form should include terms and conditions checkbox

Requirements:
1. Email must be unique in the system
2. Password must be at least 8 characters
3. Password must contain uppercase, lowercase, number, and special character
4. Form should prevent duplicate submissions
5. User should see loading indicator during submission

Acceptance Criteria:
- Given I am on the registration page
- When I fill in valid details and submit
- Then I should see a success message and receive confirmation email`;

  const renderAcceptanceCriteria = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Acceptance Criteria</h3>
      {result?.acceptanceCriteria.map((ac, index) => (
        <div key={ac.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-start gap-3">
            <span className="text-lg font-bold text-gray-400">{index + 1}</span>
            <div className="flex-1">
              <p className="text-gray-800">{ac.description}</p>
              <div className="flex gap-2 mt-2">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  ac.priority === 'must-have' ? 'bg-red-100 text-red-700' :
                  ac.priority === 'should-have' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {ac.priority}
                </span>
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                  {ac.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderFunctionalScenarios = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Functional Scenarios (BDD Format)</h3>
      {result?.functionalScenarios.map((fs, index) => (
        <div key={fs.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-3">Scenario {index + 1}: {fs.scenario}</h4>
          <div className="space-y-2 font-mono text-sm">
            <p><span className="text-purple-600 font-bold">Given</span> {fs.givenContext}</p>
            <p><span className="text-blue-600 font-bold">When</span> {fs.whenAction}</p>
            <p><span className="text-green-600 font-bold">Then</span> {fs.thenOutcome}</p>
          </div>
          {fs.additionalNotes && (
            <p className="mt-2 text-sm text-gray-500 italic">Note: {fs.additionalNotes}</p>
          )}
        </div>
      ))}
    </div>
  );

  const renderEdgeCases = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Edge Cases</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scenario</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expected Behavior</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {result?.edgeCases.map((ec) => (
              <tr key={ec.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 text-sm text-gray-900">{ec.scenario}</td>
                <td className="px-4 py-4 text-sm text-gray-600">{ec.expectedBehavior}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    ec.riskLevel === 'critical' ? 'bg-red-100 text-red-700' :
                    ec.riskLevel === 'high' ? 'bg-orange-100 text-orange-700' :
                    ec.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {ec.riskLevel}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">{ec.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTestingScenarios = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Testing Scenarios</h3>
      {result?.testingScenarios.map((ts, index) => (
        <div key={ts.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-800">Test {index + 1}: {ts.name}</h4>
            <div className="flex gap-2">
              <span className={`px-2 py-1 text-xs rounded-full ${
                ts.type === 'positive' ? 'bg-green-100 text-green-700' :
                ts.type === 'negative' ? 'bg-red-100 text-red-700' :
                ts.type === 'integration' ? 'bg-purple-100 text-purple-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {ts.type}
              </span>
              <span className={`px-2 py-1 text-xs rounded-full ${
                ts.priority === 'critical' ? 'bg-red-100 text-red-700' :
                ts.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                ts.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {ts.priority}
              </span>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-3">{ts.description}</p>
          <div className="mb-3">
            <h5 className="text-sm font-medium text-gray-700 mb-1">Preconditions:</h5>
            <ul className="list-disc list-inside text-sm text-gray-600">
              {ts.preconditions.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
          <div className="mb-3">
            <h5 className="text-sm font-medium text-gray-700 mb-1">Steps:</h5>
            <ol className="list-decimal list-inside text-sm text-gray-600">
              {ts.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <h5 className="text-sm font-medium text-green-700 mb-1">Expected Result:</h5>
            <p className="text-sm text-green-600">{ts.expectedResult}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderNegativeTests = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Negative Test Cases</h3>
      {result?.negativeTestCases.map((tc) => (
        <div key={tc.id} className="bg-white p-4 rounded-lg shadow border border-red-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-800">❌ {tc.name}</h4>
            <span className={`px-2 py-1 text-xs rounded-full ${
              tc.priority === 'critical' ? 'bg-red-100 text-red-700' :
              tc.priority === 'high' ? 'bg-orange-100 text-orange-700' :
              'bg-yellow-100 text-yellow-700'
            }`}>
              {tc.priority}
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-3">{tc.description}</p>
          <div className="mb-3">
            <h5 className="text-sm font-medium text-gray-700 mb-1">Steps:</h5>
            <ol className="list-decimal list-inside text-sm text-gray-600">
              {tc.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
          <div className="p-3 bg-red-50 rounded-lg">
            <h5 className="text-sm font-medium text-red-700 mb-1">Expected Result:</h5>
            <p className="text-sm text-red-600">{tc.expectedResult}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSecurityConcerns = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Security Concerns</h3>
      {result?.securityConcerns.length === 0 ? (
        <p className="text-gray-500">Security analysis was not included in this report.</p>
      ) : (
        result?.securityConcerns.map((sc) => (
          <div key={sc.id} className="bg-white p-4 rounded-lg shadow border border-yellow-200">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-800">🔒 {sc.title}</h4>
              <span className={`px-2 py-1 text-xs rounded-full ${
                sc.severity === 'critical' ? 'bg-red-100 text-red-700' :
                sc.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                sc.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {sc.severity}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-2">Category: {sc.category}</p>
            <p className="text-gray-600 mb-3">{sc.description}</p>
            <div className="p-3 bg-blue-50 rounded-lg">
              <h5 className="text-sm font-medium text-blue-700 mb-1">Mitigation:</h5>
              <p className="text-sm text-blue-600">{sc.mitigation}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderAccessibility = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Accessibility Considerations</h3>
      {result?.accessibilityConsiderations.length === 0 ? (
        <p className="text-gray-500">Accessibility analysis was not included in this report.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">WCAG Guideline</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Implementation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {result?.accessibilityConsiderations.map((ac) => (
                <tr key={ac.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">{ac.guideline}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      ac.wcagLevel === 'A' ? 'bg-green-100 text-green-700' :
                      ac.wcagLevel === 'AA' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      Level {ac.wcagLevel}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{ac.description}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">{ac.implementation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderDataValidation = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Data Validation Scenarios</h3>
      {result?.dataValidationScenarios.length === 0 ? (
        <p className="text-gray-500">No specific data fields were identified for validation.</p>
      ) : (
        result?.dataValidationScenarios.map((dv) => (
          <div key={dv.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-2">✅ {dv.field}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Validation Type</p>
                <p className="font-medium">{dv.validationType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Valid Input Example</p>
                <code className="bg-green-50 px-2 py-1 rounded text-green-700">{dv.validInput}</code>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-500 mb-1">Invalid Inputs</p>
                <div className="flex flex-wrap gap-2">
                  {dv.invalidInputs.map((input, i) => (
                    <code key={i} className="bg-red-50 px-2 py-1 rounded text-red-700 text-sm">
                      {input || '(empty)'}
                    </code>
                  ))}
                </div>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-500">Error Message</p>
                <p className="text-red-600">&quot;{dv.errorMessage}&quot;</p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderChecklists = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">👨‍💻 Developer Checklist</h3>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <ul className="space-y-2">
            {result?.developerChecklist.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-gray-700">{item.replace('☐ ', '')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">📤 QA Handoff Checklist</h3>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <ul className="space-y-2">
            {result?.qaHandoffChecklist.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-gray-700">{item.replace('☐ ', '')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">⏱️ Estimated Testing Effort</h3>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <div className="text-2xl font-bold text-blue-600 mb-4">
            {result?.estimatedTestingEffort.value} {result?.estimatedTestingEffort.unit}
          </div>
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="text-left text-sm font-medium text-gray-500">Category</th>
                <th className="text-left text-sm font-medium text-gray-500">Effort</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {result?.estimatedTestingEffort.breakdown.map((b, i) => (
                <tr key={i}>
                  <td className="py-2 text-gray-700">{b.category}</td>
                  <td className="py-2 text-gray-600">{b.effort}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'acceptance': return renderAcceptanceCriteria();
      case 'functional': return renderFunctionalScenarios();
      case 'edgeCases': return renderEdgeCases();
      case 'testing': return renderTestingScenarios();
      case 'negative': return renderNegativeTests();
      case 'security': return renderSecurityConcerns();
      case 'accessibility': return renderAccessibility();
      case 'validation': return renderDataValidation();
      case 'checklists': return renderChecklists();
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">🎯 Jira Ticket Analyzer</h1>
          <p className="mt-2 text-gray-600">
            Generate acceptance criteria, edge cases, and testing scenarios from your Jira tickets
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">📝 Ticket Content</h2>
              <textarea
                value={ticketContent}
                onChange={(e) => setTicketContent(e.target.value)}
                placeholder="Paste your Jira ticket content here... Include user stories, requirements, acceptance criteria, and any other relevant information."
                className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                disabled={isAnalyzing}
              />
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeSecurityAnalysis}
                      onChange={(e) => setIncludeSecurityAnalysis(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Include Security Analysis</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeAccessibilityAnalysis}
                      onChange={(e) => setIncludeAccessibilityAnalysis(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Include Accessibility Analysis</span>
                  </label>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !ticketContent.trim()}
                  className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors ${
                    isAnalyzing || !ticketContent.trim()
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Analyzing...
                    </span>
                  ) : (
                    '🔍 Analyze Ticket'
                  )}
                </button>
                <button
                  onClick={handleClear}
                  className="py-3 px-6 rounded-lg font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Clear
                </button>
              </div>

              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  {error}
                </div>
              )}

              <div className="mt-4">
                <button
                  onClick={() => setTicketContent(sampleTicket)}
                  className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                >
                  📋 Load sample ticket
                </button>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">💡 How to Use</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600 text-sm">
                <li>Paste your Jira ticket content (user story, requirements, acceptance criteria)</li>
                <li>Configure analysis options (security, accessibility)</li>
                <li>Click &quot;Analyze Ticket&quot; to generate comprehensive analysis</li>
                <li>Review generated scenarios across different tabs</li>
                <li>Copy the analysis as Markdown to add to your ticket</li>
                <li>Use checklists to track your validation progress</li>
              </ol>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {result ? (
              <>
                {/* Summary Card */}
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">📊 Analysis Summary</h2>
                    <button
                      onClick={handleCopyMarkdown}
                      className={`py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                        copySuccess
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {copySuccess ? '✓ Copied!' : '📋 Copy as Markdown'}
                    </button>
                  </div>
                  <p className="text-gray-600">{result.ticketSummary}</p>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{result.acceptanceCriteria.length}</div>
                      <div className="text-xs text-gray-500">Acceptance Criteria</div>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">{result.edgeCases.length}</div>
                      <div className="text-xs text-gray-500">Edge Cases</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {result.testingScenarios.length + result.negativeTestCases.length}
                      </div>
                      <div className="text-xs text-gray-500">Test Scenarios</div>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-lg shadow">
                  <div className="border-b border-gray-200 overflow-x-auto">
                    <div className="flex whitespace-nowrap">
                      {tabs.map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                            activeTab === tab.id
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          {tab.icon} {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 max-h-[600px] overflow-y-auto">
                    {renderTabContent()}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Analysis Yet</h3>
                <p className="text-gray-500">
                  Paste your Jira ticket content and click &quot;Analyze Ticket&quot; to generate
                  comprehensive testing scenarios and acceptance criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JiraAnalyzerPage;
