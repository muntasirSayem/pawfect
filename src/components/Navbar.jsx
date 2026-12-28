"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Avatar, Button } from "@heroui/react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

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
              ? "text-[#24483d] dark:text-white border-b-2 border-[#ff684f]"
              : "text-gray-500 dark:text-gray-400 hover:text-[#24483d] dark:hover:text-white border-b-2 border-transparent"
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
              ? "text-[#24483d] dark:text-white border-b-2 border-[#ff684f]"
              : "text-gray-500 dark:text-gray-400 hover:text-[#24483d] dark:hover:text-white border-b-2 border-transparent"
          }`}
        >
          All Pets
        </Link>
      </li>
    </>
  );

  const accountDropdown = (
    <div className="relative">
      <Button
        isIconOnly
        variant="ghost"
        className="h-8 w-8 min-w-0"
        onPress={() => setIsDropdownOpen((prev) => !prev)}
      >
        <Avatar className="rounded-lg h-8 w-8">
          <Avatar.Image
            alt={session?.user?.name || "User"}
            src={session?.user?.image || ""}
          />
          <Avatar.Fallback className="rounded-lg">
            {session?.user?.name?.charAt(0).toUpperCase() || "U"}
          </Avatar.Fallback>
        </Avatar>
      </Button>

      {isDropdownOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-36 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-1 shadow-lg">
          <Link
            href="/dashboard"
            onClick={() => setIsDropdownOpen(false)}
            className="block px-4 py-2 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Dashboard
          </Link>

          <button
            type="button"
            onClick={() => {
              setIsDropdownOpen(false);
              handleLogout();
              setIsMenuOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-xs text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <nav className="relative z-50 w-full bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 lg:px-10">
      <div className="h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[#24483d] dark:text-white font-bold text-base"
        >
          <span className="text-lg">🐾</span>
          <span>pawfect</span>
        </Link>

        <ul className="hidden md:flex items-center gap-6 lg:gap-10 h-full text-[11px]">
          {navLinks}
        </ul>

        <div className="hidden md:flex items-center gap-1">
          {isPending ? (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              Loading...
            </p>
          ) : session ? (
            accountDropdown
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
                  className="h-7 min-w-0 px-4 text-[10px] font-normal text-gray-700 dark:text-gray-200 border-gray-400 dark:border-gray-600 bg-[#eeeeee] dark:bg-gray-800"
                >
                  Register
                </Button>
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span
            className={`w-5 h-0.5 bg-[#24483d] dark:bg-white transition-all duration-200 ${
              isMenuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-[#24483d] dark:bg-white transition-all duration-200 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-[#24483d] dark:bg-white transition-all duration-200 ${
              isMenuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-md transition-all duration-200 ${
          isMenuOpen
            ? "visible opacity-100 translate-y-0"
            : "invisible opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col px-6 py-3 text-sm text-gray-600 dark:text-gray-300">
          {navLinks}
        </ul>

        <div className="px-6 pb-4 space-y-2">
          {isPending ? (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              Loading...
            </p>
          ) : session ? (
            <div className="relative">
              <Button
                isIconOnly
                variant="ghost"
                className="h-8 w-8 min-w-0"
                onPress={() => setIsDropdownOpen((prev) => !prev)}
              >
                <Avatar className="rounded-lg h-8 w-8">
                  <Avatar.Image
                    alt={session?.user?.name || "User"}
                    src={session?.user?.image || ""}
                  />
                  <Avatar.Fallback className="rounded-lg">
                    {session?.user?.name?.charAt(0).toUpperCase() || "U"}
                  </Avatar.Fallback>
                </Avatar>
              </Button>

              {isDropdownOpen && (
                <div className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-1 shadow-sm">
                  <Link
                    href="/dashboard"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      setIsMenuOpen(false);
                    }}
                    className="block px-4 py-2 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-left text-xs text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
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
                  className="w-full h-9 text-xs font-normal text-gray-700 dark:text-gray-200 border-gray-400 dark:border-gray-600 bg-[#eeeeee] dark:bg-gray-800"
                >
                  Register
                </Button>
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
