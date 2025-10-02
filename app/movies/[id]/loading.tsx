export default function Loading() {
  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Skeleton */}
        <div className="mb-6">
          <div className="w-32 h-4 bg-gray-800 rounded mb-4 animate-pulse"></div>
          <div className="w-3/4 h-8 bg-gray-800 rounded mb-2 animate-pulse"></div>
          <div className="w-1/2 h-4 bg-gray-800 rounded animate-pulse"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Skeleton */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Skeleton */}
            <div className="aspect-video rounded-lg bg-gray-800 animate-pulse"></div>

            {/* Property Details Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/3 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="w-20 h-4 bg-gray-800 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-gray-700 rounded animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/4 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-5/6 h-4 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-4/5 h-4 bg-gray-800 rounded animate-pulse"></div>
              </div>
            </div>

            {/* Amenities Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/4 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-24 h-6 bg-gray-800 rounded animate-pulse"
                  ></div>
                ))}
              </div>
            </div>

            {/* Host Info Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/3 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="space-y-3">
                <div className="w-1/2 h-5 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-1/3 h-4 bg-gray-700 rounded animate-pulse"></div>
                <div className="space-y-2">
                  <div className="w-full h-4 bg-gray-800 rounded animate-pulse"></div>
                  <div className="w-4/5 h-4 bg-gray-800 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800 sticky top-8">
              <div className="w-1/2 h-8 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="w-full h-12 bg-blue-800 rounded animate-pulse mb-4"></div>

              {/* Reviews Skeleton */}
              <div className="space-y-3 pt-4 border-t border-gray-700">
                <div className="w-1/3 h-5 bg-gray-800 rounded animate-pulse"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-4 bg-yellow-800 rounded animate-pulse"></div>
                  <div className="w-20 h-4 bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
