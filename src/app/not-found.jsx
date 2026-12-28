import Link from "next/link";
import { Button } from "@heroui/react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf8ef] dark:bg-gray-950 px-4">
      <div className="w-full max-w-lg text-center">
        <h1 className="text-8xl font-extrabold tracking-tight text-[#29483C] dark:text-white">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-[#26332C] dark:text-white">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-default-500">
          Looks like this page has wandered off! The page you're looking for
          doesn't exist or may have been moved.
        </p>

        <div className="mt-8 flex justify-center">
          <Link href="/">
            <Button
              className="bg-[#29483C] dark:bg-[#ff684f] px-7 font-medium text-white"
              radius="md"
              size="lg"
            >
              Back to Home
            </Button>
          </Link>
        </div>

        <p className="mt-10 text-xs text-default-400">
          Pawfect — Every Pet Deserves a Loving Home.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
