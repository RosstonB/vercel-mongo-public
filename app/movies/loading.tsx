export default function Loading() {
  return (
    <main className="flex flex-col items-center justify-between p-12">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <div className="w-full lg:w-auto bg-gray-200 dark:bg-zinc-800/30 rounded-xl p-4 animate-pulse">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        </div>
      </div>

      <div className="flex flex-col place-items-center gap-12">
        {/* Logo section skeleton */}
        <div className="relative flex place-items-center gap-6">
          <div className="w-[180px] h-[37px] bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
          <span className="text-2xl">+</span>
          <div className="w-[180px] h-[37px] bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>

        {/* Navigation info skeleton */}
        <div className="w-full max-w-md bg-gray-200 dark:bg-zinc-800/30 rounded-xl p-4 animate-pulse">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>

        <div className="w-full max-w-4xl">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded mb-4 w-1/3 animate-pulse"></div>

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
      </div>
    </main>
  );
}
