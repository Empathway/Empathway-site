import HeroSection from '@/components/home/HeroSection'
import FeaturedExperiences from '@/components/home/FeaturedExperiences'
import EmotionZone from '@/components/home/EmotionZone'
import CommunityWall from '@/components/home/CommunityWall'
import HomeFooter from '@/components/home/HomeFooter'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedExperiences />
      <EmotionZone />
      <CommunityWall />
      <HomeFooter />
    </>
  )
}
