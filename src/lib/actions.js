"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Get JWT token
export const getAuthToken = async () => {
    const { token } = await auth.api.getToken({
        headers: await headers(),
    });

    return token;
};

// get all pets
export const getAllPets = async () => {
    const res = await fetch("http://localhost:5000/all-pets", {
    });
    return res.json();
};

// get pet details by id
export const getPetDetails = async (params) => {
    const { id } = await params;
    const res = await fetch(`http://localhost:5000/all-pets/${id}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });
    return res.json();
};

// Get pets for Featured Pets section
export const getFeaturedPets = async () => {
    const res = await fetch("http://localhost:5000/featured-pets");
    return res.json();
};

// Update pet details
export const updatePet = async (id, updatedPet) => {
    const res = await fetch(`http://localhost:5000/all-pets/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${await getAuthToken()}`,
        },
        body: JSON.stringify(updatedPet),
    });

    return res.json();
};

// Delete a pet
export const deletePet = async (id) => {
    const res = await fetch(`http://localhost:5000/all-pets/${id}`, {
        method: "DELETE",
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });

    return res.json();
};

// get pets by owner email - My Listings
export const getPetsByOwnerEmail = async (email) => {
    const res = await fetch(
        `http://localhost:5000/all-pets/user/${email}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    }
    );

    return res.json();
};
// get adoption requests by pet id - Requests for one pet
export const getAdoptionRequestsByPetId = async (petId) => {
    const res = await fetch(
        `http://localhost:5000/adoption-requests/pet/${petId}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    }
    );

    return res.json();
};
// Update adoption request status
export const updateAdoptionRequestStatus = async (id, status) => {
    const res = await fetch(`http://localhost:5000/adoption-requests/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${await getAuthToken()}`,
        },
        body: JSON.stringify({ status }),
    });

    return res.json();
};

// get adoption requests by user id - My Requests
export const getAdoptionrequestsByUserId = async (userId) => {
    const res = await fetch(
        `http://localhost:5000/adoption-requests/user/${userId}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    }
    );
    return res.json();
};

// cancel adoption request
export const cancelAdoptionRequest = async (id) => {
    const res = await fetch(
        `http://localhost:5000/adoption-requests/${id}`,
        {
            method: "DELETE",
            headers: {
                authorization: `Bearer ${await getAuthToken()}`,
            }
        }
    );

    return res.json();
};

// Add pet to wishlist
export const addToWishlist = async (petId) => {
    const res = await fetch("http://localhost:5000/wishlist", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${await getAuthToken()}`,
        },
        body: JSON.stringify({ petId }),
    });

    const result = await res.json();

    if (!res.ok) {
        throw new Error(result.message);
    }

    return result;
};

// Get logged-in user's wishlist
export const getWishlist = async () => {
    const res = await fetch("http://localhost:5000/wishlist", {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        },
        cache: "no-store",
    });

    return res.json();
};

// Remove pet from wishlist
export const removeFromWishlist = async (petId) => {
    const res = await fetch(`http://localhost:5000/wishlist/${petId}`, {
        method: "DELETE",
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        },
    });

    return res.json();
};