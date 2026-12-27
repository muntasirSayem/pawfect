import { getPetDetails } from "@/lib/actions";
import { Card, Chip } from "@heroui/react";
import Image from "next/image";
import AdoptionForm from "./AdoptionForm";

const PetDetails = async ({ params }) => {
  const pet = await getPetDetails(params);

  const {
    petName,
    imageUrl,
    species,
    breed,
    age,
    gender,
    healthStatus,
    vaccinationStatus,
    location,
    adoptionFee,
    description,
    status,
  } = pet;

  return (
    <div className="min-h-screen bg-[#faf8ef] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
            <Image
              src={imageUrl}
              alt={petName}
              fill
              className="object-cover"
              preload
            />

            <Chip
              size="sm"
              className={`absolute left-4 top-4 z-10 ${
                status === "Adopted"
                  ? "bg-red-100 text-red-700"
                  : "bg-[#F0F6ED] text-[#526B52]"
              }`}
            >
              {status === "Adopted" ? "Adopted" : "Available"}
            </Chip>
          </div>

          <div className="mt-6">
            <h1 className="text-3xl font-bold text-[#26332C]">{petName}</h1>

            <p className="mt-2 text-sm text-default-500">
              {breed} · {age} · {gender.toUpperCase()}
            </p>

            <div className="mt-6">
              <h2 className="text-xl font-semibold text-[#26332C]">
                About {petName}
              </h2>
              <p className="mt-3 leading-7 text-default-600">{description}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Card className="rounded-2xl border border-default-200 p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold text-[#26332C]">
              Pet Information
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-default-500">Species</span>
                <span className="font-medium text-[#26332C]">
                  {species.toUpperCase()}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-default-500">Breed</span>
                <span className="font-medium text-[#26332C]">{breed}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-default-500">Age</span>
                <span className="font-medium text-[#26332C]">{age}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-default-500">Gender</span>
                <span className="font-medium text-[#26332C]">
                  {gender.toUpperCase()}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-default-500">Health Status</span>
                <span className="font-medium text-[#26332C]">
                  {healthStatus.toUpperCase()}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-default-500">Vaccination</span>
                <span className="font-medium text-[#26332C]">
                  {vaccinationStatus.toUpperCase()}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-default-500">Location</span>
                <span className="font-medium text-[#26332C]">{location}</span>
              </div>

              <div className="flex justify-between gap-4 border-t border-default-200 pt-4">
                <span className="text-default-500">Adoption Fee</span>
                <span className="font-semibold text-[#315B48]">
                  {Number(adoptionFee) === 0
                    ? "No adoption fee"
                    : `৳${adoptionFee}`}
                </span>
              </div>
            </div>
          </Card>

          {status !== "Adopted" && <AdoptionForm pet={pet} />}
        </div>
      </div>
    </div>
  );
};

export default PetDetails;
