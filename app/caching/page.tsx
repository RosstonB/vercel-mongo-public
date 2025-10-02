import Link from "next/link";
import cachingFeatures from "../../reference/cachingFeatures.json";
import cachingStrategiesTable from "../../reference/cachingStrategiesTable.json";

// NEXTJS home page for caching examples
export default function CachingExamplesPage() {
  return (
    <main className="p-12">
      <h1 className="text-3xl font-bold mb-6">Next.js Caching Examples</h1>
      <p>
        This is a collection of examples demonstrating different caching
        strategies in Next.js.
      </p>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6">
          Next.js Caching Features Reference
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Feature
                </th>
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Description
                </th>
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Use Cases
                </th>
              </tr>
            </thead>
            <tbody>
              {cachingFeatures.map((feature, index) => (
                <tr
                  key={feature.name}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">
                    <Link
                      href={`/caching/${feature.name}`}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                    >
                      {feature.name}
                    </Link>
                  </td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-gray-700 dark:text-gray-300">
                    {feature.description}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">
                    <ul className="list-disc list-inside space-y-1">
                      {feature.useCases.map((useCase, ucIndex) => (
                        <li
                          key={ucIndex}
                          className="text-sm text-gray-600 dark:text-gray-400"
                        >
                          {useCase}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6">
          Next.js Caching Strategies Comparison
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Strategy
                </th>
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Good Use Cases
                </th>
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Pros
                </th>
                <th className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-left font-semibold">
                  Cons
                </th>
              </tr>
            </thead>
            <tbody>
              {cachingStrategiesTable.map((strategy, index) => (
                <tr
                  key={strategy.name}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 font-medium">
                    {strategy.name}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3">
                    {strategy.goodUseCases}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-green-700 dark:text-green-400">
                    {strategy.pros}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-3 text-red-600 dark:text-red-400">
                    {strategy.cons}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 border p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
          <h1 className="text-xl font-bold mb-4">
            Decision Flowchart: How to Choose
          </h1>
          <p className="mb-2">Is data highly dynamic or user-personalized?</p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Use Dynamic Data strategy (cache:
              'no-store').
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">
            Should the data/page be shared across all users for speed?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Consider Full Route Cache, Data Cache, or
              CDN/Edge Caching for assets.
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">
            Does the same data get fetched multiple times per request?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Apply Request Memoization in React
              components.
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">
            Do you need fast navigation between pages while preserving state?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Router Cache (client-side, SPA-like
              navigation).
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">
            Should content be regenerable, but not instantly?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Data Cache with ISR or API/Function-level
              TTL Cache.
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">What level of control do you need?</p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Fine scope</strong> → Use "use cache" directive per file
              or component.
            </li>
            <li>
              <strong>Broad scope</strong> → Use Data or Full Route Cache for
              statically generated routes.
            </li>
          </ul>

          <p className="mb-2">
            Does the same data get fetched multiple times per request?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Apply Request Memoization in React
              components.
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">
            Do you need fast navigation between pages while preserving state?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Router Cache (client-side, SPA-like
              navigation).
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">
            Should content be regenerable, but not instantly?
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Yes</strong> → Data Cache with ISR or API/Function-level
              TTL Cache.
            </li>
            <li>
              <strong>No</strong> → Proceed.
            </li>
          </ul>

          <p className="mb-2">What level of control do you need?</p>
          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Fine scope</strong> → Use "use cache" directive per file
              or component.
            </li>
            <li>
              <strong>Broad scope</strong> → Use Data or Full Route Cache for
              statically generated routes.
            </li>
          </ul>

          <p className="mb-2">What level of control do you need?</p>

          <ul className="list-disc list-inside mb-4">
            <li>
              <strong>Fine scope</strong> → Use "use cache" directive per file
              or component.
            </li>
            <li>
              <strong>Broad scope</strong> → Use Data or Full Route Cache for
              statically generated routes.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
