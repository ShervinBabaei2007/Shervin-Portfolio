import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { facts } from '@/data/facts'
import { availabilityLine, site } from '@/data/site'

type Faq = { id: string; question: string; answer: ReactNode }

// Links inside an answer must read as links without hovering: coloured, bold and underlined.
const linkClass =
  'font-semibold text-text-link underline decoration-text-link/40 underline-offset-4 transition-colors hover:decoration-text-link'

// The opening line of an answer in bold, so the section can be skimmed by reading only those.
const lead = (content: ReactNode) => <b className="font-semibold text-foreground">{content}</b>

// An in-site link styled for use inside an answer.
const link = (to: string, label: string) => (
  <Link className={linkClass} to={to}>
    {label}
  </Link>
)

const { skillmatch, hackathon, tudo, signaldesk } = facts

// Most important first: can you start, where do you fit, what do you want, is the code tested, do you use AI, how do
// you debug, can you deliver. Each answer is the claim, then the proof, then a link, and each topic is answered here
// only: the "How I work" cards above cover background, leadership and code review. Figures come from src/data, so they
// cannot drift from the rest of the site. Do not claim more than the case studies and writeups do.
const faqs: Faq[] = [
  {
    id: 'available',
    question: 'Are you available, and where?',
    answer: (
      <>
        {lead(availabilityLine())} I graduate from BCIT in {site.graduation} with an {facts.gpa} academic average.
      </>
    ),
  },
  {
    id: 'role',
    question: 'What role would you fill on a team?',
    answer: (
      <>
        <p>
          {lead('A full-stack developer who can take a feature from the interface to the database.')} Most of my work is
          TypeScript and React on the front, with Node.js or Python APIs behind it.
        </p>
        <p className="mt-3">
          I have done that in three setups. I led development on {link('/work/tu-do', 'Tu-Do')}, a client project where{' '}
          {tudo.myMergedPrs} of the team’s {tudo.teamMergedPrs} merged pull requests are mine. On{' '}
          {link('/work/skillmatch', 'SkillMatch')} I wrote the Express routes behind registration, reviews and
          publishing ({skillmatch.myMergedPrs} of {skillmatch.teamMergedPrs} merged pull requests). I built{' '}
          {link('/work/signaldesk', 'SignalDesk')} and{' '}
          {link('/work/network-growth-assistant', 'Network Growth Assistant')} alone, from the database to deployment.
        </p>
      </>
    ),
  },
  {
    id: 'next',
    question: 'What are you looking for in a first role?',
    answer: (
      <>
        {lead('A full-time developer role, ideally full-stack or backend.')} I want to own features from the start, have
        my code reviewed by engineers with more experience than me, and review theirs.
      </>
    ),
  },
  {
    id: 'quality',
    question: 'How do you make sure your code works?',
    answer: (
      <>
        <p>
          {lead('I write tests for the rules that matter, then check the result as a user would.')} On{' '}
          {link('/work/network-growth-assistant', 'Network Growth Assistant')} that is{' '}
          {facts.tests.unit.toLocaleString('en-CA')} unit tests, {facts.tests.database} tests that run inside the
          database, and Playwright browser tests with accessibility checks. One unit test fails if a pending invitation
          ever counts as a connection. I run these locally; that repository has no hosted CI.
        </p>
        <p className="mt-3">
          {link('/work/signaldesk', 'SignalDesk')}’s {signaldesk.backendTests} backend and {signaldesk.frontendTests}{' '}
          frontend tests fake the network and the model, so GitHub Actions runs them on every push with no API keys.
          Tests do not catch everything: Tu-Do’s usability and client testing found bugs our unit tests had passed.
        </p>
      </>
    ),
  },
  {
    id: 'ai',
    question: 'Have you worked with AI?',
    answer: (
      <>
        <p>
          {lead('Yes, as a tool and inside products.')} I use Claude Code to explore unfamiliar code, investigate bugs,
          and draft tests and refactors. I treat what it writes as a proposal: I decide the design, read and run every
          change before it merges, and can walk you through any code linked on this site.
        </p>
        <p className="mt-3">
          In {link('/work/network-growth-assistant', 'Network Growth Assistant')}, every message the app drafts must
          pass a check so it cannot claim something the record does not back up, such as saying we have met. Most of
          those messages come from fixed templates, not a model.{' '}
          {link('/writeups/stopping-an-ai-from-inventing-facts', 'Read how that check works')}. I also run local models
          through LM Studio and Ollama, and built a {link('/work/discord-ai-bridge', 'Discord bot')} around one.
        </p>
      </>
    ),
  },
  {
    id: 'debug',
    question: 'Tell me about a bug you tracked down.',
    answer: (
      <>
        <p>
          {lead('In client testing, Chamber staff said Tu-Do switched between light and dark mode at random.')} Each
          piece worked on its own and our unit tests passed.
        </p>
        <p className="mt-3">
          The Settings page saved the theme under one browser storage key, while the theme menu and the startup script
          read another, so whichever ran last won. I moved every read and write into one module with one key, carried
          over values saved under the old key so nobody lost their choice, and added tests for how the saved choice is
          picked. It shipped in pull request #61 with the other six client-testing fixes.
        </p>
        <p className="mt-3">{link('/writeups/tu-do-theme-switching-at-random', 'Read the full writeup')}</p>
      </>
    ),
  },
  {
    id: 'deliver',
    question: 'Can you deliver under a deadline?',
    answer: (
      <>
        <p>
          {lead('Yes, on fixed dates with a team.')} Our team of three built {link('/work/skillmatch', 'SkillMatch')} in
          about four weeks of active work, late April to late May 2026; I wrote the backend routes for registration,
          reviews and publishing. At {hackathon.name} our team built {link('/work/gitscribe', 'GitScribe')} in 24 hours
          and placed in the {hackathon.placement.toLowerCase()} teams; I built sign-in, navigation and the profile
          screens.
        </p>
        <p className="mt-3">
          {link('/work/tu-do', 'Tu-Do')} was handed over to the Chamber in December 2026, after a round of usability
          testing and a round of client testing, each followed by a pull request of fixes.
        </p>
      </>
    ),
  },
]

/** The seven questions a hiring manager asks first, one open at a time, the first open to start. */
function QuickAnswers() {
  return (
    <Accordion type="single" collapsible defaultValue={faqs[0].id} className="border-t border-foreground/15">
      {faqs.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id} className="border-b border-foreground/12 last:border-b">
          <AccordionTrigger className="group items-center py-5 font-display text-[clamp(1.125rem,1.6vw,1.3125rem)] font-semibold tracking-[-0.02em] text-foreground hover:text-primary hover:no-underline [&>svg]:hidden">
            {question}
            <span aria-hidden="true" className="font-mono text-base font-normal">
              <span className="group-data-[state=open]:hidden">+</span>
              <span className="hidden group-data-[state=open]:inline">−</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pr-10 pb-[22px] text-base leading-[1.6] text-text-body max-[620px]:pr-0">
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export default QuickAnswers
