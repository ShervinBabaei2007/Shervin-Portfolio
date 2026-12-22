import { Link } from 'react-router'
import PageHero from '@/components/shared/PageHero'
import RateLimiterDemo from '@/components/shared/RateLimiterDemo'
import { outlinePill } from '@/lib/surfaces'

// The story behind the demo: what I got wrong, then what I understand now.
const story = [
  {
    title: 'The assumption that failed',
    text: "I gave every ThinkBoard visitor the same Redis rate-limit key. One busy person could spend everyone else's request budget.",
  },
  {
    title: 'What changed in my model',
    text: "A rate limiter is only fair if its identity matches the thing you're trying to protect. The algorithm was fine; my key was wrong. ThinkBoard now keys each visitor by IP address.",
  },
]

/** The /lab page: a demo you can break yourself first, then the ThinkBoard mistake it reproduces. */
function LabPage() {
  return (
    <>
      <PageHero
        id="lab-title"
        eyebrow="ThinkBoard · interactive"
        title="Rate-limiter lab"
        lead={
          <span className="min-[1280px]:block min-[1280px]:max-w-[750px] min-[1280px]:text-justify min-[1280px]:text-[1.5rem] min-[1280px]:[text-wrap:wrap] min-[1280px]:[text-align-last:justify]">
            In ThinkBoard, I gave every visitor the same Redis rate-limit key. One busy visitor could spend everyone
            else's request budget. Send the requests below to see it happen, then switch to one key per visitor.
          </span>
        }
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)] print:hidden" aria-label="The experiment">
        <RateLimiterDemo compact />
        <p className="mt-4 mb-0 max-w-[70ch] text-control leading-[1.6] text-muted-foreground">
          Use the manual clock to pause the timer and advance one window at a time, or let the clock run normally. Your
          recent responses are kept on this device until you reset them.
        </p>

        <ol className="m-0 mt-[clamp(32px,4vw,48px)] grid list-none gap-x-[clamp(24px,4vw,56px)] p-0 min-[760px]:grid-cols-2">
          {story.map(({ title, text }, index) => (
            <li
              key={title}
              className="grid grid-cols-[36px_minmax(0,1fr)] items-baseline border-t border-foreground/15 py-5 max-[759px]:last:border-b"
            >
              <span className="font-mono text-label text-primary">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="m-0 text-[1.25rem] leading-[1.2] tracking-[-0.02em]">{title}</h2>
                <p className="mt-2 mb-0 max-w-[48ch] text-body leading-[1.6] text-text-body">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-[clamp(24px,4vw,48px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <p className="m-0 max-w-[64ch] text-base leading-[1.6] text-text-body max-[620px]:hidden">
            The interesting part isn&apos;t the mistake. It&apos;s being able to reproduce it, explain the system behind
            it, and ship the better design.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-[620px]:w-full max-[620px]:flex-col max-[620px]:items-stretch">
            <Link
              to="/writeups/sliding-window-rate-limiting"
              className="inline-flex min-h-11 items-center justify-center text-control text-foreground underline decoration-foreground/35 decoration-1 underline-offset-4 transition-colors hover:text-primary active:text-primary"
            >
              Read the rate-limiter writeup
            </Link>
            <Link
              to="/work/thinkboard"
              className={`${outlinePill} max-[620px]:h-14 max-[620px]:w-full max-[620px]:justify-center`}
            >
              Read the ThinkBoard case study <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default LabPage
