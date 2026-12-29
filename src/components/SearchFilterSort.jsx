"use client";

import { useEffect, useState } from "react";
import PetCard from "@/components/PetCard";
import { getAllPets } from "@/lib/actions";

const SearchFilterSort = ({ initialPets }) => {
  const [pets, setPets] = useState(initialPets);
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPets = async () => {
      setLoading(true);

      try {
        const result = await getAllPets(search, species, sort);
        setPets(result);
      } catch (error) {
        console.error("Failed to fetch pets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, [search, species, sort]);

  return (
    <div>
      {/* Search, Species Filter and Sorting */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <input
          type="text"
          placeholder="Search by pet name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#29483c] dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        />

        <select
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#29483c] dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        >
          <option value="">All Species</option>
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
          <option value="bird">Bird</option>
          <option value="rabbit">Rabbit</option>
          <option value="other">Other</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#29483c] dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        >
          <option value="">Newest First</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="fee-low">Adoption Fee: Low to High</option>
          <option value="fee-high">Adoption Fee: High to Low</option>
        </select>
      </div>

      <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">
        {loading ? "Loading pets..." : `Showing ${pets.length} lovely pets.`}
      </p>

      {pets.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet) => (
            <PetCard key={pet._id} pet={pet} />
          ))}
        </div>
      ) : (
        !loading && (
          <p className="py-10 text-center text-gray-500 dark:text-gray-400">
            No pets found.
          </p>
        )
      )}
    </div>
  );
};

export default SearchFilterSort;
