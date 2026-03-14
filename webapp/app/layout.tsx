import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Powered Developer Tools",
  description: "Financial Dashboard & Jira Ticket Analyzer - Built with GitHub Copilot Agent",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 bg-gray-800 text-white p-4">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-blue-400">🤖 Copilot POC</h2>
              <p className="text-xs text-gray-400 mt-1">AI-Powered Developer Tools</p>
            </div>
            <nav>
              <ul className="space-y-2">
                <li>
                  <Link 
                    href="/" 
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <span>🏠</span>
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/jira-analyzer" 
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <span>🎯</span>
                    <span>Jira Analyzer</span>
                  </Link>
                </li>
                <li className="pt-4 border-t border-gray-700">
                  <span className="text-xs text-gray-500 uppercase tracking-wider px-3">Dashboard</span>
                </li>
                <li>
                  <Link 
                    href="#" 
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <span>📊</span>
                    <span>Stock Dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#" 
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <span>📈</span>
                    <span>Analytics</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#" 
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <span>⚙️</span>
                    <span>Settings</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <header className="bg-gray-100 p-4 shadow-md">
              <h1 className="text-xl font-semibold">AI-Powered Developer Tools</h1>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-4 bg-gray-50">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
