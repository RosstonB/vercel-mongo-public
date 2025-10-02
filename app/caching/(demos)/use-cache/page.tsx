import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";
import { getGlobalData } from "@/lib/getGlobalData";

export default async function UseCachePage() {
  let globalData: any[] = [];
  let isUsingFallback = false;

  try {
    globalData = await getGlobalData();
  } catch (error) {
    // Provide fallback data for build-time failures
    globalData = [
      { key: "siteName", value: "Demo Site (Fallback)", category: "general" },
      { key: "theme", value: "light", category: "settings" },
      { key: "locale", value: "en-US", category: "settings" },
      { key: "version", value: "1.0.0", category: "settings" },
      { key: "totalUsers", value: 1250, category: "statistics" },
      { key: "totalPosts", value: 430, category: "statistics" },
      { key: "activeUsers", value: 89, category: "statistics" },
      { key: "lastUpdated", value: new Date().toISOString(), category: "meta" },
    ];
    isUsingFallback = true;
  }

  // Group data by category for better display
  const dataByCategory = globalData.reduce((acc: any, item: any) => {
    const category = item.category || "general";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <DemoPage
      title="Use Cache Directive"
      description="Cache expensive MongoDB queries globally using the 'use cache' directive. Perfect for application-wide data that rarely changes but is accessed frequently."
      howItWorks={
        <>
          <p>
            Functions marked with <CodeSnippet>"use cache"</CodeSnippet> have
            their results cached globally.
          </p>
          <p>
            Expensive MongoDB queries are cached across all requests, reducing
            database load significantly.
          </p>
        </>
      }
      perfectFor="Global configuration data, site-wide statistics, navigation menus, and expensive calculations"
      technicalNote={
        <>
          The <CodeSnippet>"use cache"</CodeSnippet> directive is a React
          feature that works seamlessly with Next.js to cache function results
          at the application level.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage="This demo would show globally cached MongoDB data using the 'use cache' directive."
    >
      <div className="space-y-4">
        <InfoBox>
          📊 <strong>Global Cache:</strong> This data is cached at the
          application level and shared across all requests until the cache
          expires or is invalidated.
        </InfoBox>

        {/* Display data grouped by categories */}
        <div className="grid gap-6">
          {Object.entries(dataByCategory).map(
            ([category, items]: [string, any]) => (
              <div
                key={category}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 capitalize">
                  {category} Data
                </h3>
                <div className="grid gap-3">
                  {items.map((item: any, index: number) => (
                    <div
                      key={item.key || index}
                      className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded border"
                    >
                      <span className="font-medium text-gray-700 dark:text-gray-300 capitalize">
                        {item.key?.replace(/([A-Z])/g, " $1").trim() ||
                          item.name ||
                          `Item ${index + 1}`}
                        :
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {typeof item.value === "number"
                          ? item.value.toLocaleString()
                          : item.value?.toString() || item.content || "N/A"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        {/* Summary Statistics */}
        {globalData.length > 0 && (
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {globalData.length}
              </div>
              <div className="text-sm text-green-800 dark:text-green-200">
                Global Configuration Items Cached
              </div>
            </div>
          </div>
        )}

        <InfoBox type="success">
          ⚡ <strong>Performance Benefit:</strong> This expensive query is
          cached globally, reducing MongoDB load and improving response times
          across the application.
        </InfoBox>

        <DataDetails data={globalData} label="View global cached data" />
      </div>
    </DemoPage>
  );
}
