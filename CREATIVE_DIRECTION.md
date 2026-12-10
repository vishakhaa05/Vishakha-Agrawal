# MASTER CREATIVE DIRECTION: VISHAKHA AGRAWAL — THE MAKING OF A BUILDER

**Subject:** Vishakha Agrawal — Full Stack Developer  
**Concept Title:** *The Making of a Builder*  
**Central Statement:** *"A story in progress. Curiosity became code. Code became creation."*  
**Document Purpose:** Complete creative, visual, editorial, structural, and interaction specification prior to frontend implementation.

---

## 1. Creative Concept & Design Rationale

### 1.1 The Core Thesis
Most developer portfolios fail because they read like static resumes wrapped in dark-mode templates. They optimize for listing keywords rather than communicating *how a builder thinks, learns, and ships*.

**The Making of a Builder** treats Vishakha Agrawal's portfolio as a **living interactive monograph**—part personal documentary, part editorial publication, and part engineering showcase. Rather than separating "about me," "resume," and "projects" into disconnected silos, the site unfolds as a single continuous narrative arc:

> **Curiosity** *(The Person)* → **Discipline** *(The Journey & Experience)* → **Craft** *(Selected Work & Process)* → **Trajectory** *(Continuous Learning & What Comes Next)*

### 1.2 Synthesis of Design References (Original Integration)
Rather than copying any single inspiration, five distinct references are distilled into one cohesive, original design system tailored to a full-stack engineer:

| Reference | Core Principle Extracted | How It Is Reimagined for Vishakha |
| :--- | :--- | :--- |
| **SLX Management** (`/fr/missions`) | Editorial mission/case-study rigor: numbered entries, structured metadata, and narrative problem-solving. | Each project and experience chapter uses numbered editorial indices (`01`, `02`…), crisp metadata tables (`Stack`, `Status`, `Contribution`, `Links`), and expandable *Context → Challenge → Execution* case studies. |
| **Amu Leeuw** (`amuleeuw.com`) | Turning identity into an immersive, chaptered experience with memorable, non-generic interactions. | **No literal POS/shop metaphor.** Replaced with an original developer-native motif: **"Edition Marginalia & Build Inspector"**—handwritten-style marginal annotations, chapter bookmarks, and an interactive *Blueprint / Live Preview* lens inside project showcases. |
| **Leandro Puca** (`#process`) | Immediate personal positioning, numbered section rhythm, and transparent "idea-to-product" process. | Above-the-fold editorial thesis statement paired with a persistent chapter counter (`01`–`10`) and a clean, interactive 4-step engineering workflow (*Understand → Structure → Build → Refine*). |
| **Zapiens Design** | Confident typographic hierarchy, asymmetric editorial grids, expressive photography, zero clutter. | Large-scale `Space Grotesk` display headings paired with `Instrument Serif` editorial reflections on warm ivory paper (`#F7F6F2`), separated by hairline rules (`#E5E5E0`) instead of heavy cards. |
| **Razorpay AI Builders** | Builder-first credibility: real apps, GitHub proof, direct confident engineering tone. | Real live Vercel deployments and GitHub links sit prominently beside genuine screenshots; shipped work is clearly separated from active builds (*TaxGenie — In Development*). |

### 1.3 What This Design Deliberately Rejects
- Dark purple/neon developer clichés, glowing borders, floating blobs, and repetitive glassmorphism cards.
- Fake proficiency bars, percentage rings, or unverified metrics.
- Generic AI developer illustrations or stock photos of laptops in coffee shops.
- Scroll hijacking or forced loading gates that delay reading.

---

## 2. Moodboard & Visual Identity

### 2.1 Aesthetic Tone
**Warm Architectural Editorial Meets Modern Engineering Studio.**  
Think of a thoughtfully bound independent design monograph (*Kinfolk*, *Read.cv* editorial essays, Swiss typographic grids) merged with the precision of clean technical documentation.

### 2.2 Surface & Tactile Language
- **Paper-First Canvas:** The site rests on warm ivory (`#F7F6F2`), giving photographs and white application frames (`#FFFFFF`) natural gallery elevation without heavy drop shadows.
- **Architectural Hairlines:** `1px solid #E5E5E0` rules divide chapters, metadata rows, and timelines—creating rhythm and structure like an editorial spread.
- **Sharp & Intentional Geometry:** Minimal border-radius (`2px`–`6px` on buttons/tags; `0px` or `4px` on editorial image frames; `8px`–`12px` strictly on browser mockup windows) to avoid the bubbly SaaS-card look.
- **Signature Accent Usage:**
  - **Soft Lavender (`#DCD9F5`)**: Editorial highlight washes, active chapter pills, and subtle tag fills.
  - **Muted Sage (`#A6B5A5`)**: Status dots (e.g., *In Development* / *Active*), timeline milestone markers, and quiet focus accents.

---

## 3. Complete Colour Palette

| Token Name | Hex | Role & Strict Usage Rules |
| :--- | :--- | :--- |
| `--bg-ivory` | `#F7F6F2` | Primary page canvas across all narrative chapters. |
| `--ink-navy` | `#18263D` | Primary display headings, primary body copy, active links, dark-contrast footer or featured band accents. |
| `--surface-white` | `#FFFFFF` | Elevated project showcase frames, expandable case-study drawers, and browser mockup viewports. |
| `--accent-lavender` | `#DCD9F5` | Subtle editorial emphasis (italic serif highlights, selected metadata pills, hover fills). Never full-page gradients. |
| `--accent-sage` | `#A6B5A5` | Small status indicators, milestone nodes, subtle dividers, and secondary tags. |
| `--text-slate` | `#6D7583` | Supporting metadata, dates, captions, subtitles, and secondary navigation labels. |
| `--border-hairline` | `#E5E5E0` | `1px` structural grid dividers, table rows, and subtle image frames. |

### Contrast & Accessibility Rules
- Primary text (`#18263D` on `#F7F6F2` and `#FFFFFF`) achieves >12:1 contrast ratio (AAA).
- Secondary text (`#6D7583` on `#F7F6F2`) meets AA standards for labels and body metadata; for ultra-small micro-labels (`11px`–`12px`), darken slightly via opacity/weight (`500`–`600`) or use `#18263D` at `75%` opacity where needed.
- Never place white text on `#DCD9F5` or `#A6B5A5`; always pair `#18263D` ink on pastel accents.

---

## 4. Typography System

A disciplined three-font editorial stack loaded via Google Fonts / `next/font`:

### 4.1 Font Families
1. **Display — `Space Grotesk` (500, 600, 700)**
   - Used for: Hero statements, section titles, project titles, and large chapter numbers (`01`–`10`).
   - Treatment: Tight negative tracking (`-0.03em` to `-0.02em`), crisp line-height (`0.98`–`1.08`), deliberate editorial line breaks.
2. **Body & Technical — `Manrope` (400, 500, 600)**
   - Used for: Narrative paragraphs, navigation, metadata tables, tech stack pills, buttons, and technical breakdowns.
   - Treatment: Comfortable reading measure (`60ch`–`68ch` max width), generous line-height (`1.65`–`1.75`).
3. **Editorial Accent — `Instrument Serif` (400 Regular & Italic)**
   - Used for: Reflective pull-quotes, personal voice callouts, chapter epigraphs, and emphasized words inside `Space Grotesk` headlines (e.g., *"Curiosity became **code**. Code became **creation**."*).

### 4.2 Fluid Type Scale (`clamp`)
| Role | Font | Desktop Size | Mobile Size | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display | `Space Grotesk` | `clamp(2.75rem, 6vw, 5.25rem)` | `2.5rem` (40px) | `1.02` | `-0.03em` |
| Section Heading | `Space Grotesk` | `clamp(2rem, 3.8vw, 3.5rem)` | `1.875rem` (30px) | `1.08` | `-0.025em` |
| Editorial Pull-Quote | `Instrument Serif` (Italic) | `clamp(1.5rem, 2.5vw, 2.25rem)` | `1.375rem` (22px) | `1.25` | `-0.01em` |
| Project Title | `Space Grotesk` | `clamp(1.75rem, 3vw, 2.625rem)` | `1.5rem` (24px) | `1.12` | `-0.02em` |
| Body Lead | `Manrope` | `1.125rem` (18px) | `1rem` (16px) | `1.7` | `0em` |
| Body Standard | `Manrope` | `1rem` (16px) | `0.9375rem` (15px) | `1.68` | `0em` |
| Chapter / Meta Label | `Manrope` (600, Uppercase) | `0.75rem` (12px) | `0.6875rem` (11px) | `1.4` | `0.08em` |

---

## 5. Image & Photography Direction

### 5.1 Visual Principles
- **Authenticity Over Polish:** Natural window light, neutral/warm indoor tones matching `#F7F6F2`, candid desk moments, and real workspace setups—zero artificial studio neon or fake "typing on terminal" stock imagery.
- **Project Evidence First:** Application showcases must use real captured screenshots of the live Vercel deployments and local TaxGenie UI inside minimal, custom-styled browser frames (thin `#E5E5E0` top bar with URL pill and subtle traffic dots in `#E5E5E0`/`#A6B5A5`).
- **Editorial Framing:** Portraits and personal images use asymmetric aspect ratios (`4:5` portrait, `3:2` workspace landscape) with subtle `Instrument Serif` or uppercase `Manrope` margin captions underneath.

### 5.2 Required Visual Asset Categories
1. **Hero Portrait:** 1 high-resolution vertical portrait (`4:5`) of Vishakha in natural light, neutral backdrop, calm confident gaze.
2. **Personal & Workspace Imagery (Section 02):** 2–3 candid shots (desk setup, notebook sketches, personal inspiration objects).
3. **Application Screenshots (Section 05):**
   - Desktop (`1440×900`) and Mobile (`390×844`) captures for FreshMart, Auth App, TaxGenie, Real Estate Website, Event Management App, and Admin Dashboard.
4. **Architecture / Flow Diagrams (Section 05 & 06):** Clean vector line diagrams rendered in `#18263D` and `#A6B5A5` on `#FFFFFF` (e.g., Auth App JWT + OTP flow, FreshMart MERN data flow).
5. **Certificates & Badges (Section 08):** Genuine scans/exports of Google Cloud Arcade 2025 Facilitator badge/certificate, Hacktoberfest 2025 badge, and Bootcamp completion certificate.

---

## 6. Website Sitemap & Narrative Flow

The site is structured as a **single-page continuous documentary** with deep-linked anchor chapters (`#about`, `#journey`, `#experience`, `#work`, `#process`, `#contact`) and expandable in-page case-study drawers (keeping the story uninterrupted while offering recruiter-depth detail on demand).

```
[01 THE OPENING] ──▶ [02 THE PERSON] ──▶ [03 THE JOURNEY] ──▶ [04 EXPERIENCE]
       │                                                               │
       ▼                                                               ▼
[10 THE CLOSING] ◀── [09 BEYOND] ◀── [08 LEARNING] ◀── [07 TOOLKIT] ◀── [06 PROCESS] ◀── [05 SELECTED WORK]
```

### Narrative Progression
1. **01 — The Opening:** Immediate introduction—who Vishakha is, what she stands for, and proof links.
2. **02 — The Person Behind the Code:** Human curiosity before technical titles.
3. **03 — The Journey:** Chronological evolution from CS & Cyber Security foundations to full-stack & AI engineering.
4. **04 — Professional Experience:** Real-world exposure—Guided Freelance Development & Equipped Analytics internship.
5. **05 — Selected Work / Things I've Built:** Flagship proof (FreshMart, Auth App, TaxGenie) + supporting builds.
6. **06 — How I Think and Build:** The 4-stage mental model (*Understand → Structure → Build → Refine*).
7. **07 — Technology and Toolkit:** Honest, categorized technical inventory without fake bars.
8. **08 — Achievements & Continuous Learning:** Verified community, hackathon, and structured learning milestones.
9. **09 — Beyond the Current Version of Me:** Honest, forward-looking ambitions in software and AI.
10. **10 — The Closing:** Memorable sign-off, direct contact channels, and resume access.

---

## 7. Section-by-Section Layout Descriptions

### Section 01 — The Opening (`#top`)
- **Layout:** Asymmetric 12-column editorial split.
  - **Cols 1–7:** Overline index (`01 / PORTFOLIO EDITION — VISHAKHA AGRAWAL`), giant `Space Grotesk` headline (*"Curiosity became* `code`*. Code became* `creation`*."* with `code` and `creation` set in `Instrument Serif` italic with subtle `#DCD9F5` underline wash), concise 2-sentence positioning intro (*Full Stack Developer*), primary CTA (`Explore Selected Work ↓`), and direct text links (`GitHub ↗`, `LinkedIn ↗`). Optional verified status pill (`● Full Stack Intern @ Equipped Analytics` with `#A6B5A5` dot).
  - **Cols 8–12:** Editorial `4:5` portrait framed with a subtle offset caption strip (`[Portrait Caption Placeholder]`).
- **Footer of Hero:** Full-width `1px` hairline with a minimal scroll cue on the right.

### Section 02 — The Person Behind the Code (`#about`)
- **Layout:** Magazine chapter spread (`02 / THE PERSON`).
- **Headline:** *"Before the code, there was curiosity."*
- **Structure:** 2-column editorial essay paired with a staggered 2-photo visual collage + handwritten-style margin note annotation (`Instrument Serif` italic caption).
- **Content Slots (Strictly Marked for Vishakha's Input):**
  - Personal introduction & what sparked her curiosity in technology.
  - What she enjoys building and creative interests outside syntax.
  - What fascinates her about technology and what she hopes to explore next.

### Section 03 — The Journey (`#journey`)
- **Layout:** Editorial vertical timeline (`03 / THE JOURNEY`).
- **Structure:** Left rail (sticky chapter summary + progressive SVG/CSS vertical line that draws downward on scroll) + Right column (6 numbered milestone blocks `01`–`06` separated by hairlines).
- **Verified Milestones:**
  1. B.Tech in Computer Science & Engineering (Cyber Security Honors) `[Date/Institution Placeholder]`
  2. Foundations in Programming & Web Development `[Date Placeholder]`
  3. Independent MERN Stack Builds & Problem Solving
  4. Guided Freelance Client Projects
  5. Full Stack Development Internship (Equipped Analytics — ~4 months as of Dec 2026)
  6. Advancing into Full-Stack & AI-Integrated Applications (TaxGenie)

### Section 04 — Professional Experience (`#experience`)
- **Layout:** Two-chapter editorial dossier (`04 / EXPERIENCE`), inspired by SLX Management's mission cards.
- **Chapter A — Guided Freelance Development:** Framed as *Guided Client-Oriented Development Exposure* under an experienced freelancer. Structured fields: `Context`, `Scope`, `Technologies`, `Deliverables` *(explicitly marked as placeholders until Vishakha provides details)*.
- **Chapter B — Equipped Analytics:**
  - Header Row: **Equipped Analytics** | **Full Stack Development Intern** | `~4 Months (as of December 2026)`
  - Structured Case Grid: `Technologies Used`, `Key Responsibilities`, `Features / Systems Worked On`, `Challenges & Learnings` *(marked as placeholders pending Vishakha's verified specifics)*.

### Section 05 — Selected Work / Things I've Built (`#work`)
- **Layout:** Flagship editorial showcases (no 3-column mini-card grids).
- **Primary Projects (Full-Width Asymmetric Feature Blocks):**
  1. **01 — FreshMart** (Full Stack E-commerce Platform — *Completed / Live*)
  2. **02 — Authentication Application** (MERN Security & OTP Auth System — *Completed / Live*)
  3. **03 — TaxGenie** (AI-Powered Financial Management Platform — *In Development*)
- **Secondary Projects (Compact Editorial Index Table / Accordion Rows below Flagships):**
  4. **04 — Real Estate Website** (*Live*)
  5. **05 — Event Management Application** (*Live*)
  6. **06 — Admin Dashboard** (*Repository*)
- *(Full specification in Section 10 below.)*

### Section 06 — How I Think and Build (`#process`)
- **Layout:** 4-column horizontal step rail on desktop (accordion/vertical step stack on mobile), inspired by Leandro Puca's `#process`.
- **Headline:** *"From an idea to something that works."*
- **Framing Note:** Explicitly presented as Vishakha's guiding engineering approach.
- **Stages:**
  - `01 — Understand`: Clarify the problem, user needs, constraints, and expected outcome.
  - `02 — Structure`: Plan system architecture, data models, API contracts, and UI flow.
  - `03 — Build`: Implement responsive interfaces, backend services, and database integration.
  - `04 — Refine`: Test edge cases, debug, polish usability, and deploy reliably.
- **Interaction:** Clicking/hovering a stage highlights its node in `#DCD9F5` / `#A6B5A5` and displays a concise practical checklist of what happens in that phase.

### Section 07 — Technology and Toolkit (`#toolkit`)
- **Layout:** Structured typographic ledger (2-column Swiss spec grid with `1px` `#E5E5E0` row dividers—zero skill bars or percentages).
- **Categories (Verified Only):**
  - **Frontend:** React.js, JavaScript, HTML, CSS, Next.js, Tailwind CSS
  - **Backend:** Node.js, Express.js, REST APIs
  - **Databases:** MongoDB, Mongoose, MySQL
  - **State Management:** Redux Toolkit, Zustand
  - **Tools:** Git, GitHub, Postman, VS Code
  - **Deployment:** Vercel, Render
  - **Additional & Explored:** Cloudinary, Firebase, Socket.IO, Docker, AI Integrations
- **Interaction:** Subtle hover wash (`#DCD9F5` at 40% opacity) on each technology pill; optional category filter (`All`, `Core MERN`, `Infra & AI`).

### Section 08 — Achievements & Continuous Learning (`#learning`)
- **Layout:** Asymmetric 2-column gallery + ledger (`08 / LEARNING & MILESTONES`).
- **Verified Entries:**
  - Google Cloud Arcade 2025 Facilitator Program
  - Hacktoberfest 2025
  - Full Stack Development Bootcamp
  - Programming & DSA Practice
  - Technical Learning & Certifications
- **Visual Presentation:** Clean certificate/badge thumbnail previews alongside concise factual descriptions (expanding to a lightbox modal when clicked once real assets are supplied).

### Section 09 — Beyond the Current Version of Me (`#future`)
- **Layout:** Quiet, spacious editorial interlude (`09 / LOOKING AHEAD`) using `Instrument Serif` + `Manrope` on warm ivory with a soft lavender marginal border.
- **Headline:** *"Still learning. Still building. Still becoming."*
- **Content Structure:** 3 reflective pillars (populated/refined with Vishakha's input):
  1. *Technologies to Explore* (deepening AI integrations, scalable systems)
  2. *Problems Worth Solving* (practical, human-centered digital products)
  3. *Long-Term Direction* (growing into a well-rounded product-minded full-stack engineer)

### Section 10 — The Closing (`#contact`)
- **Layout:** High-contrast Deep Navy (`#18263D`) editorial closing band with Warm Ivory (`#F7F6F2`) and Soft Lavender (`#DCD9F5`) typography.
- **Headline:** *"Every idea starts somewhere. Here's where mine continue."*
- **Elements:**
  - Short personal closing invitation.
  - Direct Links: LinkedIn (`linkedin.com/in/vishakhaagrawal0508`), GitHub (`github.com/vishakhaa05`), Email (`[EMAIL PLACEHOLDER]`), Resume (`[RESUME PDF PLACEHOLDER]`).
  - Bottom utility bar: `© 2026 Vishakha Agrawal — Built with intention` + `Back to top ↑`.

---

## 8. Desktop & Mobile Design Direction

| Dimension | Desktop (`≥ 1024px`) & Laptop | Tablet (`768px–1023px`) | Mobile (`≤ 767px`) |
| :--- | :--- | :--- | :--- |
| **Grid & Margins** | 12-column editorial grid, `max-width: 1320px`, `48px`–`64px` outer gutters. | 8-column grid, `32px` gutters. | Single-column flow, `20px` horizontal padding, zero horizontal overflow. |
| **Hero Composition** | Split 7/5 layout; portrait right, display type left. | Split 6/6 or compact stacked portrait (`max-height: 460px`). | Headline & positioning first, compact `4:5` portrait directly below, immediate CTA above or near fold. |
| **Project Showcases** | Alternating 60/40 asymmetric spreads (large browser frame + editorial spec column). | Stacked full-width browser frame over 2-column metadata grid. | Full-width browser frame (`16:10` / mobile screen toggle) + clean vertical metadata stack + full-width `Read Case Study` button. |
| **Navigation** | Compact sticky top bar + right-edge minimal chapter dot/number indicator (`01`–`10`). | Compact sticky top bar without side-rail indicator. | Sticky minimal header (`Vishakha.` + `Menu` trigger) opening a calm full-screen ivory drawer with chapter numbers. |
| **Interactions** | Hover micro-reveals, expandable inline case-study panels, optional keyboard navigation. | Tap-friendly toggles, reduced parallax. | Minimum `44×44px` touch targets, accordion case studies, no hover-dependent content. |

---

## 9. Animation & Interaction Specification

**Engine:** Framer Motion (React/Next.js) + CSS `scroll-behavior` / IntersectionObserver (or lightweight GSAP ScrollTrigger strictly for the vertical timeline stroke).

### Motion Principles
- **Easing Curve:** Architectural expo-out `[0.22, 1, 0.36, 1]`—starts decisive, settles gently with zero cartoonish bounce.
- **Accessibility:** Global check for `prefers-reduced-motion: reduce`; when enabled, all transforms and line-draws degrade gracefully to instant opacity transitions.
- **Performance:** Animate strictly `transform`, `opacity`, and `clip-path` / `stroke-dashoffset`. Zero layout-thrashing animations, zero scroll hijacking, zero preloader screens.

### Signature Motion Moments
1. **Staggered Hero Reveal:** `Overline` (0ms) → `Display Lines` masked slide-up (`y: 28px -> 0`, 80ms stagger) → `Portrait` soft clip-path reveal (`inset(8% 0 0 0)` to `inset(0)`) + gentle scale (`1.03 -> 1.0`).
2. **Progressive Timeline Line (Section 03):** `1.5px` SVG path in `#18263D` / `#A6B5A5` draws continuously as the visitor scrolls through the 6 milestones.
3. **Project Image Curtain Reveal (Section 05):** Screenshot containers unmask smoothly on scroll entry (`clip-path`), with subtle `scale(1.02)` image zoom on hover.
4. **Expandable Case Study Drawer:** Smooth height + opacity reveal (`0.38s`) expanding *Problem, Contribution, Features, Technical Challenges,* and *Architecture Diagram* inline without losing scroll position.
5. **Process Stage Selector (Section 06):** Active stage indicator glides across the 4 numbered steps using Framer Motion `layoutId`.

---

## 10. Project Showcase & Case-Study Presentation

### 10.1 Flagship Project Layout (FreshMart, Auth App, TaxGenie)
Each flagship entry consists of **two layers**:
- **Layer 1 — Editorial Summary Spread (Always Visible):**
  - Chapter index (`PROJECT 01` … `03`) + **Status Pill** (`Live` in `#A6B5A5` tint, `In Development` in `#DCD9F5` tint).
  - Large `Space Grotesk` title + 1-sentence editorial hook.
  - Real screenshot framed inside a minimalist browser window (`#FFFFFF` frame, URL bar showing actual live URL or `local / in-development`).
  - **Structured Metadata Strip:** `Role`, `Stack`, `Live URL` (if live), `GitHub Repo`.
  - Action Button: `Open Case Study +` (toggles Layer 2).
- **Layer 2 — Expandable Case Study (On Demand):**
  - **01. Purpose & Problem:** Why it exists and what user/engineering problem it addresses.
  - **02. My Contribution:** Specific ownership (frontend architecture, API design, auth/security, DB schema).
  - **03. Key Features Implemented:** Concise bullet list of verified capabilities.
  - **04. Technical Challenges & Solutions:** Real debugging, state, or security hurdles overcome.
  - **05. System Snapshot:** Clean architecture diagram or Secondary Mobile Screenshot view.

### 10.2 Project Inventory & Verification Matrix
| # | Project | Tier | Status | Verified Links & Confirmed Baseline | Missing Details Needed from Vishakha |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | **FreshMart** | Flagship | Live | [Live](https://e-commerce-platform-h6s3.vercel.app/) · [GitHub](https://github.com/vishakhaa05/e-commerce_platform) — MERN e-commerce store with category listings, cart-to-checkout flow, JWT-protected routes. | Final screenshots, specific technical challenges, exact features list to highlight. |
| 02 | **Authentication Application** | Flagship | Live | [Live](https://auth-app-z8d2.vercel.app/) · [GitHub](https://github.com/vishakhaa05/Auth_App) — MERN auth system with JWT sessions, `bcryptjs` hashing, and email OTP verification. | Final screenshots, flow challenges/edge cases solved. |
| 03 | **TaxGenie** | Flagship | **In Development** | [GitHub](https://github.com/vishakhaa05/TaxGenie) — Current repo has React.js dynamic tax calculator foundation; evolving into AI-powered financial management platform. | Current dev screenshots, planned vs implemented AI/financial features. |
| 04 | **Real Estate Website** | Supporting | Live | [Live](https://realestate-web-red.vercel.app/) · [GitHub](https://github.com/vishakhaa05/realestate_web) | 1-sentence summary, role, and screenshot. |
| 05 | **Event Management App** | Supporting | Live | [Live](https://events-managed.vercel.app/) · [GitHub](https://github.com/vishakhaa05/events-managed) — TypeScript-based event management app. | 1-sentence summary, key features, and screenshot. |
| 06 | **Admin Dashboard** | Supporting | Repository | [GitHub](https://github.com/vishakhaa05/Admin-Dashboard) — JavaScript admin dashboard interface. | 1-sentence summary, stack details, and screenshot. |

---

## 11. Navigation & Transition System

- **Top Sticky Header (`height: 64px`):**
  - Translucent Warm Ivory backdrop (`rgba(247, 246, 242, 0.88)` + `backdrop-filter: blur(8px)`) with a crisp `1px solid #E5E5E0` bottom border appearing only after scrolling past the hero.
  - Left: Wordmark `Vishakha Agrawal` (with subtle `Builder's Monograph` sub-tag on desktop).
  - Right: `About`, `Journey`, `Experience`, `Work`, `Process`, `Contact`. Active link receives a subtle `Instrument Serif` italic shift or `4px` `#A6B5A5` indicator dot.
- **Scroll Chapter Progress Indicator (Desktop Only):**
  - Subtle vertical rail or top-bar hair-thin progress line (`2px` `#18263D` on `#E5E5E0`) plus a quiet floating chapter readout (`05 / WORK`) that helps visitors orient themselves inside the narrative.
- **Section Transitions:**
  - Smooth native anchor scrolling (`scroll-margin-top: 80px` so sticky header never overlaps section headings).
  - Structural transitions between ivory (`#F7F6F2`), crisp white project canvases (`#FFFFFF`), and the deep navy closing (`#18263D`) signal narrative shifts cleanly without flashy wipes.

---

## 12. Content & Asset Checklist (Required Before Website Build)

To honor strict authenticity (zero invented dates, stories, metrics, or screenshots), the following items are marked as placeholders until Vishakha supplies them:

### A. Personal & Story Content
- [ ] **Section 01 Portrait:** 1 high-resolution natural-light portrait photo.
- [ ] **Section 02 Personal Story:** Short paragraph on what sparked her curiosity in tech, her hobbies/creative interests, and 1–2 workspace/personal inspiration photos.
- [ ] **Section 09 Future Vision:** 3–4 honest sentences on what she wants to build and explore next.

### B. Education, Experience & Achievements
- [ ] **Education Details:** College/university name and B.Tech (CSE with Cyber Security Honors) start/expected graduation years.
- [ ] **Guided Freelance Experience:** Period/dates, types of client problems solved, tech used, and actual deliverables.
- [ ] **Equipped Analytics Internship:** Exact start month, actual tech stack used on the job, verified responsibilities, and key learnings (no confidential/invented metrics).
- [ ] **Certificates & Badges:** Digital images/PDFs for Google Cloud Arcade 2025 Facilitator Program, Hacktoberfest 2025, and Full Stack Bootcamp.

### C. Project Media & Case-Study Notes
- [ ] **Screenshots:** Desktop & mobile screenshots for all 6 projects (especially TaxGenie's current in-development UI and Admin Dashboard).
- [ ] **Case-Study Notes:** Brief notes on *Problem, Contribution, and Technical Challenges* for FreshMart, Auth App, TaxGenie, and the 3 supporting projects.

### D. Contact Details
- [ ] **Email Address** (for direct `mailto:` and copy-to-clipboard button).
- [ ] **Resume PDF** (for the download button in Section 10).
