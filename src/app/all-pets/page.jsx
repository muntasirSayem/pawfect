import SearchFilterSort from "@/components/SearchFilterSort";
import { getAllPets } from "@/lib/actions";

const AllPetsPage = async () => {
  const pets = await getAllPets();

  return (
    <div className="min-h-screen bg-[#faf8ef] px-4 py-10 dark:bg-gray-950 sm:px-6 lg:px-8">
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

        <SearchFilterSort initialPets={pets} />
      </div>
    </div>
  );
};

export default AllPetsPage;
