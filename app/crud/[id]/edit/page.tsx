import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import authOptions from "../../../api/auth/[...nextauth]/options";
import { getPostById } from "@/lib/mongodb";
import { EditPostForm } from "../../components/EditPostForm";
import Link from "next/link";
import { Button } from "@/components/button";

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

async function EditPostContent({ postId }: { postId: string }) {
  const post = await getPostById(postId);

  if (!post) {
    notFound();
  }

  return <EditPostForm post={post} />;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const session = await getServerSession(authOptions);
  const awaitedParams = await params;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/crud">
            <Button variant="outline">← Back to Posts</Button>
          </Link>
        </div>
        <h1 className="text-3xl font-bold ">Edit Post</h1>
        <p className="text-gray-100 mt-2">Update your post details below</p>
        {session?.user && (
          <p className="text-sm text-gray-200 mt-1">
            Editing as: {session.user.name || session.user.email}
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
        <EditPostContent postId={awaitedParams.id} />
      </Suspense>
    </div>
  );
}
