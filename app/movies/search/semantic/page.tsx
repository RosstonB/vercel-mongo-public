"use client";

import { useState } from "react";
import { searchMovies } from "./actions";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await searchMovies(query);
    setResults(res);
    setLoading(false);
  }

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Movie Semantic Search</h1>
      <div className="mb-10">
        Learn more about{" "}
        <Link
          className="text-blue-500 underline"
          href="/movies/search/semantic/docs"
        >
          semantic search
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Describe a movie..."
          className="flex-1 border p-2 rounded"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((movie) => (
            // results - Movie card
            <Link key={movie._id} href={`/movies/${movie._id}`}>
              <div
                key={movie._id}
                className="border border-gray-300 rounded p-4 mb-4"
                //   style={{
                //     border: "1px solid #ccc",
                //     margin: "10px",
                //     padding: "10px",
                //   }}
              >
                <h3 className="text-lg font-semibold">{movie.title}</h3>
                {movie.poster ? (
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    width={100}
                    height={150}
                  />
                ) : (
                  <div className="w-24 h-36 bg-gray-300 flex items-center justify-center text-gray-600">
                    No Image
                  </div>
                )}
                <p>{movie.plot}</p>

                {movie.searchScore && (
                  <div className="flex justify-end mt-2">
                    <div className="inline-flex items-center rounded-md bg-blue-400/10 px-2 py-1 text-xs font-medium text-blue-400 ring-1 ring-inset ring-blue-400/30">
                      searchScore:{" "}
                      {typeof movie.searchScore === "number"
                        ? movie.searchScore.toFixed(2)
                        : movie.searchScore}
                    </div>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
