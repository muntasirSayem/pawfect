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
          className={`block rounded-lg px-4 py-3 ${
            pathname === "/dashboard/add-pet"
              ? "bg-white text-[#29483C] font-semibold"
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
          className={`block rounded-lg px-4 py-3 ${
            pathname === "/dashboard/my-requests"
              ? "bg-white text-[#29483C] font-semibold"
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
          className={`block rounded-lg px-4 py-3 ${
            pathname === "/dashboard/my-listings"
              ? "bg-white text-[#29483C] font-semibold"
              : "text-white hover:bg-white/10"
          }`}
        >
          My Listings
        </Link>
      </li>
    </>
  );

  return (
    <>
      <div className="md:hidden flex items-center justify-between bg-[#29483C] p-4 text-white">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle dashboard menu"
          className="text-2xl"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        <h2 className="text-xl font-bold">Dashboard</h2>
      </div>

      <aside className="hidden md:block w-64 min-h-screen bg-[#29483C] p-5">
        <h2 className="text-xl font-bold mb-8 text-white">Dashboard</h2>

        <ul className="flex flex-col gap-3">{navLinks}</ul>
      </aside>

      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          <aside className="fixed left-0 top-0 bottom-0 z-50 w-64 bg-[#29483C] p-5 md:hidden">
            <div className="flex justify-between items-center mb-8 text-white">
              <h2 className="text-xl font-bold">Dashboard</h2>

              <button
                onClick={() => setIsMenuOpen(false)}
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
