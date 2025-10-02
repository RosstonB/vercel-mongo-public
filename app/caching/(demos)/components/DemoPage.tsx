import { ReactNode } from "react";

interface DemoPageProps {
  title: string;
  description: string;
  howItWorks?: ReactNode;
  perfectFor?: string;
  technicalNote?: ReactNode;
  isUsingFallback?: boolean;
  fallbackMessage?: string;
  children: ReactNode;
}

export default function DemoPage({
  title,
  description,
  howItWorks,
  perfectFor,
  technicalNote,
  isUsingFallback = false,
  fallbackMessage,
  children,
}: DemoPageProps) {
  return (
    <div>
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {title}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          {description}
        </p>
      </header>

      {/* How It Works Section */}
      {(howItWorks || perfectFor) && (
        <div className="bg-blue-50 dark:bg-blue-900/50 rounded-lg p-6 mb-6 border border-blue-200 dark:border-blue-800">
          <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
            How it works
          </h2>
          {howItWorks && (
            <div className="text-blue-800 dark:text-blue-200 mb-3">
              {howItWorks}
            </div>
          )}
          {perfectFor && (
            <p className="text-blue-800 dark:text-blue-200">
              <span className="font-medium">Perfect for:</span> {perfectFor}
            </p>
          )}
        </div>
      )}

      {/* Technical Note */}
      {technicalNote && (
        <div className="bg-purple-50 dark:bg-purple-900/50 rounded-lg p-4 mb-6 border border-purple-200 dark:border-purple-800">
          <div className="text-purple-800 dark:text-purple-200 text-sm">
            {technicalNote}
          </div>
        </div>
      )}

      {/* Fallback Notice */}
      {isUsingFallback && (
        <div className="bg-yellow-50 dark:bg-yellow-900/50 rounded-lg p-4 mb-6 border border-yellow-200 dark:border-yellow-800">
          <div className="flex items-start space-x-2">
            <div className="flex-shrink-0">
              <svg
                className="w-5 h-5 text-yellow-600 dark:text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <span className="font-medium">Note:</span>{" "}
                {fallbackMessage ||
                  "Currently showing fallback data. The functionality will work normally when the API is available."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Demo Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Live Demo
          </h3>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// Utility components for common patterns
export function CodeSnippet({ children }: { children: ReactNode }) {
  return (
    <code className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-2 py-1 rounded text-sm font-mono">
      {children}
    </code>
  );
}

export function DataDetails({
  data,
  label = "View raw data",
}: {
  data: any;
  label?: string;
}) {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
        {label} (click to expand)
      </summary>
      <div className="mt-3 bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <pre className="text-xs text-gray-600 dark:text-gray-300 overflow-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </details>
  );
}

export function InfoBox({
  children,
  type = "info",
}: {
  children: ReactNode;
  type?: "info" | "warning" | "success";
}) {
  const styles = {
    info: "bg-blue-50 dark:bg-blue-900/50 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200",
    warning:
      "bg-yellow-50 dark:bg-yellow-900/50 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200",
    success:
      "bg-green-50 dark:bg-green-900/50 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200",
  };

  return (
    <div className={`rounded-lg p-4 border ${styles[type]} text-sm`}>
      {children}
    </div>
  );
}
