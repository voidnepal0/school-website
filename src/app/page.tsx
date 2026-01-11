import AdmissionsSection from "@/component/Home/AdmissionSection";
import Facilities from "@/component/Home/Facilities";
import HomeHeader from "@/component/Home/HomeHeader";
import MajorAchievements from "@/component/Home/MajorAchievment";
import PrincipalMessage from "@/component/Home/Message";
import ProgramsWeOffer from "@/component/Home/ProgramCard";
import Testimonials from "@/component/Home/Testimonial";
import WhyChooseMathematica from "@/component/Home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <HomeHeader />
      <WhyChooseMathematica />
      <Facilities />
      <PrincipalMessage/>
      <MajorAchievements />
      <ProgramsWeOffer/>
      <AdmissionsSection/>
      <Testimonials/>

    </>
  );
}
