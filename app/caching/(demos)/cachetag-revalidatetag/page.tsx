import DemoPage, {
  DataDetails,
  InfoBox,
  CodeSnippet,
} from "../components/DemoPage";

export default async function CacheTagRevalidateTagPage() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  let posts;
  let isUsingFallback = false;

  try {
    const res = await fetch(`${baseUrl}/api/caching/cachetag-revalidatetag`, {
      next: { tags: ["posts"] }, // This enables cache tag functionality
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    posts = await res.json();
  } catch (error) {
    console.error("Cache tag fetch error:", error);
    isUsingFallback = true;

    // Fallback data that still demonstrates cache tag functionality
    posts = [
      {
        id: 1,
        title: "Demo Post (Fallback)",
        content:
          "This is fallback data that still demonstrates cache tag revalidation functionality.",
        createdAt: new Date().toISOString(),
        note: "When the API is available, adding posts will trigger cache tag revalidation.",
      },
      {
        id: 2,
        title: "Another Demo Post",
        content:
          "This data is cached with the 'posts' tag and will be invalidated when new posts are added.",
        createdAt: new Date().toISOString(),
      },
    ];
  }

  return (
    <DemoPage
      title="Cache Tags & Selective Revalidation"
      description="Target specific cached data for invalidation using cache tags. Perfect for scenarios where only certain content needs to be refreshed when related data changes."
      howItWorks={
        <>
          <p>
            This page fetches data with{" "}
            <CodeSnippet>{`next: { tags: ["posts"] }`}</CodeSnippet> to tag the
            cache entry.
          </p>
          <p>
            When you add a new post, the server action calls{" "}
            <CodeSnippet>revalidateTag("posts")</CodeSnippet> to invalidate only
            this cached data.
          </p>
        </>
      }
      perfectFor="MongoDB changes, blogs, CMS-like apps where specific data needs targeted invalidation"
      technicalNote={
        <>
          Cache tags enable surgical cache invalidation. Instead of clearing all
          caches, you can target specific content types or data relationships.
        </>
      }
      isUsingFallback={isUsingFallback}
      fallbackMessage="The cache tag functionality will work normally when the API is available."
    >
      <div className="space-y-6">
        {/* Interactive Demo */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            Interactive Cache Invalidation
          </h3>
          <form
            action={async () => {
              "use server";
              try {
                const { addPost } = await import("./actions");
                await addPost({
                  title: "New Post " + new Date().toISOString(),
                  content:
                    "This is a new post that will trigger cache invalidation.",
                });
              } catch (error) {
                console.error("Error adding post:", error);
              }
            }}
          >
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Add Post (Triggers Cache Revalidation)
            </button>
          </form>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            This calls <CodeSnippet>revalidateTag("posts")</CodeSnippet> to
            invalidate only posts data
          </p>
        </div>

        {/* Posts Display */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Posts (Tagged with "posts")
          </h3>
          {posts && posts.length > 0 ? (
            <div className="space-y-4">
              {posts.map((post: any, index: number) => (
                <div
                  key={post.id || index}
                  className="border-l-4 border-blue-500 pl-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-r-lg"
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {post.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">
                    {post.content}
                  </p>
                  {post.createdAt && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Created: {new Date(post.createdAt).toLocaleString()}
                    </p>
                  )}
                  {post.note && (
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 italic">
                      {post.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <InfoBox type="info">No posts available</InfoBox>
          )}
        </div>

        <DataDetails data={posts} label="View posts data" />
      </div>
    </DemoPage>
  );
}

/////////////////////////////////////////////
// export default async function CacheTagRevalidateTagPage() {
//   const res = await fetch(
//     `${
//       process.env.NEXT_PUBLIC_BASE_URL || ""
//     }/api/caching/cachetag-revalidatetag`,
//     {
//       next: { tags: ["posts"] },
//     }
//   );
//   const posts = await res.json();

//   return (
//     <div>
//       <p>MongoDB changes trigger tag-based invalidation.</p>
//       <p>Great for blogs, CMS-like apps.</p>
//       <hr />
//       <button
//         onClick={async () => {
//           "use server";
//           const { addPost } = await import("./actions");
//           await addPost({
//             title: "New Post " + new Date().toISOString(),
//             content: "This is a new post.",
//           });
//         }}
//       >
//         Add Post
//       </button>

//       <h1>Posts</h1>
//       <pre>{JSON.stringify(posts, null, 2)}</pre>
//     </div>
//   );
// }
