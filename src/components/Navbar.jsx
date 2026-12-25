"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const linkStyles = (href) =>
    `transition-colors duration-200 ${
      isActive(href)
        ? "text-[#24483d] border-b-2 border-[#ff684f]"
        : "text-gray-500 hover:text-[#24483d]"
    }`;

  const navLinks = (
    <>
      <li className="h-full">
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 ${linkStyles("/")}`}
        >
          Home
        </Link>
      </li>

      <li className="h-full">
        <Link
          href="/all-pets"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 ${linkStyles("/pets")}`}
        >
          All Pets
        </Link>
      </li>

      <li className="h-full">
        <Link
          href="/my-requests"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 ${linkStyles("/requests")}`}
        >
          My Requests
        </Link>
      </li>

      <li className="h-full">
        <Link
          href="/all-pets/add-pet"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 ${linkStyles("/add-pet")}`}
        >
          Add Pet
        </Link>
      </li>
    </>
  );

  return (
    <nav className="relative z-50 w-full bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-10">
      <div className="h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[#24483d] font-bold text-base"
        >
          <span className="text-lg">🐾</span>
          <span>pawfect</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-10 h-full text-[11px]">
          {navLinks}
        </ul>

        {/* Desktop Login */}
        <div className="hidden md:block">
          <Link href="/auth/login">
            <Button
              size="sm"
              variant="bordered"
              radius="sm"
              className="h-7 min-w-0 px-4 text-[10px] font-normal text-gray-700 border-gray-400 bg-[#eeeeee]"
            >
              Log in
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 rounded-md hover:bg-gray-100 transition-colors"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span
            className={`w-5 h-0.5 bg-[#24483d] transition-all duration-200 ${
              isMenuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-[#24483d] transition-all duration-200 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-[#24483d] transition-all duration-200 ${
              isMenuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-md transition-all duration-200 ${
          isMenuOpen
            ? "visible opacity-100 translate-y-0"
            : "invisible opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col px-6 py-3 text-sm text-gray-600">
          {navLinks}
        </ul>

        {/* Mobile Login */}
        <div className="px-6 pb-4">
          <Link
            href="/auth/login"
            onClick={() => setIsMenuOpen(false)}
            className="block w-full"
          >
            <Button
              size="sm"
              variant="bordered"
              radius="sm"
              className="w-full h-9 text-xs font-normal text-gray-700 border-gray-400 bg-[#eeeeee]"
            >
              Log in
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
