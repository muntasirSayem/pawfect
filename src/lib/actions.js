"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Production and local backend URL
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Get JWT token
export const getAuthToken = async () => {
    const { token } = await auth.api.getToken({
        headers: await headers(),
    });

    return token;
};

// Get all pets with search, species filter and sorting
export const getAllPets = async (search = "", species = "", sort = "") => {
    const params = new URLSearchParams();

    if (search) params.append("search", search);
    if (species) params.append("species", species);
    if (sort) params.append("sort", sort);

    const res = await fetch(`${API_URL}/all-pets?${params.toString()}`);

    return res.json();
};

// Get pet details by id
export const getPetDetails = async (params) => {
    const { id } = await params;

    const res = await fetch(`${API_URL}/all-pets/${id}`, {
    });

    return res.json();
};

// Get pets for Featured Pets section
export const getFeaturedPets = async () => {
    const res = await fetch(`${API_URL}/featured-pets`);
    return res.json();
};

// Update pet details
export const updatePet = async (id, updatedPet) => {
    const res = await fetch(`${API_URL}/all-pets/${id}`, {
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
    const res = await fetch(`${API_URL}/all-pets/${id}`, {
        method: "DELETE",
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });

    return res.json();
};

// Get pets by owner email - My Listings
export const getPetsByOwnerEmail = async (email) => {
    const res = await fetch(`${API_URL}/all-pets/user/${email}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });

    return res.json();
};

// Get adoption requests by pet id - Requests for one pet
export const getAdoptionRequestsByPetId = async (petId) => {
    const res = await fetch(`${API_URL}/adoption-requests/pet/${petId}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });

    return res.json();
};

// Update adoption request status
export const updateAdoptionRequestStatus = async (id, status) => {
    const res = await fetch(`${API_URL}/adoption-requests/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${await getAuthToken()}`,
        },
        body: JSON.stringify({ status }),
    });

    return res.json();
};

// Get adoption requests by user id - My Requests
export const getAdoptionrequestsByUserId = async (userId) => {
    const res = await fetch(`${API_URL}/adoption-requests/user/${userId}`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });

    return res.json();
};

// Cancel adoption request
export const cancelAdoptionRequest = async (id) => {
    const res = await fetch(`${API_URL}/adoption-requests/${id}`, {
        method: "DELETE",
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        }
    });

    return res.json();
};

// Add pet to wishlist
export const addToWishlist = async (petId) => {
    const res = await fetch(`${API_URL}/wishlist`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${await getAuthToken()}`,
        },
        body: JSON.stringify({ petId }),
    });

    const result = await res.json();

    return result;
};

// Get logged-in user's wishlist
export const getWishlist = async () => {
    const res = await fetch(`${API_URL}/wishlist`, {
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        },
        cache: "no-store",
    });

    const result = await res.json();

    // Return wishlist array only
    return Array.isArray(result) ? result : [];
};

// Remove pet from wishlist
export const removeFromWishlist = async (petId) => {
    const res = await fetch(`${API_URL}/wishlist/${petId}`, {
        method: "DELETE",
        headers: {
            authorization: `Bearer ${await getAuthToken()}`,
        },
    });

    return res.json();
};