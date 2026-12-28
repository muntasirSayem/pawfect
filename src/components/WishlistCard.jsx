"use client";

import Link from "next/link";
import Image from "next/image";
import { Button, Chip } from "@heroui/react";
import WishlistButton from "./WishlistButton";
import { useState } from "react";

const WishlistCard = ({ pet }) => {
  const [isVisible, setIsVisible] = useState(true);

  const {
    _id,
    petName,
    imageUrl,
    breed,
    age,
    gender,
    location,
    adoptionFee,
    status,
  } = pet;

  if (!isVisible) return null;

  return (
    <div className="flex w-full items-center gap-4 rounded-xl border border-[#29483C]/15 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
      {/* Pet image */}
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={imageUrl}
          alt={petName}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>

      {/* Pet information */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-base font-semibold text-[#29483C] dark:text-white">
            {petName}
          </h3>

          <Chip
            size="sm"
            className={
              status === "Adopted"
                ? "bg-red-100 text-red-700"
                : "bg-[#F0F6ED] text-[#526B52]"
            }
          >
            {status === "Adopted" ? "Adopted" : "Available"}
          </Chip>
        </div>

        <p className="relative mt-1 text-xs text-default-500">
          {breed} · {age}
          <WishlistButton petId={_id} onRemove={() => setIsVisible(false)} />
        </p>

        <p className="mt-1 text-xs text-default-500">
          {gender} · {location}
        </p>

        <p className="mt-2 text-sm font-semibold text-[#315B48] dark:text-green-400">
          {Number(adoptionFee) === 0 ? "No adoption fee" : `৳${adoptionFee}`}
        </p>

        <div className="mt-2 flex items-center gap-2">
          <Link href={`/all-pets/${_id}`}>
            <Button
              size="sm"
              className="bg-[#29483C] text-white dark:bg-[#ff684f]"
            >
              View details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WishlistCard;
