import { Button, Card, FieldError, Form, Input, Label, TextArea, TextField } from "@heroui/react";

const AdoptionForm = () => {
  return (
    <Card className="w-full p-4 sm:p-5 border border-default-200 shadow-sm rounded-2xl">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#29483C]">
          Ready to adopt {pet.petName}?
        </h2>

        <p className="text-xs text-default-400 mt-1">
          Tell us a little about your plan to welcome {pet.petName} home.
        </p>
      </div>

      <Form className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <TextField name="name" isRequired className="w-full">
            <Label>Your name</Label>
            <Input placeholder="Your account name" className="w-full" />
            <FieldError />
          </TextField>

          <TextField name="email" type="email" isRequired className="w-full">
            <Label>Email address</Label>
            <Input placeholder="you@example.com" className="w-full" />
            <FieldError />
          </TextField>
        </div>

        <TextField name="pickupDate" isRequired className="w-full">
          <Label>Pickup date</Label>
          <Input type="date" className="w-full" />
          <FieldError />
        </TextField>

        <TextField name="message" isRequired className="w-full">
          <Label>Message to the pet owner</Label>
          <TextArea
            placeholder={`Share why you would love to adopt ${pet.petName}...`}
            className="w-full min-h-24 bg-[#F1F4EA]"
          />
          <FieldError />
        </TextField>

        <Button
          type="submit"
          className="w-full bg-[#292929] text-white"
          radius="md"
        >
          Submit adoption request
        </Button>

        <p className="text-[10px] text-default-400">
          Your request will be sent with Pending status.
        </p>
      </Form>
    </Card>
  );
};

export default AdoptionForm;
