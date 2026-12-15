import { useState, type ReactNode } from 'react'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { facts } from '@/data/facts'
import { availabilityLine, site } from '@/data/site'
import { cn } from '@/lib/utils'

/** One question: the short answer in bold, the proof under it, and the one place to read more. */
type Faq = { id: string; question: string; lead: string; body: ReactNode; cta?: { to: string; label: string } }

// Links inside an answer must read as links without hovering: coloured, bold and underlined.
const linkClass =
  'font-semibold text-text-link underline decoration-text-link/40 underline-offset-4 transition-colors hover:decoration-text-link'

// An in-site link styled for use inside an answer.
const link = (to: string, label: string) => (
  <Link className={linkClass} to={to}>
    {label}
  </Link>
)

const { skillmatch, hackathon, tudo, signaldesk, traceback } = facts

// Most important first: can you start, where do you fit, what do you want, is the code tested, is it secure, how do you
// use AI, how do you debug, can you deliver. Each answer is the claim, then the proof, then one button to the fullest
// evidence, and each topic is answered here only: "Engineering in practice" and "How I think" above cover leadership
// and principles. Figures come from src/data, so they cannot drift from the rest of the site. Do not claim more than
// the case studies and writeups do.
const faqs: Faq[] = [
  {
    id: 'available',
    question: 'Are you available, and where?',
    lead: availabilityLine(),
    body: (
      <p>
        I graduate from {site.school}’s {site.program} in {site.graduation} with an {facts.gpa} academic average.
      </p>
    ),
    cta: { to: '/resume', label: 'Read my resume' },
  },
  {
    id: 'role',
    question: 'What role would you fill on a team?',
    lead: 'A full-stack developer who can take a feature from the interface to the database.',
    body: (
      <>
        <p>Most of my work is TypeScript and React on the front, with Node.js or Python APIs behind it.</p>
        <p>
          I have done it in four setups: building {link('/work/traceback', 'Traceback')} alone, from the deterministic
          pipeline to a published VS Code extension; leading development on {link('/work/tu-do', 'Tu-Do')}, a client
          project ({tudo.myMergedPrs} of the team’s {tudo.teamMergedPrs} merged pull requests); writing the Express
          routes for registration, reviews and publishing on {link('/work/skillmatch', 'SkillMatch')} (
          {skillmatch.myMergedPrs} of {skillmatch.teamMergedPrs}); and building {link('/work/signaldesk', 'SignalDesk')}{' '}
          and {link('/work/network-growth-assistant', 'Network Growth Assistant')} alone, from the database to
          deployment.
        </p>
      </>
    ),
    cta: { to: '/work/traceback', label: 'See Traceback' },
  },
  {
    id: 'next',
    question: 'What are you looking for in a first role?',
    lead: 'A full-time developer role, ideally full-stack or backend, on a team that reviews code.',
    body: (
      <p>
        I want to own features from the start, have my code reviewed by engineers with more experience than me, and
        review theirs.
      </p>
    ),
    cta: { to: '/contact', label: 'Get in touch' },
  },
  {
    id: 'quality',
    question: 'How do you make sure your code works?',
    lead: 'I write tests for the rules that matter, then check the result as a user would.',
    body: (
      <>
        <p>
          Network Growth Assistant has {facts.tests.unit.toLocaleString('en-CA')} unit tests, {facts.tests.database}{' '}
          tests that run inside the database, and Playwright browser tests with accessibility checks. One unit test
          fails if a pending invitation ever counts as a connection.
        </p>
        <p>
          {link('/work/signaldesk', 'SignalDesk')}’s {signaldesk.backendTests} backend and {signaldesk.frontendTests}{' '}
          frontend tests fake the network and the model, so CI runs them on every push with no API keys.{' '}
          {link('/work/traceback', 'Traceback')} adds {traceback.tests} automated tests and a 186-case benchmark with
          committed reports, so parser and AI changes are measured. Tests don’t catch everything, though: Tu-Do’s client
          testing found bugs our unit tests had passed.
        </p>
      </>
    ),
    cta: { to: '/work/network-growth-assistant', label: 'See Network Growth Assistant' },
  },
  {
    id: 'security',
    question: 'How do you think about security?',
    lead: 'I keep each risky path in one place, then write tests that try to break it.',
    body: (
      <>
        <p>
          Network Growth Assistant and SignalDesk both fetch links that strangers can influence. Every outside request
          goes through one function that refuses private addresses, connects to the exact address it checked, and checks
          every redirect, so a link cannot make the server visit its own network.
        </p>
        <p>
          Data is scoped in the database, not only in the interface: row-level security on every Network Growth
          Assistant table, and a SignalDesk test that one visitor’s workspace feeds stay invisible to another.
        </p>
      </>
    ),
    cta: { to: '/writeups/fetching-links-you-dont-trust', label: 'Read how the link check works' },
  },
  {
    id: 'ai',
    question: 'How do you use AI in your work?',
    lead: 'As a tool I check, and inside products with guardrails.',
    body: (
      <>
        <p>
          I use Claude Code to explore unfamiliar code, investigate bugs, and draft tests and refactors. I treat what it
          writes as a proposal: I decide the design, read and run every change before it merges, and can walk you
          through any code linked on this site.
        </p>
        <p>
          In {link('/work/traceback', 'Traceback')}, a local model only explains errors that deterministic code already
          parsed and grouped; every response is schema-checked and falls back to a labelled baseline when the server is
          down. In {link('/work/network-growth-assistant', 'Network Growth Assistant')}, every drafted message must pass
          a check so it cannot claim something the record doesn’t back up, such as saying we have met. I also run local
          models through LM Studio and Ollama, and built a {link('/work/discord-ai-bridge', 'Discord bot')} around one.
        </p>
      </>
    ),
    cta: { to: '/writeups/stopping-an-ai-from-inventing-facts', label: 'Read how that check works' },
  },
  {
    id: 'debug',
    question: 'Tell me about a bug you tracked down.',
    lead: 'In client testing, Chamber staff said Tu-Do switched between light and dark mode at random.',
    body: (
      <p>
        Each piece worked on its own and our unit tests passed. The Settings page saved the theme under one storage key,
        while the theme menu and startup script read another, so whichever ran last won. I moved every read and write
        into one module with one key, carried over old values so nobody lost their choice, and added tests. It shipped
        in pull request #61 with the other six client-testing fixes.
      </p>
    ),
    cta: { to: '/writeups/tu-do-theme-switching-at-random', label: 'Read the full writeup' },
  },
  {
    id: 'deliver',
    question: 'Can you deliver under a deadline?',
    lead: 'Yes, on fixed dates with a team.',
    body: (
      <>
        <p>
          Our team of three built SkillMatch in about four weeks of active work, late April to late May 2026. At{' '}
          {hackathon.name} we built {link('/work/gitscribe', 'GitScribe')} in 24 hours and placed in the{' '}
          {hackathon.placement.toLowerCase()} teams; I built sign-in, navigation and the profile screens.
        </p>
        <p>
          {link('/work/tu-do', 'Tu-Do')} was handed over to the Chamber in December 2026, after a round of usability
          testing and a round of client testing, each followed by a pull request of fixes.
        </p>
      </>
    ),
    cta: { to: '/work/skillmatch', label: 'See SkillMatch' },
  },
]

export const quickAnswerCount = faqs.length

/**
 * The questions a hiring manager asks first, as a numbered card. All start closed so the list reads as a menu; one is
 * open at a time, and the open question's header turns dark so it is easy to find again.
 */
function QuickAnswers() {
  const [open, setOpen] = useState('')
  return (
    <div className="overflow-hidden rounded-2xl border border-foreground/12 bg-surface shadow-[0_24px_48px_-36px_var(--color-shadow)]">
      <Accordion type="single" collapsible value={open} onValueChange={setOpen}>
        {faqs.map(({ id, question, lead, body, cta }, index) => {
          const expanded = open === id
          return (
            <AccordionItem key={id} value={id} className="border-b border-foreground/10 last:border-b-0">
              <AccordionTrigger
                // The open header is a small dark island, so every colour token inside it resolves dark.
                data-theme={expanded ? 'dark' : undefined}
                className="grid grid-cols-[2rem_minmax(0,1fr)_2.25rem] items-center gap-3 rounded-none px-[clamp(16px,2.4vw,24px)] py-4 font-display text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.25] font-semibold tracking-[-0.02em] text-pretty text-foreground hover:text-primary data-[state=open]:bg-[var(--ink-panel)] data-[state=open]:hover:text-foreground [&>svg]:hidden"
              >
                <span aria-hidden="true" className="font-mono text-[13px] font-normal tracking-normal text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {question}
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-9 place-items-center rounded-full',
                    expanded ? 'bg-primary-fill text-primary-foreground' : 'bg-surface-hover text-foreground',
                  )}
                >
                  {expanded ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </AccordionTrigger>
              <AccordionContent className="grid gap-3 pt-5 pr-[clamp(16px,2.4vw,24px)] pb-6 pl-[calc(clamp(16px,2.4vw,24px)+2rem+0.75rem)] text-base leading-[1.65] text-text-body [&_p]:m-0">
                <p className="font-display text-[1.125rem] leading-[1.35] font-semibold tracking-[-0.015em] text-foreground">
                  {lead}
                </p>
                {body}
                {cta && (
                  <Link
                    to={cta.to}
                    className="mt-2 inline-flex h-12 items-center gap-2 justify-self-start rounded-full bg-foreground px-5 text-[15px] text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground"
                  >
                    {cta.label} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}

export default QuickAnswers
