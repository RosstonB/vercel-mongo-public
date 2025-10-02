import { Suspense } from "react";
import Link from "next/link";
import { getPosts, Post } from "@/lib/mongodb";
import { getServerSession } from "next-auth";
import authOptions from "../api/auth/[...nextauth]/options";
import { Button } from "@/components/button";
import { DeletePostButton } from "./components/DeletePostButton";

export const dynamic = "force-dynamic";

interface PostsListProps {
  searchParams: Promise<{ page?: string }>;
}

async function PostsList({ searchParams }: PostsListProps) {
  const awaitedSearchParams = await searchParams;
  const page = parseInt(awaitedSearchParams.page || "1");
  const { posts, pagination } = await getPosts(page, 10);

  if (!posts.length) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">No posts found.</p>
        <Link href="/crud/create">
          <Button>Create First Post</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post: any) => (
        <div
          key={post._id.toString()}
          className="border rounded-lg p-6 bg-white shadow-sm"
        >
          <div className="flex justify-between items-start mb-3">
            <h2 className="text-xl font-semibold text-gray-800">
              <Link
                href={`/crud/${post._id.toString()}/edit`}
                className="hover:text-blue-600 transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <div className="flex gap-2">
              <Link href={`/crud/${post._id.toString()}/edit`}>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </Link>
              <DeletePostButton postId={post._id.toString()} />
            </div>
          </div>

          <p
            className="text-gray-600 mb-3 overflow-hidden"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical" as const,
            }}
          >
            {post.content}
          </p>

          <div className="flex justify-between items-center text-sm text-gray-500">
            <div>
              <span className="font-medium">By: {post.author}</span>
              {post.tags && post.tags.length > 0 && (
                <span className="ml-4">
                  Tags:{" "}
                  {post.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="inline-block bg-gray-100 px-2 py-1 rounded-full text-xs mr-1"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
              )}
            </div>
            <div>
              <span>
                Created: {new Date(post.createdAt).toLocaleDateString()}
              </span>
              {post.updatedAt && post.updatedAt !== post.createdAt && (
                <span className="ml-2">
                  • Updated: {new Date(post.updatedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          {pagination.hasPrev && (
            <Link href={`/crud?page=${pagination.page - 1}`}>
              <Button variant="outline">Previous</Button>
            </Link>
          )}

          <span className="text-gray-600">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          {pagination.hasNext && (
            <Link href={`/crud?page=${pagination.page + 1}`}>
              <Button variant="outline">Next</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default async function CrudPage({ searchParams }: PostsListProps) {
  const session = await getServerSession(authOptions);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold ">CRUD - Posts Manager</h1>
          <p className="text-gray-100 mt-2">
            Create, read, update, and delete posts
          </p>
          {session?.user && (
            <p className="text-sm text-gray-200 mt-1">
              Logged in as: {session.user.name || session.user.email}
            </p>
          )}
        </div>
        <Link href="/crud/create">
          <Button>Create New Post</Button>
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="border rounded-lg p-6 bg-white shadow-sm animate-pulse"
              >
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        }
      >
        <PostsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
