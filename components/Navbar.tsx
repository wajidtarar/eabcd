// frontend/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";
import { useCartStore } from "@/stores/cartStore"; // 👈 Import cart store
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { total_items, fetchCart } = useCartStore();
  const router = useRouter();

  // Fetch cart whenever user logs in/out
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          MyStore v0.3
        </Link>
        <div className="flex gap-4 items-center">
          {/* Cart Link with Badge */}
          <Link href="/cart" className="relative flex items-center">
            <span className="text-2xl">🛒</span>
            {isAuthenticated && total_items > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {total_items}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <span className="text-gray-700">👋 {user?.full_name || user?.email}</span>
              {user?.is_admin && (
                <Link href="/admin" className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded">
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
              <Link href="/register" className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}