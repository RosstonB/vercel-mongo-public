# CRUD App Documentation

This directory contains a complete CRUD (Create, Read, Update, Delete) application built with Next.js 15, MongoDB, and NextAuth authentication.

## 🚀 Features

- **Full CRUD Operations**: Create, read, update, and delete posts
- **MongoDB Integration**: Uses MongoDB with proper ObjectId handling
- **NextAuth Protection**: All routes protected with authentication middleware
- **Server Components**: Built with Next.js App Router and server components
- **TypeScript**: Fully typed with TypeScript interfaces
- **Responsive UI**: Clean, responsive design with Tailwind CSS
- **Form validation**: Client and server-side validation
- **Error Handling**: Comprehensive error boundaries and not-found pages
- **Real-time Updates**: Dynamic routing with automatic refreshes

## 📁 Structure

```
app/crud/
├── page.tsx                    # Main posts list page
├── create/
│   └── page.tsx               # Create new post page
├── [id]/
│   └── edit/
│       ├── page.tsx           # Edit post page
│       └── not-found.tsx      # 404 page for missing posts
├── components/
│   ├── CreatePostForm.tsx     # Create post form component
│   ├── EditPostForm.tsx       # Edit post form component
│   └── DeletePostButton.tsx   # Delete post button component
└── error.tsx                  # Error boundary

app/api/crud/
├── route.ts                   # GET (list) and POST (create) endpoints
└── [id]/
    └── route.ts              # GET, PUT, DELETE for individual posts
```

## 🔧 API Endpoints

### Posts Collection (`/api/crud`)

- **GET** - List posts with pagination
- **POST** - Create new post

### Individual Post (`/api/crud/[id]`)

- **GET** - Get single post by ID
- **PUT** - Update post by ID
- **DELETE** - Delete post by ID

## 📝 Data Schema

```typescript
interface Post {
  _id?: ObjectId;
  title: string;
  content: string;
  author: string;
  authorEmail?: string;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
}
```

## 🔐 Authentication

All CRUD routes are protected by NextAuth middleware. Users must be logged in to:

- View posts
- Create posts
- Edit posts
- Delete posts

The middleware configuration is in `/middleware.ts`:

```typescript
export const config = {
  matcher: [
    "/crud/:path*",
    // ... other protected routes
  ],
};
```

## 🎯 Usage

1. **Login**: Visit `/login` to authenticate
2. **View Posts**: Navigate to `/crud` to see all posts
3. **Create Post**: Click "Create New Post" or visit `/crud/create`
4. **Edit Post**: Click "Edit" on any post or visit `/crud/[id]/edit`
5. **Delete Post**: Click "Delete" on any post (requires confirmation)

## 🛠️ Development

### Database Functions

All database operations are in `/lib/mongodb.ts`:

- `getPosts(page, limit)` - Paginated post retrieval
- `getPostById(id)` - Single post lookup
- `createPost(postData)` - Create new post
- `updatePost(id, updateData)` - Update existing post
- `deletePost(id)` - Delete post

### Adding Sample Data

Use the sample data script to populate the database:

```javascript
// In browser console (after logging in)
await fetch("/api/crud", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "My First Post",
    content: "This is the content of my first post.",
    author: "Your Name",
    tags: ["demo", "first-post"],
  }),
});
```

## ⚠️ Error Handling

- **404 Errors**: Custom not-found pages for missing posts
- **Authentication**: Redirects to login for unauthenticated users
- **Validation**: Client and server-side form validation
- **Network Errors**: User-friendly error messages
- **MongoDB Errors**: Proper ObjectId validation and error handling

## 🎨 UI Components

The CRUD app uses custom UI components:

- `Button` - Styled button with variants (default, outline, destructive)
- `Input` - Form input with consistent styling
- `Label` - Form labels with proper accessibility
- `FormField` - Complete form field wrapper

## 📋 Todo / Enhancement Ideas

- [ ] Add search and filtering
- [ ] Implement post categories
- [ ] Add rich text editor
- [ ] File upload for images
- [ ] User profiles and permissions
- [ ] Comments system
- [ ] Post drafts and publishing
- [ ] Bulk operations
- [ ] Export/import functionality
- [ ] Analytics and statistics

## 🔍 Testing

To test the CRUD functionality:

1. Ensure MongoDB connection is working
2. Login with valid credentials
3. Create a few test posts
4. Try editing and deleting posts
5. Test pagination with many posts
6. Test error scenarios (invalid IDs, network issues)

The CRUD app demonstrates a complete full-stack application with modern Next.js patterns, proper authentication, and robust error handling.
