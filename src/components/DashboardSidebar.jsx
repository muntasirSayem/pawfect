"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DashboardSidebar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = (
    <>
      <li>
        <Link
          href="/dashboard/add-pet"
          onClick={() => setIsMenuOpen(false)}
          className={`block rounded-lg px-4 py-3 transition-all duration-200 ${
            pathname === "/dashboard/add-pet"
              ? "bg-white dark:bg-gray-200 text-[#29483C] font-semibold shadow-md"
              : "text-white hover:bg-white/10"
          }`}
        >
          Add Pet
        </Link>
      </li>

      <li>
        <Link
          href="/dashboard/my-requests"
          onClick={() => setIsMenuOpen(false)}
          className={`block rounded-lg px-4 py-3 transition-all duration-200 ${
            pathname === "/dashboard/my-requests"
              ? "bg-white dark:bg-gray-200 text-[#29483C] font-semibold shadow-md"
              : "text-white hover:bg-white/10"
          }`}
        >
          My Requests
        </Link>
      </li>

      <li>
        <Link
          href="/dashboard/my-listings"
          onClick={() => setIsMenuOpen(false)}
          className={`block rounded-lg px-4 py-3 transition-all duration-200 ${
            pathname === "/dashboard/my-listings" ||
            pathname.startsWith("/dashboard/my-listings/")
              ? "bg-white dark:bg-gray-200 text-[#29483C] font-semibold shadow-md"
              : "text-white hover:bg-white/10"
          }`}
        >
          My Listings
        </Link>
      </li>

      {/* My Wishlist */}
      <li>
        <Link
          href="/dashboard/my-wishlist"
          onClick={() => setIsMenuOpen(false)}
          className={`block rounded-lg px-4 py-3 transition-all duration-200 ${
            pathname === "/dashboard/my-wishlist"
              ? "bg-white dark:bg-gray-200 text-[#29483C] font-semibold shadow-md"
              : "text-white hover:bg-white/10"
          }`}
        >
          My Wishlist
        </Link>
      </li>
    </>
  );

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between bg-[#29483C] dark:bg-gray-900 p-4 text-white">
        <button
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open dashboard menu"
          className="text-2xl"
        >
          ☰
        </button>

        <h2 className="text-xl font-bold">
          <Link href="/dashboard">Dashboard</Link>
        </h2>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 min-h-screen bg-[#29483C] dark:bg-gray-900 p-5">
        <h2 className="text-xl font-bold mb-8 text-white hover:opacity-90">
          <Link href="/dashboard">Dashboard</Link>
        </h2>
        <ul className="flex flex-col gap-3">{navLinks}</ul>
      </aside>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-14 z-40 bg-black/40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          <aside className="fixed left-0 top-14 bottom-0 z-50 w-64 bg-[#29483C] dark:bg-gray-900 p-5 shadow-xl md:hidden animate-in slide-in-from-left duration-200">
            <div className="flex justify-end mb-6">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-xl text-white"
                aria-label="Close dashboard menu"
              >
                ✕
              </button>
            </div>

            <ul className="flex flex-col gap-3">{navLinks}</ul>
          </aside>
        </>
      )}
    </>
  );
};

export default DashboardSidebar;
