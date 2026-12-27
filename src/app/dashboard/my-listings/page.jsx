import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getPetsByOwnerEmail } from "@/lib/actions";
import MyListingCard from "@/components/MyListingCard";

const MyListings = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const myPets = await getPetsByOwnerEmail(session.user.email);

  const totalListings = myPets.length;
  const availablePets = myPets.filter(
    (pet) => pet.status === "Available"
  ).length;
  const adoptedPets = myPets.filter(
    (pet) => pet.status === "Adopted"
  ).length;

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#29483C]">My Listings</h1>
        <p className="mt-1 text-sm text-default-500">
          Manage the pets you have listed for adoption.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#29483C]/15 bg-white p-5">
          <p className="text-sm text-gray-500">Total Listings</p>
          <h2 className="mt-2 text-3xl font-bold text-[#29483C]">
            {totalListings}
          </h2>
        </div>

        <div className="rounded-xl border border-green-200 bg-green-50 p-5">
          <p className="text-sm text-green-700">Available</p>
          <h2 className="mt-2 text-3xl font-bold text-green-800">
            {availablePets}
          </h2>
        </div>

        <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
          <p className="text-sm text-orange-700">Adopted</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-800">
            {adoptedPets}
          </h2>
        </div>
      </div>

      {myPets.length === 0 ? (
        <div className="w-full rounded-2xl border border-[#29483C]/15 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-[#29483C]">
            No Listings Found
          </h2>
          <p className="mt-2 text-sm text-default-500">
            You haven't added any pets yet.
          </p>
        </div>
      ) : (
        <div className="flex w-full flex-col gap-4">
          {myPets.map((myPet) => (
            <MyListingCard key={myPet._id} myPet={myPet} />
          ))}
        </div>
      )}
    </div>
  );
};

const MyListingsPage = () => {
  return (
    <Suspense
      fallback={<p className="text-sm text-default-500">Loading listings...</p>}
    >
      <MyListings />
    </Suspense>
  );
};

export default MyListingsPage;