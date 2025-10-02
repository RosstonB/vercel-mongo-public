import { NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { embed } from "ai";
import { semanticSearchMovies } from "@/lib/mongodb";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "20", 10);

    if (!query) {
      return NextResponse.json(
        { error: "Query parameter is required" },
        { status: 400 }
      );
    }

    // Generate embedding for the query using OpenAI
    const { embedding } = await embed({
      model: openai.embedding("text-embedding-ada-002"),
      value: query,
    });

    // Search for movies using the embedding
    const result = await semanticSearchMovies(embedding, page, limit);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Semantic search error:", error);
    return NextResponse.json(
      { error: "Failed to perform semantic search" },
      { status: 500 }
    );
  }
}
