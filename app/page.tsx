import HeroSection from '@/components/home/HeroSection'
import EmotionZone from '@/components/home/EmotionZone'
import FeaturedExperiences from '@/components/home/FeaturedExperiences'
import CommunityWall from '@/components/home/CommunityWall'
import JourneyTimeline from '@/components/home/JourneyTimeline'
import HomeFooter from '@/components/home/HomeFooter'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EmotionZone />
      <FeaturedExperiences />
      <CommunityWall />
      <JourneyTimeline />
      <HomeFooter />
    </>
  )
}
