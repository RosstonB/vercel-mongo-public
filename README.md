# Next.js MongoDB Demo Application

A comprehensive demonstration of modern web development practices using **Next.js 15**, **MongoDB Atlas**, and **Vercel**. This application showcases various MongoDB features, authentication patterns, caching strategies, AI integration, and real-world use cases.

## 🚀 Key Features

### 🏠 **Core Features**

- **Next.js 15** with App Router and Server Components
- **MongoDB Atlas** integration with advanced features
- **NextAuth.js** authentication with multiple providers
- **TypeScript** throughout the application
- **Tailwind CSS** for responsive styling
- **Vercel Analytics** and Speed Insights integration

### 🗄️ **Database Demonstrations**

- **CRUD Operations** - Complete Create, Read, Update, Delete functionality
- **MongoDB Atlas Search** - Full-text search with fuzzy matching and autocomplete
- **Vector Search** - Semantic search capabilities (coming soon)
- **Aggregation Pipelines** - Complex data analysis and transformations
- **Connection Management** - Efficient connection pooling and error handling

### 🔍 **Search & Discovery**

- **Full-Text Search** - Intelligent search across multiple fields with highlighting
- **Movie Database** - Browse and search through movie collections
- **Airbnb Listings** - Property search and filtering functionality
- **Real-time Autocomplete** - Search suggestions as you type

### 🔐 **Authentication & Security**

- **NextAuth.js Integration** - Secure authentication flows
- **Protected Routes** - Middleware-based route protection
- **Session Management** - Server-side session handling
- **User Registration** - Complete signup/login functionality

### ⚡ **Performance & Caching**

- **Next.js Caching Strategies** - Multiple caching demonstrations:
  - Force Cache
  - No Store
  - Revalidate Path/Tag
  - Request Memoization
  - Dynamic IO
  - Client Router Cache
- **MongoDB Indexing** - Optimized database queries
- **Server Components** - Optimal rendering performance

### 🤖 **AI Integration**

- **OpenAI Integration** - Chat functionality with AI
- **Vercel AI SDK** - Modern AI/ML integrations
- **Vector Embeddings** - Semantic search capabilities

## 📁 Project Structure

```
├── app/                          # Next.js App Router
│   ├── airbnb/                  # Airbnb-style property listings demo
│   ├── api/                     # API routes
│   │   ├── auth/               # NextAuth configuration
│   │   ├── caching/            # Caching strategy examples
│   │   ├── chat/               # AI chat endpoints
│   │   ├── crud/               # CRUD API endpoints
│   │   └── movies/             # Movie search APIs
│   ├── caching/                 # Caching strategy demonstrations
│   ├── chat/                    # AI chat interface
│   ├── crud/                    # Full CRUD application
│   ├── login/                   # Authentication pages
│   ├── movies/                  # Movie search and browsing
│   └── signup/                  # User registration
├── components/                   # Reusable UI components
├── lib/                         # Utility functions and configurations
├── middleware.ts                # Next.js middleware for auth
└── scripts/                     # Database seeding and utilities
```

## 🛠️ Quick Start

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier available)
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd vercel-mongo-public
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-jwt-key

# Optional: OpenAI for chat features
OPENAI_API_KEY=your-openai-api-key
```

### 4. Seed Sample Data (Optional)

```bash
node scripts/sample-data.js
```

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🎯 Demo Applications

### 📝 CRUD Application (`/crud`)

A complete blog-style application demonstrating:

- Create, read, update, delete operations
- MongoDB ObjectId handling
- Form validation and error handling
- Protected routes with authentication
- Real-time updates

### 🎬 Movie Search (`/movies`)

Advanced search functionality featuring:

- **Text Search** (`/movies/search/text`): Full-text search with MongoDB Atlas Search
- **Semantic Search** (`/movies/search/semantic`): Vector-based search (coming soon)
- Auto-complete and search highlighting
- Paginated results with sorting

### 🏠 Airbnb Clone (`/airbnb`)

Property listing application with:

- Property browsing and filtering
- Detailed property pages
- Search and pagination
- Image galleries

### 💬 AI Chat (`/chat`)

Intelligent chat interface featuring:

- OpenAI integration
- Conversation history
- Real-time responses
- Modern chat UI

### ⚡ Caching Demos (`/caching`)

Interactive demonstrations of Next.js caching strategies:

- Force Cache vs No Store
- Revalidate Path and Tag
- Request Memoization
- Dynamic IO patterns

## 🔧 Configuration

### MongoDB Atlas Setup

1. Create a [MongoDB Atlas](https://mongodb.com/atlas) account
2. Create a new cluster (free tier available)
3. Create a database user
4. Get your connection string
5. Add your IP to the access list

### Authentication Setup

This project uses NextAuth.js with custom authentication. See `README-AUTH.md` for detailed configuration.

### Search Configuration

For full-text search features, create a search index in MongoDB Atlas:

1. Go to Atlas Search in your cluster
2. Create a new search index
3. Use the default configuration or customize for your needs

## 🚀 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/vercel-mongo-public)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

```env
MONGODB_URI=your-production-mongodb-uri
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-production-secret
OPENAI_API_KEY=your-openai-key
```

## 🧪 Development Features

### Built-in Analytics

- **Vercel Analytics**: Real user monitoring
- **Speed Insights**: Core Web Vitals tracking

### Type Safety

- Full TypeScript implementation
- Zod schema validation
- Type-safe MongoDB operations

### Modern React Patterns

- Server Components by default
- Suspense boundaries
- Error boundaries
- Loading states

## 📚 Learning Resources

This project demonstrates concepts from:

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Node.js Driver](https://mongodb.github.io/node-mongodb-native/)
- [MongoDB Atlas Search](https://docs.atlas.mongodb.com/atlas-search/)
- [NextAuth.js](https://next-auth.js.org/)
- [Vercel AI SDK](https://sdk.vercel.ai/)

## 🤝 Contributing

This is a demo application, but contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Ready to build with MongoDB and Next.js?** Start exploring the demo applications and see modern web development in action!
