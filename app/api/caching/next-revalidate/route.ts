// app/api/posts/route.ts
import client from "../../../../lib/mongodb";

export async function GET() {
  const products = await client
    .db("vercel")
    .collection("products")
    .find()
    .toArray();

  return Response.json(products);
}
