"use client";

import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";
import Image from "next/image";
import WishlistButton from "./WishlistButton";

const PetCard = ({ pet }) => {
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

  return (
    <Card className="w-full flex flex-col shadow-sm rounded-xl overflow-hidden p-0 border border-default-200 bg-white dark:bg-gray-900">
      <div className="relative w-full aspect-square overflow-hidden">
        <Chip
          size="sm"
          className={`absolute top-3 left-3 z-10 text-xs font-medium ${
            status === "Adopted"
              ? "bg-red-100 text-red-700"
              : "bg-[#F0F6ED] text-[#526B52]"
          }`}
        >
          {status === "Adopted" ? "Adopted" : "Available"}
        </Chip>

        {/* Wishlist button */}
        <WishlistButton petId={_id} />

        <Image
          src={imageUrl}
          alt={petName}
          width={400}
          height={400}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-[#26332C] dark:text-white">
            {petName}
          </h3>

          <span className="text-xs text-default-500">{age}</span>
        </div>

        <p className="text-xs text-default-500 mt-1">{breed}</p>

        <div className="flex items-center gap-2 mt-3 text-xs text-default-500">
          <span>{gender?.charAt(0).toUpperCase() + gender?.slice(1)}</span>
          <span>·</span>
          <span>{location}</span>
        </div>

        <p className="text-sm font-semibold text-[#315B48] dark:text-green-400 mt-4">
          {Number(adoptionFee) === 0 ? "No adoption fee" : `৳${adoptionFee}`}
        </p>

        <Link href={`/all-pets/${_id}`} className="block">
          <Button
            size="sm"
            radius="md"
            className="w-full mt-4 bg-[#292929] dark:bg-[#ff684f] text-white font-medium"
          >
            View details
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default PetCard;
