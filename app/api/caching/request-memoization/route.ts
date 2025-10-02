// app/api/posts/route.ts
import client from "../../../../lib/mongodb";

export async function GET() {
  const items = await client.db("vercel").collection("items").find().toArray();
  return Response.json(items);
}
