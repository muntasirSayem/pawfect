"use client";

import {
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getAuthToken } from "@/lib/actions";

const AdoptionForm = ({ pet }) => {
  const { data: session } = authClient.useSession();

  // adoption form submission
  const handleAdoptionSubmit = async (e) => {
    e.preventDefault();

    if (!session) {
      window.location.href = "/auth/login";
      return;
    }

    const form = e.currentTarget;

    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      data.petId = pet._id;
      data.requestDate = new Date().toISOString().split("T")[0];
      data.status = "Pending";
      data.userId = session?.user?.id;

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/adoption-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${await getAuthToken()}`,
          },
          body: JSON.stringify(data),
        },
      );

      const result = await res.json();

      if (res.status === 403 || res.status === 409) {
        toast.error(result.message);
        return;
      }

      if (res.ok) {
        toast.success("Successfully requested for adoption!");
        form.reset();
        window.location.href = "/dashboard/my-requests";
      } else {
        toast.error("Failed to request for adoption!");
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <Card className="w-full p-4 sm:p-5 border border-default-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm rounded-2xl">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#29483C] dark:text-white">
          Ready to adopt {pet.petName}?
        </h2>

        <p className="text-xs text-default-400 mt-1">
          Tell us a little about your plan to welcome {pet.petName} home.
        </p>
      </div>

      <Form onSubmit={handleAdoptionSubmit} className="flex flex-col gap-4">
        <TextField name="petName" className="w-full">
          <Label>Pet name</Label>
          <Input
            name="petName"
            value={pet.petName || ""}
            readOnly
            className="w-full"
          />
        </TextField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <TextField name="name" isRequired className="w-full">
            <Label>Your name</Label>
            <Input
              name="name"
              value={session?.user?.name || ""}
              readOnly
              placeholder="Your name"
              className="w-full"
            />
            <FieldError />
          </TextField>

          <TextField name="email" type="email" isRequired className="w-full">
            <Label>Email address</Label>
            <Input
              name="email"
              value={session?.user?.email || ""}
              readOnly
              placeholder="you@example.com"
              className="w-full"
            />
            <FieldError />
          </TextField>
        </div>

        <TextField name="pickupDate" isRequired className="w-full">
          <Label>Pickup date</Label>
          <Input name="pickupDate" type="date" className="w-full" />
          <FieldError />
        </TextField>

        <TextField name="message" className="w-full">
          <Label>Message to the pet owner</Label>
          <TextArea
            name="message"
            placeholder={`Share why you would love to adopt ${pet.petName}...`}
            className="w-full min-h-24 bg-[#F1F4EA] dark:bg-gray-800"
          />
        </TextField>

        <Button
          type="submit"
          className="w-full bg-[#292929] dark:bg-[#ff684f] text-white"
          radius="md"
        >
          Adopt Now
        </Button>

        <p className="text-[10px] text-default-400">
          Your request will be sent with Pending status.
        </p>
      </Form>
    </Card>
  );
};

export default AdoptionForm;
