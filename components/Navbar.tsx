// frontend/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          MyStore
        </Link>
        <div className="flex gap-4 items-center">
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