import AIWorkflowSection from '@/components/home/AIWorkflowSection'
import AboutSection from '@/components/home/AboutSection'
import Hero from '@/components/home/Hero'
import WorkSection from '@/components/home/WorkSection'
import WriteupsSection from '@/components/home/WriteupsSection'

/** The home page: hero, selected work, AI workflow, writeups and about. The contact band is part of the footer. */
function HomePage() {
  return (
    <>
      <Hero />
      <WorkSection />
      <AIWorkflowSection />
      <WriteupsSection />
      <AboutSection />
    </>
  )
}

export default HomePage
