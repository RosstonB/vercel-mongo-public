import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";
import client from "../../../../lib/mongodb";
// import { unstable_noStore as noStore } from "next/cache";

export default async function NoStoreCachePage() {
  // noStore(); // Ensure no caching at all (default for server components, but opt-in in Next.js 15)

  let items = [];
  let isUsingFallback = false;

  try {
    // Always query MongoDB directly
    items = await client.db("vercel").collection("items").find().toArray();
  } catch (error) {
    // Provide fallback data for build-time failures
    items = [
      {
        _id: "demo-1",
        name: "Live Data Example",
        status: "active",
        lastUpdated: new Date(),
      },
      {
        _id: "demo-2",
        name: "Real-time Dashboard Item",
        status: "active",
        lastUpdated: new Date(),
      },
      {
        _id: "demo-3",
        name: "Dynamic Content",
        status: "pending",
        lastUpdated: new Date(),
      },
    ];
    isUsingFallback = true;
  }

  return (
    <DemoPage
      title="No Store (Always Fresh)"
      description="Bypass all caching to always fetch the most up-to-date data directly from MongoDB. Perfect for real-time applications where data freshness is critical."
      howItWorks={
        <>
          <p>
            Uses <CodeSnippet>cache: "no-store"</CodeSnippet> or{" "}
            <CodeSnippet>noStore()</CodeSnippet> to bypass all caching layers.
          </p>
          <p>
            Every request queries MongoDB directly, ensuring users always see
            the latest data.
          </p>
        </>
      }
      perfectFor="Live dashboards, user profiles, real-time analytics, and any data that changes frequently"
      technicalNote={
        <>
          In Next.js 15, <CodeSnippet>no-store</CodeSnippet> is the default for
          server components. Use this when data accuracy is more important than
          performance.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage="This demo would show live MongoDB data that's never cached."
    >
      <div className="space-y-4">
        <InfoBox type="warning">
          This data is fetched fresh on every request. No caching means slower
          response times but always up-to-date information.
        </InfoBox>

        <div className="grid gap-4">
          {items.map((item: any, index: number) => (
            <div
              key={item._id.toString() || index}
              className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-orange-500"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {item.name || item.title || `Item ${index + 1}`}
                </h3>
                {item.status && (
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      item.status === "active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}
                  >
                    {item.status}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                ID: {item._id.toString()}
              </p>
              {(item.lastUpdated || item.timestamp) && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Last updated:{" "}
                  {new Date(
                    item.lastUpdated || item.timestamp
                  ).toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>

        <InfoBox>
          🔄 <strong>Fresh Data:</strong> This content is fetched directly from
          MongoDB on every request. Refresh the page to see if any data has
          changed.
        </InfoBox>

        <DataDetails data={items} label="View live MongoDB data" />
      </div>
    </DemoPage>
  );
}
