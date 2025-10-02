import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";

export default async function NextRevalidatePage() {
  const revalidateRate = 60; // seconds
  let products = null;
  let isUsingFallback = false;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/caching/next-revalidate`,
      {
        next: { revalidate: revalidateRate }, // cache result, revalidate every 60s
      }
    );
    products = await res.json();
  } catch (error) {
    // Provide fallback data for build-time failures
    products = [
      {
        id: "product-1",
        name: "Sample Product A",
        price: 29.99,
        updatedAt: Date.now(),
      },
      {
        id: "product-2",
        name: "Sample Product B",
        price: 45.99,
        updatedAt: Date.now(),
      },
      {
        id: "product-3",
        name: "Sample Product C",
        price: 19.99,
        updatedAt: Date.now(),
      },
    ];
    isUsingFallback = true;
  }

  return (
    <DemoPage
      title="Time-based Revalidation"
      description="Implement Incremental Static Regeneration (ISR) to automatically refresh cached content at specified intervals while serving stale content immediately."
      howItWorks={
        <>
          <p>
            Uses{" "}
            <CodeSnippet>{`next: { revalidate: ${revalidateRate} }`}</CodeSnippet>{" "}
            to cache for {revalidateRate} seconds.
          </p>
          <p>
            After the cache expires, the next request gets the cached version
            while Next.js updates the cache in the background.
          </p>
        </>
      }
      perfectFor="Product catalogs, news feeds, and content that changes regularly but doesn't need real-time updates"
      technicalNote={
        <>
          This implements ISR (Incremental Static Regeneration). Users always
          get fast responses, but content stays fresh through background
          updates.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage={`This demo would show products that automatically refresh every ${revalidateRate} seconds.`}
    >
      <div className="space-y-4">
        <InfoBox>
          Content is cached for {revalidateRate} seconds. After expiry, users
          get the cached version while Next.js updates the data in the
          background.
        </InfoBox>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product: any, index: number) => (
            <div
              key={product.id || index}
              className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border"
            >
              <h3 className="font-medium text-gray-900 dark:text-white">
                {product.name || product.title || `Product ${index + 1}`}
              </h3>
              {product.price && (
                <p className="text-lg font-semibold text-green-600 dark:text-green-400 mt-1">
                  ${product.price}
                </p>
              )}
              {(product.updatedAt || product.timestamp) && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Updated:{" "}
                  {new Date(
                    product.updatedAt || product.timestamp
                  ).toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>

        <DataDetails data={products} label="View product data" />
      </div>
    </DemoPage>
  );
}
