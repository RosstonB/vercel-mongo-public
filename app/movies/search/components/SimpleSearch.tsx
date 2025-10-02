"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";

interface Movie {
  _id: string;
  title: string;
  year: number;
  genres: string[];
  director: string;
  actors: string[];
  plot: string;
  poster: string;
  searchScore?: number; // Add searchScore at the top level
  imdb: {
    rating: number;
    votes: number;
    id: number;
  };
  tomatoes: {
    viewer: {
      rating: number;
      numReviews: number;
      meter: number;
    };
    critic: {
      rating: number;
      numReviews: number;
      meter: number;
    };
    lastUpdated: string;
    fresh: number;
    rotten: number;
    consensus: string;
    production: string;
    website: string;
    dvd: string;
    boxOffice: string;
    budget: string;
    openingWeekend: string;
    awards: string;
    type: string;
    meter: number;
    reviews: number;
  };
}

export default function SimpleSearchMovies() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(e: any) {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/movies/search/text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input.trim() }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const text = await res.text();
      console.log("Raw response:", text); // Debug log

      if (!text.trim()) {
        throw new Error("Empty response from server");
      }

      const data = JSON.parse(text);
      console.log("Parsed data:", data); // Debug log

      // Handle the response - it should be an array directly
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search error:", err);
      setError(err instanceof Error ? err.message : "Search failed");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search movies..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <div style={{ color: "red", margin: "10px 0" }}>Error: {error}</div>
      )}

      {loading && <div style={{ margin: "10px 0" }}>Loading...</div>}

      <div className="mt-10">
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
              <Image
                src={movie.poster}
                alt={movie.title}
                width={100}
                height={150}
              />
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
    </div>
  );
}
