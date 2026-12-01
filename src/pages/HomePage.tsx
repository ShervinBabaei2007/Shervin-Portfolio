import AboutSection from '@/components/home/AboutSection'
import Hero from '@/components/home/Hero'
import WorkSection from '@/components/home/WorkSection'
import WriteupsSection from '@/components/home/WriteupsSection'

/** The home page: hero, selected work (with the way into the lab), writeups and about. The contact band is part of the footer. */
function HomePage() {
  return (
    <>
      <Hero />
      <WorkSection />
      <WriteupsSection />
      <AboutSection />
    </>
  )
}

export default HomePage
