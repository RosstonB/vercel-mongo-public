import { ReactNode } from "react";

export default function CachingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <nav className="flex items-center space-x-4">
            <a
              href="/caching"
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
            >
              ← Caching Overview
            </a>
            <span className="text-gray-300 dark:text-gray-600">|</span>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
              Next.js Caching Demos
            </h1>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-8">{children}</main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-4xl mx-auto px-8 py-6">
          <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
            <span>Next.js Caching Strategy Demonstrations</span>
            <a
              href="/caching"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All Strategies
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
