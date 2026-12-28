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
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getAuthToken } from "@/lib/actions";

const AddPetForm = () => {
  const { data: session } = authClient.useSession();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/all-pets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${await getAuthToken()}`,
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.status === 409) {
        toast.error(result.message);
        return;
      }

      if (res.ok) {
        toast.success("Successfully added a new pet!");
        form.reset();
        window.location.href = "/dashboard/my-listings";
      } else {
        toast.error("Failed to add a new pet!");
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8ef] dark:bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#24483d] dark:text-white sm:text-3xl">
            Add a New Pet
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Share a pet looking for a loving home.
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-gray-900 p-5 shadow-sm sm:p-8">
          <h2 className="mb-6 border-b border-gray-100 dark:border-gray-700 pb-3 text-sm font-semibold text-[#24483d] dark:text-white">
            Basic Information
          </h2>

          <Form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextField name="petName" isRequired>
                <Label>Pet Name</Label>
                <Input
                  placeholder="e.g. Milo"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <Select name="species" isRequired placeholder="Select species">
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

              <TextField name="breed">
                <Label>Breed</Label>
                <Input
                  placeholder="e.g. Golden Retriever"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <TextField name="age" isRequired>
                <Label>Age</Label>
                <Input
                  placeholder="e.g. 2 years"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <Select name="gender" isRequired placeholder="Select gender">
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

              <TextField name="imageUrl" type="url">
                <Label>Image URL</Label>
                <Input
                  placeholder="Paste image URL"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <Select
                name="healthStatus"
                isRequired
                placeholder="Select health status"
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

              <TextField name="location" isRequired>
                <Label>Location</Label>
                <Input
                  placeholder="e.g. Dhaka, Bangladesh"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <TextField name="adoptionFee" type="number">
                <Label>Adoption Fee (৳)</Label>
                <Input
                  placeholder="Enter adoption fee"
                  min="0"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>

              <TextField
                key={session?.user?.email || "no-session"}
                name="ownerEmail"
                type="email"
                defaultValue={session?.user?.email || ""}
              >
                <Label>Owner Email (Read Only)</Label>
                <Input
                  type="email"
                  readOnly
                  placeholder="Sign in to load your email"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm"
                />
                <FieldError />
              </TextField>
            </div>

            <TextField name="description" isRequired>
              <Label>Description</Label>
              <TextArea
                placeholder="Tell people about this pet, its personality, habits and care needs..."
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
                is correct before publishing your listing.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="submit"
                className="bg-[#24483d] dark:bg-[#ff684f] px-8 font-medium text-white"
                radius="sm"
              >
                Add Pet
              </Button>

              <p className="text-xs text-gray-400">
                Make sure all required fields are completed.
              </p>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default AddPetForm;
