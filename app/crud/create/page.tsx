import { Suspense } from "react";
import { getServerSession } from "next-auth";
import authOptions from "../../api/auth/[...nextauth]/options";
import { CreatePostForm } from "../components/CreatePostForm";
import Link from "next/link";
import { Button } from "@/components/button";

export default async function CreatePostPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/crud">
            <Button variant="outline">← Back to Posts</Button>
          </Link>
        </div>
        <h1 className="text-3xl font-bold ">Create New Post</h1>
        <p className="text-gray-100 mt-2">
          Fill out the form below to create a new post
        </p>
        {session?.user && (
          <p className="text-sm text-gray-200 mt-1">
            Creating as: {session.user.name || session.user.email}
          </p>
        )}
      </div>

      <Suspense
        fallback={
          <div className="bg-white rounded-lg border p-6 animate-pulse">
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
        }
      >
        <CreatePostForm
          userEmail={session?.user?.email || ""}
          userName={session?.user?.name || ""}
        />
      </Suspense>
    </div>
  );
}
