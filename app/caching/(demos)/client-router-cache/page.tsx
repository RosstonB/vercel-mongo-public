import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";
import client from "../../../../lib/mongodb";

export const dynamic = "force-static"; // Cache this MongoDB query result in router cache

export default async function ClientRouterCachePage() {
  let stats: any = null;
  let isUsingFallback = false;

  try {
    stats = await client
      .db("vercel")
      .collection("stats")
      .findOne({ type: "site" });
  } catch (error) {
    // Provide fallback data for build-time failures
    stats = {
      _id: "site-stats-fallback",
      type: "site",
      pageViews: 45230,
      uniqueVisitors: 12450,
      bounceRate: 0.32,
      avgSessionDuration: 125,
      topPages: [
        { path: "/home", views: 15230 },
        { path: "/about", views: 8940 },
        { path: "/products", views: 7430 },
      ],
      lastCalculated: new Date().toISOString(),
    };
    isUsingFallback = true;
  }

  return (
    <DemoPage
      title="Client Router Cache"
      description="Leverage Next.js client-side routing cache to improve back/forward navigation performance. Perfect for pages that are visited multiple times during a user session."
      howItWorks={
        <>
          <p>
            Uses <CodeSnippet>dynamic = "force-static"</CodeSnippet> to ensure
            pages are cached client-side.
          </p>
          <p>
            When users navigate back/forward, pages load instantly from the
            router cache instead of making new requests.
          </p>
        </>
      }
      perfectFor="Semi-static pages like about pages, help documentation, and content that doesn't change during a session"
      technicalNote={
        <>
          The router cache stores pages in memory on the client side. This
          dramatically improves navigation performance but uses browser memory.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage="This demo would show site statistics cached in the client router cache."
    >
      <div className="space-y-6">
        <InfoBox>
          🚀 <strong>Router Cache:</strong> This page is cached client-side for
          instant back/forward navigation. Try navigating away and coming back
          to see the performance benefit.
        </InfoBox>

        {/* Site Statistics Display */}
        {stats && (
          <div className="space-y-4">
            {/* Main metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {stats.pageViews?.toLocaleString() || "N/A"}
                </div>
                <div className="text-sm text-blue-800 dark:text-blue-200">
                  Page Views
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800 text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {stats.uniqueVisitors?.toLocaleString() || "N/A"}
                </div>
                <div className="text-sm text-green-800 dark:text-green-200">
                  Unique Visitors
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800 text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {stats.bounceRate
                    ? `${(stats.bounceRate * 100).toFixed(1)}%`
                    : "N/A"}
                </div>
                <div className="text-sm text-purple-800 dark:text-purple-200">
                  Bounce Rate
                </div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800 text-center">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {stats.avgSessionDuration
                    ? `${Math.round(stats.avgSessionDuration)}s`
                    : "N/A"}
                </div>
                <div className="text-sm text-orange-800 dark:text-orange-200">
                  Avg Session
                </div>
              </div>
            </div>

            {/* Top pages */}
            {stats.topPages && stats.topPages.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Top Pages
                </h3>
                <div className="space-y-2">
                  {stats.topPages.map((page: any, index: number) => (
                    <div
                      key={page.path || index}
                      className="flex justify-between items-center py-2"
                    >
                      <span className="text-gray-700 dark:text-gray-300 font-mono text-sm">
                        {page.path || `Page ${index + 1}`}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400 font-medium">
                        {page.views?.toLocaleString() || 0} views
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {stats.lastCalculated && (
              <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Statistics calculated:{" "}
                {new Date(stats.lastCalculated).toLocaleString()}
              </div>
            )}
          </div>
        )}

        <InfoBox type="success">
          ⚡ <strong>Performance Tip:</strong> Navigate to other caching demo
          pages and come back here. Notice how fast this page loads from the
          router cache!
        </InfoBox>

        <DataDetails data={stats} label="View site statistics data" />
      </div>
    </DemoPage>
  );
}
