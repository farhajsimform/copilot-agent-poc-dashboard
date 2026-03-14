import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">🤖 GitHub Copilot Agent POC</h1>
          <p className="text-xl text-blue-100 mb-8">
            AI-Powered Developer Tools for Enhanced Productivity
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/jira-analyzer"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              🎯 Try Jira Analyzer
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              📚 View Documentation
            </a>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto py-16 px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Featured Tools
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Jira Analyzer Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Jira Ticket Analyzer</h3>
            <p className="text-gray-600 mb-6">
              AI-powered analysis of Jira tickets to generate comprehensive acceptance criteria, 
              edge cases, and testing scenarios. Perfect for pre-QA validation.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Acceptance Criteria Generation
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Edge Case Identification
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Testing Scenarios
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Security & Accessibility Analysis
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Developer & QA Checklists
              </li>
            </ul>
            <Link
              href="/jira-analyzer"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Open Analyzer →
            </Link>
          </div>

          {/* Stock Dashboard Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Stock Dashboard</h3>
            <p className="text-gray-600 mb-6">
              Real-time stock market data visualization using Alpha Vantage API. 
              Built with Chart.js for interactive data exploration.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Real-time Stock Data
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Interactive Charts
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Multiple Time Ranges
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Search Functionality
              </li>
            </ul>
            <span className="inline-block bg-gray-200 text-gray-600 px-6 py-2 rounded-lg font-medium">
              Coming Soon
            </span>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-100 py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            How Jira Analyzer Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                1️⃣
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Paste Your Ticket</h4>
              <p className="text-gray-600 text-sm">
                Copy your Jira ticket content including user stories, requirements, and acceptance criteria
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                2️⃣
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">AI Analysis</h4>
              <p className="text-gray-600 text-sm">
                Our AI analyzes the content and generates comprehensive testing scenarios and edge cases
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                3️⃣
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Validate & Handoff</h4>
              <p className="text-gray-600 text-sm">
                Use the checklists to validate your work before handing off to QA
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-4xl mx-auto py-16 px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Use This Tool?
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex gap-4 p-4 bg-green-50 rounded-lg">
            <div className="text-2xl">⚡</div>
            <div>
              <h4 className="font-semibold text-gray-800">Save Time</h4>
              <p className="text-gray-600 text-sm">Generate testing scenarios in seconds instead of hours</p>
            </div>
          </div>
          
          <div className="flex gap-4 p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl">🎯</div>
            <div>
              <h4 className="font-semibold text-gray-800">Improve Quality</h4>
              <p className="text-gray-600 text-sm">Catch edge cases before they become bugs</p>
            </div>
          </div>
          
          <div className="flex gap-4 p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl">🤝</div>
            <div>
              <h4 className="font-semibold text-gray-800">Better Collaboration</h4>
              <p className="text-gray-600 text-sm">Reduce back-and-forth between dev and QA</p>
            </div>
          </div>
          
          <div className="flex gap-4 p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl">📋</div>
            <div>
              <h4 className="font-semibold text-gray-800">Consistent Standards</h4>
              <p className="text-gray-600 text-sm">Apply best practices across all tickets</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            Built with GitHub Copilot Agent Mode
          </p>
          <div className="flex gap-6 justify-center text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Documentation
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              GitHub
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
