import client from "@/lib/mongodb";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string" || !query.trim()) {
      return Response.json(
        { error: "Valid query is required" },
        { status: 400 }
      );
    }

    const mdbClient = await client;
    const db = mdbClient.db("sample_mflix");

    // First try with the main search index
    let results;
    try {
      results = await db
        .collection("embedded_movies")
        .aggregate([
          {
            $search: {
              index: "movies_text_search_index", // Use the main search index
              text: {
                query: query.trim(),
                path: {
                  wildcard: "*", // Search across all indexed text fields
                },
                fuzzy: {
                  maxEdits: 1,
                  prefixLength: 2,
                  maxExpansions: 50,
                },
              },
              highlight: {
                path: ["title", "plot", "fullplot", "genres"],
              },
            },
          },
          { $limit: 10 },
          {
            $project: {
              _id: 1,
              title: 1,
              highlights: { $meta: "searchHighlights" },
              searchScore: { $meta: "searchScore" },
              plot: 1,
              year: 1,
              poster: 1,
              imdb: 1,
              genres: 1,
            },
          },
        ])
        .toArray();
    } catch (searchError) {
      console.log(
        "Primary search failed, trying fallback autocomplete:",
        searchError
      );

      // Fallback to autocomplete search with default index
      results = await db
        .collection("embedded_movies")
        .aggregate([
          {
            $search: {
              index: "default", // or your autocomplete index name
              autocomplete: {
                query: query.trim(),
                path: ["title", "plot"], // Or an array of fields: ['title', 'description']
                tokenOrder: "sequential",
                fuzzy: { maxEdits: 1 }, // Optional: adds typo tolerance
              },
              highlight: { path: ["title", "plot"] }, // Add paths to highlight
            },
          },
          { $limit: 10 },
          {
            $project: {
              _id: 1,
              title: 1,
              highlights: { $meta: "searchHighlights" },
              searchScore: { $meta: "searchScore" },
              plot: 1,
              year: 1,
              poster: 1,
              imdb: 1,
              genres: 1,
            },
          },
        ])
        .toArray();
    }

    return Response.json(results);
  } catch (error) {
    console.error("Search API error:", error);
    return Response.json(
      {
        error: "Search failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
