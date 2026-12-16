import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import PageHero from '@/components/shared/PageHero'

const onward = [
  { to: '/projects', label: 'See the work' },
  { to: '/writeups', label: 'Read the writeups' },
  { to: '/resume', label: 'View the resume' },
  { to: '/contact', label: 'Get in touch' },
]

/** The 404 page: one way home, then a short list of the main parts of the site. */
function NotFoundPage() {
  return (
    <>
      <PageHero
        id="not-found-title"
        eyebrow={<span className="inline-flex h-8 items-center rounded-full bg-primary/10 px-3 text-primary">404</span>}
        title="This page doesn't exist."
        lead="The link may be old, or the address may have a typo."
      />
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" aria-label="Where to go next">
        <div className="grid max-w-[560px] gap-10">
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center gap-2.5 justify-self-start rounded-full bg-foreground px-[22px] text-control text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98] max-[620px]:h-14 max-[620px]:justify-self-stretch max-[620px]:text-control max-[620px]:font-semibold"
          >
            <span aria-hidden="true">←</span> Go to the home page
          </Link>
          <nav aria-label="Where to go instead">
            <p className="m-0 mb-3 font-mono text-label text-muted-foreground">Or go straight to</p>
            <ul className="m-0 list-none border-t border-foreground/15 p-0">
              {onward.map(({ to, label }) => (
                <li key={to} className="border-b border-foreground/15">
                  <Link
                    to={to}
                    className="group flex min-h-[68px] items-center justify-between gap-4 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground no-underline transition-colors hover:text-primary active:text-primary"
                  >
                    {label}
                    <ArrowRight
                      size={22}
                      aria-hidden="true"
                      className="flex-none text-primary transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  )
}

export default NotFoundPage
