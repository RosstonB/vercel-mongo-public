import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";
import client from "../../../../lib/mongodb";

export default async function DynamicIoPage() {
  let feed = [];
  let isUsingFallback = false;

  try {
    feed = await client
      .db("vercel")
      .collection("feed")
      .find()
      .sort({ createdAt: -1 })
      .toArray();
  } catch (error) {
    // Provide fallback data for build-time failures
    feed = [
      {
        _id: "feed-1",
        message: "User Alice liked your post",
        type: "like",
        createdAt: new Date(Date.now() - 300000),
      },
      {
        _id: "feed-2",
        message: "New comment on your photo",
        type: "comment",
        createdAt: new Date(Date.now() - 600000),
      },
      {
        _id: "feed-3",
        message: "Bob started following you",
        type: "follow",
        createdAt: new Date(Date.now() - 900000),
      },
    ].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    isUsingFallback = true;
  }

  return (
    <DemoPage
      title="Dynamic IO (Fresh Queries)"
      description="With Next.js Dynamic IO enabled, MongoDB queries run fresh on every request unless you explicitly add caching. Perfect for dynamic, user-specific content."
      howItWorks={
        <>
          <p>
            No implicit caching - MongoDB is always queried fresh unless you
            explicitly add caching layers.
          </p>
          <p>
            Each request executes database queries in real-time, ensuring users
            see the most current data.
          </p>
        </>
      }
      perfectFor="Activity feeds, notifications, user-specific dashboards, and real-time social features"
      technicalNote={
        <>
          Dynamic IO changes Next.js default behavior - instead of caching by
          default, queries run fresh unless you opt into caching with{" "}
          <CodeSnippet>cache: "force-cache"</CodeSnippet> or similar.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage="This demo would show a real-time activity feed from MongoDB."
    >
      <div className="space-y-4">
        <InfoBox>
          🔄 <strong>Always Fresh:</strong> This feed is queried fresh from
          MongoDB on every request. Perfect for activity feeds where users
          expect to see the latest updates.
        </InfoBox>

        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Activity Feed
          </h3>
          {feed.length > 0 ? (
            feed.map((item: any, index: number) => (
              <div
                key={item._id || index}
                className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-green-500"
              >
                <div className="flex-shrink-0">
                  {item.type === "like" && (
                    <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
                      <span className="text-red-600 dark:text-red-400">❤️</span>
                    </div>
                  )}
                  {item.type === "comment" && (
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 dark:text-blue-400">
                        💬
                      </span>
                    </div>
                  )}
                  {item.type === "follow" && (
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 dark:text-purple-400">
                        👤
                      </span>
                    </div>
                  )}
                  {!item.type && (
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                      <span className="text-gray-600 dark:text-gray-400">
                        📝
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {item.message || item.content || `Activity ${index + 1}`}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <InfoBox type="info">No activity to show</InfoBox>
          )}
        </div>

        <InfoBox type="success">
          🚀 <strong>Performance Note:</strong> While this ensures data
          freshness, consider caching strategies for high-traffic applications.
        </InfoBox>

        <DataDetails data={feed} label="View activity feed data" />
      </div>
    </DemoPage>
  );
}
