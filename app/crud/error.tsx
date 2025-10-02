"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("CRUD Error:", error);
  }, [error]);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-red-600 mb-4">
          Something went wrong!
        </h1>
        <p className="text-gray-600 mb-6">
          We encountered an error while processing your request. Please try
          again.
        </p>

        <div className="flex gap-4 justify-center">
          <Button onClick={reset}>Try again</Button>
          <Link href="/crud">
            <Button variant="outline">Back to Posts</Button>
          </Link>
        </div>

        {process.env.NODE_ENV === "development" && (
          <details className="mt-8 p-4 bg-gray-100 rounded-lg text-left">
            <summary className="cursor-pointer font-semibold">
              Error Details
            </summary>
            <pre className="mt-2 text-sm text-red-600 whitespace-pre-wrap">
              {error.message}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
