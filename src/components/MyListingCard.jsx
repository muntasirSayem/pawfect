"use client";

import { Card, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { deletePet } from "@/lib/actions";
import PetRequestsModal from "./PetRequestsModal";
import DeletePetModal from "./DeletePetModal";

const MyListingCard = ({ myPet }) => {
  const { _id, petName, imageUrl, adoptionFee } = myPet;
  const [isDeleted, setIsDeleted] = useState(false);

  const handleDelete = async () => {
    const result = await deletePet(_id);

    if (result.deletedCount > 0) {
      setIsDeleted(true);
      toast.success("Pet deleted successfully!");
    } else {
      toast.error("Failed to delete pet!");
    }
  };

  if (isDeleted) return null;

  return (
    <Card className="w-full rounded-lg border border-[#29483C]/15 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4 sm:w-1/3">
          <Image
            src={imageUrl}
            alt={petName}
            width={64}
            height={64}
            className="h-16 w-16 rounded-md object-cover"
          />

          <div>
            <h2 className="text-base font-semibold text-[#29483C] dark:text-white">
              {petName}
            </h2>
            <p className="text-sm text-default-500">
              Adoption Fee: ৳{adoptionFee}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <PetRequestsModal myPet={myPet} />

          <Link href={`/dashboard/my-listings/edit/${_id}`}>
            <Button size="sm" color="warning" variant="outline" radius="sm">
              Edit
            </Button>
          </Link>

          <Link href={`/all-pets/${_id}`}>
            <Button
              size="sm"
              className="bg-[#29483C] dark:bg-[#ff684f] text-white"
              radius="sm"
            >
              View
            </Button>
          </Link>

          <DeletePetModal petName={petName} onConfirm={handleDelete} />
        </div>
      </div>
    </Card>
  );
};

export default MyListingCard;
