// app/actions.ts
"use server";
import { revalidatePath } from "next/cache";
import client from "../../../../lib/mongodb";

export async function addComment(comment: any) {
  await client.db("vercel").collection("comments").insertOne(comment);

  // Revalidate homepage after new comment
  revalidatePath("/");
}
