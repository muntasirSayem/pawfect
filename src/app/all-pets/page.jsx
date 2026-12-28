import { Suspense } from "react";
import PetCard from "@/components/PetCard";
import { getAllPets } from "@/lib/actions";
import Loading from "./loading";

const PetList = async () => {
  const pets = await getAllPets();

  return (
    <>
      <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">
        Showing {pets.length} lovely pets.
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pets.map((pet) => (
          <PetCard key={pet._id} pet={pet} />
        ))}
      </div>
    </>
  );
};

const AllPetsPage = () => {
  return (
    <div className="min-h-screen bg-[#faf8ef] dark:bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#c18b55]">
            Find Your Companion
          </p>

          <h1 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
            Pets looking for a home
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Find your perfect companion and give them a loving home.
          </p>
        </div>

        <Suspense fallback={<Loading></Loading>}>
          <PetList />
        </Suspense>
      </div>
    </div>
  );
};

export default AllPetsPage;
