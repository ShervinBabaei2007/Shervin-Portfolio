import { Link } from 'react-router'
import Reveal from '@/components/shared/Reveal'
import { portraitSrcSet } from '@/lib/portraits'

// public/about/portrait-sunlit-*, all 4:5.
const srcSet = (extension: string) => portraitSrcSet('portrait-sunlit', [320, 480, 720, 960, 1080], extension)
const sizes = '(min-width: 420px) 400px, calc(100vw - 32px)'

const textLink =
  'inline-flex min-h-11 items-center whitespace-nowrap text-control text-foreground underline decoration-foreground/45 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

/** About: the headline and summary on the left, the portrait on the right. */
function AboutSection() {
  return (
    <div className="pt-[clamp(56px,7vw,96px)]">
      <section className="section-wrap pb-[clamp(88px,10vw,144px)]" id="about" aria-labelledby="about-title">
        <div className="flex items-baseline gap-4 border-b border-foreground/15 pb-5">
          <span className="font-mono text-label text-muted-foreground">03</span>
          <h2 id="about-title" className="m-0 text-[clamp(2.75rem,5.2vw,4rem)] leading-[1.02] tracking-[-0.035em]">
            About
          </h2>
        </div>
        <div className="mt-[clamp(28px,3.5vw,48px)] grid grid-cols-1 items-start gap-x-[clamp(40px,6vw,96px)] gap-y-10 min-[1280px]:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
          <Reveal>
            <div>
              <h3 className="m-0 font-display text-[clamp(2rem,3.2vw,2.5rem)] leading-[1.1] font-[650] tracking-[-0.03em] text-foreground min-[1280px]:max-w-[549px] min-[1280px]:text-justify min-[1280px]:text-[3.27rem] min-[1280px]:[text-align-last:justify]">
                <span className="inline min-[640px]:block">When something works,</span>{' '}
                <span className="inline min-[640px]:block">
                  I still want to know <span className="text-primary">why.</span>
                </span>
              </h3>
              <div className="mt-6 grid w-full max-w-[24.95em] gap-5 text-[clamp(1.25rem,1.6vw,1.375rem)] leading-[1.6] text-text-body min-[1280px]:max-w-[549px] min-[1280px]:text-justify min-[1280px]:text-[1.375rem] min-[1280px]:[text-align-last:justify]">
                <p className="m-0">I’m Shervin, a full-stack developer based in Vancouver.</p>
                <p className="m-0 text-base">
                  I helped build Tu-Do, a sponsorship platform that keeps Tri-Cities Chamber payments and promises on
                  one calendar. I built its review step, where staff can check each suggested deadline against the
                  sentence in the original contract before adding it to the calendar.
                </p>
                <p className="m-0 text-base">
                  I liked working through both sides of that issue: how the app found the date and what staff needed to
                  see to trust it. I also care about giving honest progress updates and code a teammate can pick up.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  to="/about"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-control font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98]"
                >
                  More about me <span aria-hidden="true">→</span>
                </Link>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 min-[400px]:gap-x-6">
                  <Link to="/resume" className={textLink}>
                    Read my resume
                  </Link>
                  <Link to="/how-its-built" className={textLink}>
                    How this site is built
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <figure className="m-0 flex justify-center min-[1280px]:justify-end">
              <picture>
                <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
                <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
                <img
                  src="/about/portrait-sunlit-480.jpg"
                  srcSet={srcSet('jpg')}
                  sizes={sizes}
                  width={480}
                  height={600}
                  alt="Shervin Babaei in an olive long-sleeve shirt beside a lake on a sunny day, with trees and city buildings behind him"
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full max-w-[400px] rounded-lg bg-surface-hover object-cover"
                />
              </picture>
            </figure>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default AboutSection
