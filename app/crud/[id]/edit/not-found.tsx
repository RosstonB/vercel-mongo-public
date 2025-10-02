import Link from "next/link";
import { Button } from "@/components/button";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Post Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          The post you're looking for doesn't exist or may have been deleted.
        </p>
        <Link href="/crud">
          <Button>Back to Posts</Button>
        </Link>
      </div>
    </div>
  );
}
