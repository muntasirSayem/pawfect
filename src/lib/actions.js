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

//  add a new pet
export const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const res = await fetch("http://localhost:5000/all-pets", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const result = await res.json();
    toast.success('Successfully added a new pet!');
};

