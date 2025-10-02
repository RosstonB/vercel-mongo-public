import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";

export default async function ForceCachePage() {
  let items = null;
  let isUsingFallback = false;

  try {
    // Always cache this fetch result (default in Next.js 13/14, but opt-in in 15)
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/caching/force-cache`,
      {
        cache: "force-cache",
      }
    );
    items = await res.json();
  } catch (error) {
    // Provide fallback data for build-time failures
    items = [
      {
        id: "fallback-1",
        name: "Fallback Cached Item 1",
        description: "This is a fallback cached item.",
        timestamp: Date.now(),
      },
      {
        id: "fallback-2",
        name: "Fallback Cached Item 2",
        description: "This is another fallback cached item.",
        // message: "Fallback cached data example", --- IGNORE ---
        timestamp: Date.now(),
      },
      {
        id: "fallback-3",
        name: "Fallback Cached Item 3",
        description: "Would be cached indefinitely.",
        // message: "Would be cached indefinitely",
        timestamp: Date.now(),
      },
    ];
    isUsingFallback = true;
  }

  return (
    <DemoPage
      title="Force Cache"
      description="Aggressively cache data that rarely changes, improving performance by serving content from cache indefinitely until manually invalidated."
      howItWorks={
        <>
          <p>
            Uses <CodeSnippet>cache: "force-cache"</CodeSnippet> to store fetch
            results indefinitely.
          </p>
          <p>
            Next.js will serve cached content without making new requests until
            you manually revalidate.
          </p>
        </>
      }
      perfectFor="Static content like blog posts, documentation, or reference data that changes infrequently"
      technicalNote={
        <>
          In Next.js 15, <CodeSnippet>force-cache</CodeSnippet> is opt-in. In
          versions 13/14, it was the default behavior for fetch requests.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage="This demo would normally show MongoDB data that's cached indefinitely."
    >
      <div className="space-y-4">
        <InfoBox>
          This API route queries MongoDB and the result is cached indefinitely.
          Perfect for content that rarely changes.
        </InfoBox>

        <div className="grid gap-4">
          {items.map((item: any, index: number) => (
            <div
              key={item.id || index}
              className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {item.name || `Item ${index + 1}`}
              </div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {item.description}
              </div>
              {item.timestamp && (
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Cached at: {new Date(item.timestamp).toLocaleString()}
                </div>
              )}
            </div>
          ))}
        </div>

        <DataDetails data={items} />
      </div>
    </DemoPage>
  );
}
