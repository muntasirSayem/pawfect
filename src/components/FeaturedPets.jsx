import { getFeaturedPets } from "@/lib/actions";
import PetCard from "@/components/PetCard";

const FeaturedPets = async () => {
  const featuredPets = await getFeaturedPets();

  return (
    <section className="bg-[#faf8ef] dark:bg-gray-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[#29483C] dark:text-white">
            Featured Pets
          </h2>
          <p className="mt-2 text-sm text-default-500">
            Meet our newest friends looking for a loving home.
          </p>
        </div>

        {featuredPets.length === 0 ? (
          <p className="py-10 text-center text-default-500">
            No pets available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPets.map((pet) => (
              <PetCard key={pet._id} pet={pet} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedPets;
