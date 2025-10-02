import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <div className="text-center max-w-md">
        <h2 className="text-3xl font-bold mb-4">Listing Not Found</h2>
        <p className="text-gray-400 mb-6">
          Sorry, we couldn't find the listing you're looking for. It may have
          been removed or the ID is incorrect.
        </p>
        <div className="space-x-4">
          <Link
            href="/movies"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Browse All Movies
          </Link>
          <Link
            href="/movies/listings/1"
            className="inline-block border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            View Paginated Movies Listings
          </Link>
        </div>
      </div>
    </div>
  );
}
