import { ArrowUpRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import GitHubActivity from '@/components/about/GitHubActivity'
import QuickAnswers from '@/components/about/QuickAnswers'
import PageHero from '@/components/shared/PageHero'
import Reveal from '@/components/shared/Reveal'
import SectionHeading from '@/components/shared/SectionHeading'
import { facts } from '@/data/facts'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { projectsUsing, skillTabs } from '@/data/skills'
import { portraitSrcSet } from '@/lib/portraits'

// public/about/portrait-*, all 4:5. Widths are the generated files, smallest first.
const photos = [
  {
    name: 'portrait-c',
    alt: 'Shervin Babaei in an olive zip hoodie on a rocky shoreline, with the water and the bay behind him',
    widths: [480, 720],
  },
  {
    name: 'portrait-a',
    alt: 'Shervin Babaei outdoors in a grey hoodie, in front of a carved wooden totem',
    widths: [320, 480],
  },
] as const

// In reading order: where I came from, how I work alone, with others and with AI, then what I want next.
const stories: { title: string; text: ReactNode; link?: { to: string; label: string } }[] = [
  {
    title: 'How I got here',
    text: 'I got into software to understand how things actually work, not just use them. That took me from full-stack web (React, TypeScript, Node.js, PostgreSQL) into running local models through LM Studio and Ollama, and into C++, where I work through systems concepts to see what the machine is really doing.',
  },
  {
    title: 'How I debug',
    text: 'My Discord bot once went silent for everyone while the model was thinking. The cause was one HTTP request inside an async function, blocking the event loop. A worker thread fixed it, and taught me code can look async and still not be.',
    link: { to: '/writeups/one-blocking-call-froze-my-bot', label: 'Read how I found it' },
  },
  {
    title: 'How I test',
    text: (
      <>
        I&apos;d rather prove something works than assume it does. On Network Growth Assistant I wrote{' '}
        {facts.tests.unit.toLocaleString('en-CA')} unit tests, including one that checks pending invitations never count
        as connections. SignalDesk&apos;s 310 tests fake the network and the model, so GitHub Actions runs them on every
        push with no keys.
      </>
    ),
  },
  {
    title: 'On a team',
    text: (
      <>
        On Tu-Do I was technical lead for the Tri-Cities Chamber of Commerce, on a team of three developers and three
        designers. When client testing turned up a theme that switched at random, I traced it to two storage keys and
        fixed it. I also led backend and DevOps on SkillMatch, and the front end at {facts.hackathon.name}, where we
        placed {facts.hackathon.placement}.
      </>
    ),
  },
  {
    title: 'How I use AI tools',
    text: 'I use Claude Code to scaffold tests, suggest refactors and review diffs. I decide the design, read and run every change before it merges, and I can walk you through any code linked on this site. Where a project leans on a language model at runtime, the case study says so and shows what happens when it is missing.',
  },
  {
    title: 'What I want next',
    text: 'I want to learn how good teams build, test and ship software, on a team where code review is part of the culture. I’m happy to take on the unglamorous problems to get there.',
  },
]

const tudoRepo = 'https://github.com/Tinabcit/IDSP-3380-Group-6'
const skillmatchRepo = 'https://github.com/ClaisaZ/IDSP-MarketPlace-FSWD'

// My strongest merged pull requests, checked against GitHub: one to an open-source library, then team projects.
const pullRequests = [
  {
    repo: 'Crawlee',
    number: 4163,
    href: 'https://github.com/apify/crawlee/pull/4163',
    title: 'Correct how a keepAlive crawler should shut down',
    detail:
      'Open source. The docs said stop() exits gracefully, but it does not wait for requests already queued. I explained the gap and pointed to the right way to stop once the queue is empty. Merged by the maintainers.',
  },
  {
    repo: 'Tu-Do',
    number: 41,
    href: `${tudoRepo}/pull/41`,
    title: 'Open Review tasks dialog after a document upload',
    detail:
      'Turned the hard-coded mock-up into a dialog that takes real tasks and creates the saved ones with the contract, with the suggestion logic written test-first.',
  },
  {
    repo: 'Tu-Do',
    number: 61,
    href: `${tudoRepo}/pull/61`,
    title: 'All seven client-testing fixes, including the theme bug',
    detail:
      'Moved the theme to one storage key, carried over old values, and added tests for how the saved choice is picked. Also pinned the sidebar actions and added task templates.',
  },
  {
    repo: 'Tu-Do',
    number: 4,
    href: `${tudoRepo}/pull/4`,
    title: 'The team’s AI workflow and its first 46 unit tests',
    detail:
      'Set up shared Claude Code rules and permissions (no pushes to main, no reading .env), the project docs, and Vitest with 46 unit tests as a baseline for test-first work.',
  },
  {
    repo: 'SkillMatch',
    number: 48,
    href: `${skillmatchRepo}/pull/48`,
    title: 'The route that publishes a hosted workshop',
    detail: 'Added the Express POST route behind the host-a-workshop form, and fixed an id mismatch on the way.',
  },
  {
    repo: 'SkillMatch',
    number: 70,
    href: `${skillmatchRepo}/pull/70`,
    title: 'Receipt prices that match the workshop',
    detail:
      'Fixed NaN errors in the receipt’s price calculation and made the attend route save the attendee’s details.',
  },
]

// Each tool group with how many projects use at least one of its tools, most used first.
const toolGroups = skillTabs
  .map((group) => {
    const used = new Set(group.skills.flatMap((skill) => projectsUsing(skill.name).map((project) => project.slug)))
    return { ...group, used: used.size }
  })
  .sort((a, b) => b.used - a.used)

/** The photo, with a thumbnail for each to switch between them. */
function PortraitPicker() {
  const [active, setActive] = useState(0)
  const photo = photos[active]
  // The figure is at most 400px wide, and the page width minus its gutters on a phone.
  const sizes = '(min-width: 900px) 400px, min(400px, calc(100vw - 32px))'
  return (
    <figure className="m-0 w-full max-w-[400px] min-w-0 justify-self-center min-[900px]:justify-self-end">
      <picture key={photo.name}>
        <source type="image/avif" srcSet={portraitSrcSet(photo.name, photo.widths, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={portraitSrcSet(photo.name, photo.widths, 'webp')} sizes={sizes} />
        <img
          src={`/about/${photo.name}-${photo.widths[1]}.jpg`}
          srcSet={portraitSrcSet(photo.name, photo.widths, 'jpg')}
          sizes={sizes}
          width={photo.widths[1]}
          height={photo.widths[1] * 1.25}
          alt={photo.alt}
          fetchPriority={active === 0 ? 'high' : undefined}
          decoding="async"
          className="block aspect-[4/5] w-full rounded-md bg-surface-hover object-cover"
        />
      </picture>
      <div role="group" aria-label="Choose a photo" className="mt-3 flex gap-2">
        {photos.map((thumb, index) => (
          <button
            key={thumb.name}
            type="button"
            aria-pressed={index === active}
            aria-label={`Photo ${index + 1}`}
            onClick={() => setActive(index)}
            className="h-14 flex-1 cursor-pointer overflow-hidden rounded-[4px] border-2 border-transparent bg-surface-hover p-0 aria-pressed:border-foreground"
          >
            {/* A 240px copy: the buttons draw each photo about 130px wide. */}
            <picture className="block size-full">
              <source type="image/avif" srcSet={`/about/${thumb.name}-240.avif`} />
              <img
                src={`/about/${thumb.name}-240.webp`}
                alt=""
                width={240}
                height={300}
                loading="lazy"
                decoding="async"
                className="block size-full object-cover object-[50%_22%]"
              />
            </picture>
          </button>
        ))}
      </div>
    </figure>
  )
}

/** The About page: who I am beside my photo, how I work, my best pull requests, my tools, and quick answers. */
function AboutPage() {
  return (
    <>
      <PageHero
        id="about-page-title"
        command="cat about.md"
        size="medium"
        title="When something works, I still want to know why."
        lead={`I'm a ${site.school} ${site.program.replace('Diploma in ', '')} student in Vancouver, graduating in ${site.graduation} with an ${facts.gpa} average. I'm looking for a full-time developer role in Vancouver or Toronto, on a team where code review is part of the culture.`}
        aside={<PortraitPicker />}
      />

      <section className="section-wrap" aria-labelledby="story-title">
        <SectionHeading id="story-title" number="01" title="How I work" className="border-b-0 pb-0" />
        <div className="grid grid-cols-1 gap-x-[clamp(28px,3.5vw,56px)] gap-y-[clamp(40px,5vw,64px)] min-[720px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {stories.map(({ title, text, link }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.08}>
              <div className="flex h-full flex-col gap-3 border-t border-foreground/25 pt-5">
                <h3 className="m-0 text-[clamp(1.375rem,1.8vw,1.625rem)] leading-[1.15] tracking-[-0.03em]">{title}</h3>
                <p className="m-0 text-base leading-[1.65] text-text-body">{text}</p>
                {link && (
                  <Link
                    to={link.to}
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 self-start font-mono text-[13px] text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    {link.label} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="section-wrap pt-[clamp(88px,10vw,144px)]"
        id="pull-requests"
        aria-labelledby="pull-requests-title"
      >
        <SectionHeading
          id="pull-requests-title"
          number="02"
          title="Pull requests worth reading"
          aside="Open-source and team repositories, so you can see my changes next to everyone else’s."
          className="mb-0"
        />
        <ul className="m-0 list-none p-0">
          {pullRequests.map(({ repo, number, href, title, detail }) => (
            <li
              key={href}
              className="grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] gap-y-1.5 border-b border-foreground/15 py-5 min-[760px]:grid-cols-[10rem_minmax(0,1fr)]"
            >
              <span className="pt-[3px] font-mono text-[13px] text-muted-foreground">
                {repo} #{number}
              </span>
              <div className="min-w-0">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-baseline gap-1.5 font-display text-[1.125rem] leading-snug font-semibold tracking-[-0.02em] text-foreground no-underline hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {title}
                  <ArrowUpRight size={15} aria-hidden="true" className="flex-none translate-y-[2px]" />
                  <span className="sr-only"> (opens GitHub)</span>
                </a>
                <p className="mt-1.5 mb-0 max-w-[80ch] text-[15px] leading-[1.6] text-text-body">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <GitHubActivity className="mt-[clamp(56px,6vw,88px)]" />
      </section>

      <section className="section-wrap pt-[clamp(88px,10vw,144px)]" id="tools" aria-labelledby="tools-title">
        <SectionHeading
          id="tools-title"
          number="03"
          title="Tools"
          aside="Every skill here shipped in a project."
          className="mb-0"
        />
        {toolGroups.map((group) => (
          <Reveal key={group.id}>
            <div className="flex flex-wrap items-start gap-x-[clamp(24px,4vw,56px)] gap-y-4 border-b border-foreground/12 py-7">
              <div className="min-w-0 flex-[2_1_240px]">
                <h3 className="m-0 text-[22px] tracking-[-0.025em]">{group.label}</h3>
                <p className="mt-1.5 mb-0 text-[15px] leading-normal text-muted-foreground">{group.summary}</p>
              </div>
              <ul className="m-0 flex min-w-0 flex-[4_1_360px] list-none flex-wrap gap-2 p-0">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-full bg-surface-hover px-3 py-1.5 text-[15px] text-foreground"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
              <div className="flex flex-[1_1_160px] flex-col gap-2">
                <span className="font-mono text-[13px] text-muted-foreground">
                  Used in {group.used} of {projects.length} projects
                </span>
                <div className="flex gap-0.5" aria-hidden="true">
                  {projects.map((project, index) => (
                    <span
                      key={project.slug}
                      className={`h-1.5 flex-1 rounded-[1px] ${index < group.used ? 'bg-highlight' : 'bg-foreground/12'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section
        className="section-wrap py-[clamp(88px,10vw,144px)]"
        id="quick-answers"
        aria-labelledby="quick-answers-title"
      >
        <div className="flex flex-wrap items-start gap-x-[clamp(40px,6vw,96px)] gap-y-8">
          <div className="flex flex-[4_1_260px] flex-col gap-5">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[13px] text-muted-foreground">04</span>
              <h2
                id="quick-answers-title"
                className="m-0 text-[clamp(2rem,3.8vw,3.25rem)] leading-none tracking-[-0.04em]"
              >
                Quick answers
              </h2>
            </div>
            <p className="m-0 max-w-[36ch] text-base leading-[1.55] text-muted-foreground">
              What a hiring manager usually wants to know first, answered up front.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
              <Link
                to="/resume"
                className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 hover:text-primary"
              >
                Read my resume&nbsp;<span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/how-its-built"
                className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 hover:text-primary"
              >
                How this site is built&nbsp;<span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="min-w-0 flex-[8_1_420px]">
            <QuickAnswers />
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
