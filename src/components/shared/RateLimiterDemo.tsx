import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/*
 * A browser-only simulation of the limiter ThinkBoard uses:
 * @upstash/ratelimit's slidingWindow. This mirrors its Lua script:
 *
 *   elapsed  = (now % window) / window
 *   estimate = floor((1 - elapsed) * previousWindowCount) + currentWindowCount
 *   if estimate >= limit -> reject (and do NOT count the rejected request)
 *   else                 -> currentWindowCount += 1
 *
 * Windows line up with the clock (now % window), exactly like Upstash.
 * Scaled down from 50 per 60 s to 10 per 10 s so you can hit it by clicking.
 */
const LIMIT = 10
const WINDOW_MS = 10_000

type Visitor = 'a' | 'b'
type Mode = 'shared' | 'per-visitor'
type Response = { status: 200 | 429; remaining: number }
// Request counts per rate-limit key, then per window number.
type Buckets = Map<string, Map<number, number>>

const visitors: { id: Visitor; name: string; action: string; count: number }[] = [
  { id: 'a', name: 'Visitor A', action: `Send a burst of ${LIMIT}`, count: LIMIT },
  { id: 'b', name: 'Visitor B', action: 'Send 1 request', count: 1 },
]

const modes: { id: Mode; label: string; explain: string }[] = [
  {
    id: 'shared',
    label: 'One shared key',
    explain: `How ThinkBoard shipped: every visitor draws from one budget of ${LIMIT} requests per window. Let Visitor A burst, then try Visitor B.`,
  },
  {
    id: 'per-visitor',
    label: 'One key per visitor',
    explain: `The fix, now in ThinkBoard: each visitor gets a budget of ${LIMIT} of their own. Burst Visitor A again, and Visitor B still gets through.`,
  },
]

// The text shown for a response status.
const statusText = (status: 200 | 429) => (status === 200 ? '200 OK' : '429 Too Many Requests')

/** The sliding-window count for a key at a moment. */
function estimate(buckets: Buckets, key: string, now: number) {
  const counts = buckets.get(key) ?? new Map<number, number>()
  const index = Math.floor(now / WINDOW_MS)
  const elapsed = (now % WINDOW_MS) / WINDOW_MS
  const current = counts.get(index) ?? 0
  const previous = counts.get(index - 1) ?? 0
  return { counts, index, current, total: Math.floor((1 - elapsed) * previous) + current }
}

/**
 * The interactive demo: two visitors and a choice of rate-limit key. With one shared key, Visitor A's burst locks
 * Visitor B out; with a key per visitor, it does not.
 */
function RateLimiterDemo({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<Mode>('shared')
  const [now, setNow] = useState<number | null>(null)
  const [last, setLast] = useState<Partial<Record<Visitor, Response>>>({})
  const [announcement, setAnnouncement] = useState('')
  const buckets = useRef<Buckets>(new Map())
  const timers = useRef<number[]>([])

  // Clock for the meters, ticking every 200 ms. Starts after mount so server and client HTML match.
  useEffect(() => {
    setNow(Date.now())
    const tick = window.setInterval(() => setNow(Date.now()), 200)
    return () => {
      window.clearInterval(tick)
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  // The bug: in shared mode every visitor is counted under the same key.
  const keyFor = useCallback((visitor: Visitor) => (mode === 'shared' ? 'my-rate-limit' : `ip:${visitor}`), [mode])

  // Simulates one request: counts it if under the limit, and records the response.
  const send = useCallback(
    (visitor: Visitor) => {
      const at = Date.now()
      const key = keyFor(visitor)
      const state = estimate(buckets.current, key, at)
      let response: Response = { status: 429, remaining: 0 }
      if (state.total < LIMIT) {
        state.counts.set(state.index, state.current + 1)
        buckets.current.set(key, state.counts)
        response = { status: 200, remaining: LIMIT - (state.total + 1) }
      }
      setLast((previous) => ({ ...previous, [visitor]: response }))
      setAnnouncement(`${visitor === 'a' ? 'Visitor A' : 'Visitor B'}: ${statusText(response.status)}`)
      setNow(at)
    },
    [keyFor],
  )

  // Sends `count` requests, 70 ms apart.
  const fire = (visitor: Visitor, count: number) => {
    for (let i = 0; i < count; i += 1) timers.current.push(window.setTimeout(() => send(visitor), i * 70))
  }

  // Cancels pending requests and clears all counts, optionally switching mode.
  const reset = (nextMode: Mode = mode) => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
    buckets.current = new Map()
    setLast({})
    setAnnouncement('')
    setMode(nextMode)
  }

  const nextWindow = now === null ? null : Math.ceil((WINDOW_MS - (now % WINDOW_MS)) / 1000)

  return (
    <section
      data-theme="dark"
      className={cn(
        'mt-9 rounded-2xl bg-[var(--ink-panel)] p-[clamp(16px,2.6vw,32px)] text-foreground',
        compact && 'mt-0',
      )}
      aria-labelledby="limiter-demo-title"
      data-limiter-demo
    >
      <h2
        id="limiter-demo-title"
        className={cn('m-0 mb-4 text-[1.5rem] leading-[1.1] tracking-[-0.03em]', compact && 'sr-only')}
      >
        Can you lock out another visitor?
      </h2>

      <fieldset className="m-0 border-0 p-0">
        <legend className="sr-only">Rate-limit key</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full bg-foreground/[0.08] p-1">
          {modes.map(({ id, label }) => (
            <label
              key={id}
              className="flex min-h-12 cursor-pointer items-center justify-center rounded-full px-3 text-center text-[15px] leading-tight text-text-body transition-colors has-checked:bg-foreground has-checked:font-semibold has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring"
            >
              <input
                type="radio"
                name="limiter-mode"
                className="sr-only"
                checked={mode === id}
                onChange={() => reset(id)}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-4 mb-0 max-w-[62ch] text-[15px] leading-[1.6] text-muted-foreground">
        {modes.find((item) => item.id === mode)!.explain}
      </p>

      <div className="mt-4 grid gap-3 min-[621px]:grid-cols-2">
        {visitors.map(({ id, name, action, count }) => {
          const state = now === null ? null : estimate(buckets.current, keyFor(id), now)
          const left = state ? LIMIT - Math.min(state.total, LIMIT) : LIMIT
          const response = last[id]
          return (
            <div key={id} className="rounded-xl bg-foreground/[0.07] p-4" data-visitor={id}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="m-0 text-[17px] font-semibold tracking-[-0.01em]">{name}</h3>
                <span
                  className={cn('font-mono text-[13px] text-muted-foreground', left === 0 && 'text-primary')}
                  data-left
                >
                  {left} left
                </span>
              </div>
              <div
                className="mt-3 grid grid-cols-10 gap-1"
                role="meter"
                aria-label={`${name}: requests left`}
                aria-valuemin={0}
                aria-valuemax={LIMIT}
                aria-valuenow={left}
              >
                {Array.from({ length: LIMIT }, (_, index) => (
                  <span
                    key={index}
                    className={cn(
                      'h-2 rounded-[2px] transition-colors duration-200',
                      index < left ? 'bg-foreground/45' : 'bg-foreground/10',
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => fire(id, count)}
                className="mt-4 h-12 w-full cursor-pointer rounded-full border-0 bg-primary-fill text-[16px] font-semibold text-primary-foreground transition-colors hover:bg-primary-fill-hover active:bg-primary-fill-active"
              >
                {action}
              </button>
              <p
                className={cn(
                  'mt-3 mb-0 min-h-5 font-mono text-[13px]',
                  response?.status === 429 ? 'text-primary' : 'text-muted-foreground',
                )}
                data-response
                data-limited={response?.status === 429 ? '' : undefined}
              >
                {response
                  ? `${statusText(response.status)}${response.status === 200 ? ` · ${response.remaining} left` : ''}`
                  : 'No requests yet'}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={() => reset()}
          className="h-12 flex-[1_1_220px] cursor-pointer rounded-full border border-foreground/25 bg-transparent px-5 text-[16px] text-foreground transition-colors hover:border-foreground"
        >
          Reset the window
        </button>
        <span className="font-mono text-[13px] text-muted-foreground" aria-hidden="true">
          {nextWindow === null ? `${WINDOW_MS / 1000} s windows` : `New window in ${nextWindow} s`}
        </span>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </section>
  )
}

export default RateLimiterDemo
