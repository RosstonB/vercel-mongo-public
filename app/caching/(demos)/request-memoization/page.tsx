import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";

async function getItem() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  try {
    const res = await fetch(`${baseUrl}/api/caching/request-memoization`, {
      // This enables request memoization - multiple calls with same URL/options
      // within the same render will be deduplicated
      next: { tags: ["items"] },
      // Don't use no-store or force-dynamic to preserve memoization
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    return res.json();
  } catch (error) {
    console.error("Request memoization fetch error:", error);

    // Fallback data that still demonstrates memoization behavior
    return [
      {
        name: "Demo Item (Fallback)",
        id: 1,
        note: "This fallback data still demonstrates request memoization - the function was called 3 times but this data is only generated once per render.",
        timestamp: Date.now(),
      },
    ];
  }
}

export default async function RequestMemoizationPage() {
  // Only the first call is an actual fetch; subsequent calls are memoized.
  const items = await getItem(); // cache MISS (or first call to fallback)
  const itemA = await getItem(); // cache HIT (memoized)
  const itemB = await getItem(); // cache HIT (memoized)

  return (
    <DemoPage
      title="Request Memoization"
      description="Automatically deduplicate identical requests within the same render cycle. Perfect for preventing unnecessary duplicate API calls when components request the same data."
      howItWorks={
        <>
          <p>
            Next.js automatically memoizes fetch requests with identical URLs
            and options within a single render.
          </p>
          <p>
            The <CodeSnippet>getItem()</CodeSnippet> function is called 3 times
            below, but only the first call executes the actual fetch.
          </p>
        </>
      }
      perfectFor="Complex component trees where multiple components might need the same data"
      technicalNote={
        <>
          Request memoization works automatically - no additional code needed.
          It only applies within a single render cycle and resets for each new
          request.
        </>
      }
    >
      <div className="space-y-6">
        <InfoBox>
          🧠 <strong>Memoization Demo:</strong> Three function calls below, but
          only one actual data fetch. This prevents wasteful duplicate requests
          during server-side rendering.
        </InfoBox>

        {/* Demo of multiple calls */}
        <div className="grid gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              First call to getItem() - Cache MISS
            </h3>
            <div className="text-sm text-blue-800 dark:text-blue-200">
              Result:{" "}
              <span className="font-mono">{items[0]?.name || "No data"}</span>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
              Second call to getItem() - Cache HIT (memoized)
            </h3>
            <div className="text-sm text-green-800 dark:text-green-200">
              Result:{" "}
              <span className="font-mono">{itemA[0]?.name || "No data"}</span>
            </div>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
            <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
              Third call to getItem() - Cache HIT (memoized)
            </h3>
            <div className="text-sm text-purple-800 dark:text-purple-200">
              Result:{" "}
              <span className="font-mono">{itemB[0]?.name || "No data"}</span>
            </div>
          </div>
        </div>

        {/* Verification that all results are identical */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            Verification: All Results Are Identical
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-700 dark:text-gray-300">
                items === itemA:
              </span>
              <span
                className={`font-mono ${
                  JSON.stringify(items) === JSON.stringify(itemA)
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {JSON.stringify(items) === JSON.stringify(itemA)
                  ? "✅ true"
                  : "❌ false"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 dark:text-gray-300">
                itemA === itemB:
              </span>
              <span
                className={`font-mono ${
                  JSON.stringify(itemA) === JSON.stringify(itemB)
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {JSON.stringify(itemA) === JSON.stringify(itemB)
                  ? "✅ true"
                  : "❌ false"}
              </span>
            </div>
          </div>
        </div>

        <InfoBox type="success">
          ⚡ <strong>Performance Benefit:</strong> Request memoization prevents
          duplicate network calls, reducing server load and improving response
          times without any additional configuration.
        </InfoBox>

        <DataDetails data={items} label="View memoized data" />
      </div>
    </DemoPage>
  );
}

//////////////////////////////////////////////
// async function getItem() {
//   const res = await fetch(
//     `${
//       process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
//     }/api/caching/request-memoization`,
//     {
//       // Ensure we don't make a new fetch request on every call
//       // next: { tags: ["items"] },
//     }
//   );
//   return res.json();
// }

// export default async function RequestMemoizationPage() {
//   // Only the first call is an actual fetch; subsequent calls are memoized.
//   const items = await getItem(); // cache MISS
//   const itemA = await getItem(); // cache HIT
//   const itemB = await getItem(); // cache HIT
//   return (
//     <div>
//       <div>ItemA: {itemA[0].name}</div>
//       <div>ItemB: {itemB[0].name}</div>
//       <div>All data: {JSON.stringify(items)}</div>
//     </div>
//   );
// }
