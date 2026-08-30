// frontend/app/product/[id]/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  is_active: boolean;
}

async function fetchProduct(id: string): Promise<Product> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`
  );
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error("Product not found");
    }
    throw new Error("Failed to fetch product");
  }
  return res.json();
}

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
    enabled: !!id, // Only run if we have an ID
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 animate-pulse">
          <div className="bg-gray-200 h-64 rounded-lg"></div>
          <div className="bg-gray-200 h-8 mt-4 rounded"></div>
          <div className="bg-gray-200 h-4 mt-3 rounded"></div>
          <div className="bg-gray-200 h-4 mt-2 w-2/3 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-red-50 border border-red-200 text-red-700 p-6 rounded-lg">
          <h2 className="font-bold text-xl">Error</h2>
          <p>{error.message}</p>
          <Link href="/" className="text-blue-600 underline mt-4 inline-block">
            ← Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="text-blue-600 hover:underline inline-block mb-6">
        ← Back to Shop
      </Link>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Image Section */}
          <div className="md:w-1/2 h-80 md:h-auto relative bg-gray-100">
            {product?.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg">
                No Image Available
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="md:w-1/2 p-6 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800">{product?.name}</h1>
            <p className="text-2xl font-bold text-blue-600 mt-2">
              ${product?.price.toFixed(2)}
            </p>

            <div className="mt-4">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  product?.stock && product.stock > 0
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {product?.stock && product.stock > 0
                  ? `✅ ${product.stock} in stock`
                  : "❌ Out of stock"}
              </span>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-700">Description</h3>
              <p className="text-gray-600 mt-2 leading-relaxed">
                {product?.description || "No description provided."}
              </p>
            </div>

            <button
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!product?.stock || product.stock === 0}
            >
              {product?.stock && product.stock > 0 ? "Add to Cart 🛒" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}