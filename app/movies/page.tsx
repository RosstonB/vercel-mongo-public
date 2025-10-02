import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

// Force dynamic rendering for real-time data
// export const dynamic = "force-dynamic";

// Server-side data fetching
async function fetchMoviesData(page: number = 1) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  try {
    const res = await fetch(`${baseUrl}/api/movies?page=${page}&limit=20`, {
      // cache: "no-store", // Always fetch fresh data
    });

    if (!res.ok) {
      return { success: false, error: "Network error" };
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching data:", error);
    return { success: false, error: "Failed to fetch data" };
  }
}

// Loading skeleton component
function ListingsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="border rounded-lg p-4 shadow-sm animate-pulse">
          <div className="h-6 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded mb-2 w-1/2"></div>
          <div className="h-6 bg-green-200 rounded w-1/3"></div>
        </div>
      ))}
    </div>
  );
}

export default async function MoviesPage() {
  const result = await fetchMoviesData(1);

  if (!result.success) {
    return (
      <main className="flex flex-col items-center justify-between p-12">
        <div className="text-center max-w-md">
          <h2 className="text-xl font-semibold text-red-600 mb-4">
            Unable to Load Movie listings
          </h2>
          <p className="text-gray-600">{result.error}</p>
          <Link
            href="/movies/listings/1"
            className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Try Paginated View
          </Link>
        </div>
      </main>
    );
  }

  const { data, pagination } = result;

  return (
    <main className="flex flex-col items-center justify-between p-12">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Movies demo: &nbsp;
          <code className="font-mono font-bold">app/movies/page.tsx</code>
        </p>
        {/* <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            />
          </a>
        </div> */}
      </div>

      <div className="flex flex-col place-items-center gap-12">
        <div className="relative flex place-items-center gap-6 before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
          <Image
            className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
            src="/next.svg"
            alt="Next.js Logo"
            width={180}
            height={37}
            priority
          />
          {" + "}
          <h1>Movies Database</h1>
        </div>

        <div className="w-full max-w-4xl">
          <h3 className="text-2xl mb-4">Movies</h3>

          {/* Pagination Info */}
          {/* <div className="mb-4 text-sm text-gray-600">
            Showing page {pagination.page} of {pagination.totalPages} (
            {pagination.total} total listings)
          </div> */}

          {/* Show empty state if no data */}
          {/* {data.length === 0 && <p>No listings found.</p>} */}

          {/* Listings Grid with Suspense */}
          {/* <Suspense fallback={<ListingsGridSkeleton />}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {data.map((listing: any) => (
                <Link key={listing._id} href={`/movies/${listing._id}`}>
                  <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <h4 className="font-semibold text-lg mb-2">
                      {listing.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </Suspense> */}

          {/* Updated Pagination Controls - Server-side navigation */}
          {/* <div className="flex justify-center items-center gap-4">
            {pagination.hasPrev ? (
              <Link
                href={`/movies/listings/${pagination.page - 1}`}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Previous
              </Link>
            ) : (
              <span className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed">
                Previous
              </span>
            )}

            <span className="px-4 py-2">
              Page {pagination.page} of {pagination.totalPages}
            </span>

            {pagination.hasNext ? (
              <Link
                href={`/movies/listings/${pagination.page + 1}`}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Next
              </Link>
            ) : (
              <span className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed">
                Next
              </span>
            )}
          </div> */}

          {/* Add link to paginated version */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-2">
              For better performance and navigation:
            </p>
            <Link
              href="/movies/listings/1"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Browse Paginated Listings
            </Link>
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-2">
              Search movies with text
            </p>
            <Link
              href="/movies/search/text"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Search movies by keyword
            </Link>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-2">
              Search movies by meaning
            </p>
            <Link
              href="/movies/search/semantic"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Search movies semantically
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
