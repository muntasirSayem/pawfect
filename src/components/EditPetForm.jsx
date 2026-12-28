"use client";

import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import { ArrowLeft } from "@gravity-ui/icons";
import Link from "next/link";
import toast from "react-hot-toast";
import { updatePet } from "@/lib/actions";

const EditPetForm = ({ pet }) => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());

      const result = await updatePet(pet._id, data);

      if (result.modifiedCount > 0 || result.matchedCount > 0) {
        toast.success("Pet details updated successfully!");
        window.location.href = "/dashboard/my-listings";
      } else {
        toast.error("Failed to update pet details!");
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8ef] dark:bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full">
        <div className="mb-5">
          <Link
            href="/dashboard/my-listings"
            aria-label="Back to My Listings"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#24483d]/15 dark:border-gray-700 bg-white dark:bg-gray-900 text-[#24483d] dark:text-white transition hover:bg-[#24483d] hover:text-white dark:hover:bg-[#ff684f]"
          >
            <ArrowLeft size={20} />
          </Link>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
            Update Pet Details
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Update your pet's information.
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-gray-900 p-5 shadow-sm sm:p-8">
          <h2 className="mb-6 border-b border-gray-100 dark:border-gray-700 pb-3 text-sm font-semibold text-[#24483d] dark:text-white">
            Basic Information
          </h2>

          <Form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextField name="petName" isRequired defaultValue={pet.petName}>
                <Label>Pet Name</Label>
                <Input className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm" />
                <FieldError />
              </TextField>

              <Select
                name="species"
                isRequired
                placeholder="Select species"
                defaultValue={pet.species?.toLowerCase()}
              >
                <Label>Species</Label>
                <Select.Trigger className="flex min-h-10 w-full items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="dog" textValue="Dog">
                      Dog
                    </ListBox.Item>
                    <ListBox.Item id="cat" textValue="Cat">
                      Cat
                    </ListBox.Item>
                    <ListBox.Item id="bird" textValue="Bird">
                      Bird
                    </ListBox.Item>
                    <ListBox.Item id="rabbit" textValue="Rabbit">
                      Rabbit
                    </ListBox.Item>
                    <ListBox.Item id="other" textValue="Other">
                      Other
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
                <FieldError />
              </Select>

              <TextField name="breed" defaultValue={pet.breed}>
                <Label>Breed</Label>
                <Input className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm" />
                <FieldError />
              </TextField>

              <TextField name="age" isRequired defaultValue={pet.age}>
                <Label>Age</Label>
                <Input className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm" />
                <FieldError />
              </TextField>

              <Select
                name="gender"
                isRequired
                placeholder="Select gender"
                defaultValue={pet.gender?.toLowerCase()}
              >
                <Label>Gender</Label>
                <Select.Trigger className="flex min-h-10 w-full items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="male" textValue="Male">
                      Male
                    </ListBox.Item>
                    <ListBox.Item id="female" textValue="Female">
                      Female
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
                <FieldError />
              </Select>

              <TextField name="imageUrl" type="url" defaultValue={pet.imageUrl}>
                <Label>Image URL</Label>
                <Input className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm" />
                <FieldError />
              </TextField>

              <Select
                name="healthStatus"
                isRequired
                placeholder="Select health status"
                defaultValue={
                  pet.healthStatus === "Needs Special Care"
                    ? "special-care"
                    : pet.healthStatus?.toLowerCase().replaceAll(" ", "-")
                }
              >
                <Label>Health Status</Label>
                <Select.Trigger className="flex min-h-10 w-full items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="healthy" textValue="Healthy">
                      Healthy
                    </ListBox.Item>
                    <ListBox.Item
                      id="under-treatment"
                      textValue="Under Treatment"
                    >
                      Under Treatment
                    </ListBox.Item>
                    <ListBox.Item
                      id="special-care"
                      textValue="Needs Special Care"
                    >
                      Needs Special Care
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
                <FieldError />
              </Select>

              <Select
                name="vaccinationStatus"
                isRequired
                placeholder="Select vaccination status"
                defaultValue={pet.vaccinationStatus
                  ?.toLowerCase()
                  .replaceAll(" ", "-")}
              >
                <Label>Vaccination Status</Label>
                <Select.Trigger className="flex min-h-10 w-full items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="vaccinated" textValue="Vaccinated">
                      Vaccinated
                    </ListBox.Item>
                    <ListBox.Item
                      id="not-vaccinated"
                      textValue="Not Vaccinated"
                    >
                      Not Vaccinated
                    </ListBox.Item>
                    <ListBox.Item
                      id="partially-vaccinated"
                      textValue="Partially Vaccinated"
                    >
                      Partially Vaccinated
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
                <FieldError />
              </Select>

              <TextField name="location" isRequired defaultValue={pet.location}>
                <Label>Location</Label>
                <Input className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm" />
                <FieldError />
              </TextField>

              <TextField
                name="adoptionFee"
                type="number"
                defaultValue={String(pet.adoptionFee)}
              >
                <Label>Adoption Fee (৳)</Label>
                <Input
                  min="0"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <TextField
                name="ownerEmail"
                type="email"
                defaultValue={pet.ownerEmail}
              >
                <Label>Owner Email (Read Only)</Label>
                <Input
                  type="email"
                  readOnly
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>
            </div>

            <TextField
              name="description"
              isRequired
              defaultValue={pet.description}
            >
              <Label>Description</Label>
              <TextArea
                rows={4}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
              />
              <FieldError />
            </TextField>

            <div className="rounded-lg bg-[#f0f4eb] dark:bg-gray-800 p-4">
              <p className="text-xs font-semibold text-[#24483d] dark:text-white">
                Pet Adoption Notice
              </p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                Please provide accurate pet details. Make sure all information
                is correct before updating your listing.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="submit"
                className="bg-[#24483d] dark:bg-[#ff684f] px-8 font-medium text-white"
                radius="sm"
              >
                Update Pet
              </Button>

              <p className="text-xs text-gray-400 dark:text-gray-500">
                Make sure all required fields are completed.
              </p>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default EditPetForm;
