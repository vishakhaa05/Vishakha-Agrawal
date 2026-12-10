# Portfolio Asset & Code Image Guide

All personal photos and project screenshots are configured cleanly in code inside `src/data/portfolio.ts` and served from `public/images/`.

## 1. Quickest Way (Keep Default Paths)
Simply drop your image files into `public/images/` using these exact filenames:

- **Your Portrait (Section 01):** `public/images/vishakha-portrait.jpg`
- **Workspace Photo (Section 02):** `public/images/workspace.jpg`
- **Inspiration Photo (Section 02):** `public/images/inspiration.jpg`
- **Project Screenshots (Section 05):**
  - `public/images/projects/bigmarket.png`
  - `public/images/projects/auth-app.png`
  - `public/images/projects/taxgenie.png`
  - `public/images/projects/shree-ambika-parlour.png`
  - `public/images/projects/admin-dashboard.png`

## 2. Custom Filenames or Formats (`.png`, `.webp`, `.jpg`)
If your files have different names or extensions, open `src/data/portfolio.ts` and edit:
- `SITE_IMAGES` (`portrait`, `workspace`, `inspiration`)
- `screenshotPath` on each entry in `PROJECTS`

## 3. Verified Copy Placeholders (`src/data/portfolio.ts`)
Search for `[PLACEHOLDER` or `Placeholder` in `src/data/portfolio.ts` to fill in:
- `PERSON_CHAPTERS` (your personal story, creative interests, and motivations)
- `JOURNEY_MILESTONES` (B.Tech institution & graduation years, freelance dates)
- `EXPERIENCES` (Equipped Analytics start month, stack, responsibilities; Guided Freelance deliverables)
- `PROJECTS` (your specific technical challenges and contribution breakdown)
- `SITE_META.email` and `SITE_META.resumePath` (drop your resume PDF at `public/resume.pdf`)
