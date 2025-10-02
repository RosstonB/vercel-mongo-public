import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  formatPrice,
  formatDecimal,
  formatInteger,
} from "@/lib/utils/formatters";

// Force dynamic rendering for real-time data
export const dynamic = "force-dynamic";

interface Listing {
  _id: string;
  name: string;
  description: string;
  property_type: string;
  room_type: string;
  accommodates: number;
  bedrooms: number;
  bathrooms: number;
  beds: number;
  price: any;
  address: {
    street: string;
    suburb: string;
    government_area: string;
    market: string;
    country: string;
    country_code: string;
  };
  amenities: string[];
  images: {
    picture_url: string;
  };
  host: {
    host_id: string;
    host_name: string;
    host_since: string;
    host_about: string;
    host_is_superhost: boolean;
  };
  reviews: any[];
  number_of_reviews: number;
  review_scores: {
    review_scores_rating: number;
  };
}

// Server-side data fetching function
async function fetchListing(id: string): Promise<Listing | null> {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (typeof window === "undefined" ? "http://localhost:3000" : "");

  try {
    const res = await fetch(`${baseUrl}/api/airbnb/${id}`, {
      cache: "no-store", // Always fetch fresh data
    });

    if (!res.ok) {
      return null;
    }

    const result = await res.json();
    return result.success ? result.data : null;
  } catch (error) {
    console.error("Error fetching listing:", error);
    return null;
  }
}

// Loading skeleton component for better UX
function ListingSkeleton() {
  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Skeleton */}
        <div className="mb-6">
          <div className="w-32 h-4 bg-gray-800 rounded mb-4 animate-pulse"></div>
          <div className="w-3/4 h-8 bg-gray-800 rounded mb-2 animate-pulse"></div>
          <div className="w-1/2 h-4 bg-gray-800 rounded animate-pulse"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Skeleton */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Skeleton */}
            <div className="aspect-video rounded-lg bg-gray-800 animate-pulse"></div>

            {/* Property Details Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/3 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="w-20 h-4 bg-gray-800 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-gray-700 rounded animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description Skeleton */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/4 h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-5/6 h-4 bg-gray-800 rounded animate-pulse"></div>
                <div className="w-4/5 h-4 bg-gray-800 rounded animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-lg p-6 border border-gray-800">
              <div className="w-1/2 h-8 bg-gray-800 rounded mb-4 animate-pulse"></div>
              <div className="w-full h-12 bg-blue-800 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await fetchListing(id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/airbnb"
            className="text-blue-400 hover:underline mb-4 inline-block"
          >
            ← Back to listings
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">{listing.name}</h1>
          <p className="text-gray-400">
            {listing.address?.suburb}, {listing.address?.market},{" "}
            {listing.address?.country}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Optimized Image with Suspense */}
            {listing.images?.picture_url && (
              <div className="aspect-video rounded-lg overflow-hidden bg-gray-800">
                <Suspense
                  fallback={
                    <div className="w-full h-full bg-gray-800 animate-pulse flex items-center justify-center">
                      <div className="text-gray-400">Loading image...</div>
                    </div>
                  }
                >
                  <Image
                    src={listing.images.picture_url}
                    alt={listing.name}
                    width={800}
                    height={450}
                    className="w-full h-full object-cover"
                    priority // Load this image with high priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 800px"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  />
                </Suspense>
              </div>
            )}

            {/* Property Details */}
            <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
              <h2 className="text-2xl font-semibold mb-4 text-white">
                Property Details
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-300">
                    Property Type:
                  </span>
                  <p className="text-white">{listing.property_type}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-300">Room Type:</span>
                  <p className="text-white">{listing.room_type}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-300">
                    Accommodates:
                  </span>
                  <p className="text-white">
                    {formatInteger(listing.accommodates)} guests
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-300">Bedrooms:</span>
                  <p className="text-white">
                    {formatInteger(listing.bedrooms)}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-300">Bathrooms:</span>
                  <p className="text-white">
                    {formatInteger(listing.bathrooms)}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-300">Beds:</span>
                  <p className="text-white">{formatInteger(listing.beds)}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            {listing.description && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h2 className="text-2xl font-semibold mb-4 text-white">
                  Description
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {listing.description}
                </p>
              </div>
            )}

            {/* Amenities */}
            {listing.amenities && listing.amenities.length > 0 && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h2 className="text-2xl font-semibold mb-4 text-white">
                  Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {listing.amenities.slice(0, 12).map((amenity, index) => (
                    <div
                      key={index}
                      className="flex items-center text-sm text-gray-300"
                    >
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      {amenity}
                    </div>
                  ))}
                  {listing.amenities.length > 12 && (
                    <p className="text-sm text-gray-500 mt-2">
                      +{listing.amenities.length - 12} more amenities
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing */}
            <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
              <div className="text-3xl font-bold text-green-400 mb-4">
                ${formatPrice(listing.price)}
                <span className="text-lg font-normal text-gray-400">
                  {" "}
                  / night
                </span>
              </div>

              {/* Reviews */}
              {listing.number_of_reviews > 0 && (
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-400">★</span>
                    <span className="ml-1 font-medium text-white">
                      {formatDecimal(
                        listing.review_scores?.review_scores_rating
                      )}
                    </span>
                    <span className="ml-2 text-gray-400">
                      ({listing.number_of_reviews} reviews)
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Host Information */}
            {listing.host && (
              <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
                <h3 className="text-xl font-semibold mb-4 text-white">
                  Host Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-300">Host:</span>
                    <p className="text-white">{listing.host.host_name}</p>
                  </div>
                  {listing.host.host_since && (
                    <div>
                      <span className="font-medium text-gray-300">
                        Member since:
                      </span>
                      <p className="text-white">
                        {new Date(listing.host.host_since).getFullYear()}
                      </p>
                    </div>
                  )}
                  {listing.host.host_is_superhost && (
                    <div className="flex items-center">
                      <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
                        Superhost
                      </span>
                    </div>
                  )}
                  {listing.host.host_about && (
                    <div>
                      <span className="font-medium text-gray-300">About:</span>
                      <p className="text-sm text-gray-300 mt-1">
                        {listing.host.host_about.slice(0, 150)}
                        {listing.host.host_about.length > 150 && "..."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Location */}
            <div className="bg-zinc-900 rounded-lg p-6 shadow-sm border border-gray-800">
              <h3 className="text-xl font-semibold mb-4 text-white">
                Location
              </h3>
              <div className="space-y-2 text-sm">
                {listing.address?.street && (
                  <p className="text-gray-300">{listing.address.street}</p>
                )}
                <p className="text-gray-300">{listing.address?.suburb}</p>
                <p className="text-gray-300">
                  {listing.address?.government_area}
                </p>
                <p className="text-gray-300">
                  {listing.address?.market}, {listing.address?.country}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
