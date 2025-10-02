// app/actions.ts
"use server";
import client from "../../../../lib/mongodb";
import { revalidateTag } from "next/cache";

export async function addPost(post: any) {
  const db = await client.db("vercel");
  await db.collection("posts").insertOne(post);

  // Invalidate cached "posts"
  revalidateTag("posts");
}
