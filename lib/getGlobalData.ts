"use cache";
import client from "./mongodb";

export async function getGlobalData() {
  return client
    .db("vercel")
    .collection("globalData")
    .find({}, { projection: { _id: 0 } })
    .toArray();
}
