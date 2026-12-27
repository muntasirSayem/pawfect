import { Suspense } from "react";
import { getPetDetails } from "@/lib/actions";
import EditPetForm from "@/components/EditPetForm";

const EditPetContent = async ({ params }) => {
  const { id } = await params;
  const pet = await getPetDetails({ id });

  return <EditPetForm pet={pet} />;
};

const EditPetPage = ({ params }) => {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-default-500">Loading pet details...</p>
      }
    >
      <EditPetContent params={params} />
    </Suspense>
  );
};

export default EditPetPage;
