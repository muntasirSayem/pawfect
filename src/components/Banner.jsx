"use client";

import { Button } from "@heroui/react";
import Link from "next/link";

const Banner = () => {
  return (
    <div className="w-full bg-[#faf8ef] dark:bg-gray-950 px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="mb-4 text-[10px] font-medium uppercase tracking-wider text-[#d18b70]">
          Find Your Forever Friend
        </p>

        <h1 className="max-w-xl text-3xl font-bold leading-tight text-[#24483d] dark:text-white sm:text-4xl md:text-5xl">
          A little love
          <br />
          changes everything.
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400 sm:text-base">
          Meet your new best friend. Explore pets looking for a safe, kind home
          and make a difference that lasts a lifetime.
        </p>

        <Link href="/all-pets">
          <Button
            className="mt-7 bg-[#292929] dark:bg-[#ff684f] px-6 text-white"
            radius="sm"
            size="md"
          >
            Explore pets <span className="ml-2">→</span>
          </Button>
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-[#52675e] dark:text-gray-300">
          <span>✓ Verified listings</span>
          <span>✓ Responsible adoption</span>
        </div>
      </div>
    </div>
  );
};

export default Banner;
