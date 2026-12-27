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

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#29483C]">My Listings</h1>
        <p className="mt-1 text-sm text-default-500">
          Manage the pets you have listed for adoption.
        </p>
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
