// Generates the illustrated 1600×900 cover art in public/projects/ for every project except Tu-Do.
// Usage: CHROME_PATH=/usr/bin/google-chrome node scripts/cover-art.mjs [slug ...]
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { launchBrowser, root } from './lib.mjs'

const displayFont = readFileSync(
  resolve(root, 'src/assets/fonts/bricolage-grotesque-latin-opsz-wght-500-700.woff2'),
).toString('base64')
const bodyFont = readFileSync(resolve(root, 'src/assets/fonts/geist-latin-wght-400-700.woff2')).toString('base64')
const monoFont = readFileSync(resolve(root, 'src/assets/fonts/jetbrains-mono-latin-wght-400-700.woff2')).toString(
  'base64',
)

const style = `
@font-face { font-family: Bricolage; src: url(data:font/woff2;base64,${displayFont}) format('woff2'); font-weight: 500 700; }
@font-face { font-family: Geist; src: url(data:font/woff2;base64,${bodyFont}) format('woff2'); font-weight: 400 700; }
@font-face { font-family: Mono; src: url(data:font/woff2;base64,${monoFont}) format('woff2'); font-weight: 400 700; }
html, body { margin: 0; width: 1600px; height: 900px; overflow: hidden; background: #111; }
svg { display: block; }
.display { font-family: Bricolage, sans-serif; font-weight: 650; letter-spacing: -0.045em; }
.sans { font-family: Geist, sans-serif; }
.mono { font-family: Mono, monospace; letter-spacing: 0.12em; }
`

const commonDefs = `
<filter id="grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="11" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0"/>
  <feComponentTransfer><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
</filter>
<filter id="sh" x="-40%" y="-40%" width="180%" height="180%">
  <feDropShadow dx="0" dy="24" stdDeviation="26" flood-color="#0f172a" flood-opacity="0.26"/>
</filter>
<filter id="sh2" x="-40%" y="-40%" width="180%" height="180%">
  <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.22"/>
</filter>
<filter id="shLight" x="-40%" y="-40%" width="180%" height="180%">
  <feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#ffffff" flood-opacity="0.22"/>
</filter>
<filter id="shSoft" x="-50%" y="-50%" width="200%" height="200%">
  <feDropShadow dx="0" dy="38" stdDeviation="38" flood-color="#020617" flood-opacity="0.35"/>
</filter>
<filter id="blur18"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="blur40"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<pattern id="grid48" width="48" height="48" patternUnits="userSpaceOnUse">
  <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1"/>
</pattern>
<pattern id="grid64" width="64" height="64" patternUnits="userSpaceOnUse">
  <path d="M64 0H0V64" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1"/>
</pattern>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
  <circle cx="3" cy="3" r="2" fill="currentColor"/>
</pattern>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#ffffff" stop-opacity="0.72"/>
  <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.24"/>
  <stop offset="1" stop-color="#ffffff" stop-opacity="0.46"/>
</linearGradient>
`

const frame = (slug, title, defs, body) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title><style>${style}</style></head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-label="${title} cover artwork">
  <defs>${commonDefs}${defs}</defs>
  ${body}
  <rect width="1600" height="900" filter="url(#grain)" opacity="0.32" style="mix-blend-mode:soft-light"/>
</svg>
</body></html>`

const S = {
  traceback: 'traceback-wordmark',
  signaldesk: 'signaldesk-wordmark',
  skillmatch: 'skillmatch-wordmark',
  network: 'nga-wordmark',
  gitscribe: 'gitscribe-wordmark',
  thinkboard: 'thinkboard-wordmark',
  linklocker: 'linklocker-wordmark',
  discord: 'discord-ai-bridge-wordmark',
  ollama: 'ollama-rag-wordmark',
  jicnic: 'jicnic-wordmark',
  tictac: 'tic-tac-toe-minimax-wordmark',
  warrior: 'warriors-path-wordmark',
  jobtracker: 'job-application-tracker-wordmark',
  jinterest: 'jinterest-wordmark',
}

const scenes = {}

scenes.traceback = () => ({
  title: 'Traceback',
  defs: `
  <radialGradient id="tb-bg" cx="26%" cy="18%" r="95%">
    <stop offset="0" stop-color="#ffffff"/><stop offset="0.48" stop-color="#e7f1ff"/><stop offset="1" stop-color="#c9dbf5"/>
  </radialGradient>
  <linearGradient id="tb-code" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#13233f"/><stop offset="1" stop-color="#0a1326"/>
  </linearGradient>
  <linearGradient id="tb-coral" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ff866e"/><stop offset="1" stop-color="#e5484d"/>
  </linearGradient>
  <radialGradient id="tb-glass" cx="38%" cy="34%" r="70%">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.86"/><stop offset="0.58" stop-color="#d7efff" stop-opacity="0.42"/><stop offset="1" stop-color="#75c9ff" stop-opacity="0.32"/>
  </radialGradient>
  <linearGradient id="tb-navy" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#254778"/><stop offset="1" stop-color="#0b1730"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#tb-bg)"/>
  <rect width="1600" height="900" fill="url(#grid48)" opacity="0.42"/>
  <circle cx="1370" cy="720" r="260" fill="#ffb4a4" opacity="0.32" filter="url(#blur40)"/>
  <circle cx="150" cy="760" r="200" fill="#8fc9ff" opacity="0.24" filter="url(#blur40)"/>
  <path d="M-80 690C230 540 400 770 700 650S1200 420 1710 560V980H-80Z" fill="#ffffff" opacity="0.28"/>

  <g transform="rotate(-4 430 430)">
    <rect x="90" y="245" width="690" height="410" rx="28" fill="url(#tb-code)" filter="url(#sh)"/>
    <rect x="90" y="245" width="690" height="58" rx="28" fill="#0c172d"/>
    <circle cx="132" cy="274" r="8" fill="#ff6b63"/><circle cx="160" cy="274" r="8" fill="#ffc857"/><circle cx="188" cy="274" r="8" fill="#5fd38d"/>
    <rect x="240" y="262" width="210" height="24" rx="12" fill="#ffffff" opacity="0.08"/>
    <g class="mono" font-size="17" fill="#8ccfff">
      <text x="126" y="346" fill="#5c769d">01</text><text x="166" y="346">Traceback (most recent call last):</text>
      <text x="126" y="384" fill="#5c769d">02</text><text x="166" y="384" fill="#f4f7fb">File "report.py", line 12, in average_score</text>
      <text x="126" y="422" fill="#5c769d">03</text><text x="199" y="422" fill="#f4f7fb">return total / len(scores)</text>
      <text x="126" y="460" fill="#5c769d">04</text><text x="166" y="460" fill="#8ccfff">print(average_score([]))</text>
      <text x="126" y="508" fill="#5c769d">05</text><text x="166" y="508" fill="#ff8f80">ZeroDivisionError: division by zero</text>
    </g>
    <g transform="translate(592 584)">
      <rect width="122" height="34" rx="17" fill="#ff6b63" opacity="0.18"/>
      <circle cx="21" cy="17" r="5" fill="#ff8f80"/><text x="34" y="22" class="mono" font-size="12" fill="#ffb4a8">ERROR FOUND</text>
    </g>
  </g>

  <g filter="url(#shSoft)">
    <circle cx="865" cy="462" r="137" fill="url(#tb-glass)" stroke="url(#tb-coral)" stroke-width="34"/>
    <circle cx="865" cy="462" r="95" fill="none" stroke="#ffffff" stroke-opacity="0.58" stroke-width="4"/>
    <path d="M954 551L1080 678" stroke="#152744" stroke-width="52" stroke-linecap="round"/>
    <path d="M954 551L1038 635" stroke="#3868a6" stroke-width="16" stroke-linecap="round" opacity="0.8"/>
    <path d="M808 402C842 358 901 349 947 373" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.8"/>
  </g>
  <g transform="translate(948 318) rotate(8)" filter="url(#sh2)">
    <path d="M0-44L46 36H-46Z" fill="url(#tb-coral)" stroke="#fff" stroke-width="4"/>
    <rect x="-5" y="-15" width="10" height="28" rx="5" fill="#fff"/><circle cx="0" cy="23" r="6" fill="#fff"/>
  </g>

  <g transform="rotate(5 1275 405)" filter="url(#sh)">
    <rect x="1110" y="266" width="348" height="330" rx="26" fill="#ffffff" opacity="0.93"/>
    <rect x="1138" y="296" width="172" height="18" rx="9" fill="#193154"/>
    <rect x="1138" y="330" width="270" height="10" rx="5" fill="#d7e2f2"/>
    ${[0, 1, 2, 3]
      .map(
        (i) => `
      <g transform="translate(1138 ${374 + i * 48})">
        <circle cx="11" cy="11" r="7" fill="${['#38a8ff', '#ff6b63', '#ffbd4a', '#5fd38d'][i]}"/>
        <rect x="32" y="3" width="${[210, 180, 232, 160][i]}" height="14" rx="7" fill="#2e4264"/>
        <rect x="32" y="24" width="${[150, 190, 130, 175][i]}" height="8" rx="4" fill="#cbd7e8"/>
      </g>`,
      )
      .join('')}
  </g>

  <g filter="url(#sh2)">
    <rect x="1112" y="624" width="360" height="92" rx="24" fill="#ffffff" opacity="0.9"/>
    <circle cx="1158" cy="670" r="22" fill="#0f2142"/>
    <path d="M1148 670H1168M1158 660V680" stroke="#74ceff" stroke-width="5" stroke-linecap="round"/>
    <text x="1198" y="669" class="mono" font-size="13" fill="#2f578f">LOCAL-FIRST</text>
    <text x="1198" y="692" class="sans" font-size="18" font-weight="600" fill="#142a4d">No code leaves your machine</text>
  </g>

  <g>
    <rect x="96" y="70" width="330" height="42" rx="21" fill="#162b4d"/>
    <circle cx="122" cy="91" r="6" fill="#ff7868"/>
    <text x="142" y="97" class="mono" font-size="15" fill="#eaf4ff">DEBUGGING, MADE CLEAR</text>
    <text x="92" y="228" class="display" font-size="166" fill="#10213e">Traceback</text>
    <path d="M96 262H746" stroke="#17345d" stroke-width="3" opacity="0.28"/>
    <text x="1092" y="98" class="mono" font-size="15" fill="#355a8c">OPEN SOURCE · MIT · VS CODE</text>
  </g>
  `,
})

scenes.signaldesk = () => ({
  title: 'SignalDesk',
  defs: `
  <linearGradient id="sd-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f4f7ff"/><stop offset="0.5" stop-color="#cfdcff"/><stop offset="1" stop-color="#aebef2"/>
  </linearGradient>
  <linearGradient id="sd-blue" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#5b7cff"/><stop offset="1" stop-color="#314fd6"/>
  </linearGradient>
  <linearGradient id="sd-paper" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f4f2ee"/>
  </linearGradient>
  <linearGradient id="sd-lav" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f4efff"/><stop offset="1" stop-color="#e2d8ff"/>
  </linearGradient>
  <radialGradient id="sd-sun" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#8aa4ff" stop-opacity="0.55"/><stop offset="1" stop-color="#8aa4ff" stop-opacity="0"/>
  </radialGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#sd-bg)"/>
  <circle cx="1260" cy="420" r="360" fill="url(#sd-sun)"/>
  ${[220, 300, 380, 460].map((r) => `<circle cx="1260" cy="420" r="${r}" fill="none" stroke="#ffffff" stroke-width="2" opacity="${0.46 - r / 1600}"/>`).join('')}
  <g opacity="0.24" color="#4864d8"><rect x="60" y="660" width="320" height="180" fill="url(#dots)"/></g>
  <path d="M0 790C300 700 430 860 760 760S1290 640 1600 760V900H0Z" fill="#7389e9" opacity="0.22"/>
  <g transform="translate(1500 110) rotate(90)">
    <text class="mono" font-size="13" fill="#3a4e8f">SIGNAL DESK / ISSUE 01</text>
  </g>

  <g transform="translate(40 195) scale(0.82)">
  <g transform="rotate(-8 280 520)" filter="url(#sh)">
    <rect x="72" y="282" width="410" height="488" rx="10" fill="url(#sd-paper)"/>
    <rect x="102" y="312" width="220" height="16" rx="8" fill="#162449"/>
    <rect x="102" y="342" width="330" height="10" rx="5" fill="#b8c2d8"/>
    <rect x="102" y="366" width="350" height="164" rx="8" fill="url(#sd-blue)"/>
    <circle cx="184" cy="428" r="42" fill="#ffffff" opacity="0.9"/>
    <path d="M169 428L180 440L201 417" stroke="#4565e8" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="252" y="404" width="160" height="14" rx="7" fill="#fff" opacity="0.85"/>
    <rect x="252" y="430" width="120" height="10" rx="5" fill="#dbe4ff"/>
    <rect x="252" y="452" width="140" height="10" rx="5" fill="#dbe4ff"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${102 + (i % 2) * 176}" y="${562 + Math.floor(i / 2) * 54}" width="${i % 2 ? 164 : 156}" height="9" rx="4.5" fill="#aeb9ce"/><rect x="${102 + (i % 2) * 176}" y="${582 + Math.floor(i / 2) * 54}" width="${i % 2 ? 136 : 148}" height="9" rx="4.5" fill="#cbd3e2"/>`).join('')}
  </g>
  </g>

  <g transform="rotate(4 760 490)" filter="url(#shSoft)">
    <rect x="532" y="230" width="480" height="520" rx="26" fill="url(#sd-lav)" stroke="#ffffff" stroke-width="2"/>
    <rect x="566" y="266" width="140" height="34" rx="17" fill="#ffffff"/>
    <circle cx="588" cy="283" r="7" fill="#5b7cff"/><rect x="606" y="277" width="74" height="12" rx="6" fill="#2d3c68"/>
    <text x="566" y="342" class="sans" font-size="29" font-weight="700" fill="#172449">One story,</text>
    <text x="566" y="378" class="sans" font-size="29" font-weight="700" fill="#172449">many outlets.</text>
    <rect x="566" y="414" width="396" height="2" fill="#b9addf"/>
    <g transform="translate(566 448)">
      <circle cx="11" cy="11" r="8" fill="#38a06e"/>
      <text x="30" y="16" class="mono" font-size="12" fill="#39705a">AGREEMENT</text>
      ${[0, 1, 2].map((i) => `<rect x="0" y="${32 + i * 34}" width="${i === 2 ? 168 : [210, 186][i]}" height="11" rx="5.5" fill="#53617f"/>`).join('')}
    </g>
    <g transform="translate(802 448)">
      <circle cx="11" cy="11" r="8" fill="#f08a3c"/>
      <text x="30" y="16" class="mono" font-size="12" fill="#935724">DIFFERENCE</text>
      ${[0, 1, 2].map((i) => `<rect x="0" y="${32 + i * 34}" width="${i === 1 ? 152 : [178, 160][i]}" height="11" rx="5.5" fill="#4d5b7c"/>`).join('')}
    </g>
    <g transform="translate(566 596)">
      <rect width="396" height="72" rx="16" fill="#ffffff" opacity="0.78"/>
      <path d="M30 36H68M58 24L70 36L58 48" stroke="#4666e8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="92" y="24" width="180" height="10" rx="5" fill="#51618b"/>
      <rect x="92" y="44" width="126" height="9" rx="4.5" fill="#aab5d0"/>
    </g>
    <g transform="translate(568 706)" class="mono" font-size="12" fill="#746a9d">
      <circle cx="8" cy="8" r="4" fill="#38a06e"/><text x="22" y="12">FACTS PINNED TO SOURCES</text>
    </g>
  </g>

  <g transform="rotate(-5 1250 480)" filter="url(#sh)">
    <rect x="1094" y="302" width="292" height="348" rx="28" fill="url(#sd-blue)"/>
    <path d="M1276 380L1217 484H1258L1234 574L1310 458H1264L1296 380Z" fill="#ffffff"/>
    <rect x="1130" y="592" width="160" height="12" rx="6" fill="#ffffff" opacity="0.8"/>
    <rect x="1130" y="616" width="112" height="9" rx="4.5" fill="#cdd8ff"/>
  </g>

  <g filter="url(#sh2)">
    <rect x="1030" y="154" width="246" height="78" rx="39" fill="#ffffff" opacity="0.92"/>
    <circle cx="1074" cy="193" r="20" fill="#314fd6"/>
    <path d="M1064 193L1072 201L1086 185" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="1106" y="199" class="sans" font-size="19" font-weight="600" fill="#1e2d57">Group same story</text>
  </g>
  <g transform="translate(910 710) rotate(-3)" filter="url(#sh2)">
    <rect width="210" height="58" rx="29" fill="#fff" opacity="0.9"/>
    <circle cx="34" cy="29" r="9" fill="#f08a3c"/><rect x="56" y="22" width="118" height="13" rx="6.5" fill="#394970"/>
  </g>

  <g>
    <rect x="96" y="56" width="404" height="42" rx="21" fill="url(#sd-blue)"/>
    <circle cx="122" cy="77" r="6" fill="#ffffff" opacity="0.85"/>
    <text x="142" y="83" class="mono" font-size="15" fill="#ffffff">NEWS INTELLIGENCE, ON AUTOPILOT</text>
    <text x="92" y="212" class="display" font-size="148" fill="#172449">Signal</text>
    <text x="92" y="322" class="display" font-size="148" fill="#4666e8">Desk</text>
    <path d="M96 350H474" stroke="#263a76" stroke-width="3" opacity="0.3"/>
    <text x="96" y="384" class="sans" font-size="18" fill="#354775">What outlets agree on — and where they differ.</text>
  </g>
  `,
})

scenes.skillmatch = () => ({
  title: 'SkillMatch',
  defs: `
  <linearGradient id="sm-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f4edff"/><stop offset="1" stop-color="#d8c6ff"/>
  </linearGradient>
  <linearGradient id="sm-purple" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9b78ff"/><stop offset="1" stop-color="#6541d8"/>
  </linearGradient>
  <linearGradient id="sm-pink" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ff9ac7"/><stop offset="1" stop-color="#ef5f9f"/>
  </linearGradient>
  <linearGradient id="sm-cream" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f4ecdf"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#sm-bg)"/>
  <path d="M0 0H1600V168C1370 236 1190 104 960 152S500 252 280 132 40 160 0 120Z" fill="#fff8ea" opacity="0.86"/>
  <path d="M0 900V748C230 690 380 820 620 760S1080 644 1310 742 1540 760 1600 720V900Z" fill="#bb9dff" opacity="0.38"/>
  <g fill="none" stroke-linecap="round">
    <path d="M180 436L214 470M214 436L180 470" stroke="#ff8ebb" stroke-width="14"/>
    <path d="M1420 312L1456 348M1456 312L1420 348" stroke="#6fd6c8" stroke-width="14"/>
    <circle cx="1180" cy="118" r="14" fill="#ffbf4d"/>
    <circle cx="338" cy="716" r="12" fill="#7560e8"/>
    <rect x="1310" y="686" width="28" height="28" rx="7" transform="rotate(18 1324 700)" fill="#ff8ebb"/>
    <path d="M510 130L560 180" stroke="#ffbf4d" stroke-width="13"/>
    <circle cx="980" cy="744" r="16" fill="#6fd6c8"/>
    <path d="M760 88H820M790 58V118" stroke="#7560e8" stroke-width="10"/>
  </g>

  <g transform="translate(0 24) rotate(-5 720 492)" filter="url(#shSoft)">
    <rect x="430" y="238" width="580" height="506" rx="34" fill="url(#sm-cream)"/>
    <rect x="470" y="276" width="168" height="38" rx="19" fill="#ede2ff"/>
    <circle cx="494" cy="295" r="8" fill="#7a55ec"/>
    <text x="514" y="301" class="mono" font-size="13" fill="#6042b8">WORKSHOP</text>
    <text x="470" y="382" class="display" font-size="54" fill="#2e1b62">Design Fundamentals</text>
    <text x="470" y="426" class="sans" font-size="22" fill="#786d96">Saturday · 10:00 · Studio B</text>
    <rect x="470" y="462" width="500" height="2" fill="#ded4ee"/>
    ${[0, 1, 2].map((i) => `<g transform="translate(470 ${500 + i * 54})"><circle cx="13" cy="13" r="13" fill="${['#7a55ec', '#ff8ebb', '#6fd6c8'][i]}"/><path d="M7 13L11.5 17.5L19 9" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="5" width="${[250, 210, 270][i]}" height="14" rx="7" fill="#54486e"/></g>`).join('')}
    <g transform="translate(470 688)">
      <rect width="152" height="42" rx="21" fill="#2e1b62"/>
      <text x="28" y="27" class="sans" font-size="16" font-weight="600" fill="#fff">Join workshop</text>
    </g>
    <g transform="translate(830 690)" fill="#ffb73f">
      ${[0, 1, 2, 3, 4].map((i) => `<path transform="translate(${i * 26} 0) scale(1.1)" d="M10 0L12.8 6.7L20 7.4L14.6 12.1L16.2 19.1L10 15.4L3.8 19.1L5.4 12.1L0 7.4L7.2 6.7Z"/>`).join('')}
    </g>
  </g>

  <g transform="rotate(-12 326 458)" filter="url(#sh)">
    <path d="M230 300H390A34 34 0 0 1 424 334V470H286A56 56 0 0 1 230 414Z" fill="url(#sm-purple)"/>
    <path d="M376 300A48 48 0 0 1 424 348V382H378A46 46 0 0 1 332 336V334A34 34 0 0 1 366 300Z" fill="#c3abff" opacity="0.55"/>
    <circle cx="322" cy="366" r="24" fill="#fff" opacity="0.28"/>
  </g>
  <g transform="rotate(14 1046 456)" filter="url(#sh)">
    <path d="M960 480A56 56 0 0 1 1016 424H1120V590H1004A44 44 0 0 1 960 546Z" fill="url(#sm-pink)"/>
    <circle cx="1120" cy="490" r="48" fill="#ffd4e7" opacity="0.5"/>
    <circle cx="990" cy="490" r="24" fill="#fff" opacity="0.28"/>
  </g>
  <g transform="rotate(6 1186 242)" filter="url(#sh2)">
    <rect x="1090" y="190" width="192" height="104" rx="22" fill="#fff"/>
    <circle cx="1136" cy="242" r="26" fill="#ffe3f0"/>
    <path d="M1124 242C1124 232 1132 225 1141 226C1149 228 1154 236 1152 245C1150 252 1144 257 1136 258" fill="none" stroke="#ef5f9f" stroke-width="5" stroke-linecap="round"/>
    <path d="M1136 244L1148 232" stroke="#ef5f9f" stroke-width="5" stroke-linecap="round"/>
    <rect x="1176" y="222" width="76" height="12" rx="6" fill="#38265f"/>
    <rect x="1176" y="246" width="58" height="9" rx="4.5" fill="#b8accb"/>
  </g>
  <g transform="translate(164 686) rotate(-4)" filter="url(#sh2)">
    <rect width="224" height="82" rx="24" fill="#2e1b62"/>
    <circle cx="44" cy="41" r="18" fill="#6fd6c8"/>
    <path d="M36 41L42 47L53 35" stroke="#163d39" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="76" y="38" class="mono" font-size="11" fill="#c9baea">REVIEW</text>
    <text x="76" y="57" class="sans" font-size="16" font-weight="600" fill="#fff">Loved by learners</text>
  </g>

  <g>
    <text x="96" y="94" class="mono" font-size="15" fill="#6042b8">WORKSHOP MARKETPLACE · TEAM PROJECT</text>
    <text x="92" y="220" class="display" font-size="170" fill="#2e1b62">SkillMatch</text>
    <text x="96" y="858" class="sans" font-size="23" fill="#3a2a68">Find a workshop. Book a seat. Learn together.</text>
  </g>
  `,
})

scenes.network = () => ({
  title: 'Network Growth Assistant',
  defs: `
  <linearGradient id="ng-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f7fbff"/><stop offset="0.52" stop-color="#d4eaff"/><stop offset="1" stop-color="#a8cdf5"/>
  </linearGradient>
  <linearGradient id="ng-blue" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6bb8ff"/><stop offset="1" stop-color="#2363d6"/>
  </linearGradient>
  <radialGradient id="ng-orb" cx="32%" cy="28%" r="72%">
    <stop offset="0" stop-color="#c9edff"/><stop offset="0.35" stop-color="#5da9ff"/><stop offset="1" stop-color="#1b46ac"/>
  </radialGradient>
  <linearGradient id="ng-env" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#eedfc4"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#ng-bg)"/>
  <g opacity="0.22" transform="translate(0 0)">
    <path d="M0 680L700 420M200 900L900 640M500 900L1200 640M800 900L1500 640M1100 900L1800 640M0 500L600 270M0 320L400 140" stroke="#3d76bb" stroke-width="2"/>
  </g>
  <circle cx="1340" cy="710" r="250" fill="#ffffff" opacity="0.3" filter="url(#blur40)"/>
  <circle cx="1230" cy="480" r="310" fill="#7db8ff" opacity="0.2" filter="url(#blur40)"/>

  <g fill="none" stroke-linecap="round" filter="url(#sh2)">
    <path d="M615 648C790 530 885 450 1020 338" stroke="#3f82e9" stroke-width="16" opacity="0.72"/>
    <path d="M815 722C980 690 1120 610 1276 478" stroke="#69a9ff" stroke-width="14" opacity="0.75"/>
    <path d="M644 486C750 456 840 442 936 470" stroke="#2b63c9" stroke-width="12" opacity="0.58"/>
  </g>
  <g>
    ${[
      [590, 512, 64, 0],
      [838, 286, 92, 1],
      [1120, 262, 62, 2],
      [1320, 466, 86, 0],
      [1092, 584, 72, 1],
      [770, 716, 64, 2],
    ]
      .map(
        ([cx, cy, r, i]) => `
      <g filter="url(#sh)">
        <circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#fff" opacity="0.72"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ng-orb)"/>
        <circle cx="${cx - r * 0.28}" cy="${cy - r * 0.32}" r="${r * 0.28}" fill="#fff" opacity="0.38"/>
        <circle cx="${cx}" cy="${cy + 4}" r="${r * 0.24}" fill="#fff" opacity="0.92"/>
        <path d="M${cx - r * 0.42} ${cy + r * 0.5}C${cx - r * 0.4} ${cy + r * 0.16} ${cx + r * 0.4} ${cy + r * 0.16} ${cx + r * 0.42} ${cy + r * 0.5}Z" fill="#fff" opacity="0.92"/>
        ${i === 0 ? `<g transform="translate(${cx + r * 0.3} ${cy - r * 0.66})"><circle r="19" fill="#32a873"/><path d="M-7 0L-2 5L8 -6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}
      </g>`,
      )
      .join('')}
  </g>

  <g transform="rotate(-9 342 470)" filter="url(#shSoft)">
    <rect x="154" y="422" width="320" height="202" rx="16" fill="url(#ng-env)"/>
    <path d="M154 422L314 524L474 422" fill="none" stroke="#cfb995" stroke-width="5"/>
    <circle cx="314" cy="524" r="34" fill="#2b63c9"/>
    <path d="M299 524L310 535L330 514" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <g transform="rotate(-4 1362 180)" filter="url(#sh2)">
    <rect x="1226" y="130" width="268" height="82" rx="41" fill="#1f5fce"/>
    <circle cx="1270" cy="171" r="18" fill="#fff" opacity="0.92"/>
    <path d="M1262 171L1268 177L1280 164" stroke="#2b63c9" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="1300" y="177" class="sans" font-size="19" font-weight="600" fill="#fff">Verified match</text>
  </g>

  <g>
    <text x="96" y="82" class="mono" font-size="15" fill="#2b5b9f">NETWORKING ASSISTANT · TEAM PROJECT</text>
    <text x="92" y="184" class="display" font-size="113" fill="#122b54">Network Growth</text>
    <text x="92" y="286" class="display" font-size="113" fill="#1f5fce">Assistant</text>
    <text x="96" y="334" class="sans" font-size="21" fill="#345487">Verified people. Thoughtful follow-ups. No busywork.</text>
  </g>

  <g transform="translate(1220 760)" filter="url(#sh)">
    <path d="M0 94H150L140 164H10Z" fill="#e78a5d"/>
    <path d="M75 90V20" stroke="#3a805f" stroke-width="10" stroke-linecap="round"/>
    <path d="M75 42C25 42 18 4 18 4C58 0 78 16 75 42Z" fill="#5aa87e"/>
    <path d="M75 64C125 64 132 26 132 26C92 22 72 38 75 64Z" fill="#3f9469"/>
  </g>
  `,
})

scenes.gitscribe = () => ({
  title: 'GitScribe',
  defs: `
  <radialGradient id="gs-bg" cx="70%" cy="32%" r="95%">
    <stop offset="0" stop-color="#3d2b20"/><stop offset="0.42" stop-color="#201b1a"/><stop offset="1" stop-color="#120f0f"/>
  </radialGradient>
  <radialGradient id="gs-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#ff9d43" stop-opacity="0.65"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="gs-orange" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffb35c"/><stop offset="0.48" stop-color="#ff7f2a"/><stop offset="1" stop-color="#df4c12"/>
  </linearGradient>
  <linearGradient id="gs-panel" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#34302d"/><stop offset="1" stop-color="#1a1716"/>
  </linearGradient>
  <linearGradient id="gs-panelNew" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#4d3527"/><stop offset="1" stop-color="#2a201d"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#gs-bg)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.4"/>
  <circle cx="1030" cy="360" r="340" fill="url(#gs-glow)"/>
  <circle cx="330" cy="720" r="220" fill="#ff7f2a" opacity="0.1" filter="url(#blur40)"/>
  ${[...Array(18)].map((_, i) => `<circle cx="${180 + ((i * 197) % 1300)}" cy="${120 + ((i * 131) % 680)}" r="${i % 4 === 0 ? 4 : 2}" fill="#ffb15a" opacity="${0.24 + (i % 3) * 0.12}"/>`).join('')}

  <g transform="rotate(-5 500 480)" filter="url(#shSoft)">
    <rect x="180" y="318" width="454" height="300" rx="22" fill="url(#gs-panel)" stroke="#5c514a" stroke-width="2"/>
    <rect x="180" y="318" width="454" height="48" rx="22" fill="#2d2825"/>
    <circle cx="214" cy="342" r="6" fill="#ff8a3d" opacity="0.8"/>
    <text x="236" y="348" class="mono" font-size="13" fill="#d5c6b9">login.tsx</text>
    <rect x="390" y="334" width="72" height="20" rx="10" fill="#ffffff" opacity="0.08"/>
    <text x="408" y="348" class="mono" font-size="10" fill="#a7998d">OLD</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="212" y="${396 + i * 32}" width="${[260, 180, 312, 220, 280, 150][i]}" height="9" rx="4.5" fill="${i === 3 ? '#ff9466' : '#8a7e75'}" opacity="${i === 3 ? 0.8 : 0.62}"/>`).join('')}
    <path d="M374 552L402 580" stroke="#ff7f2a" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  </g>

  <g transform="rotate(5 1098 484)" filter="url(#shSoft)">
    <rect x="870" y="326" width="454" height="300" rx="22" fill="url(#gs-panelNew)" stroke="#8a5a3a" stroke-width="2"/>
    <rect x="870" y="326" width="454" height="48" rx="22" fill="#3b2c25"/>
    <circle cx="1086" cy="350" r="6" fill="#ffae5e"/>
    <text x="928" y="356" class="mono" font-size="13" fill="#ffe0c2">login.tsx</text>
    <rect x="1198" y="342" width="72" height="20" rx="10" fill="#ff7f2a" opacity="0.24"/>
    <text x="1216" y="356" class="mono" font-size="10" fill="#ffb671">NEW</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="902" y="${404 + i * 32}" width="${[240, 198, 300, 230, 286, 166][i]}" height="9" rx="4.5" fill="${i === 1 ? '#ff9d55' : '#a78b78'}" opacity="${i === 1 ? 0.92 : 0.58}"/>`).join('')}
  </g>

  <g filter="url(#shSoft)">
    <path d="M590 598C660 492 802 358 1044 188C1026 338 1010 462 924 580C866 636 792 666 716 652C640 638 590 598 590 598Z" fill="url(#gs-orange)"/>
    <path d="M1044 188C906 328 804 470 716 652" fill="none" stroke="#ffe4c0" stroke-width="8" stroke-linecap="round" opacity="0.72"/>
    <path d="M880 356C836 334 794 316 754 292M918 414C968 388 1010 356 1046 318M830 446C788 464 744 474 700 478M956 496C1008 486 1048 470 1084 448" stroke="#ffd29a" stroke-width="5" stroke-linecap="round" opacity="0.48"/>
    <circle cx="754" cy="292" r="14" fill="#ffd8a8"/><circle cx="1046" cy="318" r="12" fill="#ffd8a8"/><circle cx="700" cy="478" r="11" fill="#ffd8a8"/><circle cx="1084" cy="448" r="10" fill="#ffd8a8"/>
    <path d="M668 610C766 566 870 548 980 578" fill="none" stroke="#ffbf7b" stroke-width="4" opacity="0.55"/>
  </g>
  <g transform="translate(1440 150) rotate(12)" filter="url(#sh2)">
    <rect width="104" height="104" rx="28" fill="#ff832b"/>
    <circle cx="34" cy="68" r="10" fill="#fff"/><circle cx="68" cy="32" r="10" fill="#fff"/>
    <path d="M34 68C34 44 68 58 68 32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  </g>

  <g>
    <rect x="96" y="68" width="320" height="42" rx="21" fill="#ff7f2a" opacity="0.18" stroke="#ff9d55" stroke-width="1.5"/>
    <circle cx="122" cy="89" r="6" fill="#ff9d55"/>
    <text x="142" y="95" class="mono" font-size="14" fill="#ffbd85">AI COMMIT MESSAGES · HACKATHON</text>
    <text x="92" y="808" class="display" font-size="152" fill="#f7ede2">Git<tspan fill="#ff8a36">Scribe</tspan></text>
    <text x="100" y="854" class="sans" font-size="22" fill="#bda999">From two versions to one clear commit message.</text>
  </g>
  `,
})

scenes.thinkboard = () => ({
  title: 'ThinkBoard',
  defs: `
  <radialGradient id="th-bg" cx="20%" cy="18%" r="100%">
    <stop offset="0" stop-color="#1e4438"/><stop offset="0.45" stop-color="#132d26"/><stop offset="1" stop-color="#0b1714"/>
  </radialGradient>
  <radialGradient id="th-lime" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#8fea77" stop-opacity="0.35"/><stop offset="1" stop-color="#8fea77" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="th-glass" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.32"/><stop offset="1" stop-color="#b6dccb" stop-opacity="0.12"/>
  </linearGradient>
  <linearGradient id="th-note" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#263f36"/><stop offset="1" stop-color="#162922"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#th-bg)"/>
  <circle cx="280" cy="210" r="330" fill="url(#th-lime)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.42"/>
  <path d="M0 770C280 700 480 820 760 740S1320 630 1600 750V900H0Z" fill="#0a1411" opacity="0.6"/>

  <g transform="rotate(3 810 470)" filter="url(#shSoft)">
    <rect x="610" y="236" width="442" height="482" rx="32" fill="url(#th-glass)" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>
    <rect x="648" y="276" width="170" height="32" rx="16" fill="#8fea77" opacity="0.2"/>
    <circle cx="670" cy="292" r="7" fill="#8fea77"/>
    <text x="688" y="297" class="mono" font-size="11" fill="#bdf6ae">QUICK NOTES</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="648" y="${344 + i * 52}" width="${[210, 310, 260, 350, 190, 292][i]}" height="12" rx="6" fill="#d7efe4" opacity="${0.78 - i * 0.06}"/><circle cx="1030" cy="${350 + i * 52}" r="5" fill="${i === 1 ? '#ff9472' : '#8fea77'}" opacity="0.8"/>`).join('')}
    <path d="M1032 222L1048 412" stroke="#8fea77" stroke-width="14" stroke-linecap="round" filter="url(#sh2)"/>
    <path d="M1032 222L1048 412" stroke="#d7ffcb" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
  </g>

  <g transform="rotate(-9 342 380)" filter="url(#sh)">
    <rect x="166" y="278" width="350" height="230" rx="22" fill="url(#th-note)" stroke="#4c7767" stroke-width="1.5"/>
    <circle cx="316" cy="278" r="14" fill="#8fea77"/>
    <circle cx="316" cy="278" r="5" fill="#1b3d32"/>
    <text x="198" y="346" class="display" font-size="33" fill="#e7fef0">Ship the small fix</text>
    ${[0, 1, 2].map((i) => `<rect x="198" y="${378 + i * 30}" width="${[248, 206, 230][i]}" height="9" rx="4.5" fill="#9dc4b4" opacity="0.62"/>`).join('')}
  </g>
  <g transform="rotate(10 1274 356)" filter="url(#sh)">
    <rect x="1090" y="246" width="354" height="220" rx="22" fill="url(#th-note)" stroke="#4c7767" stroke-width="1.5"/>
    <circle cx="1267" cy="246" r="14" fill="#ff9472"/>
    <text x="1122" y="310" class="display" font-size="33" fill="#ffe8df">Ask better questions</text>
    ${[0, 1, 2].map((i) => `<rect x="1122" y="${344 + i * 30}" width="${[258, 214, 242][i]}" height="9" rx="4.5" fill="#c0a59d" opacity="0.62"/>`).join('')}
  </g>
  <g transform="rotate(-4 1208 684)" filter="url(#sh)">
    <rect x="1010" y="594" width="390" height="184" rx="22" fill="#1c332b" stroke="#4c7767" stroke-width="1.5"/>
    <text x="1044" y="650" class="mono" font-size="12" fill="#8fea77">RATE LIMIT · 50 REQUESTS / MIN</text>
    <g transform="translate(1044 682)">
      ${Array.from({ length: 50 }, (_, i) => `<circle cx="${(i % 25) * 13.2}" cy="${Math.floor(i / 25) * 26}" r="${i < 42 ? 4.5 : 4.5}" fill="${i < 42 ? '#8fea77' : '#ff9472'}" opacity="${i < 42 ? 0.85 : 0.7}"/>`).join('')}
    </g>
    <rect x="1044" y="736" width="152" height="7" rx="3.5" fill="#43675a"/>
  </g>
  <g transform="rotate(7 310 710)" filter="url(#sh2)">
    <rect x="152" y="628" width="314" height="152" rx="24" fill="#ff9472"/>
    <circle cx="200" cy="678" r="22" fill="#fff" opacity="0.9"/>
    <path d="M190 678H210M200 668V688" stroke="#ff9472" stroke-width="5" stroke-linecap="round"/>
    <text x="238" y="684" class="sans" font-size="21" font-weight="650" fill="#3d1d15">New note</text>
    <rect x="180" y="724" width="238" height="10" rx="5" fill="#fff" opacity="0.42"/>
  </g>

  <g>
    <text x="96" y="84" class="mono" font-size="15" fill="#8fea77">NOTES · EXPRESS · REDIS · MONGODB</text>
    <text x="92" y="184" class="display" font-size="148" fill="#f0fff7">ThinkBoard</text>
    <text x="902" y="824" class="sans" font-size="21" fill="#9dc4b4">A simple notes app, tested under pressure.</text>
  </g>
  `,
})

scenes.linklocker = () => ({
  title: 'LinkLocker',
  defs: `
  <linearGradient id="ll-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f5fbff"/><stop offset="0.55" stop-color="#d1ebff"/><stop offset="1" stop-color="#a4d3f4"/>
  </linearGradient>
  <linearGradient id="ll-blue" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#57b6ff"/><stop offset="0.55" stop-color="#2476e8"/><stop offset="1" stop-color="#1648b8"/>
  </linearGradient>
  <linearGradient id="ll-ice" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.94"/><stop offset="1" stop-color="#d6efff" stop-opacity="0.72"/>
  </linearGradient>
  <radialGradient id="ll-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#7ec9ff" stop-opacity="0.62"/><stop offset="1" stop-color="#7ec9ff" stop-opacity="0"/>
  </radialGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#ll-bg)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.35"/>
  <circle cx="1040" cy="460" r="420" fill="url(#ll-glow)"/>
  <path d="M0 780C340 650 520 800 860 704S1320 590 1600 700V900H0Z" fill="#7ab9ec" opacity="0.22"/>
  <path d="M0 842C380 742 600 884 940 800S1360 712 1600 792V900H0Z" fill="#3d86d9" opacity="0.16"/>
  <g opacity="0.3" transform="translate(1250 120)">
    <path d="M0 74C0 48 22 28 50 28C62 4 90-6 114 8C134-2 160 12 166 36C190 36 208 54 208 74Z" fill="#fff"/>
  </g>
  <g opacity="0.28" transform="translate(120 640)">
    <path d="M0 52C0 30 18 12 42 12C54-8 82-12 102 4C122 0 142 16 144 36C160 38 172 48 172 52Z" fill="#fff"/>
  </g>

  <g filter="url(#blur18)" opacity="0.45">
    <ellipse cx="860" cy="738" rx="400" ry="52" fill="#194d91"/>
  </g>

  <g transform="translate(832 458)" filter="url(#shSoft)">
    <circle r="258" fill="url(#ll-ice)" stroke="#ffffff" stroke-width="3" opacity="0.68"/>
    <circle r="216" fill="none" stroke="#4d9be9" stroke-width="3" stroke-dasharray="10 18" opacity="0.7"/>
    <circle r="172" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.7"/>
    <path d="M-92 0H92M0 -92V92" stroke="#9fd3ff" stroke-width="2" opacity="0.5"/>
  </g>

  <g transform="rotate(-18 538 486)" filter="url(#shSoft)">
    <rect x="350" y="430" width="310" height="112" rx="56" fill="none" stroke="url(#ll-blue)" stroke-width="34"/>
    <path d="M386 444C424 418 456 426 478 446" fill="none" stroke="#bfe6ff" stroke-width="9" stroke-linecap="round" opacity="0.65"/>
  </g>
  <g transform="rotate(-24 760 502)" filter="url(#shSoft)">
    <rect x="574" y="452" width="340" height="104" rx="52" fill="none" stroke="url(#ll-blue)" stroke-width="32"/>
    <path d="M612 464C652 442 692 444 720 458" fill="none" stroke="#c7eaff" stroke-width="8" stroke-linecap="round" opacity="0.72"/>
  </g>
  <path d="M748 500H866" stroke="#2b7de6" stroke-width="16" stroke-linecap="round" opacity="0.75"/>

  <g transform="rotate(7 1132 474)" filter="url(#shSoft)">
    <rect x="922" y="320" width="430" height="306" rx="32" fill="#ffffff" opacity="0.95"/>
    <rect x="922" y="320" width="430" height="72" rx="32" fill="url(#ll-blue)"/>
    <circle cx="964" cy="356" r="8" fill="#fff" opacity="0.85"/><circle cx="988" cy="356" r="8" fill="#fff" opacity="0.6"/>
    <text x="1018" y="362" class="mono" font-size="13" fill="#eaf6ff">LINKLOCKER / SHORT LINK</text>
    <rect x="954" y="430" width="248" height="34" rx="17" fill="#edf5fc"/>
    <text x="974" y="453" class="mono" font-size="16" fill="#1b5cb8">lnk.loc/3x9a</text>
    <rect x="1218" y="432" width="96" height="96" rx="20" fill="#e8f3ff"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${1228 + (i % 3) * 28}" y="${442 + Math.floor(i / 3) * 28}" width="20" height="20" rx="4" fill="${(i * 7 + 3) % 5 === 0 ? '#ffffff' : '#1a62c7'}"/>`).join('')}
    <rect x="954" y="520" width="194" height="13" rx="6.5" fill="#2c4266"/>
    <rect x="954" y="546" width="138" height="10" rx="5" fill="#b5c8df"/>
    <rect x="1184" y="520" width="124" height="40" rx="20" fill="#1f6fd9"/>
    <text x="1210" y="545" class="sans" font-size="16" font-weight="600" fill="#fff">Copied</text>
  </g>

  <g transform="rotate(-7 278 650)" filter="url(#sh2)">
    <rect x="170" y="582" width="240" height="150" rx="20" fill="#173e79"/>
    <rect x="170" y="582" width="240" height="34" rx="20" fill="#23559e"/>
    <circle cx="194" cy="599" r="5" fill="#8cd2ff"/><circle cx="212" cy="599" r="5" fill="#8cd2ff"/>
    ${[0, 1, 2].map((i) => `<rect x="192" y="${640 + i * 26}" width="${[148, 184, 120][i]}" height="8" rx="4" fill="#77bfe9" opacity="0.78"/>`).join('')}
  </g>
  <g transform="rotate(9 1364 196)" filter="url(#sh2)">
    <rect x="1260" y="110" width="208" height="158" rx="28" fill="#ffffff" opacity="0.90"/>
    <path d="M1306 178V166C1306 148 1322 138 1340 138C1358 138 1374 148 1374 166V178" fill="none" stroke="#226bd3" stroke-width="12" stroke-linecap="round"/>
    <rect x="1288" y="174" width="104" height="76" rx="18" fill="url(#ll-blue)"/>
    <circle cx="1340" cy="208" r="11" fill="#fff"/><rect x="1335" y="210" width="10" height="22" rx="5" fill="#fff"/>
  </g>

  <g>
    <rect x="96" y="66" width="302" height="42" rx="21" fill="#1b5bb8"/>
    <circle cx="122" cy="87" r="6" fill="#9dd7ff"/>
    <text x="142" y="93" class="mono" font-size="14" fill="#eaf6ff">LONG LINKS, SHORT CARDS</text>
    <text x="92" y="214" class="display" font-size="166" fill="#102b57">LinkLocker</text>
    <text x="96" y="818" class="sans" font-size="22" fill="#33537f">One click in. One compact link out.</text>
  </g>
  `,
})

scenes.discord = () => ({
  title: 'Discord AI Bridge',
  defs: `
  <radialGradient id="dc-bg" cx="56%" cy="48%" r="85%">
    <stop offset="0" stop-color="#1b3154"/><stop offset="0.46" stop-color="#111c32"/><stop offset="1" stop-color="#090f1b"/>
  </radialGradient>
  <radialGradient id="dc-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#49c7ff" stop-opacity="0.55"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="dc-orb" cx="35%" cy="30%" r="70%">
    <stop offset="0" stop-color="#dbffff"/><stop offset="0.28" stop-color="#55d6ff"/><stop offset="0.75" stop-color="#2563eb"/><stop offset="1" stop-color="#172554"/>
  </radialGradient>
  <linearGradient id="dc-blue" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#65b6ff"/><stop offset="1" stop-color="#2b56e8"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#dc-bg)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.42"/>
  <circle cx="1030" cy="470" r="420" fill="url(#dc-glow)"/>
  <circle cx="420" cy="650" r="230" fill="#2b56e8" opacity="0.14" filter="url(#blur40)"/>
  ${[...Array(28)].map((_, i) => `<circle cx="${130 + ((i * 211) % 1360)}" cy="${90 + ((i * 149) % 730)}" r="${i % 6 === 0 ? 3.5 : 1.8}" fill="#bfefff" opacity="${0.22 + (i % 4) * 0.1}"/>`).join('')}
  <g transform="translate(1136 550) rotate(-12) scale(1.1)" opacity="0.5" filter="url(#blur18)">
    <path d="M0 90C50 54 120 54 170 90" fill="none" stroke="#46c9ff" stroke-width="26" stroke-linecap="round"/>
  </g>

  <g transform="translate(560 650)" filter="url(#shSoft)">
    <path d="M0 0C160 80 308 104 470 92C642 80 760 38 838 -18" fill="none" stroke="#3182f0" stroke-width="58" stroke-linecap="round"/>
    <path d="M0 0C160 80 308 104 470 92C642 80 760 38 838 -18" fill="none" stroke="#8edbff" stroke-width="10" stroke-linecap="round" opacity="0.65"/>
    ${[0, 1, 2, 3, 4]
      .map((i) => {
        const t = i / 4
        const x = 838 * t + 160 * Math.sin(Math.PI * t)
        const y = 82 * t - 40 * Math.sin(Math.PI * t)
        return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 11 - 14).toFixed(1)})"><rect x="-36" y="-44" width="72" height="88" rx="18" fill="#131f36" stroke="#4b91ec" stroke-width="2"/><rect x="-20" y="-24" width="40" height="8" rx="4" fill="#70cbff" opacity="0.75"/><rect x="-20" y="-6" width="28" height="8" rx="4" fill="#70cbff" opacity="0.42"/><rect x="-20" y="12" width="34" height="8" rx="4" fill="#70cbff" opacity="0.42"/></g>`
      })
      .join('')}
  </g>

  <g transform="translate(520 672) rotate(-5)" filter="url(#shSoft)">
    <rect x="-146" y="-146" width="292" height="292" rx="68" fill="url(#dc-blue)"/>
    <path d="M-72-22C-72-60-38-78 0-78C38-78 72-60 72-22C72 16 44 42 6 42H-26L-50 68V38C-64 24-72 2-72-22Z" fill="#fff"/>
    <circle cx="-28" cy="-12" r="10" fill="url(#dc-blue)"/><circle cx="28" cy="-12" r="10" fill="url(#dc-blue)"/>
    <path d="M-24 14C-6 28 16 28 34 14" fill="none" stroke="#3d7bf0" stroke-width="8" stroke-linecap="round"/>
  </g>

  <g transform="translate(1316 474)" filter="url(#shSoft)">
    <circle r="154" fill="#10234b" opacity="0.7"/>
    <circle r="134" fill="url(#dc-orb)"/>
    <circle r="134" fill="none" stroke="#9ee6ff" stroke-width="3" opacity="0.6"/>
    <ellipse cx="-40" cy="-52" rx="42" ry="26" transform="rotate(-28 -40 -52)" fill="#fff" opacity="0.48"/>
    <path d="M-58 28C-28-14 18-22 58-4M-38 58C-18 22 26 10 74 28" fill="none" stroke="#c9f4ff" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
    <g transform="translate(116 -106) rotate(12)"><path d="M0-22L6-6L22 0L6 6L0 22L-6 6L-22 0L-6-6Z" fill="#b8f1ff"/></g>
    <g transform="translate(-132 -58) scale(0.7)"><path d="M0-22L6-6L22 0L6 6L0 22L-6 6L-22 0L-6-6Z" fill="#8edbff"/></g>
  </g>

  <g transform="translate(720 330) rotate(-5)" filter="url(#sh2)">
    <rect width="310" height="126" rx="34" fill="#ffffff" opacity="0.94"/>
    <circle cx="56" cy="63" r="27" fill="#dcecff"/>
    <path d="M44 63L52 71L68 53" stroke="#2d63ea" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="98" y="36" width="162" height="15" rx="7.5" fill="#1d315b"/>
    <rect x="98" y="67" width="116" height="11" rx="5.5" fill="#a9b9d3"/>
  </g>
  <g transform="rotate(8 1100 182)" filter="url(#sh2)">
    <rect x="950" y="120" width="292" height="114" rx="30" fill="#152540" stroke="#3d70cd" stroke-width="2"/>
    <text x="982" y="166" class="mono" font-size="12" fill="#64c8ff">!.ASK QUESTION</text>
    <rect x="982" y="184" width="204" height="11" rx="5.5" fill="#9fc9f5"/>
    <rect x="982" y="206" width="142" height="9" rx="4.5" fill="#5e82ae"/>
  </g>

  <g>
    <rect x="96" y="66" width="330" height="42" rx="21" fill="#17335b" stroke="#3e86e6" stroke-width="1.5"/>
    <circle cx="122" cy="87" r="6" fill="#62d4ff"/>
    <text x="142" y="93" class="mono" font-size="14" fill="#b7e6ff">CHAT BOT · ASYNC BRIDGE</text>
    <text x="92" y="216" class="display" font-size="146" fill="#f3f9ff">Discord AI</text>
    <text x="92" y="338" class="display" font-size="146" fill="#62d4ff">Bridge</text>
    <rect x="96" y="372" width="350" height="2" fill="#5e8cc9" opacity="0.5"/>
    <text x="96" y="408" class="sans" font-size="21" fill="#a8c4e8">A tidy bridge between Discord and a local model.</text>
  </g>
  `,
})

scenes.ollama = () => ({
  title: 'Local LLM and RAG Experiments',
  defs: `
  <radialGradient id="ol-bg" cx="74%" cy="46%" r="90%">
    <stop offset="0" stop-color="#5a3324"/><stop offset="0.42" stop-color="#2a211d"/><stop offset="1" stop-color="#171514"/>
  </radialGradient>
  <radialGradient id="ol-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#ff9a4d" stop-opacity="0.66"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="ol-paper" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fff8e9"/><stop offset="1" stop-color="#e8d7ba"/>
  </linearGradient>
  <radialGradient id="ol-orb" cx="36%" cy="32%" r="72%">
    <stop offset="0" stop-color="#fff0d0"/><stop offset="0.28" stop-color="#ffb15a"/><stop offset="0.72" stop-color="#f26b1d"/><stop offset="1" stop-color="#8b2e0d"/>
  </radialGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#ol-bg)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.3"/>
  <circle cx="1170" cy="420" r="380" fill="url(#ol-glow)"/>
  <circle cx="240" cy="720" r="210" fill="#ff9a4d" opacity="0.12" filter="url(#blur40)"/>
  <g opacity="0.2" stroke="#ffd2a0" fill="none">
    <circle cx="1170" cy="420" r="260" stroke-width="2"/><circle cx="1170" cy="420" r="330" stroke-width="1.5" stroke-dasharray="8 18"/>
  </g>

  <g transform="translate(30 165) scale(0.84)">

  <g transform="rotate(-10 344 430)" filter="url(#shSoft)">
    <rect x="144" y="262" width="384" height="470" rx="16" fill="url(#ol-paper)"/>
    <path d="M470 262L528 320V262Z" fill="#d7c19e"/>
    <rect x="182" y="308" width="196" height="18" rx="9" fill="#3b2e27"/>
    <rect x="182" y="346" width="280" height="10" rx="5" fill="#ae9b80"/>
    <rect x="182" y="372" width="248" height="10" rx="5" fill="#c2af92"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="182" y="${430 + i * 34}" width="${[298, 256, 284, 222, 270, 186][i]}" height="10" rx="5" fill="#bca88a"/>`).join('')}
    <circle cx="218" cy="650" r="18" fill="#ff9a4d" opacity="0.35"/>
    <rect x="250" y="642" width="180" height="10" rx="5" fill="#9d886d"/>
  </g>
  <g transform="rotate(7 602 478)" filter="url(#sh)">
    <rect x="436" y="308" width="336" height="410" rx="14" fill="#f2e4ca"/>
    <rect x="470" y="346" width="166" height="15" rx="7.5" fill="#43342a"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="470" y="${388 + i * 32}" width="${[234, 196, 252, 180, 220, 158, 204][i]}" height="9" rx="4.5" fill="#bba888"/>`).join('')}
  </g>

  </g>

  <g fill="none" stroke-width="7" stroke-linecap="round" opacity="0.85">
    <path d="M676 560C760 566 812 514 876 478" stroke="#47b9aa"/>
    <path d="M680 592C762 606 838 572 910 532" stroke="#ff9a4d"/>
    <path d="M690 520C770 500 836 458 896 434" stroke="#a88bf2"/>
  </g>
  ${[
    [722, 558, 24, '#47b9aa'],
    [812, 498, 28, '#ff9a4d'],
    [876, 478, 22, '#ffcf6e'],
    [900, 532, 30, '#47b9aa'],
    [954, 468, 25, '#a88bf2'],
    [984, 540, 26, '#ff9a4d'],
    [1028, 488, 22, '#f28b8b'],
  ]
    .map(
      ([cx, cy, r, c]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" filter="url(#sh2)"/><circle cx="${cx - r * 0.25}" cy="${cy - r * 0.3}" r="${r * 0.24}" fill="#fff" opacity="0.45"/>`,
    )
    .join('')}

  <g filter="url(#shSoft)">
    <circle cx="1178" cy="430" r="142" fill="url(#ol-orb)"/>
    <circle cx="1178" cy="430" r="186" fill="none" stroke="#ffbb6e" stroke-width="4" opacity="0.45"/>
    <circle cx="1178" cy="430" r="232" fill="none" stroke="#ffdcad" stroke-width="2" opacity="0.25" stroke-dasharray="10 22"/>
    <ellipse cx="1120" cy="366" rx="42" ry="26" transform="rotate(-26 1120 366)" fill="#fff" opacity="0.42"/>
    <path d="M1118 430C1118 388 1152 366 1188 378C1220 390 1232 430 1212 464C1194 494 1154 500 1124 478" fill="none" stroke="#fff2db" stroke-width="9" stroke-linecap="round" opacity="0.86"/>
    <path d="M1168 438L1210 406" stroke="#fff2db" stroke-width="9" stroke-linecap="round" opacity="0.86"/>
  </g>
  <g transform="translate(1380 200) rotate(10)" filter="url(#sh2)">
    <circle r="60" fill="#1f1b18" stroke="#6e4a37" stroke-width="2"/>
    <circle r="32" fill="#ff9a4d" opacity="0.3"/>
    <path d="M-18 0H18M0 -18V18M-12 -12L12 12M12 -12L-12 12" stroke="#ffbd78" stroke-width="4" stroke-linecap="round"/>
  </g>

  <g>
    <rect x="96" y="66" width="356" height="42" rx="21" fill="#ff9a4d" opacity="0.16" stroke="#ff9a4d" stroke-width="1.5"/>
    <circle cx="122" cy="87" r="6" fill="#ffb56e"/>
    <text x="142" y="93" class="mono" font-size="14" fill="#ffc58f">LOCAL MODELS · PDF · CHROMADB</text>
    <text x="92" y="190" class="display" font-size="112" fill="#fff4e2">Local LLM</text>
    <text x="92" y="300" class="display" font-size="112" fill="#ff9a4d">&amp; RAG</text>
    <text x="96" y="344" class="sans" font-size="21" fill="#d7bfa8">Ask your documents. Keep everything on your machine.</text>
    <text x="1270" y="820" class="mono" font-size="13" fill="#d3b396">OLLAMA · NOMIC EMBED</text>
  </g>
  `,
})

scenes.jicnic = () => ({
  title: 'Jicnic',
  defs: `
  <linearGradient id="jc-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fffaf0"/><stop offset="0.56" stop-color="#fff0d6"/><stop offset="1" stop-color="#ffd8a6"/>
  </linearGradient>
  <linearGradient id="jc-sky" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#7dd9df"/><stop offset="1" stop-color="#52bfe0"/>
  </linearGradient>
  <linearGradient id="jc-blanket" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffb968"/><stop offset="1" stop-color="#f28a45"/>
  </linearGradient>
  <radialGradient id="jc-sun" cx="42%" cy="38%" r="64%">
    <stop offset="0" stop-color="#fff3b8"/><stop offset="0.58" stop-color="#ffc95b"/><stop offset="1" stop-color="#ff9b3b"/>
  </radialGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#jc-bg)"/>
  <path d="M0 0H1600V258C1360 330 1190 222 960 272S500 344 290 246 60 240 0 288Z" fill="url(#jc-sky)"/>
  <path d="M0 0H1600V188C1330 238 1100 146 880 190S430 246 0 176Z" fill="#a9e8e2" opacity="0.5"/>
  <circle cx="1330" cy="188" r="128" fill="url(#jc-sun)" filter="url(#sh2)"/>
  ${[...Array(12)]
    .map((_, i) => {
      const a = (i / 12) * Math.PI * 2
      return `<path d="M${(1330 + Math.cos(a) * 166).toFixed(0)} ${(188 + Math.sin(a) * 166).toFixed(0)}L${(1330 + Math.cos(a) * 204).toFixed(0)} ${(188 + Math.sin(a) * 204).toFixed(0)}" stroke="#ffbe4f" stroke-width="8" stroke-linecap="round" opacity="0.62"/>`
    })
    .join('')}
  <path d="M0 790C240 684 460 752 700 708S1180 606 1600 710V900H0Z" fill="#7fc797"/>
  <path d="M0 838C280 766 540 846 820 792S1300 728 1600 790V900H0Z" fill="#4d9d7a"/>

  <g transform="rotate(-7 650 520)" filter="url(#shSoft)">
    <rect x="430" y="316" width="456" height="446" rx="34" fill="#fffaf0"/>
    <rect x="430" y="316" width="456" height="86" rx="34" fill="url(#jc-blanket)"/>
    <rect x="466" y="348" width="132" height="22" rx="11" fill="#fff7e8"/>
    <circle cx="488" cy="359" r="6" fill="#f28a45"/>
    <text x="504" y="364" class="mono" font-size="11" fill="#9c4b1b">SATURDAY</text>
    ${Array.from({ length: 12 }, (_, i) => {
      const col = i % 4,
        row = Math.floor(i / 4)
      const day = 7 + i
      const active = day === 12
      const vote = day === 12 || day === 13
      return `<g transform="translate(${464 + col * 98} ${438 + row * 94})"><rect width="78" height="74" rx="16" fill="${active ? '#ff9c47' : vote ? '#ffeed8' : '#ffffff'}" stroke="${active ? 'none' : '#ebd9bd'}" stroke-width="2"/><text x="16" y="28" class="sans" font-size="19" font-weight="650" fill="${active ? '#fff' : '#4c3323'}">${day}</text>${vote ? `<circle cx="24" cy="52" r="8" fill="${active ? '#fff' : '#57b891'}"/>` : `<rect x="16" y="46" width="32" height="6" rx="3" fill="#ead8bd"/>`}</g>`
    }).join('')}
    <rect x="464" y="716" width="222" height="12" rx="6" fill="#ead8bd"/>
  </g>

  <g transform="translate(990 262) rotate(10)" filter="url(#sh)">
    <rect width="220" height="144" rx="28" fill="#ffffff" opacity="0.94"/>
    <circle cx="72" cy="66" r="34" fill="#ffd163"/>
    <path d="M34 66C40 48 52 38 66 34" fill="none" stroke="#fff3c4" stroke-width="6" stroke-linecap="round"/>
    <rect x="128" y="48" width="62" height="13" rx="6.5" fill="#4c3323"/>
    <rect x="128" y="74" width="46" height="10" rx="5" fill="#bea788"/>
  </g>
  <g transform="translate(108 302) rotate(-8)" filter="url(#sh)">
    <rect width="232" height="132" rx="28" fill="#fff" opacity="0.94"/>
    <path d="M42 82C42 62 58 44 80 44C96 28 128 36 132 58C154 58 170 70 174 82Z" fill="#8fd8e2"/>
    <rect x="132" y="42" width="66" height="13" rx="6.5" fill="#4c3323"/>
    <rect x="132" y="68" width="44" height="10" rx="5" fill="#bea788"/>
  </g>

  <g transform="translate(1130 560)" filter="url(#sh)">
    <circle r="58" fill="#57b891"/>
    <path d="M-18 0L-4 14L22 -16" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g transform="translate(1320 460) rotate(8)" filter="url(#sh)">
    <circle r="52" fill="#ffd163"/>
    <text x="-22" y="8" class="sans" font-size="20" font-weight="650" fill="#7a4a12">Maybe</text>
  </g>
  <g transform="translate(1014 742) rotate(-9)" filter="url(#sh)">
    <circle r="46" fill="#ff8b7b"/>
    <path d="M-14 -14L14 14M14 -14L-14 14" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  </g>
  <g transform="translate(1344 690)" filter="url(#sh2)">
    <path d="M0 38H170L156 116H14Z" fill="#d89a58"/>
    <path d="M30 38H140" stroke="#b9793d" stroke-width="8"/>
    <path d="M42 38C42-12 128-12 128 38" fill="none" stroke="#b9793d" stroke-width="8"/>
    <path d="M34 60L136 60M18 94L152 94" stroke="#c98948" stroke-width="4" opacity="0.7"/>
  </g>

  <g>
    <rect x="96" y="48" width="264" height="40" rx="20" fill="#fffaf0"/>
    <circle cx="122" cy="68" r="6" fill="#f28a45"/>
    <text x="142" y="74" class="mono" font-size="14" fill="#7a4a12">PLANS, TOGETHER</text>
    <text x="92" y="238" class="display" font-size="170" fill="#233c3c">Jicnic</text>
    <text x="96" y="840" class="sans" font-size="22" fill="#eefaf2">Find a day. Pick a place. Bring everyone in.</text>
  </g>
  `,
})

scenes.tictac = () => ({
  title: 'Tic-Tac-Toe Minimax AI',
  defs: `
  <linearGradient id="tt-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fffaf0"/><stop offset="0.58" stop-color="#f8ecd8"/><stop offset="1" stop-color="#f1d8b3"/>
  </linearGradient>
  <linearGradient id="tt-orange" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffb65d"/><stop offset="1" stop-color="#f1762c"/>
  </linearGradient>
  <linearGradient id="tt-board" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f0dfc7"/>
  </linearGradient>
  <radialGradient id="tt-pieceX" cx="35%" cy="28%" r="74%">
    <stop offset="0" stop-color="#ffd49a"/><stop offset="0.36" stop-color="#ff9c48"/><stop offset="1" stop-color="#c54d16"/>
  </radialGradient>
  <radialGradient id="tt-pieceO" cx="35%" cy="28%" r="74%">
    <stop offset="0" stop-color="#5e7290"/><stop offset="0.3" stop-color="#263852"/><stop offset="1" stop-color="#101c2e"/>
  </radialGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#tt-bg)"/>
  <circle cx="1370" cy="150" r="280" fill="url(#tt-orange)" opacity="0.24"/>
  <circle cx="140" cy="790" r="240" fill="#263852" opacity="0.08"/>
  <g opacity="0.22" color="#b27539"><rect x="0" y="0" width="260" height="900" fill="url(#dots)"/></g>
  <path d="M0 760C330 676 560 760 860 710S1350 636 1600 710V900H0Z" fill="#d6a56c" opacity="0.18"/>

  <g opacity="0.55" filter="url(#sh2)">
    <g transform="translate(1124 202) rotate(9)">
      <rect x="-84" y="-84" width="168" height="168" rx="20" fill="#fff8ea" stroke="#d7b184" stroke-width="2"/>
      <path d="M-28-84V84M28-84V84M-84-28H84M-84 28H84" stroke="#c99a64" stroke-width="3"/>
      <path d="M-56-56L-36-36M-36-56L-56-36" stroke="#f1762c" stroke-width="9" stroke-linecap="round"/>
    </g>
    <path d="M1124 202L1000 288M1124 202L1244 250" stroke="#b97b45" stroke-width="3" stroke-dasharray="7 10"/>
    <g transform="translate(1000 288) rotate(-8)">
      <rect x="-66" y="-66" width="132" height="132" rx="16" fill="#fff8ea" stroke="#d7b184" stroke-width="2"/>
      <path d="M-22-66V66M22-66V66M-66-22H66M-66 22H66" stroke="#c99a64" stroke-width="2.5"/>
      <circle cx="-32" cy="32" r="16" fill="none" stroke="#263852" stroke-width="7"/>
    </g>
    <g transform="translate(1244 250) rotate(12)">
      <rect x="-66" y="-66" width="132" height="132" rx="16" fill="#fff8ea" stroke="#d7b184" stroke-width="2"/>
      <path d="M-22-66V66M22-66V66M-66-22H66M-66 22H66" stroke="#c99a64" stroke-width="2.5"/>
      <path d="M-48-48L-20-20M-20-48L-48-20" stroke="#f1762c" stroke-width="8" stroke-linecap="round"/>
    </g>
  </g>

  <g transform="rotate(-8 842 510)" filter="url(#shSoft)">
    <rect x="628" y="280" width="470" height="470" rx="38" fill="url(#tt-board)" stroke="#e2c7a5" stroke-width="3"/>
    <path d="M784 294V736M942 294V736M644 436H1082M644 594H1082" stroke="#b98652" stroke-width="4" opacity="0.55"/>
    <g transform="translate(706 358)"><path d="M-34-34L34 34M34 -34L-34 34" stroke="url(#tt-pieceX)" stroke-width="23" stroke-linecap="round"/><path d="M-28-34L-8-34" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.62"/></g>
    <g transform="translate(864 506)"><circle r="39" fill="none" stroke="url(#tt-pieceO)" stroke-width="22"/><path d="M-28-24C-18-34 -6-36 4-32" fill="none" stroke="#a9bdd9" stroke-width="5" stroke-linecap="round" opacity="0.72"/></g>
    <g transform="translate(1024 358)"><path d="M-34-34L34 34M34 -34L-34 34" stroke="url(#tt-pieceX)" stroke-width="23" stroke-linecap="round"/></g>
    <g transform="translate(866 662)"><path d="M-34-34L34 34M34 -34L-34 34" stroke="url(#tt-pieceX)" stroke-width="23" stroke-linecap="round"/></g>
    <g transform="translate(706 662)"><circle r="39" fill="none" stroke="url(#tt-pieceO)" stroke-width="22"/></g>
  </g>

  <g transform="translate(130 470) rotate(-7)" filter="url(#sh)">
    <rect width="310" height="112" rx="30" fill="#263852"/>
    <path d="M42 56L66 80L94 40" fill="none" stroke="#ffbe6b" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="116" y="52" class="mono" font-size="11" fill="#ffcf93">UNDEFEATED</text>
    <text x="116" y="78" class="sans" font-size="19" font-weight="600" fill="#fff">988 wins · 0 losses</text>
  </g>
  <g transform="translate(1198 660) rotate(7)" filter="url(#sh)">
    <circle r="74" fill="#ffb04a"/>
    <path d="M-30-18C-14-44 18-48 30-24" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
    <circle cx="0" cy="14" r="20" fill="none" stroke="#7a3a16" stroke-width="11"/>
  </g>

  <g>
    <text x="96" y="82" class="mono" font-size="15" fill="#a3541f">PYTHON · MINIMAX · BOT</text>
    <text x="92" y="196" class="display" font-size="122" fill="#1d2c43">Tic-Tac-Toe</text>
    <text x="92" y="306" class="display" font-size="122" fill="#e66a24">Minimax AI</text>
    <text x="96" y="834" class="sans" font-size="22" fill="#5c4c3c">A perfect player built from one small game tree.</text>
  </g>
  `,
})

scenes.warrior = () => ({
  title: 'Warrior’s Path',
  defs: `
  <radialGradient id="wp-bg" cx="50%" cy="82%" r="92%">
    <stop offset="0" stop-color="#6a3422"/><stop offset="0.36" stop-color="#251e2d"/><stop offset="1" stop-color="#0e1020"/>
  </radialGradient>
  <radialGradient id="wp-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#ff8b3d" stop-opacity="0.72"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="wp-gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffe0a1"/><stop offset="0.42" stop-color="#e79a3d"/><stop offset="1" stop-color="#8f4717"/>
  </linearGradient>
  <linearGradient id="wp-helmet" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#43516e"/><stop offset="0.42" stop-color="#252e45"/><stop offset="1" stop-color="#11172b"/>
  </linearGradient>
  <linearGradient id="wp-screen" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#18223a"/><stop offset="1" stop-color="#0f1527"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#wp-bg)"/>
  <circle cx="820" cy="760" r="430" fill="url(#wp-glow)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.3"/>
  <path d="M0 720L160 590L290 690L430 520L580 700L730 490L900 720L1060 560L1210 710L1360 540L1600 720V900H0Z" fill="#0a0d1b" opacity="0.62"/>
  <path d="M505 900V346C505 208 616 128 800 128C984 128 1095 208 1095 346V900H962V430C962 314 898 258 800 258C702 258 638 314 638 430V900Z" fill="#141b31" opacity="0.86"/>
  <path d="M579 900V420C579 274 666 196 800 196C934 196 1021 274 1021 420V900H976V430C976 302 906 238 800 238C694 238 624 302 624 430V900Z" fill="#ff8f45" opacity="0.12"/>
  ${[...Array(26)].map((_, i) => `<circle cx="${210 + ((i * 181) % 1180)}" cy="${180 + ((i * 127) % 640)}" r="${i % 5 === 0 ? 5 : 2.2}" fill="${i % 3 === 0 ? '#ffbb66' : '#ff7e3d'}" opacity="${0.32 + (i % 4) * 0.12}"/>`).join('')}

  <g transform="rotate(-4 1068 448)" filter="url(#shSoft)">
    <rect x="974" y="256" width="226" height="390" rx="28" fill="url(#wp-screen)" stroke="#5f4660" stroke-width="3"/>
    <rect x="998" y="286" width="112" height="18" rx="9" fill="#ff9b54" opacity="0.76"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="998" y="${338 + i * 36}" width="${[142, 110, 168, 88, 132, 154, 118][i]}" height="10" rx="5" fill="${i === 4 ? '#ff9b54' : '#7fa0b6'}" opacity="${i === 4 ? 0.9 : 0.58}"/>`).join('')}
    <rect x="998" y="590" width="176" height="28" rx="14" fill="#ff9b54" opacity="0.22"/>
    <text x="1014" y="608" class="mono" font-size="11" fill="#ffbe86">SAVE GAME</text>
  </g>

  <g transform="translate(650 496)" filter="url(#shSoft)">
    <path d="M0 0C84-62 196-62 280 0C270 62 242 108 206 150H74C38 108 10 62 0 0Z" fill="url(#wp-helmet)"/>
    <path d="M44 22C112-18 168-18 236 22L206 86H74Z" fill="#29344f"/>
    <path d="M98 98H182L168 210H112Z" fill="#1a2238"/>
    <rect x="104" y="128" width="72" height="20" rx="10" fill="#ff8f45" opacity="0.78"/>
    <path d="M140-34C154-72 174-84 196-84C184-58 182-36 188-10Z" fill="url(#wp-gold)"/>
    <path d="M64-18C104-54 176-54 216-18" fill="none" stroke="#ffcf8a" stroke-width="8" stroke-linecap="round" opacity="0.72"/>
  </g>
  <g transform="translate(766 520) rotate(36)" filter="url(#shSoft)">
    <rect x="-16" y="-230" width="32" height="330" rx="12" fill="url(#wp-gold)"/>
    <path d="M-22 100H22L12 218H-12Z" fill="#d99a4d"/>
    <path d="M-52-92H52" stroke="url(#wp-gold)" stroke-width="22" stroke-linecap="round"/>
    <path d="M-8-226V84" stroke="#fff0c4" stroke-width="4" stroke-linecap="round" opacity="0.52"/>
  </g>
  <g transform="translate(1144 184) rotate(9)" filter="url(#sh2)">
    <circle r="76" fill="#ff9c4a" opacity="0.18"/>
    <path d="M-54 0C-30-42 24-48 56-10C24-18-4-2-18 30Z" fill="#ff9c4a"/>
    <path d="M-8-2C4-18 20-22 34-16" fill="none" stroke="#ffe0a8" stroke-width="5" stroke-linecap="round"/>
  </g>

  <g>
    <rect x="96" y="68" width="276" height="42" rx="21" fill="#ff8f45" opacity="0.16" stroke="#ff9c4a" stroke-width="1.5"/>
    <circle cx="122" cy="89" r="6" fill="#ffb56d"/>
    <text x="142" y="95" class="mono" font-size="14" fill="#ffc58c">TERMINAL RPG · PYTHON</text>
    <text x="92" y="226" class="display" font-size="144" fill="#f8edd9">Warrior’s</text>
    <text x="92" y="356" class="display" font-size="144" fill="url(#wp-gold)">Path</text>
    <text x="96" y="842" class="sans" font-size="22" fill="#d9b799">Fight, level up, loot, save — one turn at a time.</text>
  </g>
  `,
})

scenes.jobtracker = () => ({
  title: 'Job Application Tracker',
  defs: `
  <linearGradient id="jt-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f7fafc"/><stop offset="0.5" stop-color="#dce8f2"/><stop offset="1" stop-color="#bfd3e5"/>
  </linearGradient>
  <linearGradient id="jt-blue" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#4f98ee"/><stop offset="1" stop-color="#1d5fc0"/>
  </linearGradient>
  <linearGradient id="jt-paper" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f0ece2"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#jt-bg)"/>
  <circle cx="1380" cy="330" r="260" fill="#2f76d6" opacity="0.16" filter="url(#blur40)"/>
  <circle cx="1420" cy="700" r="220" fill="#ffffff" opacity="0.35" filter="url(#blur40)"/>
  <g opacity="0.2" color="#3368a6"><rect x="0" y="0" width="330" height="900" fill="url(#dots)"/></g>
  <path d="M0 760C320 662 560 780 880 716S1320 654 1600 742V900H0Z" fill="#8cb3d8" opacity="0.22"/>

  <g transform="translate(140 150) scale(0.82)">

  <g transform="rotate(5 472 496)" filter="url(#sh)">
    <rect x="252" y="246" width="430" height="512" rx="20" fill="url(#jt-paper)"/>
    <circle cx="318" cy="334" r="42" fill="#d6e2ef"/>
    <circle cx="318" cy="322" r="16" fill="#7fa5cf"/><path d="M290 360C292 338 344 338 346 360Z" fill="#7fa5cf"/>
    <rect x="378" y="312" width="186" height="16" rx="8" fill="#263e61"/>
    <rect x="378" y="342" width="132" height="10" rx="5" fill="#9fb1c7"/>
    <rect x="288" y="410" width="340" height="2" fill="#d6dce5"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="288" y="${444 + i * 46}" width="${[250, 310, 220, 332, 192][i]}" height="10" rx="5" fill="#b6c2d1"/>`).join('')}
    <rect x="288" y="686" width="128" height="36" rx="18" fill="#1d5fc0"/>
    <rect x="320" y="699" width="64" height="10" rx="5" fill="#fff" opacity="0.88"/>
  </g>

  <g transform="translate(566 676) rotate(-8)" filter="url(#sh2)">
    <circle r="56" fill="#57b891"/>
    <path d="M-18 0L-4 14L24 -16" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  </g>

  <g transform="rotate(-5 1056 460)" filter="url(#shSoft)">
    <rect x="842" y="230" width="430" height="530" rx="30" fill="url(#jt-blue)"/>
    <rect x="862" y="284" width="390" height="470" rx="20" fill="url(#jt-paper)"/>
    <rect x="1012" y="230" width="144" height="74" rx="20" fill="#17396d"/>
    <rect x="1044" y="246" width="80" height="18" rx="9" fill="#8eb9f4" opacity="0.8"/>
    <text x="900" y="344" class="mono" font-size="13" fill="#3064a8">APPLICATIONS</text>
    <rect x="900" y="362" width="190" height="18" rx="9" fill="#1e3659"/>
    ${[0, 1, 2, 3, 4]
      .map((i) => {
        const colors = ['#57b891', '#ffbf4d', '#ff8b7b', '#6da6ef', '#a88bf2']
        return `<g transform="translate(900 ${412 + i * 62})"><rect width="314" height="46" rx="14" fill="#ffffff" stroke="#dce5ee" stroke-width="2"/><circle cx="26" cy="23" r="9" fill="${colors[i]}"/><rect x="48" y="13" width="${[142, 112, 156, 130, 168][i]}" height="9" rx="4.5" fill="#435b7c"/><rect x="48" y="29" width="${[90, 116, 78, 102, 84][i]}" height="7" rx="3.5" fill="#b3c1d2"/><rect x="250" y="13" width="48" height="20" rx="10" fill="${colors[i]}" opacity="0.22"/></g>`
      })
      .join('')}
    <g transform="translate(900 720)"><rect width="132" height="34" rx="17" fill="#57b891"/><text x="24" y="22" class="sans" font-size="14" font-weight="600" fill="#fff">Interview</text></g>
  </g>

  <g transform="translate(1250 724)" filter="url(#sh)">
    <circle r="86" fill="#f7f3ea"/>
    <circle r="62" fill="#5c3f2b"/>
    <circle r="48" fill="#8b5d3c"/>
    <path d="M-22 2C-4-18 16-14 28 2" fill="none" stroke="#d7b08b" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    <path d="M-72 10C-106 8-108-18-78-20" fill="none" stroke="#f7f3ea" stroke-width="14" stroke-linecap="round"/>
  </g>

  <g transform="translate(1430 190) rotate(9)" filter="url(#sh2)">
    <rect x="-84" y="-38" width="168" height="76" rx="38" fill="#ffffff" opacity="0.94"/>
    <circle cx="-48" cy="0" r="14" fill="#ff8b7b"/>
    <text x="-24" y="6" class="sans" font-size="17" font-weight="600" fill="#243a5b">Offer</text>
  </g>
  <g transform="translate(148 560) rotate(-7)" filter="url(#sh2)">
    <rect x="-78" y="-34" width="156" height="68" rx="34" fill="#fff" opacity="0.94"/>
    <circle cx="-44" cy="0" r="12" fill="#6da6ef"/>
    <text x="-22" y="6" class="sans" font-size="16" font-weight="600" fill="#243a5b">Saved</text>
  </g>

  <g>
    <rect x="96" y="66" width="286" height="42" rx="21" fill="#1d5fc0"/>
    <circle cx="122" cy="87" r="6" fill="#a9d2ff"/>
    <text x="142" y="93" class="mono" font-size="14" fill="#eef7ff">PYTHON · SQLITE · CLI</text>
    <text x="92" y="200" class="display" font-size="118" fill="#173155">Job Application</text>
    <text x="92" y="310" class="display" font-size="118" fill="#1d5fc0">Tracker</text>
    <text x="96" y="812" class="sans" font-size="22" fill="#3c5474">Every application, interview and follow-up in one place.</text>
  </g>
  `,
})

scenes.jinterest = () => ({
  title: 'Jinterest',
  defs: `
  <radialGradient id="ji-bg" cx="72%" cy="28%" r="95%">
    <stop offset="0" stop-color="#426453"/><stop offset="0.45" stop-color="#2c463a"/><stop offset="1" stop-color="#1d3128"/>
  </radialGradient>
  <linearGradient id="ji-card1" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffb06e"/><stop offset="1" stop-color="#ee6c4d"/>
  </linearGradient>
  <linearGradient id="ji-card2" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#b7a4ff"/><stop offset="1" stop-color="#7864dc"/>
  </linearGradient>
  <linearGradient id="ji-card3" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffe28a"/><stop offset="1" stop-color="#f1b844"/>
  </linearGradient>
  <linearGradient id="ji-card4" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#8ed9c4"/><stop offset="1" stop-color="#3f9c88"/>
  </linearGradient>
  <linearGradient id="ji-cream" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#eadbc2"/>
  </linearGradient>
  `,
  body: `
  <rect width="1600" height="900" fill="url(#ji-bg)"/>
  <rect width="1600" height="900" fill="url(#grid64)" opacity="0.38"/>
  <circle cx="1220" cy="300" r="330" fill="#8ed9c4" opacity="0.14" filter="url(#blur40)"/>
  <circle cx="380" cy="760" r="250" fill="#ee6c4d" opacity="0.12" filter="url(#blur40)"/>
  <g opacity="0.26" color="#d9eadf"><rect x="1170" y="620" width="360" height="220" fill="url(#dots)"/></g>
  <path d="M0 810C300 738 480 842 760 788S1300 702 1600 790V900H0Z" fill="#16271f" opacity="0.55"/>

  <g transform="rotate(-9 390 370)" filter="url(#shSoft)">
    <rect x="210" y="226" width="330" height="296" rx="20" fill="#fff8eb"/>
    <rect x="228" y="244" width="294" height="196" rx="12" fill="url(#ji-card1)"/>
    <circle cx="352" cy="316" r="42" fill="#fff0bd" opacity="0.9"/>
    <path d="M228 440C280 358 340 350 398 394C450 354 486 368 522 410V440Z" fill="#8c3d3f" opacity="0.68"/>
    <path d="M228 422C290 388 350 394 402 424C452 400 492 408 522 426V440H228Z" fill="#492f5f" opacity="0.68"/>
    <rect x="244" y="462" width="144" height="12" rx="6" fill="#46372f"/>
    <rect x="244" y="486" width="92" height="9" rx="4.5" fill="#b8a288"/>
  </g>

  <g transform="rotate(7 730 448)" filter="url(#shSoft)">
    <rect x="568" y="308" width="334" height="296" rx="20" fill="#fff8eb"/>
    <rect x="586" y="326" width="298" height="196" rx="12" fill="url(#ji-card2)"/>
    <circle cx="742" cy="390" r="48" fill="#ffe9b0" opacity="0.92"/>
    <path d="M586 488C646 416 710 418 766 462C810 434 854 442 884 468V522H586Z" fill="#403b8f" opacity="0.65"/>
    <rect x="602" y="544" width="160" height="12" rx="6" fill="#46372f"/>
    <rect x="602" y="568" width="104" height="9" rx="4.5" fill="#b8a288"/>
  </g>

  <g transform="rotate(11 1200 342)" filter="url(#shSoft)">
    <rect x="1048" y="214" width="300" height="260" rx="20" fill="#fff8eb"/>
    <rect x="1066" y="232" width="264" height="162" rx="12" fill="url(#ji-card3)"/>
    <circle cx="1196" cy="288" r="34" fill="#fff3c8" opacity="0.9"/>
    <path d="M1066 360L1138 310L1190 344L1244 298L1330 358V394H1066Z" fill="#c98a32" opacity="0.6"/>
    <rect x="1082" y="418" width="132" height="11" rx="5.5" fill="#46372f"/>
    <rect x="1082" y="440" width="94" height="8" rx="4" fill="#b8a288"/>
  </g>

  <g transform="rotate(-14 1252 646)" filter="url(#shSoft)">
    <rect x="1098" y="544" width="308" height="214" rx="20" fill="#fff8eb"/>
    <rect x="1116" y="562" width="272" height="128" rx="12" fill="url(#ji-card4)"/>
    <circle cx="1280" cy="612" r="28" fill="#fff0bd" opacity="0.86"/>
    <path d="M1116 662C1176 622 1230 632 1274 664C1314 638 1360 646 1388 662V690H1116Z" fill="#235b54" opacity="0.62"/>
    <rect x="1132" y="708" width="136" height="11" rx="5.5" fill="#46372f"/>
  </g>

  <g transform="rotate(4 804 654)" filter="url(#sh)">
    <rect x="692" y="566" width="226" height="176" rx="18" fill="url(#ji-cream)" stroke="#fff" stroke-width="2"/>
    <rect x="712" y="586" width="186" height="102" rx="12" fill="#f0b24c"/>
    <circle cx="780" cy="624" r="22" fill="#fff6d9"/>
    <path d="M712 664L758 634L798 656L836 630L898 668V688H712Z" fill="#b85b3e" opacity="0.68"/>
    <rect x="714" y="708" width="112" height="10" rx="5" fill="#46372f"/>
  </g>

  <g transform="translate(880 646) rotate(-6)" filter="url(#shSoft)">
    <path d="M0 0C46 22 104 24 142 2L152 20C110 46 48 48 8 30Z" fill="#fff8eb"/>
    <path d="M78 40L70 138C68 166 88 180 110 170C126 162 130 146 124 124L102 40Z" fill="#fff8eb"/>
    <path d="M24 38L108 20" stroke="#d7c4a6" stroke-width="3" stroke-linecap="round"/>
    <path d="M60 74L94 66" stroke="#d7c4a6" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g transform="translate(1470 166) rotate(12)" filter="url(#sh2)">
    <rect width="90" height="90" rx="24" fill="#ee6c4d"/>
    <path d="M26 46C26 30 40 18 58 18M64 44C64 60 50 72 32 72" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  </g>

  <g>
    <rect x="96" y="66" width="330" height="42" rx="21" fill="#fff8eb" opacity="0.12" stroke="#e8dcc8" stroke-width="1.5"/>
    <circle cx="122" cy="87" r="6" fill="#ffb36b"/>
    <text x="142" y="93" class="mono" font-size="14" fill="#e8dcc8">MOOD BOARDS · LOCAL-FIRST</text>
    <text x="92" y="820" class="display" font-size="166" fill="#fff8eb">Jinterest</text>
    <text x="101" y="858" class="sans" font-size="21" fill="#bfd2c6">Arrange the images that feel like you.</text>
  </g>
  `,
})

const only = process.argv.slice(2)
const browser = await launchBrowser()
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })
for (const [slug, make] of Object.entries(scenes)) {
  if (only.length && !only.includes(slug)) continue
  const { title, defs, body } = make()
  const html = frame(slug, title, defs, body)
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const png = await page.screenshot({ type: 'png' })
  const out = resolve(root, 'public/projects', `${S[slug]}.webp`)
  await sharp(png).webp({ quality: 88, effort: 5, smartSubsample: true }).toFile(out)
  console.log(`public/projects/${S[slug]}.webp`)
}
await browser.close()
