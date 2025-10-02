"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/button";

interface SearchResult {
  _id: string;
  title: string;
  year?: number;
  plot?: string;
  fullplot?: string;
  genres?: string[];
  cast?: string[];
  directors?: string[];
  rated?: string;
  runtime?: number;
  poster?: string;
  imdb?: {
    rating?: number;
    votes?: number;
  };
  score?: number;
  highlights?: Array<{
    path: string;
    texts: Array<{ value: string; type: string }>;
  }>;
}

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  fallback?: boolean;
}

export function SearchResults({
  results,
  query,
  pagination,
  fallback,
}: SearchResultsProps) {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const handleImageError = (movieId: string) => {
    setImageErrors((prev) => {
      const newSet = new Set(prev);
      newSet.add(movieId);
      return newSet;
    });
  };

  const formatHighlight = (highlights: SearchResult["highlights"]) => {
    if (!highlights || highlights.length === 0) return null;

    return highlights.map((highlight, idx) => (
      <div key={idx} className="mt-2">
        <span className="text-xs text-blue-400 font-medium">
          {highlight.path}:
        </span>
        <div className="text-sm">
          {highlight.texts.map((text, textIdx) => (
            <span
              key={textIdx}
              className={
                text.type === "hit"
                  ? "bg-yellow-600 text-black font-medium"
                  : "text-gray-300"
              }
            >
              {text.value}
            </span>
          ))}
        </div>
      </div>
    ));
  };

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-4">
          No results found for "{query}"
        </div>
        <div className="text-sm text-gray-500">
          Try different keywords or check your spelling
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results header */}
      <div className="flex justify-between items-center border-b border-gray-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Search Results for "{query}"
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {pagination.total} results found
            {fallback && (
              <span className="ml-2 text-orange-400">
                (using fallback search)
              </span>
            )}
          </p>
        </div>
        <div className="text-sm text-gray-400">
          Page {pagination.page} of {pagination.totalPages}
        </div>
      </div>

      {/* Results list */}
      <div className="space-y-4">
        {results.map((movie) => (
          <div
            key={movie._id}
            className="border border-gray-800 rounded-lg p-6 hover:shadow-md transition-shadow bg-zinc-900"
          >
            <div className="flex gap-4">
              {/* Movie Poster */}
              <div className="flex-shrink-0 w-24 h-36">
                {movie.poster && !imageErrors.has(movie._id) ? (
                  <Image
                    src={movie.poster}
                    alt={`${movie.title} poster`}
                    width={96}
                    height={144}
                    className="w-full h-full object-cover rounded"
                    onError={() => handleImageError(movie._id)}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-800 rounded flex items-center justify-center">
                    <span className="text-gray-500 text-xs text-center">
                      No Image
                    </span>
                  </div>
                )}
              </div>

              {/* Movie Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-2">
                  <Link href={`/movies/${movie._id}`}>
                    <h3 className="text-lg font-semibold text-blue-400 hover:text-blue-300 cursor-pointer">
                      {movie.title}
                    </h3>
                  </Link>
                  {movie.score && (
                    <div className="text-sm text-gray-400">
                      Score: {movie.score.toFixed(2)}
                    </div>
                  )}
                </div>

                <div className="text-sm text-gray-400 mb-2">
                  {movie.year && <span>{movie.year}</span>}
                  {movie.rated && <span className="ml-2">• {movie.rated}</span>}
                  {movie.runtime && (
                    <span className="ml-2">• {movie.runtime} min</span>
                  )}
                  {movie.imdb?.rating && (
                    <span className="ml-2">• IMDb: {movie.imdb.rating}/10</span>
                  )}
                </div>

                {movie.genres && movie.genres.length > 0 && (
                  <div className="mb-3">
                    {movie.genres.slice(0, 5).map((genre) => (
                      <span
                        key={genre}
                        className="inline-block bg-gray-800 text-gray-300 px-2 py-1 rounded-full text-xs mr-2 mb-1"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-gray-300 text-sm mb-2 line-clamp-3">
                  {movie.plot || movie.fullplot || "No plot available."}
                </p>

                {movie.cast && movie.cast.length > 0 && (
                  <div className="text-sm text-gray-400 mb-2">
                    <span className="font-medium">Cast: </span>
                    {movie.cast.slice(0, 3).join(", ")}
                    {movie.cast.length > 3 && "..."}
                  </div>
                )}

                {movie.directors && movie.directors.length > 0 && (
                  <div className="text-sm text-gray-400 mb-2">
                    <span className="font-medium">Directors: </span>
                    {movie.directors.join(", ")}
                  </div>
                )}

                {/* Search Highlights */}
                {movie.highlights && formatHighlight(movie.highlights)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 pt-6 border-t border-gray-200">
          {pagination.hasPrev && (
            <Link
              href={`/movies/search/text?q=${encodeURIComponent(query)}&page=${
                pagination.page - 1
              }`}
            >
              <Button variant="outline">Previous</Button>
            </Link>
          )}

          <div className="flex items-center gap-2">
            {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
              const pageNum = Math.max(1, pagination.page - 2) + i;
              if (pageNum > pagination.totalPages) return null;

              return (
                <Link
                  key={pageNum}
                  href={`/movies/search/text?q=${encodeURIComponent(
                    query
                  )}&page=${pageNum}`}
                >
                  <Button
                    variant={
                      pageNum === pagination.page ? "default" : "outline"
                    }
                    size="sm"
                  >
                    {pageNum}
                  </Button>
                </Link>
              );
            })}
          </div>

          {pagination.hasNext && (
            <Link
              href={`/movies/search/text?q=${encodeURIComponent(query)}&page=${
                pagination.page + 1
              }`}
            >
              <Button variant="outline">Next</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
