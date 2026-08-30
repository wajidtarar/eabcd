// frontend/app/product/[id]/page.tsx (Additions highlighted)
"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cartStore"; // 👈 Import cart store
import { useState } from "react"; // 👈 Import useState

async function fetchProduct(id: string): Promise<any> {
  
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
  const { addItem } = useCartStore(); // 👈 Get addItem function
  const [isAdding, setIsAdding] = useState(false); // 👈 Button state
  const [message, setMessage] = useState<string | null>(null); // 👈 Feedback

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  });

  const handleAddToCart = async () => {
    if (!product) return;
    setIsAdding(true);
    setMessage(null);
    try {
      await addItem(product.id, 1);
      setMessage("✅ Added to cart!");
      // Remove message after 3 seconds
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage(`❌ ${err.message || "Failed to add"}`);
    } finally {
      setIsAdding(false);
    }
  };

  // ... Loading and Error states stay the same ...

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

            {/* Add to Cart Button with Feedback */}
            {message && (
              <div className={`mt-4 p-2 rounded ${message.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {message}
              </div>
            )}
            <button
              onClick={handleAddToCart}
              disabled={!product?.stock || product.stock === 0 || isAdding}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAdding ? "Adding..." : (product?.stock && product.stock > 0 ? "Add to Cart 🛒" : "Out of Stock")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}