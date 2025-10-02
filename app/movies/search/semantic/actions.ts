"use server";

import OpenAI from "openai";
import { MongoClient } from "mongodb";
import client from "@/lib/mongodb";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function searchMovies(query: string) {
  const mdbClient = await client.connect();
  const db = mdbClient.db("sample_mflix");
  const collection = db.collection("embedded_movies");

  // 1. Get embedding for query
  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-ada-002",
    input: query,
  });

  const queryEmbedding = embeddingResponse.data[0].embedding;

  // 2. Vector search in MongoDB Atlas
  const results = await collection
    .aggregate([
      {
        $vectorSearch: {
          index: "movies_vector_index", // name of your vector index in Atlas
          path: "plot_embedding",
          queryVector: queryEmbedding,
          numCandidates: 100,
          limit: 5,
        },
      },
      {
        $project: {
          title: 1,
          plot: 1,
          poster: 1,
          score: { $meta: "vectorSearchScore" },
        },
      },
    ])
    .toArray();

  // Convert MongoDB results to plain objects
  const serializedResults = results.map((movie) => ({
    _id: movie._id.toString(), // Convert ObjectId to string
    title: movie.title,
    plot: movie.plot,
    poster: movie.poster,
    searchScore: movie.score,
  }));

  return serializedResults;
}
