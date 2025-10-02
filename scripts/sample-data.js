// Test script to add sample data to the CRUD app
// Run this in the browser console or as a Node.js script

const samplePosts = [
  {
    title: "Welcome to Next.js 15",
    content:
      "Next.js 15 brings amazing new features including React 19 support, improved App Router performance, and better developer experience. The new version includes enhanced caching strategies, server components improvements, and much more. This post explores the key highlights of this major release.",
    author: "John Developer",
    authorEmail: "john@example.com",
    tags: ["nextjs", "react", "web-development", "javascript"],
  },
  {
    title: "Getting Started with MongoDB",
    content:
      "MongoDB is a popular NoSQL database that works great with Next.js applications. In this guide, we'll explore how to set up MongoDB, create collections, perform CRUD operations, and integrate it with your Next.js app using the official MongoDB driver.",
    author: "Jane Database",
    authorEmail: "jane@example.com",
    tags: ["mongodb", "database", "nosql", "backend"],
  },
  {
    title: "Building Modern Web Apps",
    content:
      "Modern web development involves many moving parts: frontend frameworks, databases, authentication, deployment, and more. This comprehensive guide covers the essential tools and techniques for building scalable, maintainable web applications in 2024.",
    author: "Mike Fullstack",
    authorEmail: "mike@example.com",
    tags: ["web-development", "fullstack", "architecture", "best-practices"],
  },
  {
    title: "TypeScript Tips and Tricks",
    content:
      "TypeScript provides excellent developer experience with type safety and modern JavaScript features. Here are some advanced TypeScript patterns and techniques that will help you write better, more maintainable code in your Next.js applications.",
    author: "Sarah Types",
    authorEmail: "sarah@example.com",
    tags: ["typescript", "javascript", "programming", "tips"],
  },
];

// Function to create sample posts via API
async function createSamplePosts() {
  console.log("Creating sample posts...");

  for (const post of samplePosts) {
    try {
      const response = await fetch("/api/crud", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(post),
      });

      if (response.ok) {
        console.log(`✅ Created post: "${post.title}"`);
      } else {
        console.log(
          `❌ Failed to create post: "${post.title}"`,
          await response.text()
        );
      }
    } catch (error) {
      console.log(`❌ Error creating post: "${post.title}"`, error);
    }
  }

  console.log("Sample data creation completed!");
}

// Run the function (uncomment to execute)
// createSamplePosts();

export { samplePosts, createSamplePosts };
