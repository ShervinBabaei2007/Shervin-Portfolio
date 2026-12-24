import { expect, test } from '@playwright/test'
import { POST } from '../api/sentry-tunnel'

const DSN = 'https://abc123@o4512391258046464.ingest.us.sentry.io/4512391279738880'

test('the Sentry tunnel forwards envelopes for its own project and rejects anything else', async () => {
  const realFetch = globalThis.fetch
  const realViteDsn = process.env.VITE_SENTRY_DSN
  const realSentryDsn = process.env.SENTRY_DSN
  delete process.env.SENTRY_DSN
  process.env.VITE_SENTRY_DSN = DSN

  let requested = ''
  let forwarded = ''
  let contentType = ''
  globalThis.fetch = (async (input, init) => {
    requested = String(input)
    forwarded = String(init?.body)
    contentType = new Headers(init?.headers).get('content-type') ?? ''
    return new Response(null, { status: 200 })
  }) as typeof fetch

  try {
    const envelope = `${JSON.stringify({ event_id: 'abc', dsn: DSN })}\n{"type":"event"}`
    const ok = await POST(
      new Request('https://shervin-babaei.me/api/sentry-tunnel', { method: 'POST', body: envelope }),
    )
    expect(ok.status).toBe(200)
    expect(requested).toBe('https://o4512391258046464.ingest.us.sentry.io/api/4512391279738880/envelope/')
    expect(forwarded).toBe(envelope)
    expect(contentType).toBe('application/x-sentry-envelope')

    const wrongProject = `${JSON.stringify({ dsn: 'https://abc123@o4512391258046464.ingest.us.sentry.io/999' })}\n{}`
    const rejected = await POST(
      new Request('https://shervin-babaei.me/api/sentry-tunnel', { method: 'POST', body: wrongProject }),
    )
    expect(rejected.status).toBe(400)

    const malformed = await POST(
      new Request('https://shervin-babaei.me/api/sentry-tunnel', { method: 'POST', body: 'not json' }),
    )
    expect(malformed.status).toBe(400)
  } finally {
    globalThis.fetch = realFetch
    if (realViteDsn === undefined) delete process.env.VITE_SENTRY_DSN
    else process.env.VITE_SENTRY_DSN = realViteDsn
    if (realSentryDsn === undefined) delete process.env.SENTRY_DSN
    else process.env.SENTRY_DSN = realSentryDsn
  }
})
