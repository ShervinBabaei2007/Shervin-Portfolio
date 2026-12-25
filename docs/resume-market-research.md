# Resume Market Research — Canadian Early-Career Software Roles

**Research date:** 25 December 2026  
**Markets:** Canada (roles in Vancouver, Toronto, Montreal, Ottawa, Calgary, Edmonton, Halifax, Saskatoon, remote and other Canadian locations)  
**Purpose:** Ground the resume keyword-to-evidence decisions for three role-specific resumes aimed at new-grad/junior roles graduating May 2027.

## Method and sources

- Primary source: Workopolis role searches through a headless browser. Search queries included role-family terms such as `junior full stack developer`, `entry level full stack developer`, `full stack developer react node`, `new grad full stack developer`, `junior backend developer`, `entry level backend developer`, `backend developer python postgresql`, `backend developer node.js`, `junior frontend developer`, `entry level frontend developer`, `junior react developer`, `frontend developer accessibility`, `new grad software developer`, `junior software developer`, `software developer intern`, and `entry level software engineer`.
- The first 25 result cards per query were captured; duplicate URLs were removed within each category. Detail pages were opened for a selected, relevance-filtered set of cards, and their job descriptions and skill tags were saved as the working evidence set. Full fields, URLs, and the queries that surfaced each posting are in `docs/resume-job-postings.csv`.
- Attempted supplements/limits: Indeed returned HTTP 403; LinkedIn returned HTTP 429 on the search page (and HTTP 999 for the profile URL later); Workopolis needed a real browser session because plain HTTP was blocked by Cloudflare. Job Bank search/list pages worked and returned December 2026 postings, but many individual detail requests closed the connection or timed out; Job Bank was therefore used only as corroboration, not as the counted sample. Exact posted dates were not present on Workopolis detail pages; where Workopolis showed a relative-age tag (e.g. `2d`, `6d`, `14d`) it is recorded in the CSV, otherwise the posting is recorded as observed live on 25 Dec 2026 with no age shown.
- Seniority filter: titles explicitly senior, lead, principal, staff, manager, architect, director, DevOps/SRE-only, mobile-only, QA-only, or unrelated were excluded before detail capture. For the Full-Stack, Backend, and Frontend role-family samples, this still leaves a mix of explicitly junior/entry-level and unleveled or intermediate developer titles. The separate **New-grad / intern** sample consists of postings whose titles explicitly indicate intern, co-op, new grad, junior, entry-level, apprentice, or student. Do not assume every unleveled Full-Stack/Backend/Frontend posting accepts a 2027 new grad.

### Sample summary

| Category          |         Records | Notes                                                                                               |
| ----------------- | --------------: | --------------------------------------------------------------------------------------------------- |
| Full-Stack        |              28 | Role-family sample; 2 titles explicitly say Junior; excludes senior/lead titles                     |
| Backend           |              26 | Role-family sample; 3 titles explicitly say Junior; some intermediate/unleveled titles remain       |
| Frontend          |              22 | Role-family sample; 1 title explicitly says Junior; some intermediate/unleveled titles remain       |
| New-grad / intern |              30 | Explicit early-career titles: Internship, co-op, new grad, junior, entry-level, apprentice, student |
| **Total**         | **106** records | **102 unique URLs** across the four samples                                                         |

## Keyword mention frequency

These are **presence rates** across the captured full description plus Workopolis skill tags, not strict "required qualification" rates. A term can appear in company context, benefits copy, a list of nice-to-haves, or a skill tag. Still, the pattern is directionally useful: React, JavaScript/TypeScript, Python, testing, SQL, Git, CI/CD, REST, and Docker appear repeatedly; Java/.NET/Spring and PHP/Angular/Vue appear in subsets. AI/LLM mentions are especially context-heavy in the Full-Stack and New-grad samples.

| Keyword / phrase  | Full-Stack (n=28) | Backend (n=26) | Frontend (n=22) | New-grad / intern (n=30) |
| ----------------- | ----------------: | -------------: | --------------: | -----------------------: |
| AI/LLM            |               86% |            69% |             73% |                      77% |
| Automated testing |               68% |            65% |             73% |                      57% |
| JavaScript        |               71% |            65% |             82% |                      33% |
| React             |               89% |            35% |             77% |                      30% |
| TypeScript        |               64% |            54% |             68% |                      27% |
| Python            |               61% |            65% |             14% |                      47% |
| REST APIs         |               61% |            54% |             50% |                      20% |
| Git               |               50% |            42% |             55% |                      23% |
| CI/CD             |               57% |            54% |             32% |                      17% |
| SQL               |               50% |            65% |             14% |                      30% |
| AWS               |               61% |            38% |             14% |                      37% |
| Security          |               46% |            38% |             32% |                      27% |
| HTML/CSS          |               46% |            12% |             73% |                      10% |
| Agile/Scrum       |               43% |            35% |             45% |                      13% |
| Node.js           |               71% |            15% |             27% |                      10% |
| Java              |               32% |            31% |             18% |                      30% |
| Docker            |               43% |            23% |             23% |                      20% |
| Azure             |               39% |            38% |             18% |                      10% |
| Accessibility     |               21% |             8% |             59% |                      13% |
| PostgreSQL        |               36% |            46% |              5% |                       7% |
| C#/.NET           |               29% |            23% |              9% |                      23% |
| Vue               |               32% |            15% |             27% |                       3% |
| Angular           |               18% |             8% |             27% |                      13% |
| PHP               |               11% |            12% |             36% |                       7% |
| Microservices     |               36% |            19% |              0% |                       3% |
| Next.js           |               21% |             4% |             23% |                       3% |
| Kubernetes        |               18% |            12% |              5% |                       7% |
| MongoDB           |               21% |            12% |              5% |                       0% |
| GraphQL           |                7% |             4% |             23% |                       0% |
| Tailwind          |               14% |             0% |             18% |                       0% |
| Figma             |                0% |             4% |             27% |                       0% |
| Spring            |                7% |            15% |              0% |                       7% |
| Express           |               21% |             0% |              0% |                       7% |
| Redis             |                7% |             4% |              5% |                       7% |
| FastAPI           |                7% |             8% |              0% |                       0% |

### What the samples suggest

- **Full-Stack:** React (89%), JavaScript/Node.js (71% each), automated testing (68%), TypeScript (64%), Python (61%), REST APIs (61%), CI/CD (57%), Git and SQL (50% each), then AWS/Azure, security, Docker, PostgreSQL, and Java/Vue/C#/.NET in smaller pockets. The resume covers the core TypeScript/React/Node/Python/SQL/testing stack; cloud-provider breadth (AWS/Azure/Kubernetes) and Java/C#/Vue are not claimed.
- **Backend:** Python and SQL tie at 65%, automated testing 65%, JavaScript 65%, CI/CD and REST 54%, TypeScript 54%, PostgreSQL 46%, Git 42%; AWS/Azure/security 38% each; Java 31%, C#/.NET 23%, Docker 23%, Spring 15%. The backend resume leads with Python/FastAPI/SQLAlchemy/SQL/PostgreSQL and Node/Express plus database security and testing; Java/Spring and .NET remain honest gaps.
- **Frontend:** JavaScript 82%, React 77%, testing 73%, HTML/CSS 73%, TypeScript 68%, accessibility 59%, Git 55%, REST 50%, Agile/Scrum 45%; PHP 36% (the sample includes PHP/WordPress web-developer results), Angular/Vue/Figma 27% each. The frontend resume covers React/Next/TypeScript/Tailwind/shadcn/accessibility/testing and lists Figma; PHP/WordPress and Angular/Vue are not claimed.
- **New-grad / intern:** broader CS-fundamentals and generalist screening; Python 47%, AWS 37%, JavaScript 33%, Java 30%, React 30%, SQL 30%, security 27%, TypeScript 27%, Git 23%, Docker 20%, REST 20%; plus C#/.NET 23%. The portfolio projects give concrete evidence in Python, TypeScript/React, SQL, testing, Git, Docker, and security, which is stronger than a keyword-only student resume; cloud-specific depth is the main gap.

## Posting tables

The tables below show the postings captured; the CSV adds exact URLs, source, and search queries. "Age tag" is the relative age shown on the Workopolis result card on 25 Dec 2026; "not shown" means no relative age was displayed in the captured card.

### Full-Stack sample (28 postings)

|   # | Title                                                                         | Company                                                               | Location                    | Age tag   |
| --: | ----------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------- | --------- |
|   1 | Junior Full Stack AI Engineer                                                 | Orion Digital                                                         | Remote                      | not shown |
|   2 | Junior Full Stack Developer                                                   | CGI                                                                   | Ottawa, ON                  | not shown |
|   3 | Développeur Full-Stack (Laravel / Vue) / Full-Stack Developer (Laravel / Vue) | Confidential                                                          | Montréal, QC                | not shown |
|   4 | Forward Deployed Full-Stack Engineer: Next.js + AWS AgentCore                 | Dedicatted                                                            | Remote                      | 6d        |
|   5 | Front End and Full Stack Developer (Remote - Ontario, Canada ONLY)            | Ample Insight Inc.                                                    | Toronto, ON                 | not shown |
|   6 | Full Stack AI Engineer / Applied AI Engineer                                  | Xsolla                                                                | Montréal, QC                | not shown |
|   7 | Full Stack Developer                                                          | International Union of Operating Engineers Local 793 (IUOE Local 793) | Oakville, ON                | not shown |
|   8 | Full Stack Developer                                                          | Clear Prism                                                           | Oakville, ON                | 14d       |
|   9 | Full Stack Developer                                                          | TechIsland                                                            | Remote                      | not shown |
|  10 | Full Stack Developer                                                          | First West Credit Union                                               | Langley, BC                 | not shown |
|  11 | Full Stack Developer                                                          | TMX Group Limited                                                     | Toronto, ON                 | not shown |
|  12 | Full Stack Developer                                                          | Beehivr Technology                                                    | Repentigny, QC              | not shown |
|  13 | Full Stack Developer (On-Site)                                                | Barber-OS Technologies Inc.                                           | Calgary, AB                 | not shown |
|  14 | Full Stack Developer (Python/React)                                           | CGI                                                                   | Montréal, QC                | not shown |
|  15 | Full Stack Developer (React + Any Backend)                                    | Recutify Inc.                                                         | Calgary, AB                 | not shown |
|  16 | Full Stack Developer (React / Node / Python – Pega Integration)               | Capgemini                                                             | Toronto, ON                 | not shown |
|  17 | Full Stack Developer (Vancouver)                                              | Tryuu                                                                 | Vancouver, BC               | 7d        |
|  18 | Full Stack Developer (remote, open roster contract opportunity)               | Crowdlinker                                                           | Toronto, ON                 | not shown |
|  19 | Full Stack Developer, Investly                                                | Fidelity Investments                                                  | Toronto, ON                 | not shown |
|  20 | Full Stack JavaScript Developer                                               | Viv Technologies Inc.                                                 | Toronto, ON                 | not shown |
|  21 | Full-Stack Developer                                                          | Triorise IT Solutions                                                 | Toronto, ON                 | 8d        |
|  22 | Full-Stack Engineer                                                           | Onfleet                                                               | Remote                      | not shown |
|  23 | Full-Stack Software Engineer                                                  | Electronic Arts                                                       | Vancouver, BC               | not shown |
|  24 | Intermediate Full Stack Developer                                             | Motion Metrics International Corp.                                    | Vancouver, BC               | not shown |
|  25 | JavaScript Full Stack Developer                                               | Rebel                                                                 | Ottawa, ON                  | not shown |
|  26 | Programmeur TI - Développeur full stack & BI                                  | Motion Composites                                                     | Saint-Roch-de-l'Achigan, QC | not shown |
|  27 | Programmeur(euse) fullstack                                                   | Laserax Inc                                                           | Quebec City, QC             | not shown |
|  28 | Software Developer (.NET/React)                                               | Survalent                                                             | Mississauga, ON             | 2d        |

### Backend sample (26 postings)

|   # | Title                                                  | Company                         | Location                  | Age tag   |
| --: | ------------------------------------------------------ | ------------------------------- | ------------------------- | --------- |
|   1 | Junior Python Programmer                               | Push Software Interactions      | Saskatoon, SK             | not shown |
|   2 | JUNIOR SOFTWARE DEVELOPER (HYBRID)                     | Green Shield                    | Toronto, ON               | 2d        |
|   3 | Junior Java Developer                                  | mthree Recruiting Portal        | Halifax, NS               | not shown |
|   4 | Back-End JavaScript Developer                          | Carbonhound                     | Toronto, ON               | not shown |
|   5 | Back-End Web Developer                                 | BLAX                            | Greater Montreal Area, QC | not shown |
|   6 | Backend Developer                                      | Octasic Inc.                    | Montréal, QC              | not shown |
|   7 | Backend Software Developer                             | Bright Health Solutions Society | Remote                    | 3d        |
|   8 | Full Stack Software Engineer                           | Eclipse Automation              | Cambridge, ON             | not shown |
|   9 | Intermediate .NET Backend Developer                    | RX Music                        | Toronto, ON               | not shown |
|  10 | Intermediate Backend Engineer, Abuse Engineering       | GitLab                          | Remote                    | not shown |
|  11 | Java + Python Backend Developer                        | Recutify Inc.                   | Toronto, ON               | not shown |
|  12 | Java Backend Developer - Remote Work                   | Two95 International Inc.        | Ottawa, ON                | not shown |
|  13 | Programmeur(euse)-analyste – C# / .NET                 | Invera Flexibles                | Laval, QC                 | 3d        |
|  14 | Software Developer Full Stack                          | Brightstar Lottery              | Dieppe, NB                | not shown |
|  15 | Software Engineer - API                                | CMIC                            | Toronto, ON               | not shown |
|  16 | AI-Native Software Developer                           | WeVend                          | North York, ON            | not shown |
|  17 | Feature Software Developer                             | High Tech Genesis               | Ottawa, ON                | not shown |
|  18 | Intermediate Software Developer                        | BluWave-ai                      | Ottawa, ON                | not shown |
|  19 | Java Developer                                         | Cloud 3D Print                  | Markham, ON               | not shown |
|  20 | Mid-Level AI Software Developer                        | symplistic.ai                   | Vaughan, ON               | 7d        |
|  21 | Software Developer                                     | Seequent                        | Calgary, AB               | 2d        |
|  22 | Software Developer                                     | Genus Capital Management        | Vancouver, BC             | not shown |
|  23 | Software Developer                                     | Emil Anderson Group             | Rosedale, BC              | not shown |
|  24 | Software Developer (Java)                              | KingswaySoft                    | Oakville, ON              | not shown |
|  25 | Software Developer, Dealer Solutions                   | Leap Tools                      | Toronto, ON               | not shown |
|  26 | Software Engineer - Internal Tools & IT Infrastructure | Electrans Technologies          | Oakville, ON              | 10d       |

### Frontend sample (22 postings)

|   # | Title                                                              | Company                               | Location        | Age tag   |
| --: | ------------------------------------------------------------------ | ------------------------------------- | --------------- | --------- |
|   1 | Junior Frontend Developer, Custom Webshop Development              | Xsolla                                | Montréal, QC    | not shown |
|   2 | Développeur·se Frontend / Frontend Developer                       | Cloud Imperium Games                  | Montréal, QC    | 10d       |
|   3 | Front End Developer                                                | Acro Commerce                         | Remote          | not shown |
|   4 | Front End and Full Stack Developer (Remote - Ontario, Canada ONLY) | Ample Insight Inc.                    | Toronto, ON     | not shown |
|   5 | Frontend Developer                                                 | BUMP                                  | Ottawa, ON      | not shown |
|   6 | Frontend Engineer                                                  | US Mobile                             | Toronto, ON     | not shown |
|   7 | Frontend Software Engineer, Personal Loans                         | Upstart                               | Remote          | not shown |
|   8 | Frontend/UI Developer                                              | Larus Technologies                    | Ottawa, ON      | not shown |
|   9 | Intermediate Front End Developer .NET                              | The Siroky Group Inc.                 | Thornhill, ON   | not shown |
|  10 | Intermediate Frontend Software Developer                           | Agility PR Solutions                  | Ottawa, ON      | not shown |
|  11 | NodeJS / ReactJS Developers \| REMOTE                              | SearchVelocity                        | Remote          | not shown |
|  12 | React Developer                                                    | Fintros                               | Remote          | not shown |
|  13 | Software Developer (.NET/React)                                    | Survalent                             | Mississauga, ON | 2d        |
|  14 | Software Developer, Front-End Infrastructure                       | Clio                                  | Vancouver, BC   | not shown |
|  15 | AI-Augmented WordPress Web Developer                               | GAO Research                          | Remote          | not shown |
|  16 | Angular Developer                                                  | Kumaran Systems                       | Toronto, ON     | not shown |
|  17 | Ecommerce and Web developer                                        | GreenTee Golf Shop                    | Coquitlam, BC   | not shown |
|  18 | Email HTML Developer                                               | Wired Messenger Inc                   | Remote          | not shown |
|  19 | Javascript Developer                                               | Bureau Billy                          | Remote          | not shown |
|  20 | PHP JavaScript Developer                                           | Compugen Inc.                         | Edmonton, AB    | not shown |
|  21 | Web Developer (PHP & JavaScript)                                   | Eclipse Foundation, Inc.              | Remote          | not shown |
|  22 | WordPress & Web Application Developer                              | Coast2Coast First Aid & Aquatics Inc. | Thornhill, ON   | not shown |

### New-grad / intern sample (30 postings)

|   # | Title                                                                               | Company                                | Location       | Age tag   |
| --: | ----------------------------------------------------------------------------------- | -------------------------------------- | -------------- | --------- |
|   1 | Front End Web Developer (Intern)                                                    | 0footprint Tech Services               | Richmond, BC   | not shown |
|   2 | Junior Full Stack Developer                                                         | CGI                                    | Ottawa, ON     | not shown |
|   3 | Software Engineer Intern, Fullstack (Summer 2027 - Toronto)                         | Lyft                                   | Toronto, ON    | not shown |
|   4 | AI Engineer Intern                                                                  | ShyftLabs                              | Toronto, ON    | not shown |
|   5 | AWS Developer (Intern)                                                              | DFX5                                   | Toronto, ON    | not shown |
|   6 | Deep Learning Software Engineering Intern - Summer 2027                             | NVIDIA                                 | Toronto, ON    | not shown |
|   7 | Développeur de logiciels C++ nouvellement diplômé / New Grad C++ Software Developer | Tower Research Capital                 | Montréal, QC   | not shown |
|   8 | Développeur génie logiciel / Junior Software Developer – Canada (Montreal)          | mthree Recruiting Portal               | Montréal, QC   | not shown |
|   9 | Junior Developer (Finance Systems)                                                  | Harbor                                 | Remote         | not shown |
|  10 | Junior Java Developer                                                               | mthree Recruiting Portal               | Halifax, NS    | not shown |
|  11 | Junior Software Developer                                                           | WELLSTAR                               | Remote         | not shown |
|  12 | Junior Software Developer                                                           | VEERUM                                 | Calgary, AB    | not shown |
|  13 | Junior Software Developer                                                           | WELLSTAR                               | Remote         | not shown |
|  14 | Junior Software Engineer                                                            | Brim                                   | Remote         | not shown |
|  15 | Junior Web Developer - Développeur web junior                                       | Langmobile                             | Montréal, QC   | 2d        |
|  16 | New Grad 2026 (Canada)                                                              | Fortinet                               | Burnaby, BC    | not shown |
|  17 | Quantitative Equity Developer Intern                                                | CCLIM - Quantitative Equity            | Vancouver, BC  | not shown |
|  18 | Software Developer - Junior to Intermediate                                         | Cortex Agritechnology                  | Chilliwack, BC | not shown |
|  19 | Software Developer Apprentice (Vancouver Island residents ONLY)                     | Plexxis Software                       | Langford, BC   | not shown |
|  20 | Software Developer Intern                                                           | Seequent                               | Calgary, AB    | 8d        |
|  21 | Software Developer Intern – AI & Integrations                                       | Junior Athletics                       | Remote         | not shown |
|  22 | Software Developer, Co-op                                                           | Clio                                   | Toronto, ON    | not shown |
|  23 | Software Development Intern - Waterloo University - Web3 Core                       | Brave                                  | Toronto, ON    | not shown |
|  24 | Software Engineer I (entry level)                                                   | Identity Digital                       | Toronto, ON    | not shown |
|  25 | Software Engineer Intern                                                            | Asana                                  | Vancouver, BC  | 14d       |
|  26 | Software Engineer Intern (Summer 2027)                                              | Steel                                  | Toronto, ON    | not shown |
|  27 | Software Engineer, Intern (Summer 2027) - TOR                                       | DoorDash Canada                        | Toronto, ON    | not shown |
|  28 | Software Engineering Intern                                                         | Drilling DSC (Drilling Support Center) | Nisku, AB      | 4d        |
|  29 | Software Engineering Intern, AI Inference Systems - Summer 2027                     | NVIDIA                                 | Toronto, ON    | not shown |
|  30 | Software Engineering Intern/Co-op (Canada) - Summer 2027                            | TELUS Digital                          | Vancouver, BC  | not shown |

## Keyword-to-evidence principle

Only terms supported by a project, repository, or labelled coursework were placed on a resume. The audit report's Keyword Coverage section contains the term-by-term evidence matrix. No scanner-only keywords, hidden text, or unsupported tools were added.
