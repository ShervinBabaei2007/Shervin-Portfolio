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

const { skillmatch, hackathon } = facts

// Most important first: can you start, where do you fit, what do you want, is the code tested, do you use AI, how do
// you debug, can you deliver. Each answer is plain language: the claim, then the proof,
// then a link. Figures come from src/data (facts, site, projects, notes), so they cannot drift from the rest of the
// site. Do not claim more than the case studies and writeups do.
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
          {lead(
            'I’m a versatile full-stack developer who can take ownership of a feature from the user interface to the database.',
          )}{' '}
          My greatest strength is connecting different parts of a system and ensuring they work reliably together.
        </p>
        <p className="mt-3">
          I’ve taken on different responsibilities depending on what my team needed. On {link('/work/tu-do', 'Tu-Do')},
          a client project for the Tri-Cities Chamber of Commerce, I served as Lead Developer and Technical Lead,
          collaborating with three designers and two other developers. On {link('/work/skillmatch', 'SkillMatch')}, I
          led backend development and DevOps, contributing {skillmatch.myMergedPrs} of the team’s{' '}
          {skillmatch.teamMergedPrs} merged pull requests. On {link('/work/gitscribe', 'GitScribe')}, I led frontend
          development, while {link('/work/network-growth-assistant', 'Network Growth Assistant')} demonstrates my
          ability to take a product from design to deployment independently.
        </p>
        <p className="mt-3">
          I’m comfortable taking the lead when needed, supporting teammates, collaborating across disciplines and
          adapting to different technical responsibilities. My goal is to be someone the team can rely on to solve
          problems, take ownership and deliver reliable software.
        </p>
      </>
    ),
  },
  {
    id: 'next',
    question: 'What are you looking for in a first role?',
    answer: (
      <>
        <p>
          {lead(
            'I’m looking for a full-time software developer role where I can contribute to meaningful projects, take ownership of my work, and grow alongside experienced engineers.',
          )}
        </p>
        <p className="mt-3">
          I value a team that encourages code reviews, collaboration, constructive feedback, and strong engineering
          practices. I’m particularly interested in full-stack and backend development, where I can solve challenging
          problems and build reliable, maintainable software.
        </p>
        <p className="mt-3">
          I want to contribute from day one while continuously improving my technical skills, taking on greater
          responsibilities, and becoming a developer my team can depend on.
        </p>
      </>
    ),
  },
  {
    id: 'quality',
    question: 'How do you make sure your code works?',
    answer: (
      <>
        <p>
          {lead(
            'I don’t assume code works just because it runs. I verify that it behaves as expected, handles edge cases and doesn’t break existing functionality.',
          )}
        </p>
        <p className="mt-3">
          I use unit tests to verify individual functions, integration tests to check how different parts of an
          application work together, and browser tests to validate real user journeys. When I fix a bug, I aim to add a
          regression test so the same issue doesn’t return.
        </p>
        <p className="mt-3">
          For example, {link('/work/network-growth-assistant', 'Network Growth Assistant')} has{' '}
          {facts.tests.unit.toLocaleString('en-CA')} unit tests, {facts.tests.database} database tests and a browser
          test suite that includes accessibility checks. I run these locally before merging changes.{' '}
          {link('/work/signaldesk', 'SignalDesk')} uses GitHub Actions to automatically run tests through continuous
          integration.
        </p>
        <p className="mt-3">
          My goal isn’t simply to have passing tests. It’s to build software that I can confidently change, maintain and
          improve without introducing new problems.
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
          {lead('Yes.')} I use Claude Code to plan features, explore unfamiliar code, investigate bugs, and draft tests
          and refactors. I treat what it writes as a proposal: I read it, check it against alternatives, and verify it
          with code review and tests before it ships. I also use it to challenge my own decisions, by asking for edge
          cases and security problems I missed. What ships is my responsibility.
        </p>
        <p className="mt-3">
          I also build with it. {link('/work/gitscribe', 'GitScribe')}, where I led the front end, suggests a commit
          message from your code changes. In {link('/work/network-growth-assistant', 'Network Growth Assistant')}, every
          message the app drafts has to pass a check so it cannot claim anything it cannot back up, such as saying we
          have met when we have not. Most of those messages come from fixed templates, not an AI at all.{' '}
          {link('/writeups/stopping-an-ai-from-inventing-facts', 'Read how that check works')}.
        </p>
        <p className="mt-3">
          I also run local models like Qwen through LM Studio and Ollama, and built a Discord bot around one.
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
          {lead(
            'During client testing of Tu-Do, staff reported that the application randomly switched between light and dark mode.',
          )}{' '}
          The individual components worked, and our existing unit tests passed, so the cause wasn’t immediately obvious.
        </p>
        <p className="mt-3">
          I traced how the application saved and loaded theme preferences and discovered that two components were using
          different browser storage keys for the same setting. Depending on which component ran last, one could override
          the other’s preference.
        </p>
        <p className="mt-3">
          I centralized the theme logic, migrated existing preferences so users wouldn’t lose their settings, and added
          regression tests to cover the conflicting values.
        </p>
        <p className="mt-3">
          This taught me that individual components can work correctly while the application still fails when those
          components interact. It also reinforced the importance of testing with real users, not just relying on
          automated tests.
        </p>
        <p className="mt-3">{link('/writeups/tu-do-theme-switching-at-random', 'Read the full technical writeup')}</p>
      </>
    ),
  },
  {
    id: 'deliver',
    question: 'Can you deliver under a deadline?',
    answer: (
      <>
        <p>
          {lead(
            'Yes. I manage tight deadlines by prioritizing essential features, breaking complex problems into manageable tasks, and focusing on delivering a reliable, working product.',
          )}
        </p>
        <p className="mt-3">
          On {link('/work/skillmatch', 'SkillMatch')}, our team of three built and deployed a full-stack application in
          four weeks, with me leading backend development and DevOps. At {hackathon.name}, I led frontend development on{' '}
          {link('/work/gitscribe', 'GitScribe')}, which we built in just 24 hours and placed in the top 6 out of 36
          teams.
        </p>
        <p className="mt-3">
          These experiences taught me how to manage competing priorities, adapt when challenges arise, and make
          practical engineering decisions under pressure. I understand the importance of balancing speed, scope and
          software quality to deliver on time without compromising essential functionality.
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
