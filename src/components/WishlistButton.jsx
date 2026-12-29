"use client";

import { Button } from "@heroui/react";
import { Heart } from "@gravity-ui/icons";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { addToWishlist, getWishlist, removeFromWishlist } from "@/lib/actions";

const WishlistButton = ({ petId, onRemove }) => {
  const { data: session, isPending } = authClient.useSession();

  const [isLoading, setIsLoading] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Check wishlist only when user is logged in
  useEffect(() => {
    if (isPending || !session) return;

    const checkWishlist = async () => {
      try {
        const wishlist = await getWishlist();
        const exists = wishlist.some((item) => item.petId === petId);

        setIsWishlisted(exists);
      } catch (error) {
        console.error("Wishlist Error:", error);
      }
    };

    checkWishlist();
  }, [petId, session, isPending]);

  // Add or remove pet from wishlist
  const handleWishlist = async () => {
    setIsLoading(true);

    try {
      if (isWishlisted) {
        const result = await removeFromWishlist(petId);

        if (result.deletedCount > 0) {
          setIsWishlisted(false);
          toast.success("Pet removed from wishlist!");
          onRemove?.();
        } else {
          toast.error("Failed to remove pet from wishlist.");
        }
      } else {
        const result = await addToWishlist(petId);

        if (
          result.message === "Pet owners cannot add their own pets to wishlist!"
        ) {
          toast.error(result.message);
          return;
        }

        if (result.message === "This pet is already adopted.") {
          toast.error(result.message);
          return;
        }

        if (result.message === "Pet already exists in wishlist") {
          setIsWishlisted(true);
          toast.error("This pet is already in your wishlist.");
        } else if (result.insertedId) {
          setIsWishlisted(true);
          toast.success("Pet added to wishlist!");
        } else {
          toast.error("Failed to add pet to wishlist.");
        }
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  const wishlistButton = (
    <Button
      isIconOnly
      size="sm"
      radius="full"
      isDisabled={isLoading || isPending}
      onPress={session ? handleWishlist : undefined}
      className={`absolute top-3 right-3 z-10 ${
        isWishlisted ? "bg-red-500 text-white" : "bg-white text-red-500"
      }`}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart className="size-5" />
    </Button>
  );

  // Redirect logged-out users to login
  if (!isPending && !session) {
    return <Link href="/auth/login">{wishlistButton}</Link>;
  }

  return wishlistButton;
};

export default WishlistButton;
