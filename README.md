# GitHub Copilot Agent: AI-Powered Developer Tools POC

This project demonstrates the use of **GitHub Copilot Agent Mode** to build AI-powered developer tools including:

- 🎯 **Jira Ticket Analyzer** - AI-powered analysis of Jira tickets to generate acceptance criteria, edge cases, and testing scenarios
- 📊 **Financial Dashboard** - Stock market data visualization using Alpha Vantage API

## Tech Stack

- ⚛️ Next.js 15 (React 19)
- 🎨 ShadCN UI + Tailwind CSS
- 📊 Chart.js for visualizations
- 🌐 Open APIs (Alpha Vantage, Finnhub)
- 🤖 Built interactively with GitHub Copilot Agent in **GitHub Codespaces**

## Features

### 🎯 Jira Ticket Analyzer

An AI-powered tool that helps developers prepare for QA handoff by generating:

- ✅ **Acceptance Criteria** - Clear, measurable criteria for feature completion
- 🎯 **Functional Scenarios** - BDD-style scenarios (Given/When/Then)
- ⚠️ **Edge Cases** - Boundary conditions and unusual scenarios
- 🧪 **Testing Scenarios** - Comprehensive test cases with steps and expected results
- ❌ **Negative Test Cases** - Validation of error handling and invalid inputs
- 🔒 **Security Concerns** - OWASP-aligned security considerations
- ♿ **Accessibility Considerations** - WCAG 2.1 compliance checks
- 📝 **Developer & QA Checklists** - Pre-handoff verification lists

**How it works:**
1. Paste your Jira ticket content (user story, requirements, acceptance criteria)
2. Click "Analyze Ticket" to generate comprehensive analysis
3. Review generated scenarios across different categories
4. Use checklists to track validation progress
5. Copy as Markdown to add to your Jira ticket

### 📊 Financial Dashboard

A stock market data dashboard with:
- Real-time stock data from Alpha Vantage API
- Interactive Chart.js visualizations
- Time range selection (1D, 1W, 1M, 1Y)
- Search functionality for stock tickers

## Running Locally

To run this project locally, follow these steps:

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd copilot-agent-poc-dashboard
   ```

2. **Install Dependencies**:
   ```bash
   cd webapp
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Access the Application**:
   Open your browser and navigate to `http://localhost:3000`.

## Running in GitHub Codespaces

To run this project in GitHub Codespaces:

1. **Open the Repository in Codespaces**:
   - Navigate to the repository on GitHub.
   - Click the "Code" button and select "Open with Codespaces".

2. **Install Dependencies**:
   Once the Codespace is ready, run:
   ```bash
   cd webapp
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Access the Application**:
   The application will automatically be available on a forwarded port. Click the link provided in the terminal or Codespaces interface.

## Project Structure

```
├── prompts/                    # Copilot Agent prompts documentation
│   ├── 01-project-setup.md
│   ├── 02-api-integration.md
│   ├── 03-ui-layout.md
│   ├── 04-data-visualization.md
│   ├── 05-interactivity.md
│   ├── 06-deployment.md
│   └── 07-jira-analyzer.md     # Jira Analyzer documentation
├── webapp/                     # Next.js application
│   ├── app/
│   │   ├── jira-analyzer/      # Jira Analyzer page
│   │   ├── page.tsx            # Home page
│   │   └── layout.tsx          # Root layout
│   ├── services/
│   │   ├── jiraAnalysisService.ts  # Jira analysis logic
│   │   └── stockService.ts         # Stock API service
│   ├── types/
│   │   └── jiraAnalysis.ts     # TypeScript interfaces
│   └── components/             # Shared components
└── vercel.json                 # Vercel deployment config
```

## AI Agent Architecture

### Can AI Perform Manual Testing?

Currently, AI agents are best suited for **generating** testing scenarios and checklists. While AI can help with:
- Test scenario creation
- Test case documentation
- Automated test script generation
- UI testing suggestions

The actual manual validation is still performed by developers and QA engineers. However, AI can significantly reduce the time spent on planning and documentation.

### Future AI Integration Options

1. **OpenAI/Azure OpenAI** - For more sophisticated analysis
2. **Claude** - For nuanced requirement understanding
3. **Local LLM** - For privacy-sensitive environments

## Best Practices for Developers

### Before QA Handoff
1. Run the analyzer on your Jira ticket
2. Review all generated edge cases
3. Test the most critical scenarios manually
4. Complete the developer checklist
5. Document any known issues
6. Ensure all acceptance criteria are met

## Contributing

This project was built entirely using GitHub Copilot Agent Mode. See the `prompts/` directory for the conversation prompts used to build each feature.

## License

MIT