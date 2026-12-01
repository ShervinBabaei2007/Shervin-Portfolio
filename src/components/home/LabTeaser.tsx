import { Link } from 'react-router'

/** The way into the rate-limiter lab, between the first two projects and the rest of the selected work. */
function LabTeaser() {
  return (
    <aside
      aria-labelledby="lab-teaser-title"
      data-theme="dark"
      className="flex flex-wrap items-center justify-between gap-x-[clamp(24px,4vw,56px)] gap-y-5 rounded-lg bg-[var(--ink-panel)] p-[clamp(22px,3vw,36px)] text-foreground"
    >
      <div className="flex max-w-[60ch] min-w-0 flex-[1_1_420px] flex-col gap-2.5">
        <p className="m-0 font-mono text-[13px] text-primary">
          <span aria-hidden="true">~ $ </span>cd ./lab
        </p>
        <h3
          id="lab-teaser-title"
          className="m-0 text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.15] tracking-[-0.03em]"
        >
          Can one visitor use up everyone’s requests?
        </h3>
        <p className="m-0 text-base leading-[1.6] text-muted-foreground">
          I gave every ThinkBoard visitor the same rate-limit key. Try the two-visitor demo to see what happened.
        </p>
      </div>
      <Link
        to="/lab"
        className="inline-flex h-12 flex-none items-center gap-2.5 rounded-full border border-foreground/25 px-[22px] text-[15px] text-foreground no-underline transition-colors hover:bg-foreground hover:text-background"
      >
        Try the experiment <span aria-hidden="true">→</span>
      </Link>
    </aside>
  )
}

export default LabTeaser
