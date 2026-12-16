import { Link } from 'react-router'
import Reveal from '@/components/shared/Reveal'
import { portraitSrcSet } from '@/lib/portraits'

// public/about/portrait-sunlit-*, all 4:5.
const srcSet = (extension: string) => portraitSrcSet('portrait-sunlit', [320, 480, 720, 960, 1080], extension)
const sizes = '(min-width: 420px) 380px, calc(100vw - 32px)'

const textLink =
  'inline-flex min-h-11 items-center whitespace-nowrap text-control text-foreground underline decoration-foreground/45 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-current active:text-primary'

/** About: the portrait on the right, with the short summary and three ways to read more on the left. */
function AboutSection() {
  return (
    <div className="pt-[clamp(56px,7vw,96px)]">
      <section
        className="section-wrap border-t border-foreground/15 pt-[clamp(28px,3.5vw,44px)] pb-[clamp(88px,10vw,144px)]"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="grid grid-cols-1 items-center gap-x-[clamp(40px,6vw,96px)] gap-y-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
          <Reveal>
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-label text-muted-foreground">03</span>
                <h2
                  id="about-title"
                  className="m-0 text-[clamp(2.75rem,5.2vw,4rem)] leading-[1.02] tracking-[-0.035em]"
                >
                  About
                </h2>
              </div>
              <p className="mt-4 mb-0 max-w-[52ch] text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-text-body">
                When something works, I still want to know <span className="text-primary">why.</span>
              </p>
              <p className="mt-6 mb-0 max-w-[40rem] text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.6] text-text-body">
                I’m Shervin, a full-stack developer based in Vancouver. I value clear communication, honest progress
                updates, and code a teammate can pick up.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to="/about"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-control font-medium text-background no-underline transition-colors hover:bg-primary-fill hover:text-primary-foreground active:bg-primary-fill-active active:text-primary-foreground motion-safe:active:scale-[0.98]"
                >
                  More about me <span aria-hidden="true">→</span>
                </Link>
                <Link to="/resume" className={textLink}>
                  Read my resume
                </Link>
                <Link to="/how-its-built" className={textLink}>
                  How this site is built
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <figure className="m-0 flex justify-center min-[900px]:justify-end">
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
