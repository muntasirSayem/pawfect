import { Suspense } from "react";
import PetDetails from "@/components/PetDetails";
import Loading from "../loading";

const PetDetailsPage = ({ params }) => {
  return (
    <Suspense fallback={<Loading />}>
      <PetDetails params={params} />
    </Suspense>
  );
};

export default PetDetailsPage;
