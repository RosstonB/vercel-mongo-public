// app/api/posts/route.ts
import client from "../../../../lib/mongodb";

export async function GET() {
  const posts = await client.db("vercel").collection("posts").find().toArray();
  return Response.json(posts);
}
