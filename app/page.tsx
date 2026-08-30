// frontend/app/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

// frontend/app/page.tsx (updated imports)
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api"; // 👈 NEW IMPORT

// TypeScript interface for our product
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  is_active: boolean;
}

// Fetch function using the Railway backend
async function fetchProducts1(): Promise<Product[]> {

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
}

async function fetchProducts(): Promise<Product[]> {
  return apiFetch<Product[]>("/api/products"); // 👈 Now uses token if available
}


// Product Card Component (reusable)
function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer">
        <div className="relative h-48 w-full bg-gray-100">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-800 truncate">
            {product.name}
          </h2>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
            {product.description || "No description available"}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xl font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">
              {product.stock > 0 ? `🟢 ${product.stock} in stock` : "🔴 Out of stock"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  console.log('products: ',  products)

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Our Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-4 h-64 animate-pulse">
              <div className="bg-gray-200 h-40 rounded-lg"></div>
              <div className="bg-gray-200 h-4 mt-3 rounded"></div>
              <div className="bg-gray-200 h-4 mt-2 w-2/3 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          <h2 className="font-bold">Error loading products</h2>
          <p>{error.message}</p>
          <p className="text-sm mt-2">
            Make sure your Railway backend is running and the URL in .env.local is correct.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Our Products</h1>
      <p className="text-gray-500 mb-6">
        {products?.length} amazing items available
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
