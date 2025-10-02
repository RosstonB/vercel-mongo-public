import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ObjectId } from "mongodb";

// Force dynamic rendering for real-time data
// export const dynamic = "force-dynamic";

interface Movie {
  _id: ObjectId;
  title: string;
  plot?: string;
  fullplot?: string;
  genres?: string[];
  runtime?: number;
  rated?: string; // "PASSED", "PG", "PG-13", "R", etc.
  cast?: string[];
  directors?: string[];
  writers?: string[];
  year?: number;
  released?: string | Date;
  languages?: string[];
  countries?: string[];
  poster?: string;
  type?: string;
  imdb?: {
    rating?: number;
    votes?: number;
    id?: number;
  };
  tomatoes?: {
    viewer?: {
      rating?: number;
      numReviews?: number;
      meter?: number;
    };
    critic?: {
      rating?: number;
      numReviews?: number;
      meter?: number;
    };
    production?: string;
    fresh?: number;
    rotten?: number;
  };
  awards?: {
    wins?: number;
    nominations?: number;
    text?: string;
  };
  num_mflix_comments?: number;
}

// Server-side data fetching function
async function fetchMovie(id: string): Promise<Movie | null> {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (typeof window === "undefined" ? "http://localhost:3000" : "");

  try {
    const res = await fetch(`${baseUrl}/api/movies/${id}`, {
      // cache: "no-store", // Always fetch fresh data
    });

    if (!res.ok) {
      return null;
    }

    const result = await res.json();
    return result.success ? result.data : null;
  } catch (error) {
    console.error("Error fetching movie:", error);
    return null;
  }
}

// Loading skeleton component for better UX
function MovieSkeleton() {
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
            {/* Poster Skeleton */}
            <div className="aspect-[2/3] max-w-md rounded-lg bg-gray-800 animate-pulse"></div>

            {/* Movie Details Skeleton */}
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

            {/* Plot Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/4 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-5/6 h-4 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-4/5 h-4 bg-gray-800 rounded animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/2 h-8 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="w-full h-12 bg-blue-800 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await fetchMovie(id);

  if (!movie) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/movies"
            className="text-blue-400 hover:underline mb-4 inline-block"
          >
            ← Back to movies
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">{movie.title}</h1>
          <p className="text-gray-400">
            {movie.year && `${movie.year} • `}
            {movie.rated && `${movie.rated} • `}
            {movie.runtime && `${movie.runtime} min`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Movie Poster */}
            {movie.poster && (
              <div className="aspect-[2/3] max-w-md rounded-lg overflow-hidden bg-gray-800">
                <Suspense
                  fallback={
                    <div className="w-full h-full bg-gray-800 animate-pulse flex items-center justify-center">
                      <div className="text-gray-400">Loading poster...</div>
                    </div>
                  }
                >
                  <Image
                    src={movie.poster}
                    alt={`${movie.title} poster`}
                    width={400}
                    height={600}
                    className="w-full h-full object-cover"
                    priority // Load this image with high priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 400px"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  />
                </Suspense>
              </div>
            )}

            {/* Movie Details */}
            <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
              <h2 className="text-2xl font-semibold mb-4 text-white">
                Movie Details
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {movie.year && (
                  <div>
                    <span className="font-medium text-gray-300">Year:</span>
                    <p className="text-white">{movie.year}</p>
                  </div>
                )}
                {movie.rated && (
                  <div>
                    <span className="font-medium text-gray-300">Rated:</span>
                    <p className="text-white">{movie.rated}</p>
                  </div>
                )}
                {movie.runtime && (
                  <div>
                    <span className="font-medium text-gray-300">Runtime:</span>
                    <p className="text-white">{movie.runtime} min</p>
                  </div>
                )}
                {movie.type && (
                  <div>
                    <span className="font-medium text-gray-300">Type:</span>
                    <p className="text-white capitalize">{movie.type}</p>
                  </div>
                )}
                {movie.languages && movie.languages.length > 0 && (
                  <div>
                    <span className="font-medium text-gray-300">
                      Languages:
                    </span>
                    <p className="text-white">
                      {movie.languages.slice(0, 2).join(", ")}
                    </p>
                  </div>
                )}
                {movie.countries && movie.countries.length > 0 && (
                  <div>
                    <span className="font-medium text-gray-300">
                      Countries:
                    </span>
                    <p className="text-white">
                      {movie.countries.slice(0, 2).join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Plot */}
            {(movie.fullplot || movie.plot) && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h2 className="text-2xl font-semibold mb-4 text-white">Plot</h2>
                <p className="text-gray-300 leading-relaxed">
                  {movie.fullplot || movie.plot}
                </p>
              </div>
            )}

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h2 className="text-2xl font-semibold mb-4 text-white">
                  Genres
                </h2>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre, index) => (
                    <span
                      key={index}
                      className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Cast */}
            {movie.cast && movie.cast.length > 0 && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h2 className="text-2xl font-semibold mb-4 text-white">Cast</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {movie.cast.slice(0, 12).map((actor, index) => (
                    <div
                      key={index}
                      className="flex items-center text-sm text-gray-300"
                    >
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                      {actor}
                    </div>
                  ))}
                  {movie.cast.length > 12 && (
                    <p className="text-sm text-gray-500 mt-2">
                      +{movie.cast.length - 12} more cast members
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Ratings */}
            <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
              <h3 className="text-xl font-semibold mb-4 text-white">Ratings</h3>

              {/* IMDB Rating */}
              {movie.imdb?.rating && (
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-400 text-2xl font-bold mr-2">
                      {movie.imdb.rating.toFixed(1)}
                    </span>
                    <div>
                      <p className="text-white font-medium">IMDb</p>
                      <p className="text-gray-400 text-sm">
                        {movie.imdb.votes
                          ? `${movie.imdb.votes.toLocaleString()} votes`
                          : ""}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Rotten Tomatoes */}
              {movie.tomatoes?.critic?.rating && (
                <div className="mb-4">
                  <div className="flex items-center">
                    <span className="text-red-400 text-2xl font-bold mr-2">
                      {movie.tomatoes.critic.rating.toFixed(1)}
                    </span>
                    <div>
                      <p className="text-white font-medium">Critics</p>
                      <p className="text-gray-400 text-sm">Rotten Tomatoes</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Viewer Rating */}
              {movie.tomatoes?.viewer?.rating && (
                <div className="mb-4">
                  <div className="flex items-center">
                    <span className="text-green-400 text-2xl font-bold mr-2">
                      {movie.tomatoes.viewer.rating.toFixed(1)}
                    </span>
                    <div>
                      <p className="text-white font-medium">Audience</p>
                      <p className="text-gray-400 text-sm">
                        {movie.tomatoes.viewer.numReviews
                          ? `${movie.tomatoes.viewer.numReviews.toLocaleString()} reviews`
                          : ""}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Directors & Writers */}
            {(movie.directors?.length || movie.writers?.length) && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h3 className="text-xl font-semibold mb-4 text-white">Crew</h3>
                <div className="space-y-3">
                  {movie.directors && movie.directors.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-300">
                        Directors:
                      </span>
                      <p className="text-white">
                        {movie.directors.slice(0, 3).join(", ")}
                      </p>
                    </div>
                  )}
                  {movie.writers && movie.writers.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-300">
                        Writers:
                      </span>
                      <p className="text-white">
                        {movie.writers.slice(0, 3).join(", ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Awards */}
            {movie.awards && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h3 className="text-xl font-semibold mb-4 text-white">
                  Awards
                </h3>
                <div className="space-y-2 text-sm">
                  {movie.awards.wins && movie.awards.nominations && (
                    <p className="text-gray-300">
                      {movie.awards.wins} wins & {movie.awards.nominations}{" "}
                      nominations
                    </p>
                  )}
                  {movie.awards.text && (
                    <p className="text-gray-300">{movie.awards.text}</p>
                  )}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
              <h3 className="text-xl font-semibold mb-4 text-white">
                Additional Info
              </h3>
              <div className="space-y-2 text-sm">
                {movie.released && (
                  <div>
                    <span className="font-medium text-gray-300">Released:</span>
                    <p className="text-white">
                      {new Date(movie.released).toLocaleDateString()}
                    </p>
                  </div>
                )}
                {movie.imdb?.id && (
                  <div>
                    <span className="font-medium text-gray-300">IMDb ID:</span>
                    <p className="text-white">
                      tt{String(movie.imdb.id).padStart(7, "0")}
                    </p>
                  </div>
                )}
                {movie.tomatoes?.production && (
                  <div>
                    <span className="font-medium text-gray-300">
                      Production:
                    </span>
                    <p className="text-white">{movie.tomatoes.production}</p>
                  </div>
                )}
                {movie.num_mflix_comments && (
                  <div>
                    <span className="font-medium text-gray-300">Comments:</span>
                    <p className="text-white">
                      {movie.num_mflix_comments} comments
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
