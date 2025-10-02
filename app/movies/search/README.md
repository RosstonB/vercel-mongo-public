# Movie Search with MongoDB Atlas Search

This directory contains a comprehensive movie search implementation using MongoDB Atlas Search with Next.js 15 App Router and Server Components for optimal performance.

## 🚀 Features

### Full-Text Search (`/movies/search/text`)

- **Atlas Search Integration**: Uses MongoDB Atlas Search for intelligent text search
- **Fuzzy Matching**: Handles typos and similar spellings automatically
- **Multi-field Search**: Searches across title, plot, genres, cast, and directors
- **Real-time Autocomplete**: Provides search suggestions as you type
- **Search Highlighting**: Shows matched terms in context
- **Relevance Scoring**: Results ranked by search relevance
- **Fallback Support**: Falls back to regex search if Atlas Search unavailable
- **Server Components**: Search results rendered on the server for performance
- **Pagination**: Efficient pagination for large result sets

### Semantic Search (`/movies/search/semantic`)

- **Coming Soon**: Placeholder for vector-based semantic search
- **Natural Language**: Will support queries like "movies about friendship"
- **Vector Embeddings**: Planned integration with OpenAI or similar models
- **Atlas Vector Search**: Will use MongoDB Atlas Vector Search capabilities

## 📁 Structure

```
app/movies/search/
├── components/
│   ├── SearchForm.tsx          # Client-side search form with autocomplete
│   └── SearchResults.tsx       # Search results display component
├── text/
│   └── page.tsx               # Main text search page (Server Component)
└── semantic/
    └── page.tsx               # Semantic search placeholder page

app/api/movies/search/
└── route.ts                   # Search API endpoint

lib/mongodb.ts                 # Enhanced with Atlas Search functions
```

## 🔧 API Endpoints

### Search API (`/api/movies/search`)

- **GET** with query parameters:
  - `q` - Search query (required)
  - `page` - Page number (default: 1)
  - `limit` - Results per page (default: 20)
  - `type` - "search" or "suggestions" (default: "search")

**Example Requests:**

```bash
# Full search
GET /api/movies/search?q=batman&page=1&limit=10

# Autocomplete suggestions
GET /api/movies/search?q=bat&type=suggestions
```

## 🎯 MongoDB Atlas Search Configuration

To use the full Atlas Search functionality, you need to create a search index on your MongoDB Atlas cluster:

### 1. Create Search Index

In MongoDB Atlas, create a search index on the `embedded_movies` collection with this configuration:

```json
{
  "mappings": {
    "dynamic": false,
    "fields": {
      "title": {
        "type": "string",
        "analyzer": "lucene.standard"
      },
      "plot": {
        "type": "string",
        "analyzer": "lucene.standard"
      },
      "fullplot": {
        "type": "string",
        "analyzer": "lucene.standard"
      },
      "genres": {
        "type": "stringFacet"
      },
      "cast": {
        "type": "string",
        "analyzer": "lucene.standard"
      },
      "directors": {
        "type": "string",
        "analyzer": "lucene.standard"
      }
    }
  }
}
```

### 2. Autocomplete Index (Optional)

For better autocomplete, create an additional index:

```json
{
  "mappings": {
    "dynamic": false,
    "fields": {
      "title": {
        "type": "autocomplete",
        "analyzer": "lucene.standard"
      }
    }
  }
}
```

## 🛠️ Database Functions

### `searchMovies(query, page, limit)`

- Performs Atlas Search with fuzzy matching
- Returns results with relevance scores
- Falls back to regex search if Atlas Search fails
- Includes search highlighting

### `getMovieSuggestions(query, limit)`

- Provides autocomplete suggestions
- Uses Atlas Search autocomplete feature
- Falls back to regex search for suggestions

## ⚡ Performance Optimizations

### Server Components

- Search results rendered on the server
- Reduces client-side JavaScript
- Faster initial page loads
- Better SEO

### Caching Strategy

- Server Component results can be cached
- API responses use appropriate cache headers
- Static generation where possible

### Request Memoization

- Duplicate search requests are memoized
- Reduces database load
- Faster response times

### Suspense & Streaming

- Uses React Suspense for loading states
- Streaming SSR for faster perceived performance
- Progressive rendering of search results

## 🎨 UI/UX Features

### Search Form

- Real-time autocomplete with debouncing
- Keyboard navigation support
- Loading indicators
- Search history (planned)
- Popular searches shortcuts

### Search Results

- Movie posters with fallback images
- Highlighted search terms
- Relevance scores
- Comprehensive movie metadata
- Pagination controls
- No results state

### Responsive Design

- Mobile-friendly interface
- Adaptive layouts
- Touch-friendly controls

## 🔍 Search Capabilities

### What You Can Search:

- **Movie Titles**: Exact matches and fuzzy matching
- **Plot/Storylines**: Full plot text and summaries
- **Genres**: Action, comedy, thriller, etc.
- **Cast Members**: Actor and actress names
- **Directors**: Director names
- **Combined Queries**: Multiple fields simultaneously

### Search Tips:

- Use quotes for exact phrases: `"star wars"`
- Fuzzy matching handles typos automatically
- Search multiple terms: `action comedy 1990s`
- Use specific actor names: `tom hanks drama`

## 🚧 Future Enhancements

### Semantic Search Implementation

- Vector embeddings generation
- Atlas Vector Search integration
- Natural language query understanding
- Similarity-based recommendations

### Advanced Features

- Search filters (year, rating, genre)
- Sort options (relevance, year, rating)
- Search analytics and popular queries
- User search history
- Advanced search operators
- Faceted search interface

### Performance

- Search result caching
- Index optimization
- Query performance monitoring
- A/B testing for search relevance

## 🧪 Testing

### Manual Testing

1. Visit `/movies/search/text`
2. Try various search terms
3. Test autocomplete functionality
4. Verify pagination works
5. Test fallback search (disable Atlas Search)

### Search Query Examples

- `"The Matrix"` - Exact title match
- `batman` - Fuzzy matching
- `action adventure` - Multiple genres
- `tom hanks` - Actor search
- `1990s comedy` - Mixed criteria

## 🐛 Troubleshooting

### Atlas Search Not Working

- Check if Atlas Search index is created
- Verify index name in code (default: "default")
- Ensure proper field mappings
- Check Atlas cluster permissions

### Fallback Search Issues

- Verify MongoDB connection
- Check collection name (`embedded_movies`)
- Ensure regex search permissions

### Performance Issues

- Monitor Atlas Search usage limits
- Check index size and field mappings
- Consider result pagination limits
- Review query complexity

The movie search system provides a modern, fast, and user-friendly way to explore the movie database with both traditional text search and planned semantic search capabilities.
