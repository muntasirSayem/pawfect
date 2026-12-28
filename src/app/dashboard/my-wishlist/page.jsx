import { Suspense } from "react";
import { getWishlist } from "@/lib/actions";
import WishlistCard from "@/components/WishlistCard";
import Loading from "@/app/all-pets/loading";

const WishlistContent = async () => {
  const wishlist = await getWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="w-full rounded-2xl border border-[#29483C]/15 dark:border-gray-700 bg-white dark:bg-gray-900 p-10 text-center">
        <h2 className="text-lg font-semibold text-[#29483C] dark:text-white">
          Your Wishlist is Empty
        </h2>

        <p className="mt-2 text-sm text-default-500">
          You haven't added any pets to your wishlist yet.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {wishlist.map((item) => (
        <WishlistCard key={item._id} pet={item.pet} />
      ))}
    </div>
  );
};

const MyWishlistPage = () => {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#29483C] dark:text-white">
          My Wishlist
        </h1>

        <p className="mt-1 text-sm text-default-500">
          Manage your favorite pets in one place.
        </p>
      </div>

      <Suspense fallback={<Loading></Loading>}>
        <WishlistContent />
      </Suspense>
    </div>
  );
};

export default MyWishlistPage;
