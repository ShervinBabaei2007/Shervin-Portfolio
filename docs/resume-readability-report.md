# Resume Readability Optimization Report

Date: 2026-12-25
Previous versions are preserved in `docs/resume-previous/` (PDFs, DOCX copies, source snapshots, and page renders).
Current public PDFs are in `public/`; matching editable copies are in `docs/resume-deliverables/`.

## Measured comparison

| Version                       | Previous words | Revised words | Change | Previous lines | Revised lines | Previous bottom gap | Revised bottom gap |
| ----------------------------- | -------------: | ------------: | -----: | -------------: | ------------: | ------------------: | -----------------: |
| Full-Stack Software Developer |            478 |           402 | -15.9% |             54 |            42 |             40.5 pt |            55.6 pt |
| Backend Software Developer    |            473 |           398 | -15.9% |             53 |            42 |             54.0 pt |            56.4 pt |
| Frontend Software Developer   |            453 |           401 | -11.5% |             53 |            42 |             51.8 pt |            54.1 pt |

- Word counts use `pdftotext <pdf> - | wc -w`; all three revised resumes are inside the 380–420 word target.
- Lines are non-empty lines from `pdftotext -layout`.
- Bottom gap is `792 pt - lowest text y` from `pdftotext -bbox`.
- All three revised PDFs are one US Letter page, contain selectable text, embedded fonts, and 15 preserved hyperlinks.

## Spacing and typography

| Property                       | Previous              | Revised               |
| ------------------------------ | --------------------- | --------------------- |
| Spacing before major sections  | 2 pt                  | 9 pt                  |
| Spacing after section headings | 2 pt                  | 8 pt                  |
| Spacing between projects       | 2 pt                  | 6 pt                  |
| Spacing between bullets        | 0 pt                  | 2 pt                  |
| Body type size                 | 10.5 pt               | 10 pt                 |
| Small/meta type size           | 10 pt                 | 9.5 pt                |
| Print line spacing             | 1.08                  | 1.25                  |
| Page top/bottom margin         | 0.30 in               | 0.40 in               |
| Page left/right margin         | 0.50 in               | 0.50 in               |
| Accent / ink colours           | `#086962` / `#15283b` | `#086962` / `#15283b` |

- Summaries remain three lines in all three versions.
- Project titles are 12 pt bold, roles are bold, dates are right-aligned, section headings are 11 pt teal uppercase with a rule, and bullets use 10 pt body text with teal dashes.
- Long wrapped bullets were condensed so each achievement stays on one line wherever possible without dropping verified results, and all three resumes keep about 0.75 in of clear space at the bottom of the page.
- Engineering and testing skills are combined into one "Engineering & Testing" row in each resume, reducing the skills section by one line.
- Skill rows were checked against the GitHub repositories and project stacks, and missing skills were added across the three versions: C++, HTML5, CSS3, shadcn/ui, Vite, Figma, VS Code Extension API, SQLAlchemy, Pydantic, Supabase, Redis, WebSockets, JWT/OAuth, REST APIs, pytest, Git, Docker, Vercel, and React Testing Library. Every skills row still fits on one line.
- The layout remains single-column, with no columns, graphics, icons, text boxes, or tables.

## ATS compatibility

- Standard section headings are unchanged: PROFESSIONAL SUMMARY, TECHNICAL SKILLS, EXPERIENCE, SELECTED PROJECTS, EDUCATION, OPEN SOURCE CONTRIBUTIONS.
- Text extraction validation passes in default, layout, and raw modes.
- All contact, project, case-study, marketplace, and open-source links are preserved.
- The validator now enforces the 380–420 word target in addition to one-page Letter size, embedded fonts, metadata, heading order, and extracted text.

## Readability, hierarchy, and content retained

- Trimmed repeated technologies and long stack repeats while keeping the main tools in each project stack, the requested engineering keywords, and all headline results.
- Condensed multi-line bullets to keep most achievements on one or two lines. Full-Stack now has 9 bullets (was 11), Backend 10 (was 11), and Frontend 10 (was 10, with shorter wording).
- Verified quantitative achievements retained:
  - Full-Stack and Backend Traceback: v1.2.0 on the VS Code Marketplace; 93.5% benchmark accuracy (174/186) with zero false positives.
  - Tu-Do: 35 of 75 merged pull requests; all seven client-reported issues (Backend/Frontend wording keeps seven; full set of issue details remains represented).
  - SkillMatch: 28 of 64 merged pull requests; atomic MongoDB operation verified with one of eight concurrent requests getting the final seat.
  - Network Growth: PostgreSQL composite foreign keys, row-level security, and pgTAP tests.
  - Education: 91% academic average and Hack the Break 2026 top 6 of 36 teams.
  - Open source: merged Crawlee PR #4163.
- Core technical evidence retained: FastAPI/Python/Node.js/React/TypeScript/PostgreSQL/MongoDB/SQLite/Supabase, SSRF redirect and DNS-rebinding protection, Docker/CI, automated tests, Playwright/axe-core, localization, Pydantic validation, background jobs, timeouts, fallbacks, and prompt-injection tests.
- Visual inspection was done on 110 dpi renders of the final PDFs. The revised pages have visibly larger line spacing and gaps between sections, headings, projects, and bullets, and all Open Source sections stay on page 1.
- DOCX files were updated to match the revised wording. They were not opened in Word or LibreOffice, so their pagination was not visually checked.
