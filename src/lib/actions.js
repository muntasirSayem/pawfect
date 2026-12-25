"use server";

import toast from "react-hot-toast";

// get all pets
export const getAllPets = async () => {
    const res = await fetch("http://localhost:5000/all-pets");
    return res.json();
};

// get pet details by id
export const getPetDetails = async (params) => {
    const { id } = await params;
    const res = await fetch(`http://localhost:5000/all-pets/${id}`);
    return res.json();
};

// get adoption requests by user id
export const getAdoptionrequestsByUserId = async (userId) => {
    const res = await fetch(
        `http://localhost:5000/adoption-requests/user/${userId}`
    );
    return res.json();
};

// cancel adoption request
export const cancelAdoptionRequest = async (id) => {
    const res = await fetch(
        `http://localhost:5000/adoption-requests/${id}`,
        {
            method: "DELETE",
        }
    );

    return res.json();
};