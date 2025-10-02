import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/button";

export const dynamic = "force-dynamic";

export default async function MoviesSearchSemanticPage() {
  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/movies">
              <Button variant="outline">← Back to Movies</Button>
            </Link>
            <h1 className="text-3xl font-bold text-white">
              Semantic Movie Search
            </h1>
          </div>
        </div>

        {/* Coming Soon Message */}
        <div className="text-center py-16">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-200 mb-4">
              Semantic Search
            </h2>
            <p className="text-gray-400 mb-8">
              Semantic search will allow you to find movies using natural
              language queries and conceptual understanding. This feature
              requires vector embeddings and will be implemented using MongoDB
              Atlas Vector Search.
            </p>

            {/* Examples of what semantic search could do */}
            <div className="bg-zinc-900 rounded-lg border border-gray-800 p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">
                What Semantic Search Will Enable:
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">
                    Natural Language Queries
                  </h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• "Movies about friendship and adventure"</li>
                    <li>• "Films with strong female protagonists"</li>
                    <li>• "Stories about overcoming adversity"</li>
                    <li>• "Movies similar to The Matrix"</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">
                    Conceptual Understanding
                  </h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Find movies by mood or theme</li>
                    <li>• Discover similar plots or characters</li>
                    <li>• Search by emotional tone</li>
                    <li>• Contextual recommendations</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-x-4">
              <Link href="/movies/search/text">
                <Button>Try Text Search Instead</Button>
              </Link>
              <Link href="/movies">
                <Button variant="outline">Browse All Movies</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Technical Implementation Notes */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">
              Technical Implementation
            </h3>
            <div className="text-sm text-gray-400 space-y-3">
              <p>
                <strong className="text-gray-300">Vector Embeddings:</strong>{" "}
                Movie plots, descriptions, and metadata would be converted to
                high-dimensional vectors using models like OpenAI's
                text-embedding-ada-002 or similar.
              </p>
              <p>
                <strong className="text-gray-300">Atlas Vector Search:</strong>{" "}
                MongoDB Atlas Vector Search would be used to perform similarity
                searches in the embedding space.
              </p>
              <p>
                <strong className="text-gray-300">Hybrid Search:</strong>{" "}
                Combine traditional text search with vector search for the best
                of both worlds - exact matches and semantic understanding.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
