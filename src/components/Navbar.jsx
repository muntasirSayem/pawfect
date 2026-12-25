"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.href = "/";
  };

  const navLinks = (
    <>
      <li className="h-full">
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 transition-colors duration-200 ${
            isActive("/")
              ? "text-[#24483d] border-b-2 border-[#ff684f]"
              : "text-gray-500 hover:text-[#24483d] border-b-2 border-transparent"
          }`}
        >
          Home
        </Link>
      </li>

      <li className="h-full">
        <Link
          href="/all-pets"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 transition-colors duration-200 ${
            isActive("/all-pets")
              ? "text-[#24483d] border-b-2 border-[#ff684f]"
              : "text-gray-500 hover:text-[#24483d] border-b-2 border-transparent"
          }`}
        >
          All Pets
        </Link>
      </li>

      <li className="h-full">
        <Link
          href="/dashboard"
          onClick={() => setIsMenuOpen(false)}
          className={`h-full flex items-center px-1 transition-colors duration-200 ${
            isActive("/dashboard")
              ? "text-[#24483d] border-b-2 border-[#ff684f]"
              : "text-gray-500 hover:text-[#24483d] border-b-2 border-transparent"
          }`}
        >
          Dashboard
        </Link>
      </li>
    </>
  );

  return (
    <nav className="relative z-50 w-full bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-10">
      <div className="h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[#24483d] font-bold text-base"
        >
          <span className="text-lg">🐾</span>
          <span>pawfect</span>
        </Link>

        <ul className="hidden md:flex items-center gap-6 lg:gap-10 h-full text-[11px]">
          {navLinks}
        </ul>

        <div className="hidden md:block space-x-1">
          {isPending ? (
            <p className="text-center text-sm text-gray-500">Loading...</p>
          ) : session ? (
            <Button
              size="sm"
              variant="danger"
              radius="sm"
              className="h-7 min-w-0 px-4 text-[10px] font-normal"
              onPress={handleLogout}
            >
              Logout
            </Button>
          ) : (
            <>
              <Link href="/auth/login">
                <Button
                  size="sm"
                  variant="primary"
                  radius="sm"
                  className="h-7 min-w-0 px-4 text-[10px] font-normal border-gray-400 bg-[#29483C]"
                >
                  Log in
                </Button>
              </Link>

              <Link href="/auth/register">
                <Button
                  size="sm"
                  variant="bordered"
                  radius="sm"
                  className="h-7 min-w-0 px-4 text-[10px] font-normal text-gray-700 border-gray-400 bg-[#eeeeee]"
                >
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>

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

        <div className="px-6 pb-4 space-y-1">
          {isPending ? (
            <p className="text-center text-sm text-gray-500">Loading...</p>
          ) : session ? (
            <Button
              size="sm"
              variant="danger"
              radius="sm"
              className="w-full h-9 text-xs font-normal"
              onPress={() => {
                handleLogout();
                setIsMenuOpen(false);
              }}
            >
              Logout
            </Button>
          ) : (
            <>
              <Link
                href="/auth/login"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full"
              >
                <Button
                  size="sm"
                  variant="primary"
                  radius="sm"
                  className="w-full h-9 text-xs font-normal border-gray-400 bg-[#29483C]"
                >
                  Log in
                </Button>
              </Link>

              <Link
                href="/auth/register"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full"
              >
                <Button
                  size="sm"
                  variant="bordered"
                  radius="sm"
                  className="w-full h-9 text-xs font-normal text-gray-700 border-gray-400 bg-[#eeeeee]"
                >
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
