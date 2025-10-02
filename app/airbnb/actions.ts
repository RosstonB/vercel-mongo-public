"use server";

import client from "@/lib/mongodb";
import clientPromise from "@/lib/mongodb";

export async function testDatabaseConnection() {
  let isConnected = false;
  try {
    const mongoClient = await client.connect();
    // Send a ping to confirm a successful connection
    await mongoClient.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    ); // because this is a server action, the console.log will be outputted to your terminal not in the browser
    return !isConnected;
  } catch (e) {
    console.error(e);
    return isConnected;
  }
}

export async function getItems() {
  try {
    const client = await clientPromise;
    const db = client.db("vercel");
    const items = await db.collection("items").find({}).toArray();
    return JSON.parse(JSON.stringify(items)); // Important for serializing ObjectId
  } catch (e) {
    console.error(e);
    return [];
  }
}
