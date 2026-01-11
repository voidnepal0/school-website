import BoardOfDirectors from '@/component/About/BoardOfDirectors'
import IntroductionSection from '@/component/About/Hero'
import VisionMissionApproach from '@/component/About/VisionMissionApproach'
import JourneySoFar from '@/component/About/JourneySoFar'

const page = () => {
  return (
    <div>
      <IntroductionSection />
      <VisionMissionApproach />
      <JourneySoFar/>
      <BoardOfDirectors />
      
    </div>
  )
}

export default page