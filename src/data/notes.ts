/*
 * Engineering notes: short write-ups that go one level deeper than a case study.
 * Text wrapped in `backticks` renders as inline code.
 * Add new writeups at the bottom of the list. The site orders them on its own: newest date first.
 *
 * These were drafted from the code in each repository. Read every note before
 * publishing and rewrite anything that does not sound like you: an interviewer
 * may ask you to explain any sentence here.
 */

/** Subject labels for the Writing page filters. */
export type NoteSubject = 'Backend' | 'Frontend' | 'AI' | 'Testing' | 'Infrastructure'

/** One piece of a writeup's body: a paragraph, a heading, a callout, a list, a timeline, a comparison, a diagram or code. */
export type NoteBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'timeline'; title?: string; steps: { label: string; text: string }[] }
  | {
      type: 'compare'
      left: { label: string; text: string }
      right: { label: string; text: string }
      note?: string
    }
  | { type: 'diagram'; title?: string; caption?: string; nodes: string[] }
  | { type: 'code'; language: 'js' | 'ts' | 'python'; file: string; code: string; caption?: string }

/** One writeup and its page details. */
export type Note = {
  slug: string
  title: string
  summary: string
  /** ISO date, used for <time> and sorting. */
  date: string
  minutes: number
  /** Slug of the related case study. */
  project: string
  /** Subjects for the Writing page filters (Backend, Frontend, AI, Testing, Infrastructure). */
  subjects: NoteSubject[]
  /** One optional link to a related interactive or reference page. */
  cta?: { to: string; label: string }
  /** Optional importance marker; the site lists writeups newest first by date. */
  rank?: number
  /** Shows a "Featured" badge. Use it for the writeups you most want a visitor to open. */
  featured?: boolean
  body: NoteBlock[]
}

const entries: Note[] = [
  {
    slug: 'skillmatch-attend-race-condition',
    title: 'The race condition in SkillMatch’s attend route',
    summary:
      'Disabling the Attend button stops one person from overbooking a workshop. It does nothing about two people. Here is why, and the one-query fix.',
    date: '2026-10-03',
    minutes: 5,
    project: 'skillmatch',
    subjects: ['Backend', 'Testing'],
    rank: 1,
    featured: true,
    body: [
      {
        type: 'p',
        text: 'SkillMatch shows how full a workshop is and disables the Attend button once every seat is taken. It looks correct when you click through it alone. The problem only appears when two people act at nearly the same moment.',
      },
      {
        type: 'p',
        text: 'I fixed this in my fork of the team repository (commit `109983a`). The code below is the first version I proposed; the final version uses `$convert` and is described at the bottom.',
      },
      {
        type: 'timeline',
        title: 'Two people, one last seat',
        steps: [
          {
            label: 'Before',
            text: 'The workshop has 20 seats and 19 attendees. Alice and Bob both see an enabled Attend button.',
          },
          { label: 'Both read', text: 'Both requests run findById and each loads a document with 19 attendees.' },
          {
            label: 'Both write',
            text: 'Neither finds its user in the list, so both push and save. The workshop now has 21 attendees.',
          },
        ],
      },
      { type: 'h2', text: 'What the route did' },
      {
        type: 'code',
        language: 'js',
        file: 'backend/routes/workshopRoutes.js',
        code: `const workshop = await Workshop.findById(req.params.id); // 1. read
if (workshop.attendees.includes(req.user._id))
  return res.status(400).json({ error: 'Already attending' });

workshop.attendees.push(req.user._id); // 2. change in memory
await workshop.save(); // 3. write`,
      },
      {
        type: 'p',
        text: 'The route read the workshop, decided in JavaScript, then wrote. Between step 1 and step 3, another request could run the same three steps. The server never checked the seat count at all; the only capacity check lived in the React component that disables the button.',
      },
      { type: 'h2', text: 'How two people both get the last seat' },
      {
        type: 'list',
        items: [
          'The workshop has 20 seats and 19 attendees. Alice and Bob both see an enabled Attend button.',
          'Both requests run `findById` and load a document with 19 attendees.',
          'Neither request finds its user in the list, so both push and save.',
          'The workshop now has 21 attendees for 20 seats.',
        ],
      },
      {
        type: 'p',
        text: 'Anyone can also skip the button entirely and call `POST /:id/attend` with a valid token, so the UI check was never a guarantee. The rule has to live where the data is.',
      },
      { type: 'h2', text: 'The fix I proposed: let MongoDB decide in one step' },
      {
        type: 'p',
        text: 'MongoDB applies a single-document update atomically. If the conditions and the change are in one `findOneAndUpdate`, there is no gap for another request to slip into: the update only happens if the document still matches at the moment it is written.',
      },
      {
        type: 'code',
        language: 'js',
        file: 'backend/routes/workshopRoutes.js (the fix as I first proposed it)',
        code: `const workshop = await Workshop.findOneAndUpdate(
  {
    _id: req.params.id,
    hostedBy: { $ne: req.user._id }, // can't attend your own workshop
    attendees: { $ne: req.user._id }, // not already attending
    // seats is stored as a String, so convert it before comparing
    $expr: { $lt: [{ $size: '$attendees' }, { $toInt: '$seats' }] },
  },
  { $push: { attendees: req.user._id } },
  { new: true },
);

if (!workshop) {
  return res.status(409).json({
    error: 'Workshop is full or you are already attending',
  });
}
res.json(workshop);`,
        caption: 'If any condition fails, nothing is written and the route returns 409 Conflict.',
      },
      {
        type: 'p',
        text: 'The `$toInt` matters. `seats` is declared as `String` in the Mongoose schema, and MongoDB compares a number to a string by type order, not value: every number sorts before every string. Without the conversion, `$lt` would always be true and the check would silently pass.',
      },
      { type: 'h2', text: 'A second bug the rewrite fixes' },
      {
        type: 'p',
        text: 'The old owner check was `workshop.hostedBy.toString() === req.user._id`. The left side is a string and the right side is an ObjectId, so strict equality was always false and hosts could attend their own workshops. Moving the check into the query as `hostedBy: { $ne: req.user._id }` lets MongoDB compare ObjectIds properly.',
      },
      { type: 'h2', text: 'How I tested it' },
      {
        type: 'p',
        text: 'The test creates a workshop with one seat and eight users, then fires all eight attend requests at once with `Promise.all`, against a real MongoDB started in memory. Exactly one gets 200 and the other seven get 409. Run against the old route, the test fails. A test like that is worth more than any amount of reasoning about timing, because it fails loudly when someone later “simplifies” the query back into read-then-write.',
      },
      { type: 'h2', text: 'Update, December 2026: fixed' },
      {
        type: 'callout',
        text: 'Verified fix: commit 109983a checks the seat count in one atomic findOneAndUpdate. Eight concurrent requests give one 200 and seven 409 responses.',
      },
      {
        type: 'p',
        text: 'The fix is now in my copy of the repository (commit `109983a`, linked from the SkillMatch case study). Two details changed from the proposal above. `$convert` with a fallback replaces `$toInt`, so a workshop with no seat count still has no limit instead of making the query fail. And when the update matches nothing, the route looks the workshop up once more only to choose the answer: 404, 403 for the host, 400 if you are already attending, or 409 if it is full. The receipt screen now shows that reason instead of treating every answer as success.',
      },
    ],
  },
  {
    slug: 'sliding-window-rate-limiting',
    title: 'What a sliding-window rate limiter actually counts',
    summary:
      'I used Upstash’s slidingWindow in ThinkBoard without knowing how it worked. Reading its Lua script showed it is an estimate, and why that is a good trade.',
    date: '2026-10-03',
    minutes: 4,
    project: 'thinkboard',
    subjects: ['Backend', 'Infrastructure'],
    cta: { to: '/lab', label: 'Try the two-visitor rate-limiter lab' },
    rank: 2,
    body: [
      {
        type: 'p',
        text: 'ThinkBoard limits its API to 50 requests per visitor per 60 seconds with one line: `Ratelimit.slidingWindow(50, "60 s")`. When I wrote it, “sliding window” just sounded better than “fixed window”. This note is what I found when I read the script that `@upstash/ratelimit` runs inside Redis.',
      },
      {
        type: 'compare',
        left: {
          label: 'ThinkBoard in production',
          text: 'Ratelimit.slidingWindow(50, "60 s"): 50 requests per visitor in a 60-second window.',
        },
        right: {
          label: 'The lab on this site',
          text: '10 requests per visitor in a 10-second window, scaled down so the limit is easy to reach by clicking.',
        },
        note: 'Both use the same sliding-window script; only the budget and the window length change.',
      },
      { type: 'h2', text: 'The problem with a fixed window' },
      {
        type: 'p',
        text: 'A fixed window counts requests per clock minute and resets at :00. A client can send 50 requests at 0:59 and 50 more at 1:00. Both minutes look fine, but the server took 100 requests in about two seconds.',
      },
      { type: 'h2', text: 'What Upstash does instead' },
      {
        type: 'p',
        text: 'A true sliding window would store a timestamp for every request and count those in the last 60 seconds. Upstash avoids that. It keeps just two counters, one for the current clock window and one for the previous one, and estimates the sliding count by assuming the previous window’s requests were spread evenly.',
      },
      {
        type: 'code',
        language: 'js',
        file: '@upstash/ratelimit: slidingWindow (Lua, simplified)',
        code: `local percentageInCurrent = ( now % window ) / window
requestsInPreviousWindow =
  math.floor(( 1 - percentageInCurrent ) * requestsInPreviousWindow)

if requestsInPreviousWindow + requestsInCurrentWindow >= limit then
  return -1                                   -- rejected, nothing is counted
end

redis.call("INCRBY", currentKey, 1)           -- allowed, count it`,
      },
      {
        type: 'p',
        text: 'Fifteen seconds into a window, a quarter of the current window has passed, so three quarters of the previous window still counts. With 40 requests last window and 10 so far this window, the estimate is `floor(0.75 × 40) + 10 = 40`, so ten more are allowed.',
      },
      { type: 'h2', text: 'Why the estimate is a good trade' },
      {
        type: 'list',
        items: [
          'Memory is two integers per key, no matter how many requests arrive.',
          'The whole check runs as one Lua script, so Redis executes it atomically. There is no read-then-write gap like the one in SkillMatch’s attend route.',
          'Rejected requests are not counted, so a client that keeps retrying is not punished forever.',
          'The cost is precision: if traffic in the previous window was bunched up rather than even, the estimate is off. For protecting a free-tier API that is fine.',
        ],
      },
      { type: 'h2', text: 'What it taught me about my own code' },
      {
        type: 'p',
        text: 'The algorithm was never ThinkBoard’s weak point. The key was. I passed the fixed string `"my-rate-limit"`, so every visitor shared one budget of 50. The case study page has a simulation of this exact script where you can watch one visitor’s burst lock out another, then switch to one key per visitor and see the fix.',
      },
      {
        type: 'p',
        text: 'Update, December 2026: ThinkBoard now does that. The key is `notes:` followed by the visitor’s IP address (commit `7a84117`, linked from the case study). On Vercel the address comes from `x-forwarded-for`, which the platform sets itself; anywhere else that header could be sent by the client, so the socket address is used instead.',
      },
    ],
  },
  {
    slug: 'one-blocking-call-froze-my-bot',
    title: 'How one blocking call froze my Discord bot',
    summary:
      'While the local model was thinking, my bot could not answer anyone else. The cause was one ordinary HTTP request inside an async function.',
    date: '2026-10-03',
    minutes: 4,
    project: 'discord-ai-bridge',
    subjects: ['Backend', 'AI'],
    featured: true,
    rank: 3,
    body: [
      {
        type: 'callout',
        text: 'Symptom: while the local model was thinking, the bot answered nobody. One ordinary requests.post call inside an async function blocked the event loop.',
      },
      {
        type: 'p',
        text: 'The first version of my Discord bot worked, as long as only one person used it. While the local Qwen model was generating a reply, which can take many seconds on my machine, the bot could not respond to anything else.',
      },
      { type: 'h2', text: 'Why async code can still block' },
      {
        type: 'p',
        text: '`discord.py` runs on `asyncio`: one thread and one event loop that switches between tasks whenever a task hits an `await`. That only works if every slow operation actually awaits. `requests.post` does not. It is a normal blocking call, so while it waited for the model, the event loop could not run anything else, including the heartbeat that keeps the bot connected to Discord (discord.py logs a “heartbeat blocked” warning when this happens).',
      },
      { type: 'h2', text: 'The fix' },
      {
        type: 'code',
        language: 'python',
        file: 'discord_ai_bridge/main.py',
        code: `# Before: blocks the event loop until the model answers
response = requests.post(API_URL, json=payload)

# After: runs in a worker thread; the event loop keeps serving others
response = await asyncio.to_thread(requests.post, API_URL, json=payload)`,
      },
      {
        type: 'p',
        text: '`asyncio.to_thread` hands the call to a thread pool and gives the event loop an awaitable. The bot keeps reading messages and sending heartbeats while the model works.',
      },
      { type: 'h2', text: 'Why I did not switch to aiohttp' },
      {
        type: 'p',
        text: 'An async HTTP client would avoid threads entirely, and it is the cleaner design for a bot under real load. I chose `to_thread` because it fixed the bug with one line in code I already understood, and the bot serves one small server. The trade-off is a thread per in-flight request and no way to cancel one once it starts.',
      },
      { type: 'h2', text: 'What is still wrong' },
      {
        type: 'list',
        items: [
          'There is no `timeout=` on the request. If LM Studio hangs, that worker thread waits forever. Adding `timeout=120` and catching `requests.exceptions.Timeout` is the next change.',
          'Discord rejects messages over 2,000 characters, and long model answers will fail to send. Replies need to be split into chunks.',
        ],
      },
      {
        type: 'p',
        text: 'The lesson I took from it: in async code, “it works” is not enough. The question is whether it still works while something slow is happening.',
      },
    ],
  },
  {
    slug: 'fetching-links-you-dont-trust',
    title: 'How my app fetches links it doesn’t trust',
    summary:
      'Network Growth Assistant checks job links that strangers can influence. Here is how a link can trick a server into visiting its own network, and the four checks that stop it.',
    date: '2026-11-07',
    minutes: 6,
    project: 'network-growth-assistant',
    subjects: ['Backend', 'Testing', 'Infrastructure'],
    rank: 1,
    featured: true,
    body: [
      {
        type: 'callout',
        text: 'In plain words: a web link can point at a server’s private network. Four checks make sure the app only ever connects to a public address it has verified.',
      },
      {
        type: 'p',
        text: 'Network Growth Assistant shows job postings and checks that each Apply link still works. Those links come from other websites, so a stranger decides where they point. That is harmless when a person clicks a link in a browser. It is risky when my server follows the link, because my server can reach places a stranger cannot.',
      },
      { type: 'h2', text: 'The trick this protects against' },
      {
        type: 'p',
        text: 'Every cloud server has a private side: other machines on the same internal network, and a special address, `169.254.169.254`, where many cloud providers hand out information about the server itself. Someone on the internet cannot reach any of that. My server can. So if a “job link” points at an internal address and my server fetches it, the stranger has borrowed my server’s access. This kind of attack is usually called server-side request forgery.',
      },
      { type: 'h2', text: 'Why checking the link’s text is not enough' },
      {
        type: 'list',
        items: [
          'A name can hide an address. `jobs.example.com` looks public, but its DNS record can point at a private address such as `10.0.0.5`.',
          'A link can bounce. A harmless-looking page can answer with a redirect to an internal address, and a plain fetch follows it without asking.',
          'The answer can change. A site can give one answer when I look the name up and a different one a moment later when I connect. This is called DNS rebinding.',
        ],
      },
      {
        type: 'p',
        text: 'So the check has to happen at the moment of connecting, on the real address, at every step of the journey. `safe-fetch.ts` does that in four steps.',
      },
      { type: 'h2', text: 'Check 1: is the link the right shape?' },
      {
        type: 'code',
        language: 'ts',
        file: 'src/lib/net/safe-fetch.ts',
        code: `export function assertFetchableUrl(raw: string | URL): URL {
  let url: URL;
  try {
    url = new URL(raw.toString());
  } catch {
    throw new UnsafeUrlError("not a valid URL");
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new UnsafeUrlError("only http and https are allowed");
  }
  if (url.username || url.password) {
    throw new UnsafeUrlError("credentials in the URL");
  }
  if (url.port && url.port !== (url.protocol === "https:" ? "443" : "80")) {
    throw new UnsafeUrlError("non-standard port");
  }
  const host = url.hostname.replace(/^\\[|\\]$/g, "").toLowerCase();
  if (isIP(host)) throw new UnsafeUrlError("IP address hosts aren't allowed");
  if (
    !host.includes(".") ||
    METADATA_HOSTS.has(host) ||
    /\\.(local|localhost|internal|lan|home|corp)$/.test(host) ||
    host === "localhost"
  ) {
    throw new UnsafeUrlError("not a public hostname");
  }
  return url;
}`,
      },
      {
        type: 'p',
        text: 'This catches the obvious things before any network is touched: only `http` and `https`, no username and password hidden in the link, no unusual ports, no raw IP addresses, no internal-sounding names such as `.local` or `.internal`, and no known cloud metadata hostnames.',
      },
      { type: 'h2', text: 'Check 2: where does the name really point?' },
      {
        type: 'p',
        text: 'Next the app looks the name up itself and requires every address that comes back to be public. One private address in the list is enough to refuse. The blocked ranges cover private networks, the machine talking to itself (loopback), link-local addresses like `169.254.169.254`, and the IPv6 versions of all of these, including IPv4 addresses wrapped inside IPv6 ones.',
      },
      { type: 'h2', text: 'Check 3: connect to exactly the address I checked' },
      {
        type: 'p',
        text: 'If the app looked up the name and then connected by name, the second lookup could give a different answer. So the connection is forced to use only the address that was just checked.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'src/lib/net/safe-fetch.ts (inside the connection setup)',
        code: `// Every lookup for this request returns only the address we checked.
lookup: ((
  _host: string,
  options: { all?: boolean },
  cb: (...args: unknown[]) => void,
) =>
  options?.all
    ? cb(null, [{ address: address.address, family: address.family }])
    : cb(null, address.address, address.family)) as unknown as LookupFunction,
servername: url.hostname,`,
      },
      {
        type: 'p',
        text: 'The `servername` line keeps the website’s certificate checked against its real name, so HTTPS still works normally.',
      },
      { type: 'h2', text: 'Check 4: every redirect starts again from Check 1' },
      {
        type: 'code',
        language: 'ts',
        file: 'src/lib/net/safe-fetch.ts',
        code: `for (let hop = 0; hop <= maxRedirects; hop++) {
  const host = url.hostname.replace(/^\\[|\\]$/g, "");
  const addresses = await resolvePublic(host, resolve);
  const left = deadline - Date.now();
  if (left <= 0) throw new Error("timed out");
  const res = await transport(url, addresses[0], {
    timeoutMs,
    deadlineMs: left,
    maxBytes: opts.maxBytes ?? 64 * 1024,
    headers,
  });
  const location = res.headers.location;
  if (
    res.status >= 300 &&
    res.status < 400 &&
    location &&
    opts.followRedirects !== false
  ) {
    // Every hop is checked again before it's followed.
    url = assertFetchableUrl(new URL(location, url));
    redirects.push(url.toString());
    continue;
  }
  return { ...res, url: url.toString(), redirects };
}
throw new UnsafeUrlError("too many redirects");`,
      },
      {
        type: 'p',
        text: 'Redirects are followed by hand, at most five. Each new address goes through the same checks before the app follows it, so a safe page cannot pass me along to an unsafe one.',
      },
      { type: 'h2', text: 'Limits, so a bad link cannot waste my server either' },
      {
        type: 'list',
        items: [
          'Only the first 64 KB of a page is read by default.',
          'A connection that goes quiet is dropped after 8 seconds, and the whole fetch, redirects included, has a deadline of three times that.',
          'No cookies are sent, so nothing about a signed-in user can reach the other website.',
        ],
      },
      { type: 'h2', text: 'How I tested it' },
      {
        type: 'p',
        text: 'The name lookup and the connection can be swapped out in tests, so the checks run without touching the real internet. The test file covers a public-looking name that resolves to a private address, a list where only one address is private, IPv6 loopback, a redirect to a private address, and a check that the connection really goes only to the address that was checked.',
      },
      { type: 'h2', text: 'What I would still be careful about' },
      {
        type: 'p',
        text: 'The point of this file is that it is the one gate for outside links. One gate is much easier to trust than checks scattered around the app. The risk is someone, including me later, adding a plain `fetch` somewhere else. The rule has to stay that every outside link goes through `safeFetch`.',
      },
    ],
  },
  {
    slug: 'stopping-an-ai-from-inventing-facts',
    title: 'Stopping an AI from inventing facts about a person',
    summary:
      'The app drafts messages to real people, and one wrong claim like “we met last year” would be embarrassing. Here is the check every message must pass, and why most messages never come from an AI at all.',
    date: '2026-11-07',
    minutes: 6,
    project: 'network-growth-assistant',
    subjects: ['AI', 'Testing'],
    rank: 2,
    body: [
      {
        type: 'compare',
        left: {
          label: 'Accepted (illustrative)',
          text: '“Hi Maya, I saw your work in data analysis at UBC. Would you be open to staying in touch?” Every name appears in the record and there is no link or claim of a past meeting.',
        },
        right: {
          label: 'Rejected (illustrative)',
          text: '“Great talking to you last week! I would love a referral at Amazon.” Refused: claims a past meeting, asks for a referral, and names Amazon, which is not in the record.',
        },
        note: 'Illustrative examples of the rules in src/lib/discovery/grounding.ts.',
      },
      {
        type: 'p',
        text: 'Network Growth Assistant helps write short messages to real people: a first note, a thank-you, a check-in. A message that says “great talking to you last week” to someone I have never spoken to is worse than no message. So the app has one rule: a message may only say things the app can back up.',
      },
      { type: 'h2', text: 'Most messages never come from an AI at all' },
      {
        type: 'p',
        text: 'The follow-up messages after someone accepts an invitation come from fixed templates, filled in with what the record holds: the person’s name and, if known, their school and field. Nothing in that step calls an AI service, so a draft cannot contain an invented fact. Where an AI does write text, its output goes through the same check before it is used.',
      },
      { type: 'h2', text: 'What counts as a lie?' },
      {
        type: 'p',
        text: 'I wrote down the kinds of statements the app must never make, and turned each into a rule with a reason:',
      },
      {
        type: 'list',
        items: [
          'Pretending we have met: “we spoke”, “as we discussed”, “remember me”.',
          'Claiming a mutual connection or a “2nd-degree” link.',
          'Asking for a referral or a job in a message.',
          'Including a link or a handle.',
          'Sounding promotional, such as “amazing” or a string of exclamation marks.',
        ],
      },
      {
        type: 'code',
        language: 'ts',
        file: 'src/lib/discovery/grounding.ts (three of the rules)',
        code: `  {
    pattern: new RegExp(
      [
        /\\bmutual (connection|friend|contact)s?\\b/,
        /\\b(2nd|3rd|second|third)[- ]degree\\b/,
        /\\bwe have .* in common\\b/,
      ]
        .map((part) => part.source)
        .join("|"),
      "i",
    ),
    reason: "claims a mutual connection or degree",
  },
  {
    pattern: /\\b(refer(ral)?|refer me|hire me|send (me )?a job)\\b/i,
    reason: "asks for a referral or job",
  },
  {
    pattern: /https?:\\/\\/|www\\.|@\\w/i,
    reason: "contains a link or handle",
  },`,
      },
      {
        type: 'p',
        text: 'Each rule carries a reason, so a refused message comes back with the reason it was refused, such as “claims a mutual connection or degree”, not just “invalid”.',
      },
      { type: 'h2', text: 'The harder rule: only names I was told' },
      {
        type: 'p',
        text: 'Banned phrases catch what I thought of. The second rule catches what I did not. Any capitalized word in the message that is not at the start of a sentence, and is not an everyday word, has to appear in the facts the app was given about that person. If a message mentions “Amazon” and Amazon is not in the record, it is refused.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'src/lib/discovery/grounding.ts (the second half of checkGrounded)',
        code: `  const knownText = \` \${known.filter(Boolean).join(" ").toLowerCase()} \`;
  const words = t.split(/\\s+/);
  for (let i = 0; i < words.length; i++) {
    const w = words[i].replace(/^[^\\p{L}\\d]+|[^\\p{L}\\d'’]+$/gu, "");
    if (!w || !/^\\p{Lu}/u.test(w)) continue;
    const sentenceStart = i === 0 || /[.!?:—–-]$/.test(words[i - 1]) || /^["“(]/.test(words[i]);
    const lower = w.toLowerCase().replace(/[’']s$/, "");
    if (sentenceStart || COMMON.has(lower)) continue;
    if (!knownText.includes(lower)) return { ok: false, reason: \`mentions “\${w}”, which isn't in the evidence\` };
  }
  return { ok: true };`,
      },
      { type: 'p', text: 'Reading it in plain words:' },
      {
        type: 'list',
        items: [
          'The facts are joined into one lowercase string to search in.',
          'Each word that starts with a capital letter is a candidate name. Words at the start of a sentence are skipped, because every sentence starts with a capital.',
          'A short list of everyday words, such as “hello”, “thanks” and “university”, is also skipped.',
          'Any other capitalized word must appear in the facts, otherwise the message is refused and says which word was the problem.',
        ],
      },
      { type: 'h2', text: 'It also checks length, numbers, and your edits' },
      {
        type: 'p',
        text: 'The same function refuses a message that is empty or longer than its limit. Follow-up drafts get an extra rule against implying an earlier conversation, and a check on numbers. And because you can edit a draft before copying it, the check runs again on your edited version, so an edit cannot sneak in a claim the record does not support.',
      },
      { type: 'h2', text: 'What this does not do' },
      {
        type: 'p',
        text: 'It is a filter, not a fact-checker. It cannot tell whether a true-sounding sentence is true, and the name check only looks at capitalized words, so a wrong claim written in lowercase would get past it. What keeps the risk small is the design around it: use a template wherever a template is enough, and refuse anything that cannot be traced back to the record.',
      },
    ],
  },
  {
    slug: 'sign-in-behind-a-proxy',
    title: 'Three settings that make sign-in work behind a proxy',
    summary:
      'LinkLocker runs behind Nginx, and that one fact touches the rate limiter, the secure cookie, and the Google callback address. Here is why each setting exists.',
    date: '2026-11-07',
    minutes: 5,
    project: 'linklocker',
    subjects: ['Backend', 'Infrastructure'],
    rank: 3,
    body: [
      {
        type: 'p',
        text: 'LinkLocker runs on an Azure server with Nginx in front of it. Nginx handles the secure (HTTPS) connection and passes each request on to my Express app, which listens on port 3000 and is not open to the internet. My teammate set up Nginx, and I wrote the Google sign-in. Putting the two together showed me that this one arrangement quietly touches three things in my code.',
      },
      {
        type: 'diagram',
        title: 'Where each request goes',
        caption: 'Nginx terminates HTTPS and forwards one plain HTTP hop to Express on the same machine.',
        nodes: [
          'Browser (HTTPS)',
          'Nginx (TLS, X-Forwarded-*)',
          'Express :3000 (trust proxy loopback)',
          'MongoDB session + Google OAuth',
        ],
      },
      { type: 'h2', text: 'The problem: the app only sees Nginx' },
      {
        type: 'p',
        text: 'From Express’s point of view, every request comes from the same visitor: Nginx, at `127.0.0.1`. Nginx knows the truth, so on the way through it writes it into headers: `X-Real-IP` and `X-Forwarded-For` carry the visitor’s address, and `X-Forwarded-Proto` says whether the visitor used HTTPS. Express ignores those headers unless it is told to trust them. One line does that:',
      },
      {
        type: 'code',
        language: 'js',
        file: 'src/app.js',
        code: `// Trust loopback traffic so the rate limiter can correctly read the client IP
// when the app is behind local proxying.
app.set("trust proxy", "loopback");`,
      },
      {
        type: 'p',
        text: '`"loopback"` means it only trusts a proxy running on the same machine, not anything that merely claims to be one.',
      },
      { type: 'h2', text: 'Place 1: the rate limiter' },
      { type: 'p', text: 'Creating links is limited to 20 per 15 minutes per visitor, to stop spam.' },
      {
        type: 'code',
        language: 'js',
        file: 'src/app.js',
        code: `// Limit how often a client can create short links to reduce spam and abuse.
const linkCreationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many links created. Please try again later." },
});`,
      },
      {
        type: 'p',
        text: 'A limit per visitor only works if the app can tell visitors apart. Without the proxy setting, everyone would look like `127.0.0.1`, so all visitors would share one budget of 20. It is the same kind of mistake as the shared key ThinkBoard’s limiter used to have, with a different cause.',
      },
      { type: 'h2', text: 'Place 2: the sign-in cookie' },
      {
        type: 'p',
        text: 'After Google confirms who you are, the app gives your browser a cookie that says “this person is signed in”. In production that cookie is marked `secure`, which means the browser only sends it over HTTPS. But Express is talking plain HTTP to Nginx, so it has to learn that the visitor’s original connection was HTTPS. That is what `X-Forwarded-Proto` is for, and why `trust proxy` matters here too.',
      },
      {
        type: 'code',
        language: 'js',
        file: 'src/auth.js',
        code: `cookie: {
  httpOnly: true,
  sameSite: "lax",
  // Secure cookies require HTTPS (nginx terminates TLS and
  // "trust proxy" is set).
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
},`,
      },
      {
        type: 'p',
        text: 'The other settings are protections. `httpOnly` keeps scripts on the page from reading the cookie, `sameSite: "lax"` limits when other websites can make a browser send it, and `maxAge` keeps you signed in for seven days. The session itself is stored in MongoDB and the cookie only refers to it by the user’s id, so logins survive a restart of the server.',
      },
      { type: 'h2', text: 'Place 3: the address Google sends you back to' },
      {
        type: 'p',
        text: 'When you click Sign in with Google, you go to Google and then back to a callback address on my site. Google only sends people to addresses that were registered ahead of time, and the address has to match exactly, including `https` and the path. There are two: `http://localhost:3000/auth/google/callback` for development and the Azure address for production. The app reads which one to use from an environment setting. If they do not match, Google refuses with an error called `redirect_uri_mismatch`.',
      },
      { type: 'h2', text: 'Keeping the secrets out of the code' },
      {
        type: 'list',
        items: [
          'The Google client ID and secret, the callback address, and the session secret are read from environment settings, never written in the code.',
          'The `.env` file is not committed. The repository only has `.env.example` with placeholder values.',
          'The server refuses to start if any of them is missing, so a mistake shows up immediately instead of as a strange login failure later.',
        ],
      },
      { type: 'h2', text: 'What I would change' },
      {
        type: 'p',
        text: 'The Google consent screen is still in testing mode, which means only accounts I list as test users can sign in. That is fine for a course project, but it would have to be published before real visitors could use it.',
      },
      { type: 'h2', text: 'What I took from it' },
      {
        type: 'p',
        text: 'When an app sits behind another program, a few settings have to agree: what the proxy forwards, what the app trusts, and what Google was told. None of them is hard, but each can fail quietly. Writing them down in one place, the Milestone B write-up in the repository, is what made them easy to find again.',
      },
    ],
  },
  {
    slug: 'when-two-outlets-give-different-numbers',
    title: 'How SignalDesk tells a real disagreement from a rewording',
    summary:
      'Two outlets report the same event with different figures. SignalDesk has to decide whether that is a dispute or just two ways of saying the same thing. Here is the rule it uses and what that rule cannot do.',
    date: '2026-11-14',
    minutes: 5,
    project: 'signaldesk',
    subjects: ['Backend', 'AI'],
    rank: 2,
    body: [
      {
        type: 'compare',
        left: {
          label: 'Agreement (illustrative)',
          text: 'Outlet A: “The outage affected $4.2 billion in sales.” Outlet B: “The outage affected $4.3 billion in sales.” About 2.3% apart, inside the 5% tolerance, so the claim counts as agreed.',
        },
        right: {
          label: 'Disagreement (illustrative)',
          text: 'Outlet A: “The outage affected 5 million users.” Outlet B: “The outage affected 4 million users.” 20% apart, so the claim is flagged as disputed with both figures shown.',
        },
        note: 'Illustrative figures that show the 5% rule; the app reports both outlets and never says which one is right.',
      },
      {
        type: 'p',
        text: 'SignalDesk groups reports of one event into a story, then lists the claims in it. Each claim ends up as one of three things: agreed (two or more outlets make it), disputed (outlets give different figures for it), or single (one outlet makes it, and it carries a figure). The disputed ones are the most useful, and the easiest to get wrong.',
      },
      { type: 'h2', text: 'Step one: find the same claim' },
      {
        type: 'p',
        text: 'From each outlet’s best report it keeps only sentences worth comparing: ones with a figure, a quotation, or a statement attributed to a named party. Then it matches sentences across outlets by wording. The trick is that it removes the numbers before comparing. That way “the outage affected 5 million users” and “the outage affected 4 million users” count as the same claim, and the difference in the figure is what gets examined next.',
      },
      { type: 'h2', text: 'Step two: compare the figures' },
      {
        type: 'p',
        text: 'A figure is turned into a unit class and a size: money, a percentage, or a plain number, with words like “million” and “billion” applied. Only figures of the same class are compared. Two figures count as the same if they are within 5% of each other, so “$4.2 billion” and “$4.3 billion” do not start a dispute. A claim is disputed only when every pair of outlets differs by more than that.',
      },
      {
        type: 'code',
        language: 'python',
        file: 'backend/app/claims.py',
        code: `for by_outlet in parsed.values():
    if len(by_outlet) < 2:
        continue
    values = list(by_outlet.values())
    if all(abs(a[1] - b[1]) > FIGURE_TOLERANCE * max(abs(a[1]), abs(b[1]), 1e-9)
           for i, a in enumerate(values) for b in values[i + 1:]):
        return {outlet: raw for outlet, (raw, _) in by_outlet.items()}`,
        caption: 'Disputed means every pair of outlets differs by more than 5%, not just one pair.',
      },
      { type: 'h2', text: 'What this rule cannot do' },
      {
        type: 'list',
        items: [
          'It matches by wording, so two outlets saying the same thing in different words are not linked. The claim then shows as single, or is missed.',
          'It cannot tell which outlet is right. A dispute only says the figures differ, and the page tells you to check the source reports.',
          'Figures from different time points can look like a dispute, for example a death toll reported at 9am and at noon.',
        ],
      },
      {
        type: 'p',
        text: 'I kept it this way on purpose. A rule that only flags clear numeric conflicts is easy to explain and to test, and it can run with no model and no API key. A language model can write the claims instead when one is configured, and the app falls back to this rule when it is not. Matching by meaning would catch more, but it needs an embedding for every sentence. That is the next thing I would build.',
      },
    ],
  },
  {
    slug: 'tu-do-theme-switching-at-random',
    title: 'Why Tu-Do’s dark mode switched on and off by itself',
    summary:
      'In client testing, Chamber staff said Tu-Do flipped between light and dark mode at random. Two pieces of code were saving one setting under two names. Here is how that happened and how I fixed it without losing anyone’s choice.',
    date: '2026-12-01',
    minutes: 4,
    project: 'tu-do',
    subjects: ['Frontend', 'Testing'],
    rank: 1,
    body: [
      {
        type: 'p',
        text: 'Tu-Do is the sponsorship tracker our BCIT team built for the Tri-Cities Chamber of Commerce. When we put it in front of the client, one of the seven issues staff reported sounded like a ghost: light and dark mode kept switching on their own. Nobody could say when it happened, only that it did.',
      },
      { type: 'h2', text: 'One setting, two names' },
      {
        type: 'p',
        text: 'The theme could be changed in two places: a Theme menu (Default, Light or Dark) and the Settings page. Each one saved the choice in the browser’s `localStorage`, but under a different key. The Theme menu, and the small script that sets the theme before the page first paints, used `chamber-theme`. The Settings page used `theme`.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'app/(app)/settings/page.tsx (before the fix)',
        code: `// On load: read its own key, defaulting to light, and apply it to the
// whole page.
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.classList.toggle("dark", savedTheme === "dark");

// On change: save under that same key.
localStorage.setItem("theme", newTheme);`,
        caption: 'The startup script and the Theme menu never read this key, and this page never read theirs.',
      },
      {
        type: 'p',
        text: 'So the page on screen depended on which code had run last. Pick Dark in Settings and reload: the startup script reads `chamber-theme`, which still says Light (or is empty, so it follows the computer), and the page can come back light. Open Settings again and it reads `theme` and switches the page back to Dark. Because Settings also fell back to Light when its key was empty, simply visiting it could undo a choice made in the Theme menu. To a person clicking around, that looks random.',
      },
      {
        type: 'compare',
        left: {
          label: 'Theme menu and startup script',
          text: 'Read and wrote localStorage key “chamber-theme”; empty meant follow the computer.',
        },
        right: {
          label: 'Settings page',
          text: 'Read and wrote localStorage key “theme”; empty meant Light. Each screen ignored the other key.',
        },
        note: 'After the fix, one module reads and writes one key, carries over the old value once, and removes the legacy key.',
      },
      { type: 'h2', text: 'The fix: one key, and move the old value over' },
      {
        type: 'p',
        text: 'Every reader and writer now goes through one module, `lib/theme.ts`, with one key. The Settings page and the Theme menu both call `readThemeChoice` and `saveThemeChoice` instead of touching `localStorage` themselves. Deleting the old key outright would have reset the choice of anyone who had used Settings, so the first read moves an old value across and then removes it.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'lib/theme.ts',
        code: `export function pickSavedTheme(
  current: string | null,
  legacy: string | null,
): ThemeChoice {
  if (current === 'default' || current === 'light' || current === 'dark') {
    return current;
  }
  return parseThemeChoice(legacy);
}

export function readThemeChoice(): ThemeChoice {
  try {
    const current = window.localStorage.getItem(THEME_STORAGE_KEY);
    const legacy = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
    const choice = pickSavedTheme(current, legacy);
    if (legacy !== null) {
      window.localStorage.setItem(THEME_STORAGE_KEY, choice);
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
    }
    return choice;
  } catch {
    return 'default';
  }
}`,
        caption:
          'The current key wins when it holds a valid choice; otherwise the old Settings value is used once, then deleted.',
      },
      {
        type: 'list',
        items: [
          'The startup script also checks the old key, so a page loaded before the move still paints in the right theme.',
          'While the choice is Default, the page now follows the computer when it switches between light and dark mode.',
          'The choice logic is a pure function, so it is tested without a browser: the current key wins, the old key is used when the current one is empty, and anything else falls back to Default.',
        ],
      },
      { type: 'h2', text: 'What I took from it' },
      {
        type: 'p',
        text: 'Each piece of code was fine on its own, and the unit tests we had passed. The bug lived between two features built at different times, and it only showed up when a real person used both. A setting that more than one screen can change needs one owner in the code. The fix shipped in pull request #61, together with the other six items from client testing.',
      },
    ],
  },
  {
    slug: 'tu-do-hidden-required-fields',
    title: 'The form nobody could submit: what usability testing caught in Tu-Do',
    summary:
      'Chamber staff tested our Add Event screen and found a hidden email and phone requirement that stopped the form from saving. Here is what we changed in PR #47, and what we chose to leave for later.',
    date: '2026-12-12',
    minutes: 5,
    project: 'tu-do',
    subjects: ['Frontend', 'Testing'],
    rank: 2,
    body: [
      {
        type: 'p',
        text: 'Tu-Do is the sponsorship tracker our BCIT team built for the Tri-Cities Chamber of Commerce. After the first working screens were ready, we sat down with Chamber staff and watched them use the Add Event and contract screens. The notes from those sessions were short and direct: they asked for more than one sponsor on an event, said email and phone details did not matter for their events, asked why the category fields did not match how they group events, and wanted clearer wording on contracts.',
      },
      { type: 'h2', text: 'The dead end behind the form' },
      {
        type: 'p',
        text: 'The worst item was not a feature request. The Add Event form could not be submitted at all. Its email and phone inputs had been hidden in the layout, but the validation still required both fields and checked their formats. A person could fill every field on screen, press Save, and get “Field Required” errors that belonged to inputs they could not see. Nothing on the page explained how to get past them.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'lib/planner/events.ts (before PR #47)',
        code: `const required = "Field Required";
for (const key of Object.keys(values) as (keyof EventFormValues)[]) {
  if (!values[key].trim()) errors[key] = required;
}
// Email and phone were in values, so both were required above.
if (!errors.email && !EMAIL_PATTERN.test(values.email.trim())) {
  errors.email = "Enter a valid email address.";
}
if (!errors.phone && !PHONE_PATTERN.test(values.phone.trim())) {
  errors.phone = "Enter a valid phone number.";
}`,
        caption: 'The validation loop asked for every field in the object, including the two inputs the screen hid.',
      },
      {
        type: 'p',
        text: 'Our unit tests passed. That is the part worth remembering: one test checked that an empty form marked every field as required, so the tests were protecting the same rule that stopped a real person. We only saw it by watching someone else try to use the form.',
      },
      { type: 'h2', text: 'The fix: only require what the person can see' },
      {
        type: 'p',
        text: 'PR #47 changed the form to match the new rules from the sessions. Title, date, address and at least one sponsor are required. A category is required only when the event is a signature event. Email and phone are no longer part of the form or its validation, and a single sponsor field became a list. Later work changed the event types and simplified the form again; PR #47 is the change from this feedback round.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'lib/planner/events.ts (in PR #47)',
        code: `export function validateEventForm(values: EventFormValues) {
  const errors: Partial<Record<keyof EventFormValues, string>> = {};
  if (!values.title.trim()) errors.title = "Field Required";
  if (cleanSponsors(values.sponsors).length === 0) {
    errors.sponsors = "Field Required";
  }
  if (!values.date.trim()) errors.date = "Field Required";
  else if (!isValidISODate(values.date)) errors.date = "Pick a valid date.";
  if (values.isSignature && !values.category.trim()) {
    errors.category = "Field Required";
  }
  if (!values.address.trim()) errors.address = "Field Required";
  return errors;
}`,
        caption: 'Only fields that exist on the screen can now block a submit.',
      },
      {
        type: 'list',
        items: [
          'Sponsors are kept as a list. One event can have as many sponsors as staff need, and each one gets its own input and Remove button.',
          '`cleanSponsors` trims each name and drops blanks and repeats, ignoring case, so “ RBC ”, “rbc” and “BCIT” become RBC and BCIT.',
          '“What we owe the partner” became “Deliverables” on the contract form and detail page, using the client’s word instead of ours.',
          'New tests covered several sponsors, the category rule and blank sponsor rows. They were written before the code changed, and the old test that demanded email and phone was updated on purpose.',
        ],
      },
      { type: 'h2', text: 'What we chose not to change yet' },
      {
        type: 'p',
        text: 'The same notes asked for repeating Event Series, uploading from Google Drive, automatic task rules for each deliverable and a different way to name comp tickets. None of those shipped in PR #47. The PR lists them as not done so they could not quietly disappear. A small fix that unblocks the main form is worth shipping first; a larger change needs its own design and its own tests.',
      },
      { type: 'h2', text: 'What I took from it' },
      {
        type: 'p',
        text: 'A passing test suite can still hide a dead end when the tests encode the wrong rule. The useful check is not only “does this field validate?” but “can a person actually submit this screen?” Usability testing with the people who will use the app is how we answered that question, and it found the problem in one session.',
      },
    ],
  },
  {
    slug: 'tu-do-client-testing-fixes',
    title: 'Search, sticky buttons and seven fixes from Tu-Do’s client testing',
    summary:
      'In client testing, Chamber staff said search did not show all their tasks unless they went back, and the calendar could not be searched. Here is the calendar search we added in PR #61, plus the other fixes from that round.',
    date: '2026-12-10',
    minutes: 6,
    project: 'tu-do',
    subjects: ['Frontend', 'Testing'],
    rank: 3,
    body: [
      {
        type: 'p',
        text: 'After usability testing, we put Tu-Do in front of the Chamber again for client testing. Staff tried the calendar, tasks, contracts and partners, and reported seven issues to fix before handover. One of them was the theme bug covered in its own writeup. Another was search.',
      },
      { type: 'h2', text: 'What the client wrote down' },
      { type: 'p', text: 'The testing notes say it plainly:' },
      {
        type: 'list',
        items: [
          '“Searching for tasks doesn’t show all the tasks for some reason unless you go back.”',
          '“Include search bar capabilities inside calendar.”',
          '“Scrolling on sidebar not sticky, could not locate the add task button.”',
          '“Three dots took to calendar, now confused.” The task table menu was not editing the task.',
          '“Give comp Tickets remove recipients.”',
          '“Error handling not shown at bottom; need to fix.”',
        ],
      },
      {
        type: 'p',
        text: 'Each note names a small gap between what the screen promised and what it did. Search was the clearest. The sidebar search only filtered the sidebar lists and the task table; the calendar grid ignored it, so a match could exist without appearing on the calendar. The sidebar buttons scrolled away with the lists. The task table’s three-dot menu went to the calendar instead of opening edit.',
      },
      { type: 'h2', text: 'One search box, three jobs' },
      {
        type: 'p',
        text: 'PR #61 connected the sidebar search to the calendar and added a results list above the month grid. The matching rules live as pure functions in `lib/planner/tasks.ts`, so they can be tested without a browser. `searchTasks` matches a task by title, event name or sponsor name. `searchEvents` matches an event by name, location or typed sponsor names. `calendarSearchResults` merges matching tasks and events into one list, soonest first.',
      },
      {
        type: 'code',
        language: 'ts',
        file: 'lib/planner/tasks.ts',
        code: `export interface CalendarSearchResult {
  kind: "task" | "event";
  id: string;
  title: string;
  date: ISODate;
}

export function calendarSearchResults(
  tasks: Task[],
  events: ChamberEvent[],
): CalendarSearchResult[] {
  const results: CalendarSearchResult[] = [
    ...events.map((e) => ({
      kind: "event" as const,
      id: e.id,
      title: e.name,
      date: e.startDate,
    })),
    ...tasks.map((t) => ({
      kind: "task" as const,
      id: t.id,
      title: t.title,
      date: t.dueDate,
    })),
  ];
  return results.sort((a, b) => a.date.localeCompare(b.date));
}`,
        caption:
          'Tasks and events become one sorted list, so the calendar can show both kinds of match in the order they happen.',
      },
      {
        type: 'p',
        text: 'The list shows the number of matches, up to ten results with their dates, and a Clear search button. Clicking a result jumps the calendar to that day. If more than ten match, it says how many more and asks for a narrower search. The empty state is explicit: no tasks or events match the query.',
      },
      { type: 'h2', text: 'The rest of the seven fixes' },
      {
        type: 'list',
        items: [
          'Sticky sidebar actions: Upload Contract, Add Task and Search stay pinned while the event and partner lists scroll.',
          'Task table actions: the three dots now open the edit pop-up, and a new calendar icon beside them goes to the task’s day.',
          'Task templates: the New task form gained a “Start from a template” menu with the sponsor checklist items plus payment follow-up, thank-you and event recap. It fills the title and notes, which stay editable.',
          'Comp tickets: the recipient section is gone from the Give Comp Tickets dialog.',
          'Contract upload errors: Save with missing fields scrolls to the first bad field and shows a summary next to Save; an unreadable file shows a clearer message and scrolls it into view.',
          'Theme switching: Settings and the Theme menu now share one storage key. That fix has a full writeup of its own.',
        ],
      },
      { type: 'h2', text: 'Tests and what I took from it' },
      {
        type: 'p',
        text: 'The search rules, templates and theme key migration each got tests. The PR reported 243 passing tests, and the search tests cover blank queries, case-insensitive matches on name, location and sponsor, and merging tasks and events in date order. A month later the app still uses the same `calendarSearchResults` function; the test suite pins the sorting rule.',
      },
      {
        type: 'p',
        text: 'The lesson is that a search box makes a promise about everything it sits beside. If the sidebar search filters tasks and events, it should also explain what it found on the screen where those results matter. Pure functions made the rules easy to test, and writing the client’s words down made the fix list concrete.',
      },
    ],
  },
  {
    slug: 'engineering-with-ai-beyond-code-generation',
    title: 'Engineering with AI: Beyond Code Generation',
    summary:
      'Traceback was built with AI as a collaborative engineering tool, not a replacement for engineering judgement. Here is how I set requirements, ran a 35B model locally, caught an agent going in circles, and checked every claim with tests and benchmarks.',
    date: '2026-12-14',
    minutes: 12,
    project: 'traceback',
    subjects: ['AI', 'Testing'],
    cta: { to: '/ai-workflow', label: 'See the general AI workflow, skills and benchmarks' },
    rank: 1,
    featured: true,
    body: [
      { type: 'h2', text: 'Recognizing when an agent is not making progress' },
      {
        type: 'p',
        text: 'AI-assisted development was not always straightforward. During the development of Traceback v1.2.0, a local coding agent spent several hours investigating benchmark data, revisiting decisions that were already resolved, and repeatedly reconstructing its context without producing meaningful implementation progress. It generated a lot of text and appeared busy, but the repository did not move forward.',
      },
      {
        type: 'p',
        text: 'Rather than assume that more reasoning would eventually solve the problem, I checked the evidence: Git commits, working-tree changes, generated files, benchmark artifacts, and active processes. The inspection showed that little had been produced. That experience taught me that an AI system can look highly productive while accomplishing very little, and that observable deliverables are a more reliable measure of progress than token counts or long explanations. A commit, a passing test, or a new report is evidence. A confident status message is not.',
      },
      {
        type: 'p',
        text: 'Traceback is a local-first debugging assistant and learning platform for beginner programmers. It parses Python and JavaScript stack traces deterministically, groups duplicates with a SHA-256 fingerprint, and uses a local language model to explain failures through six educational questions. It also became my test of a second problem: how much of a real release can I build with AI coding agents while keeping the engineering responsibility on my side?',
      },
      {
        type: 'p',
        text: 'Throughout v1.2.0 I used AI as a collaborative engineering tool, not a replacement for software engineering. I worked with locally hosted models and cloud coding agents to explore architectural decisions, implement functionality, investigate bugs, write tests, and improve documentation. My role was to define the requirements, set technical constraints, direct implementation, evaluate results, and decide what was appropriate to ship. I wanted to understand not just whether AI could produce working software, but where its output became unreliable and needed human intervention.',
      },
      {
        type: 'callout',
        text: 'I used AI to draft code, tests and docs. I chose the requirements and architecture, reviewed every change, and checked the result with tests and benchmarks.',
      },
      { type: 'h2', text: 'What I used AI for, and what stayed mine' },
      {
        type: 'p',
        text: 'AI did a large share of the drafting. It helped turn architectural plans into code, propose test cases, trace failures across the backend, frontend, and VS Code extension, and rewrite documentation after behaviour changed. That work was useful, but it did not decide what the product should do. I chose the problem, the local-first constraint, the separation between deterministic processing and model explanations, the benchmark rules, and the release scope. I also reviewed the changes before they shipped.',
      },
      {
        type: 'p',
        text: 'The split mattered because code generation is only one part of delivery. A generated patch can look plausible and still weaken a test, skip an edge case, or solve a different problem. I treated every AI proposal as a draft that had to survive the same checks as any other change: reading the diff, running the tests, inspecting the build, and checking the result against the requirement.',
      },
      { type: 'h2', text: 'Translating an idea into actionable requirements' },
      {
        type: 'p',
        text: 'One of the most useful skills I developed was writing requirements that an AI agent could act on and a reviewer could test. Broad prompts such as “build a debugging application” were not enough. I created structured implementation plans with defined milestones, architectural requirements, acceptance criteria, security considerations, and testing expectations. I also established development instructions through `AGENTS.md` to keep coding practices, maintainability, documentation, and Git workflows consistent across sessions.',
      },
      {
        type: 'p',
        text: 'For v1.2.0, that meant writing down constraints before implementation started. The guided learning plan said the mode must be optional, off by default, and never block a user from revealing the solution. It also said not to claim that guided learning improves educational outcomes until real student testing supports that conclusion. The benchmark plan required source attribution, licence checks, ground truth defined independently of the parser, a holdout split, per-case CSV output, and honest reporting of failures. Those rules turned a vague feature request into concrete tasks that could be implemented and evaluated one at a time.',
      },
      {
        type: 'list',
        items: [
          'A goal small enough to verify, such as adding an optional guided flow without changing beginner or advanced modes.',
          'Constraints that prevent shortcuts, such as no code execution, no hidden network calls, and no declared success for unsupported formats.',
          'Acceptance criteria checked by automated tests and a build before the work counted as done.',
          'A progress record that keeps decisions and unfinished work visible when the context changes.',
        ],
      },
      { type: 'h2', text: 'Experimenting with local AI infrastructure' },
      {
        type: 'p',
        text: 'I deliberately experimented with running large language models locally instead of relying only on commercial cloud services. Using PolyStrata and OpenCode, I configured a quantized 35-billion-parameter mixture-of-experts model, Qwen4 35B-A3B, on a laptop with an RTX 4060 and 64 GB of system memory. The model used in the Traceback benchmark was `qwen4-35b-a3b-ud-q4_k_xl`.',
      },
      {
        type: 'p',
        text: 'Getting a model of that size to run well required understanding how GPU memory, system RAM, expert caching, context windows, CPU threads, quantization, and speculative decoding affect inference performance. I monitored throughput, memory consumption, temperatures, and power allocation to see the trade-offs between model capability, computational efficiency, and hardware limits. A larger context window or more layers on the GPU competes for memory; moving experts to system RAM or increasing CPU threads can make the model fit, but usually at the cost of speed. Those observations were not only an infrastructure exercise. They showed why Traceback could not assume a fast or always-available model.',
      },
      { type: 'h2', text: 'Adapting the development strategy' },
      {
        type: 'p',
        text: 'When the local agent became inefficient, I changed the workflow instead of waiting longer. I reduced unnecessary investigation, narrowed the implementation instructions, preserved completed work, and set clearer execution priorities. I then moved the remaining release work to DeepSeek V4.1 Flash, using the existing implementation plans and progress documentation to maintain continuity between agents.',
      },
      {
        type: 'p',
        text: 'That handoff only worked because the requirements, decisions, and remaining tasks lived in files rather than only in a chat history. It also showed me that effective AI-assisted engineering depends on model selection, context management, and task decomposition. A different tool can be a better fit for a particular workload, and switching tools is part of the engineering process rather than a failure. The goal was never to depend on one model or platform.',
      },
      { type: 'h2', text: 'Designing around the limitations of AI' },
      {
        type: 'p',
        text: 'My experience using AI to build Traceback also shaped how I designed the application itself. The core rule is that the AI explains and never decides. Parsing, categorization, fingerprinting, and storage run before any model call and do not depend on one. Traceback parses Python and JavaScript stack traces with regular expressions and never executes uploaded code. It maps exceptions and messages to categories, then computes a SHA-256 fingerprint over language, exception type, a normalized message, and the top frame so the same error from different machines groups together.',
      },
      {
        type: 'p',
        text: 'AI output is treated as supplementary educational guidance. The model receives a constrained prompt with the parsed frames, a log excerpt, and optional source code, and must return JSON with the six questions, possible fixes, and an illustrative code example. The response goes through Pydantic validation. Malformed JSON, a timeout, an unreachable server, or a schema failure produces a labelled deterministic baseline instead of an error. Analysis runs as an asynchronous job so a slow model never blocks the request, and the extension renders model text through `textContent` under a strict content security policy. Nothing the model writes is executed automatically, and source code attachment is opt-in.',
      },
      {
        type: 'code',
        language: 'python',
        file: 'backend/app/ai.py',
        code: `    parsed = _extract_json(content) if content else None
    if not isinstance(parsed, dict):
        logger.warning("AI returned unparseable content; using baseline.")
        return _baseline_with_reason(
            "AI response was not valid JSON; deterministic baseline shown.",
            exception_type,
            category,
            message,
            frames,
            mode,
            cfg,
        )

    try:
        analysis = AIAnalysis.model_validate(parsed)
    except ValidationError as exc:
        logger.warning(
            "AI response failed schema validation: %s",
            exc.errors()[0]["msg"],
        )
        return _baseline_with_reason(
            "AI response failed schema validation; "
            "deterministic baseline shown.",
            exception_type,
            category,
            message,
            frames,
            mode,
            cfg,
        )`,
        caption:
          'A failed parse or schema check keeps the explanation useful by switching to the deterministic lesson baseline.',
      },
      {
        type: 'p',
        text: 'This architecture reflects a simple belief: AI should improve a reliable software system, not become an unnecessary dependency for its core functionality. If the model is unavailable, Traceback still parses the error, groups duplicates, stores history, and teaches the underlying category.',
      },
      { type: 'h2', text: 'Validating AI-generated work' },
      {
        type: 'p',
        text: 'I did not want Traceback’s credibility to depend on an AI agent claiming that its implementation was correct. I prioritized automated tests, production builds, reproducible benchmarks, source attribution, and documented limitations. The release has 180 automated tests: 76 backend pytest tests, 49 frontend Vitest tests, and 55 extension tests. CI also runs linting, type checks, both frontend builds, and VS Code extension packaging.',
      },
      {
        type: 'p',
        text: 'The deterministic benchmark covers 186 cases drawn from executable programs, CPython traceback tests, MIT-licensed captures, reproduced scenarios, and synthetic edge cases, including 26 synthetic cases. It measures detection, parsing, categorization, fingerprinting, unsupported format handling, and latency separately. The committed run handled 174 of 186 detection decisions correctly (93.5% detection accuracy): it detected 135 of 147 expected errors with 0 false positives and 12 missed expected errors, and correctly reported no detection in all 39 cases that should have none. Exception type was correct in 135/137 supported cases (a separate set of cases from detection), categorization in 131/134, and all 6 declared duplicate groups were detected. Deterministic pipeline latency was 0.06 ms at the median, with P95 at 0.39 ms and P99 at 0.94 ms; this excludes model inference. On the frozen 35-case holdout, detection was 35/35 and overall pass was 34/35.',
      },
      {
        type: 'p',
        text: 'The benchmark also publishes its misses. Ten false negatives came from Python `ExceptionGroup` traces that Traceback does not parse yet, one from a Node `uncaughtException` ENOENT format, and one from an intentionally truncated log. Four CPython pairs produce fingerprint collisions because chain structure and caret position are not fingerprint inputs. All 33 unsupported legacy formats were rejected gracefully and counted as expected misses, not successes. The 12 failures and 4 collisions remain in the reports so another person can inspect them.',
      },
      {
        type: 'p',
        text: 'AI output gets a separate evaluation. I froze a 40-case subset before seeing model output and ran the local Qwen4 model through the real pipeline. All 40 responses were schema-valid with no baseline fallbacks. The model named 37/37 expected exceptions and 36/36 expected top files. It passed 38/40 automated checks; the two failures were answers of 501 and 508 words against a fixed 500-word beginner budget, not naming or completeness failures. Median latency was 15.80 s, P95 was 20.81 s, and the offline endpoint returned a clean labelled baseline.',
      },
      {
        type: 'p',
        text: 'Those automated checks are proxies, not proof of truth. A same-model rubric, explicitly not human review, scored 39 of 40 cases and found defects the heuristics missed: invented `<anon>` frame details in five cases, one technically wrong primary cause, and one judge call that returned unusable JSON twice and is reported as missing rather than filled in. The results come from one machine with Python 3.14.4, Node 26.13, Linux x86_64, and one model snapshot. None of the numbers is presented as universal accuracy.',
      },
      { type: 'h2', text: 'Learning from community feedback' },
      {
        type: 'p',
        text: 'AI also helped me respond to feedback from real people. After the public release, a product designer asked how Traceback stops users from skipping explanations, and another commenter said 21 benchmark cases were barely a smoke test and asked for raw CSV data. I recorded both pieces of feedback as GitHub issues #1 and #2 instead of treating them as vague opinions.',
      },
      {
        type: 'p',
        text: 'The first issue became an optional guided learning mode across the web app, demo, and VS Code extension. It is off by default, shows hints and questions progressively, and always leaves a one-click path to the solution. The second became the expanded benchmark: 186 cases, a frozen holdout split, per-case CSV output, source and licence attribution, and a separate live-model report. AI helped accelerate the implementation, but the community feedback determined what was worth building in the first place. No external code contributions or adoption numbers are claimed for this release.',
      },
      { type: 'h2', text: 'What this experience taught me' },
      {
        type: 'p',
        text: 'Traceback changed how I approach AI-assisted software engineering. I became more deliberate about context management, model selection, prompt design, objective verification, computational constraints, and human oversight. I also learned to notice when an agent is overengineering a solution, repeating an investigation, or prioritizing reasoning over execution.',
      },
      {
        type: 'p',
        text: 'Most importantly, generating code is only one part of delivering software. Understanding requirements, making architectural decisions, evaluating trade-offs, identifying unreliable behaviour, and verifying outcomes remain engineering responsibilities. I do not see skill with AI as a substitute for understanding programming fundamentals. I see it as an additional engineering skill that becomes more valuable when combined with knowledge of software architecture, computer systems, testing, security, and problem solving.',
      },
      {
        type: 'p',
        text: 'Traceback represents my exploration of that combination: building software with AI while also designing software that accounts for AI’s limitations. The repository contains the implementation plans, community issues, tests, benchmark fixtures, and reports behind the claims in this writeup, including the failures that did not pass.',
      },
    ],
  },
  {
    slug: 'signaldesk-dns-rebinding-feed-guard',
    title: 'The feed guard checked one address. SignalDesk connected to another',
    summary:
      'SignalDesk lets visitors add their own RSS feeds, so a stranger chooses some links my server fetches. The guard checked every address first. A hostile DNS server could still change the answer before the connection.',
    date: '2026-12-22',
    minutes: 5,
    project: 'signaldesk',
    subjects: ['Backend', 'Infrastructure', 'Testing'],
    body: [
      {
        type: 'callout',
        text: 'In plain words: checking a link once is not enough when the server looks the name up again to connect. It must connect to the exact address it checked.',
      },
      {
        type: 'p',
        text: 'SignalDesk lets a visitor add their own RSS feeds to a private workspace. Those feed URLs come from outside, so a stranger decides where my server sends a request. My server can reach machines on its own private network, and a stranger cannot. That is why every feed URL has to pass a guard in `backend/app/netguard.py` before SignalDesk fetches it.',
      },
      { type: 'h2', text: 'What the first guard did right' },
      {
        type: 'p',
        text: 'The guard accepts only `http` and `https` links on allowed ports. It looks up the hostname and refuses the request if any returned address is not public. It also checks every redirect by hand, so a safe page cannot pass the server along to a private one. Those checks stop a link that points straight at a private address, and a link that redirects to one.',
      },
      { type: 'h2', text: 'The gap between checking and connecting' },
      {
        type: 'p',
        text: 'The first guard asked the domain name service (DNS) where the host was, approved the answer, and then handed the original URL to the HTTP client. The client looked the name up again to open the connection. A hostile DNS server can answer with a public address on the first lookup and a private one on the second. This is called DNS rebinding. The guard had approved one address, and the request went to another.',
      },
      {
        type: 'timeline',
        title: 'One feed URL, two DNS answers',
        steps: [
          {
            label: 'Check',
            text: 'SignalDesk looks up the hostname. The DNS server returns a public address, so the guard allows the feed.',
          },
          {
            label: 'Connect',
            text: 'The HTTP client looks up the same name again. This time the DNS server returns a private address such as `127.0.0.1` or `169.254.169.254`.',
          },
          {
            label: 'Result',
            text: 'The server sends the request inside its own network, even though the checked address was public.',
          },
        ],
      },
      {
        type: 'p',
        text: 'The gap was not in the list of private addresses. It was between two separate steps: the check and the connection. Both steps asked the same name and could get different answers.',
      },
      { type: 'h2', text: 'The fix: connect to the address that was checked' },
      {
        type: 'p',
        text: 'In commit `0437a86`, the guard returns the checked address, the request is built for that address, and the hostname is kept only where it is still needed. Here is the relevant part of `netguard.py` at that commit:',
      },
      {
        type: 'code',
        language: 'python',
        file: 'backend/app/netguard.py',
        code: `def resolve_public(url: str) -> str:
    """Check \`url\` like :func:\`check_url\` and return one of the public
    addresses it resolved to."""
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        raise UnsafeURL("Only public http(s) URLs are allowed")
    try:
        port = parsed.port
    except ValueError:
        raise UnsafeURL("Invalid port") from None
    if port not in ALLOWED_PORTS:
        raise UnsafeURL("That port is not allowed")
    try:
        infos = socket.getaddrinfo(
            parsed.hostname, port or 443, proto=socket.IPPROTO_TCP
        )
    except OSError:
        raise UnsafeURL("That host could not be resolved") from None
    # Take each resolved IP from the sockaddr tuple, stripping any IPv6
    # zone id ("%eth0").
    addresses = {info[4][0].split("%")[0] for info in infos}
    if not addresses or not all(
        ipaddress.ip_address(a).is_global for a in addresses
    ):
        raise UnsafeURL("That address is not public")
    return sorted(addresses)[0]


def fetch(
    url: str,
    *,
    headers: dict | None = None,
    timeout: float = 12.0,
    max_bytes: int = 3_000_000,
) -> httpx.Response:
    """GET \`url\`, validating the URL and every redirect hop, and reading
    at most \`max_bytes\`."""
    # trust_env=False: a proxy from the environment would look the name up
    # again itself.
    with httpx.Client(
        timeout=timeout, follow_redirects=False, trust_env=False
    ) as client:
        # The first request plus up to MAX_REDIRECTS hops, each re-checked
        # before it is requested.
        for _ in range(MAX_REDIRECTS + 1):
            target, host_header = _pinned(url, resolve_public(url))
            request = client.build_request(
                "GET",
                target,
                headers={**(headers or {}), "Host": host_header},
                extensions={"sni_hostname": urlparse(url).hostname},
            )
            resp = client.send(request, stream=True)
            # ... then follow redirects (each one goes back through
            # resolve_public) and cap the body size`,
        caption:
          'The checked address is used for the connection. The hostname stays in the Host header and the TLS certificate check.',
      },
      {
        type: 'p',
        text: 'The change is small, but each line closes a way for a second lookup to slip in:',
      },
      {
        type: 'list',
        items: [
          '`resolve_public` checks every address the hostname returns, not only the first, and returns one public address.',
          'The request target uses that address, so the HTTP client does not ask DNS again when it connects.',
          'The real hostname stays in the `Host` header, so the website handles the request normally. `sni_hostname` keeps the TLS certificate check matched to the real name, so a valid certificate is still required.',
          '`trust_env=False` stops an environment proxy from making its own lookup and connecting somewhere else.',
          '`follow_redirects=False` makes the code follow each redirect itself, and every hop goes back through `resolve_public` before it is requested.',
        ],
      },
      { type: 'h2', text: 'How I tested it' },
      {
        type: 'p',
        text: 'The tests replace the DNS lookup with a fake resolver that can change its answer between calls. The test checks that the request goes to the address the guard approved, not to the second answer. Other tests cover a feed URL that resolves to a private address, a redirect to a private one, and the workspace rules that keep one visitor’s feeds out of another visitor’s view.',
      },
      { type: 'h2', text: 'What this guard does and does not do' },
      {
        type: 'p',
        text: 'The guard controls where the server connects. It does not decide whether a feed is useful, or whether the articles in it are true. It also limits how much the server reads from a feed, so one slow or huge page cannot hold a request open without a limit. The rule I keep from this fix is that a check is only useful when the connection uses its result.',
      },
    ],
  },
]

/**
 * The order everywhere the site lists writeups: newest date first, then oldest. For the same date, the later entry
 * in the list comes first. Add a new writeup at the bottom of `entries` with today's date.
 */
export const notes: Note[] = entries
  .map((note, index) => ({ note, index }))
  .sort((a, b) => b.note.date.localeCompare(a.note.date) || b.index - a.index)
  .map(({ note }) => note)

/** The writeup with this slug, or undefined if there is none. */
export const findNote = (slug: string | undefined) => notes.find((note) => note.slug === slug)
/** The writeups about one case study, in site order. */
export const notesForProject = (slug: string) => notes.filter((note) => note.project === slug)

/** Formats a `YYYY-MM-DD` day at noon UTC, so it reads as the same day in every time zone and on the server. */
const formatIso = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { ...options, timeZone: 'UTC' })

/** "November 7, 2026": the full date. */
export const formatDate = (iso: string) => formatIso(iso, { year: 'numeric', month: 'long', day: 'numeric' })

/** "Nov 7": the day, for a row that already sits under its month heading. */
export const formatDay = (iso: string) => formatIso(iso, { month: 'short', day: 'numeric' })

/** "November 2026": the heading that groups writeups by month. */
export const formatMonth = (iso: string) => formatIso(iso, { month: 'long', year: 'numeric' })
