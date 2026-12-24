/**
 * First-party Sentry tunnel (Vercel Function). The browser sends envelopes to our own
 * domain, and this forwards them to Sentry, so content blockers that reject sentry.io
 * do not leave failed requests in visitors' consoles.
 * Env vars: SENTRY_DSN or VITE_SENTRY_DSN (the same DSN the client uses).
 */
const MAX_ENVELOPE_BYTES = 1_000_000
const UPSTREAM_TIMEOUT_MS = 5000

type EnvelopeHeader = { dsn?: unknown }

/** Returns the DSN URL's project id, or null when the value is not a usable DSN. */
function projectId(dsn: string): string | null {
  try {
    const url = new URL(dsn)
    return url.pathname.split('/').filter(Boolean).pop() ?? null
  } catch {
    return null
  }
}

/** Forwards a Sentry envelope after checking that it belongs to this site's project. */
export async function POST(request: Request) {
  const configuredDsn = process.env.SENTRY_DSN ?? process.env.VITE_SENTRY_DSN
  if (!configuredDsn) return new Response(null, { status: 404 })

  const envelope = await request.text()
  if (envelope.length > MAX_ENVELOPE_BYTES) return new Response(null, { status: 413 })

  let header: EnvelopeHeader
  try {
    header = JSON.parse(envelope.split('\n', 1)[0]) as EnvelopeHeader
  } catch {
    return new Response(null, { status: 400 })
  }
  if (!header || typeof header.dsn !== 'string') return new Response(null, { status: 400 })

  let configured: URL
  let received: URL
  try {
    configured = new URL(configuredDsn)
    received = new URL(header.dsn)
  } catch {
    return new Response(null, { status: 400 })
  }
  const project = projectId(configuredDsn)
  if (received.origin !== configured.origin || projectId(header.dsn) !== project) {
    return new Response(null, { status: 400 })
  }

  try {
    const response = await fetch(`${configured.origin}/api/${project}/envelope/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-sentry-envelope' },
      body: envelope,
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
    return new Response(response.body, { status: response.status })
  } catch {
    return new Response(null, { status: 502 })
  }
}
