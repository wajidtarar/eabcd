"use client";

import { useQuery } from "@tanstack/react-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

async function fetchProducts() {
  // const res = await fetch("http://localhost:8000/api/products");
  const res = await fetch("https://ecommerce-app-production-739c.up.railway.app/api/products");

  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

function Products() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) return <p className="p-4">Loading products...</p>;
  if (error) return <p className="p-4 text-red-500">Error: {error.message}</p>;

  return (
    <ul className="p-4 space-y-2">
      {data.map((product: any) => (
        <li key={product.id} className="border p-3 rounded shadow">
          <h2 className="font-bold">{product.name}</h2>
          <p>${product.price}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold p-4">Our Products</h1>
        <Products />
      </main>
    </QueryClientProvider>
  );
}