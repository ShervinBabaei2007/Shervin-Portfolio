"""Records real app footage for the promo videos with Playwright and Chrome."""
from __future__ import annotations

import os
import re
import shutil
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

TRACEBACK_URL = os.environ.get("TRACEBACK_URL", "https://shervinbabaei2007.github.io/Traceback/#/demo")
SIGNALDESK_URL = "https://signaldesk-lemon.vercel.app/"
SIGNALDESK_STORY_URL = "https://signaldesk-lemon.vercel.app/story/1890"

VIEW = {"width": 1280, "height": 720}
TRACEBACK_VIEW = {"width": 1600, "height": 900}

CURSOR_JS = """
(() => {
  const mount = () => {
    if (document.getElementById('__promo_cursor')) return;
    const style = document.createElement('style');
    style.textContent = `
      #__promo_cursor { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 2147483647;
        pointer-events: none; transition: transform 0.14s cubic-bezier(0.2, 0.8, 0.2, 1); }
      #__promo_cursor_dot { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px;
        border-radius: 50%; background: rgba(255, 255, 255, 0.95); border: 2px solid rgba(15, 23, 42, 0.85);
        box-shadow: 0 1px 8px rgba(0, 0, 0, 0.45); transition: transform 0.12s ease-out, background 0.12s; }
      #__promo_cursor.click #__promo_cursor_dot { transform: scale(0.65); background: #f26b4f; }
    `;
    document.head.appendChild(style);
    const cursor = document.createElement('div');
    cursor.id = '__promo_cursor';
    cursor.innerHTML = '<div id="__promo_cursor_dot"></div>';
    document.body.appendChild(cursor);
    window.addEventListener('mousemove', (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }, true);
    window.addEventListener('mousedown', () => cursor.classList.add('click'), true);
    window.addEventListener('mouseup', () => cursor.classList.remove('click'), true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
"""


def chrome_path() -> str | None:
    import os

    for candidate in [os.environ.get("CHROME_PATH"), shutil.which("google-chrome"), shutil.which("chromium"), shutil.which("chromium-browser")]:
        if candidate and Path(candidate).exists():
            return candidate
    return None


def _open(pw, tmpdir: Path, view: dict = VIEW):
    chrome = chrome_path()
    browser = pw.chromium.launch(executable_path=chrome, headless=True) if chrome else pw.chromium.launch(headless=True)
    context = browser.new_context(
        viewport=view,
        record_video_dir=str(tmpdir),
        record_video_size=view,
        device_scale_factor=1,
        locale="en-US",
    )
    context.add_init_script(CURSOR_JS)
    page = context.new_page()
    page.set_default_timeout(15_000)
    return browser, context, page


def _move_to(page, locator, steps: int = 18) -> bool:
    locator.scroll_into_view_if_needed()
    box = locator.bounding_box()
    if not box:
        return False
    page.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2, steps=steps)
    page.wait_for_timeout(200)
    return True


def _click(page, locator):
    _move_to(page, locator)
    locator.click()


def _scroll(page, dy: float, steps: int = 12, pause_ms: int = 90):
    step = dy / steps
    for _ in range(steps):
        page.mouse.wheel(0, step)
        page.wait_for_timeout(pause_ms)


def _scroll_to(page, text, offset: float = -90, steps: int = 14, pause_ms: int = 70):
    """Scrolls with the mouse wheel until the text sits offset pixels below the top."""
    loc = page.get_by_text(text, exact=False).first
    loc.wait_for(state="visible", timeout=15_000)
    y = loc.evaluate("el => el.getBoundingClientRect().top + window.scrollY")
    current = page.evaluate("window.scrollY")
    target = max(0.0, y + offset)
    if abs(target - current) > 8:
        _scroll(page, target - current, steps=steps, pause_ms=pause_ms)


def _wait_text(page, pattern, timeout: int = 45_000):
    import re as _re

    rx = pattern if isinstance(pattern, _re.Pattern) else _re.compile(str(pattern), _re.I)
    loc = page.get_by_text(rx, exact=False).first
    loc.wait_for(state="visible", timeout=timeout)
    return loc


def _wait_no_skeletons(page, timeout: int = 45_000):
    page.wait_for_function(
        "() => document.querySelectorAll('.animate-pulse, [data-slot=skeleton], [class*=skeleton]').length === 0",
        timeout=timeout,
    )


def _hold_to_end(page, started: float, minimum: float, tail_ms: int = 5000):
    elapsed = time.time() - started
    remaining = max(0.0, minimum - elapsed) + tail_ms / 1000
    page.wait_for_timeout(int(remaining * 1000))


def _warm_signaldesk():
    """Loads the demo once before recording, so a cold server does not fill the clip with skeletons."""
    with sync_playwright() as pw:
        chrome = chrome_path()
        browser = pw.chromium.launch(executable_path=chrome, headless=True) if chrome else pw.chromium.launch(headless=True)
        context = browser.new_context(viewport=VIEW, locale="en-US")
        page = context.new_page()
        page.set_default_timeout(20_000)
        page.goto(SIGNALDESK_URL, wait_until="domcontentloaded", timeout=60_000)
        browse = page.get_by_text("Browse read-only", exact=False).first
        browse.wait_for(state="visible", timeout=30_000)
        browse.click()
        _wait_text(page, "API healthy", timeout=90_000)
        _wait_text(page, re.compile(r"\d[\d,]* stories · \d[\d,]* articles"), timeout=90_000)
        page.goto(SIGNALDESK_STORY_URL, wait_until="domcontentloaded", timeout=60_000)
        _wait_text(page, "Story brief", timeout=60_000)
        page.get_by_text("Claim by claim", exact=False).first.wait_for(state="visible", timeout=60_000)
        context.close()
        browser.close()


ANNOTATE_JS = """
(token) => {
  const labels = [...document.querySelectorAll('span, div')];
  const findBlock = (name) => {
    const label = labels.find((el) => el.textContent.trim() === name);
    let block = label;
    while (block && !block.querySelector('pre, .shiki-wrapper')) block = block.parentElement;
    return block;
  };
  for (const name of ['Before — broken', 'After — fixed']) {
    const b = findBlock(name);
    if (!b) continue;
    for (const pre of b.querySelectorAll('pre')) {
      pre.style.fontSize = '12px';
      pre.style.lineHeight = '1.55';
    }
  }
  const block = findBlock('After — fixed');
  if (!block) return null;
  let target = null;
  for (const line of block.querySelectorAll('.line, pre code > span')) {
    if (line.textContent.includes(token)) { target = line; break; }
  }
  if (!target) return null;
  target.style.background = 'rgba(28, 154, 90, 0.22)';
  target.style.outline = '2px solid #1c9a5a';
  target.style.outlineOffset = '2px';
  target.style.borderRadius = '4px';
  const rect = target.getBoundingClientRect();
  // Put the badge and arrow in the margin beside the card, so they never cover a code line.
  const card = block.getBoundingClientRect();
  const gutter = Math.min(card.right + 12, innerWidth - 92);
  const wrap = document.createElement('div');
  wrap.id = '__promo_fix_arrow';
  wrap.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483646;';
  const badge = document.createElement('div');
  badge.textContent = 'THE FIX';
  badge.style.cssText = `position:fixed;left:${gutter}px;top:${rect.top - 36}px;
    background:#e8673f;color:#fffaec;font:700 13px Inter, system-ui, sans-serif;letter-spacing:.04em;
    padding:6px 10px;border-radius:8px;box-shadow:0 4px 14px rgba(26,35,80,.28);`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '40');
  svg.setAttribute('height', '28');
  svg.style.cssText = `position:fixed;left:${gutter}px;top:${rect.top + rect.height / 2 - 14}px;`;
  svg.innerHTML = '<path d="M38 14 L7 14" stroke="#e8673f" stroke-width="4" stroke-linecap="round"/><path d="M15 5 L4 14 L15 23" fill="none" stroke="#e8673f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  wrap.append(badge, svg);
  document.body.appendChild(wrap);
  return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
}
"""


def _mark_fix(page, token: str):
    page.evaluate(ANNOTATE_JS, token)


def _show_compare(page, token: str):
    show_fix = page.get_by_role("button", name="Show before / after code").first
    _scroll_to(page, "3. Compare with the fix", offset=-60, steps=8, pause_ms=45)
    page.wait_for_timeout(250)
    _click(page, show_fix)
    page.wait_for_timeout(800)
    _scroll_to(page, "Before — broken", offset=-150, steps=10, pause_ms=40)
    page.wait_for_timeout(300)
    rect = _mark_fix(page, token)
    page.wait_for_timeout(200)
    if rect:
        for step in range(1, 15):
            page.mouse.move(rect["left"] + 120 * step / 14, rect["top"] + 10 * step / 14)
            page.wait_for_timeout(35)
    page.wait_for_timeout(8200)


def traceback_python(page):
    page.goto(TRACEBACK_URL, wait_until="domcontentloaded", timeout=60_000)
    example = page.get_by_role("button", name=re.compile("KeyError from a wrong CSV column name", re.I)).first
    example.wait_for(state="attached", timeout=30_000)
    _wait_text(page, "The error log")
    page.wait_for_timeout(500)
    _scroll_to(page, "KeyError from a wrong CSV column name", offset=-360, steps=14, pause_ms=45)
    page.wait_for_timeout(200)
    _move_to(page, example, steps=14)
    page.wait_for_timeout(350)
    _click(page, example)
    _wait_text(page, "KeyError")
    page.wait_for_timeout(700)
    # What Traceback sees: KeyError, category validation, severity, fingerprint.
    _scroll_to(page, "What Traceback sees", offset=-120, steps=10, pause_ms=45)
    page.mouse.move(760, 440, steps=12)
    page.wait_for_timeout(2600)
    # Plain-English explanation: what happened, where, and how to fix it.
    _scroll_to(page, "What happened?", offset=-170, steps=12, pause_ms=45)
    page.mouse.move(820, 460, steps=12)
    page.wait_for_timeout(1200)
    _scroll(page, 380, steps=8, pause_ms=55)
    page.mouse.move(820, 460, steps=10)
    page.wait_for_timeout(1200)
    # Practice: reveal the explanation, then show before/after code with the fix marked.
    _scroll_to(page, "Practice: debug this error yourself", offset=-110, steps=12, pause_ms=45)
    page.wait_for_timeout(200)
    reveal = page.get_by_role("button", name=re.compile("Reveal the explanation", re.I)).first
    _click(page, reveal)
    page.wait_for_timeout(600)
    _show_compare(page, 'float(row["amount"])')


def traceback_js(page):
    page.goto(TRACEBACK_URL, wait_until="domcontentloaded", timeout=60_000)
    example = page.get_by_role("button", name=re.compile("TypeError when an API field is missing", re.I)).first
    example.wait_for(state="attached", timeout=30_000)
    _wait_text(page, "The error log")
    page.wait_for_timeout(500)
    _scroll_to(page, "TypeError when an API field is missing", offset=-340, steps=16, pause_ms=45)
    page.wait_for_timeout(200)
    _move_to(page, example, steps=14)
    page.wait_for_timeout(350)
    _click(page, example)
    _wait_text(page, "dashboard.js")
    page.wait_for_timeout(700)
    # What Traceback sees: TypeError, category type, severity, fingerprint.
    _scroll_to(page, "What Traceback sees", offset=-120, steps=10, pause_ms=45)
    page.mouse.move(760, 440, steps=12)
    page.wait_for_timeout(2500)
    # Explanation: where the undefined value came from.
    _scroll_to(page, "What happened?", offset=-170, steps=12, pause_ms=45)
    page.mouse.move(820, 460, steps=12)
    page.wait_for_timeout(1200)
    _scroll(page, 380, steps=8, pause_ms=55)
    page.mouse.move(820, 460, steps=10)
    page.wait_for_timeout(1200)
    # Practice: reveal the explanation, then show before/after code with the fix marked.
    _scroll_to(page, "Practice: debug this error yourself", offset=-110, steps=12, pause_ms=45)
    page.wait_for_timeout(200)
    reveal = page.get_by_role("button", name=re.compile("Reveal the explanation", re.I)).first
    _click(page, reveal)
    page.wait_for_timeout(600)
    _show_compare(page, "report?.weekly ?? []")


def signaldesk_dashboard(page):
    page.goto(SIGNALDESK_URL, wait_until="domcontentloaded", timeout=60_000)
    browse = page.get_by_text("Browse read-only", exact=False).first
    browse.wait_for(state="visible", timeout=30_000)
    page.wait_for_timeout(350)
    _move_to(page, browse, steps=14)
    page.wait_for_timeout(250)
    _click(page, browse)
    # Wait for the dashboard data, not only for the shell.
    _wait_text(page, "API healthy", timeout=45_000)
    _wait_text(page, re.compile(r"\d[\d,]* stories · \d[\d,]* articles"), timeout=45_000)
    _wait_no_skeletons(page)
    page.wait_for_timeout(300)
    page.mouse.move(420, 250, steps=12)
    page.wait_for_timeout(1100)
    # Daily Brief and Signal Feed.
    _scroll_to(page, "Daily Brief", offset=-120, steps=10, pause_ms=50)
    page.mouse.move(700, 420, steps=12)
    page.wait_for_timeout(1300)
    _scroll_to(page, "Signal Feed", offset=-100, steps=10, pause_ms=50)
    page.mouse.move(720, 430, steps=12)
    page.wait_for_timeout(1400)
    _scroll(page, 240, steps=6, pause_ms=55)
    page.mouse.move(760, 400, steps=12)
    page.wait_for_timeout(1300)


def signaldesk_story(page):
    page.goto(SIGNALDESK_STORY_URL, wait_until="domcontentloaded", timeout=60_000)
    _wait_text(page, "Story brief", timeout=45_000)
    page.get_by_text("Claim by claim", exact=False).first.wait_for(state="visible", timeout=45_000)
    _wait_text(page, re.compile(r"\d+ reports? · \d+ outlets?"), timeout=45_000)
    _wait_no_skeletons(page)
    page.wait_for_timeout(300)
    skip = page.get_by_role("button", name="Skip")
    if skip.count():
        try:
            _click(page, skip.first)
            page.wait_for_timeout(300)
        except Exception:
            pass
    page.mouse.move(820, 360, steps=12)
    page.wait_for_timeout(1200)
    # Claim by claim: disputed, agreed and single-outlet claims.
    _scroll_to(page, "Claim by claim", offset=-90, steps=10, pause_ms=50)
    page.mouse.move(720, 430, steps=12)
    page.wait_for_timeout(1800)
    _scroll(page, 320, steps=8, pause_ms=50)
    page.mouse.move(760, 400, steps=12)
    page.wait_for_timeout(1500)
    _scroll_to(page, "How the outlets compare", offset=-110, steps=10, pause_ms=50)
    page.mouse.move(740, 420, steps=12)
    page.wait_for_timeout(1500)


RECORDERS = {
    "traceback-python": (traceback_python, 23.0, TRACEBACK_VIEW),
    "traceback-js": (traceback_js, 23.0, TRACEBACK_VIEW),
    "signaldesk-dashboard": (signaldesk_dashboard, 10.0, VIEW),
    "signaldesk-story": (signaldesk_story, 9.0, VIEW),
}


def record_clip(name: str, out: Path, attempts: int = 2) -> Path:
    """Records one clip to out (.webm). Minimum is the action time before the tail hold."""
    fn, minimum, view = RECORDERS[name]
    if name.startswith("signaldesk-"):
        try:
            _warm_signaldesk()
            print(f"  warmed signaldesk before {name}", flush=True)
        except Exception as exc:
            print(f"  warmup failed for {name} (continuing): {exc}", flush=True)
    last_error: Exception | None = None
    for attempt in range(1, attempts + 1):
        tmpdir = out.parent / f".tmp-{name}"
        shutil.rmtree(tmpdir, ignore_errors=True)
        tmpdir.mkdir(parents=True, exist_ok=True)
        try:
            with sync_playwright() as pw:
                browser, context, page = _open(pw, tmpdir, view)
                video = page.video
                started = time.time()
                error: Exception | None = None
                try:
                    fn(page)
                    _hold_to_end(page, started, minimum, tail_ms=5000)
                    page.close()
                except Exception as exc:
                    error = exc
                finally:
                    context.close()
                    if error is None:
                        video.save_as(str(out))
                    browser.close()
                if error is None:
                    shutil.rmtree(tmpdir, ignore_errors=True)
                    return out
                last_error = error
                print(f"  recording {name} failed on attempt {attempt}: {error}", flush=True)
        finally:
            shutil.rmtree(tmpdir, ignore_errors=True)
    raise RuntimeError(f"Could not record {name}: {last_error}")
