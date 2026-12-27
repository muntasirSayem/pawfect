"use server";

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
        },
        body: JSON.stringify(updatedPet),
    });

    return res.json();
};

// Delete a pet
export const deletePet = async (id) => {
    const res = await fetch(`http://localhost:5000/all-pets/${id}`, {
        method: "DELETE",
    });

    return res.json();
};

// get pets by owner email
export const getPetsByOwnerEmail = async (email) => {
    const res = await fetch(
        `http://localhost:5000/all-pets/user/${email}`
    );

    return res.json();
};
// get adoption requests by pet id
export const getAdoptionRequestsByPetId = async (petId) => {
    const res = await fetch(
        `http://localhost:5000/adoption-requests/pet/${petId}`
    );

    return res.json();
};
// Update adoption request status
export const updateAdoptionRequestStatus = async (id, status) => {
    const res = await fetch(`http://localhost:5000/adoption-requests/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
    });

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

// get my listings by email
