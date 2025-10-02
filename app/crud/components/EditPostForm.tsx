"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { Label } from "@/components/label";

interface EditPostFormProps {
  post: any;
}

export function EditPostForm({ post }: EditPostFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: post.title || "",
    content: post.content || "",
    tags: post.tags ? post.tags.join(", ") : "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      alert("Please fill in both title and content.");
      return;
    }

    setIsSubmitting(true);

    try {
      const tagsArray = formData.tags
        .split(",")
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag.length > 0);

      const response = await fetch(`/api/crud/${post._id.toString()}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          content: formData.content.trim(),
          tags: tagsArray,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      // Redirect to the posts list
      router.push("/crud");
    } catch (error) {
      console.error("Error updating post:", error);
      alert("Failed to update post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-dark rounded-lg border p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="title">Title *</Label>
          <Input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
            required
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="content">Content *</Label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your post content here..."
            required
            rows={8}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 "
          />
        </div>

        <div>
          <Label htmlFor="tags">Tags (optional)</Label>
          <Input
            type="text"
            id="tags"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="Enter tags separated by commas (e.g., tech, javascript, tutorial)"
            className="mt-1"
          />
          <p className="text-sm text-gray-500 mt-1">
            Separate multiple tags with commas
          </p>
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Updating..." : "Update Post"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/crud")}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        </div>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-sm text-gray-500">
          <p>
            Created by: <span className="font-medium">{post.author}</span>
          </p>
          <p>Created: {new Date(post.createdAt).toLocaleString()}</p>
          {post.updatedAt && post.updatedAt !== post.createdAt && (
            <p>Last updated: {new Date(post.updatedAt).toLocaleString()}</p>
          )}
        </div>
      </div>
    </div>
  );
}
