// app/api/posts/route.ts
import client from "../../../../lib/mongodb";

export const dynamic = "force-static"; // ensures this route can be cached
export const revalidate = false; // don't revalidate, rely on force-cache

export async function GET() {
  const items = await client.db("vercel").collection("items").find().toArray();

  return Response.json(items);
}
