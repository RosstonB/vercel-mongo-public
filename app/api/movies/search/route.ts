import { NextRequest, NextResponse } from "next/server";
import { searchMovies, getMovieSuggestions } from "@/lib/mongodb";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const type = searchParams.get("type"); // 'search' or 'suggestions'

    if (!query) {
      return NextResponse.json(
        { success: false, error: "Search query is required" },
        { status: 400 }
      );
    }

    // Handle autocomplete/suggestions
    if (type === "suggestions") {
      const suggestions = await getMovieSuggestions(query, 5);
      return NextResponse.json({
        success: true,
        data: suggestions,
        type: "suggestions",
      });
    }

    // Handle full search
    const searchResults = await searchMovies(query, page, limit);

    return NextResponse.json({
      success: true,
      data: searchResults.results,
      query: searchResults.query,
      pagination: searchResults.pagination,
      fallback: searchResults.fallback || false,
      type: "search",
    });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to perform search",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
