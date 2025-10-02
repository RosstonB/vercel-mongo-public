// app/actions.ts
"use server";
import { revalidateTag } from "next/cache";
import client from "../../../../lib/mongodb";

export async function addProduct(product: any) {
  await client.db("vercel").collection("products").insertOne(product);

  revalidateTag("products");
}
