import client from "@/lib/mongodb";

export async function getMoviesData(page: number = 1, limit: number = 20) {
  await client.connect();
  const db = client.db("sample_mflix");
  const collection = db.collection("movies");

  const skip = (page - 1) * limit;

  // Get total count for pagination info
  const total = await collection.countDocuments();

  // Get paginated data
  const data = await collection.find({}).skip(skip).limit(limit).toArray();

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: page < Math.ceil(total / limit),
      hasPrev: page > 1,
    },
  };
}
