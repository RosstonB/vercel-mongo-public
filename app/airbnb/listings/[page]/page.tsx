import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

// Force dynamic rendering - this prevents static generation at build time
export const dynamic = "force-dynamic";

// Remove generateStaticParams since we want dynamic rendering
// If you still want some caching, you can use ISR instead:
// export const revalidate = 3600; // Revalidate every hour

type RouteParams = {
  page: string;
};

// Loading skeleton component for listings
function PaginatedListingsSkeleton() {
  return (
    <div className="w-full max-w-4xl">
      {/* Pagination info skeleton */}
      <div className="mb-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/2 animate-pulse"></div>
      </div>

      {/* Listings grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="border rounded-lg p-4 shadow-sm animate-pulse"
          >
            <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-2 w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-2 w-1/2"></div>
            <div className="h-6 bg-green-200 dark:bg-green-800 rounded w-1/3"></div>
          </div>
        ))}
      </div>

      {/* Pagination controls skeleton */}
      <div className="flex justify-center items-center gap-4">
        <div className="w-20 h-10 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="w-32 h-6 bg-gray-200 dark:bg-gray-600 rounded animate-pulse"></div>
        <div className="w-16 h-10 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
      </div>
    </div>
  );
}

export default async function AirbnbPaginatedListingsPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const awaitedParams = await params;
  const pageNumber = parseInt(awaitedParams.page, 10) || 1;

  // Fetch data for the specific page
  const fetchData = async (page: number) => {
    // For dynamic rendering, we can use relative URLs since the server is running
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (typeof window === "undefined" ? "http://localhost:3000" : "");

    try {
      const res = await fetch(
        `${baseUrl}/api/airbnb?page=${page.toString()}&limit=20`,
        {
          // Use no-store for dynamic data
          cache: "no-store",
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const result = await res.json();
      if (result.success) {
        return { data: result.data, pagination: result.pagination };
      } else {
        throw new Error(result.error || "Failed to fetch data");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      // Return empty data on error
      return {
        data: [],
        pagination: {
          page: page,
          totalPages: 1,
          total: 0,
          hasNext: false,
          hasPrev: false,
        },
      };
    }
  };
  const { data, pagination } = await fetchData(pageNumber);
  return (
    <main className="flex flex-col items-center justify-between p-12">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          AirBnb demo: Get started by editing&nbsp;
          <code className="font-mono font-bold">app/airbnb/page.tsx</code>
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
          <Image
            className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] saturate-0 brightness-0 dark:saturate-100 dark:brightness-100"
            src="/Airbnb_Logo.svg"
            alt="Airbnb Logo"
            width={180}
            height={37}
            priority
          />
        </div>
        {/* Connection status removed for client-side fetch */}
        {/* <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          This page uses the&nbsp;<strong>App Router</strong>. Check out the
          Pages Router version here:&nbsp;
          <Link
            href="/pages-router"
            className="underline transition-colors ease-in-out hover:text-green-500"
          >
            <code>pages/pages-router/index.tsx</code>
          </Link>
        </p> */}
        <div className="w-full max-w-4xl">
          <h3 className="text-2xl mb-4">Airbnb Listings and Reviews</h3>

          {/* Pagination Info */}
          <div className="mb-4 text-sm text-gray-600">
            Showing page {pagination.page} of {pagination.totalPages} (
            {pagination.total} total listings)
          </div>

          {/* Show empty state if no data */}
          {data.length === 0 && <p>No listings found.</p>}

          {/* Listings Grid with Suspense */}
          <Suspense fallback={<PaginatedListingsSkeleton />}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {data.map((listing: any) => (
                <Link key={listing._id} href={`/airbnb/${listing._id}`}>
                  <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <h4 className="font-semibold text-lg mb-2">
                      {listing.name}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {listing.property_type} in {listing.address?.country}
                    </p>
                    <p className="text-sm mb-2">
                      Accommodates: {listing.accommodates} • Bedrooms:{" "}
                      {listing.bedrooms}
                    </p>
                    <p className="text-lg font-bold text-green-600">
                      ${listing.price?.$numberDecimal || listing.price} / night
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Suspense>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-4">
            {pagination.hasPrev ? (
              <Link
                href={`/airbnb/listings/${pagination.page - 1}`}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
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
                href={`/airbnb/listings/${pagination.page + 1}`}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Next
              </Link>
            ) : (
              <span className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed">
                Next
              </span>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
