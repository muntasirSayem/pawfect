import Banner from "@/components/Banner"
import CareTips from "@/components/CareTips";
import FeaturedPets from "@/components/FeaturedPets";
import WhyAdopt from "@/components/WhyAdopt";
import { Suspense } from "react";
import Loading from "./all-pets/loading";
import SuccessStories from "@/components/SuccessStories";
import PetAdoptionProcess from "@/components/PetAdoptionProcess";
import PetOwnership from "@/components/PetOwnership";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <Suspense fallback={<Loading></Loading>}>
        <FeaturedPets />
      </Suspense>
      <WhyAdopt></WhyAdopt>
      <CareTips></CareTips>
      <PetAdoptionProcess></PetAdoptionProcess>
      <PetOwnership></PetOwnership>
      <SuccessStories></SuccessStories>
    </div>
  );
}
