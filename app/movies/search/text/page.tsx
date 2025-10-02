import SimpleSearchMovies from "../components/SimpleSearch";

export default async function TestTextSearchPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Search Movies by keyword</h1>
        <SimpleSearchMovies />
      </div>
    </div>
  );
}
