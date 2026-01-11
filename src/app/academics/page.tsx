import Hero from "@/component/academics/hero"
import MajorAchievements from "@/component/Home/MajorAchievment"
import ProgramsWeOffer from "@/component/Home/ProgramCard"

const page = () => {
  return (
    <div><Hero />
          <ProgramsWeOffer/>
          <MajorAchievements/>

    </div>
  )
}

export default page