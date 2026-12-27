import { Card, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import PetRequestsModal from "./PetRequestsModal";

const MyListingCard = ({ myPet }) => {
  const { _id, petName, imageUrl, adoptionFee } = myPet;

  return (
    <Card className="w-full rounded-lg border border-[#29483C]/15 bg-white px-4 py-3 shadow-sm">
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
            <h2 className="text-base font-semibold text-[#29483C]">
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
            <Button size="sm" color="warning" variant="flat" radius="sm">
              Edit
            </Button>
          </Link>

          <Link href={`/all-pets/${_id}`}>
            <Button size="sm" className="bg-[#29483C] text-white" radius="sm">
              View
            </Button>
          </Link>

          <Button size="sm" color="danger" variant="danger" radius="sm">
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MyListingCard;
