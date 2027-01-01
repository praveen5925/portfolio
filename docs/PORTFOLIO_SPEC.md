# Praveen Sahu — Portfolio Documentation & Specification

> [!NOTE]
> **Status:** Draft v1 — Ready for review & confirmation before writing application code.
> **Visual Reference:** *Apex — Free Resume & CV Framer Template* (dark obsidian frame, warm amber-orange radial spotlight, golden-amber accents, floating bottom pill dock, and dedicated project case-study view).
> **Confirmed vs. TBD:** All personal details below come directly from your input. Any missing asset or link is explicitly marked `[TBD]`.

---

## 1. Project Overview & Goals

| Dimension | Specification |
| --- | --- |
| **Owner** | Praveen Sahu |
| **Role Positioning** | Full-Stack Developer · B.Tech CSE Undergraduate |
| **Location** | Madhya Pradesh, India |
| **Primary Audience** | Recruiters, hiring managers, internship coordinators, and fellow developers |
| **Primary Goals** | Present core MERN/full-stack projects as structured case studies, communicate technical stack & education clearly, and make it effortless to download a CV or reach out |
| **Availability Badge** | `● Open to work` (editable toggle in `src/data/portfolio.ts`) |

---

## 2. Design System & Visual Direction

Inspired directly by the uploaded Apex reference, combining a moody studio-lit hero with crisp resume-style legibility and smooth GSAP motion.

### 2.1 Color Tokens

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-outer` | `#09090B` | Deep outer canvas surrounding the framed viewport (desktop) |
| `--bg-surface` | `#121214` | Primary card / app container surface |
| `--bg-surface-elevated` | `#1A1A1E` | Project showcase cards, skill tiles, dock backdrop |
| `--border-subtle` | `rgba(255, 255, 255, 0.10)` | Hairline frame border and quiet dividers |
| `--glow-amber` | `radial-gradient(circle at 72% 48%, #E86A17 0%, #8C3B10 30%, rgba(18, 18, 20, 0) 68%)` | Atmospheric studio backlight behind the hero portrait |
| `--accent-primary` | `#F4BE1F` | `Download CV` button, role eyebrow, section titles, contact icons, progress bars, bullet markers |
| `--accent-hover` | `#FFD24D` | Hover state for primary amber controls |
| `--status-green` | `#2ECC71` | Live pulsing availability dot (`Open to work`) |
| `--text-primary` | `#F5F5F7` | Oversized name, primary headings, active labels |
| `--text-secondary` | `#A6A29B` | Body copy, metadata, inactive dock links, dates |
| `--dock-active-bg` | `#FFFFFF` | Active tab pill fill inside the floating bottom dock |
| `--dock-active-fg` | `#121214` | Active tab pill text & icon |

### 2.2 Typography

| Role | Font Family | Weight & Scale | Notes |
| --- | --- | --- | --- |
| **Display / Hero Name** | `Plus Jakarta Sans` | 700–800, `clamp(3rem, 7vw, 5.5rem)`, line-height `0.98`, tracking `-0.03em` | Two-line stack: `Praveen` / `Sahu` |
| **Section Headings** | `Plus Jakarta Sans` | 600–700, `1.5rem–2rem` | Styled in `--accent-primary` or `--text-primary` |
| **Body & Metadata** | `Inter` | 400–500, `0.95rem–1rem`, line-height `1.6` | High contrast and comfortable reading width (`<= 65ch`) |
| **Code / Tech Tags** | `JetBrains Mono` | 400–500, `0.78rem–0.85rem` | Used sparingly for stack badges and project indices |

### 2.3 Atmospheric Framing & Motion (GSAP)

- **Framed Canvas:** On desktop (`>= 1024px`), the active view sits inside a generously proportioned rounded surface (`border-radius: 24px`, `1px solid var(--border-subtle)`) with subtle warm radial spill along the right edge. On mobile, it expands edge-to-edge cleanly without wasted bezel space.
- **Persistent Top Bar:** Left = `● Open to work` indicator; Right = solid amber `Download CV` pill button.
- **Floating Bottom Pill Dock:** Centered frosted dark pill (`backdrop-filter: blur(14px)`) with a crisp sliding white active pill (`GSAP` / layout transition).
- **Motion Choreography:**
  - *Initial load:* Soft spotlight bloom fade-in + staggered slide-up for eyebrow, display name, contact grid, and portrait (`power3.out`, `< 0.9s` total).
  - *View switches:* Smooth crossfade + subtle `y: 12 -> 0` transition so navigating feels like flipping slides inside a curated studio deck.
  - *Scroll / reveal inside sections:* Progress bars animate from `0%` to target width when entering view; skill icons stagger softly.
  - *Accessibility:* Respects `prefers-reduced-motion` by disabling transform/bloom animations and displaying final states immediately.

---

## 3. Information Architecture & Navigation

Rather than a cluttered long scroll, the portfolio adopts the **multi-view deck** feel from the Apex template, backed by clean client-side routes (or hash/tab state so GitHub Pages / static hosting works seamlessly).

```mermaid
flowchart LR
    Dock["Floating Bottom Pill Dock"]
    Dock --> Home["Home (Hero & Contact)"]
    Dock --> Summary["Summary (About & Highlights)"]
    Dock --> Projects["Projects (Grid & Filters)"]
    Dock --> Skills["Skills & Education"]
    Dock --> Links["Links (Social & Contact)"]
    Projects --> Detail["Project Case Study View\n('< Back to Projects')"]
    TopBar["Persistent Top Bar"] --> CV["Download CV (PDF)"]
    TopBar --> Status["Open to Work Badge"]
```

> **Note on navigation tabs:** The reference shows `Home`, `Summary`, `Experience`, `Skills`, `Links`. Because you are a student with strong projects and one certification rather than years of full-time roles, replacing `Experience` with `Projects` (and pairing `Education & Certificates` inside `Skills` — or adding a subtle sub-section inside `Summary`) showcases your strongest proof immediately.

---

## 4. Section-by-Section Content Specification

### 4.1 Home (Hero View)
- **Top Bar:** `● Open to work` (left) · `Download CV` pill CTA (right)
- **Eyebrow (`--accent-primary`):** `Full-Stack Developer` *(alt: `B.Tech CSE · MERN Stack Developer`)*
- **Display Title:** `Praveen` / `Sahu`
- **2×2 Contact Metadata Grid (amber outline icons):**
  - Email: `[TBD — e.g. praveen@email.com]`
  - LinkedIn: `linkedin.com/in/praveen-sahu-268981310`
  - GitHub: `github.com/praveen5925` *(replaces phone number by default for privacy — optional to swap if you want a phone shown)*
  - Location: `Madhya Pradesh, India`
- **Right Column Visual:** Backlit portrait silhouette / transparent cutout positioned over the warm amber-orange radial spotlight. *(See Open Questions for photo vs. stylized silhouette/avatar.)*
- **Quick Hint / CTA:** Subtle secondary cue leading to `Projects` (e.g., `Explore Selected Work →`) without breaking the template's minimal calm.

### 4.2 Summary (About View)
- **Proposed Draft Bio (editable):**
  > "B.Tech Computer Science & Engineering student at Bansal College of Engineering, Mandideep (Class of 2027, `[TBD confirm]`). I build full-stack web applications with React, Node.js, Express, and MongoDB/MySQL—focusing on clean interfaces, practical architecture, and interactive user experiences."
- **Highlight Stats Strip (3 compact cards):**
  - `4` Featured Projects
  - `MERN` Core Stack Focus
  - `2027` Expected Graduation `[TBD confirm]`
- **What I Build:** 3 concise pillars — Frontend Interfaces (React, GSAP, responsive CSS), Backend APIs (Node.js, Express, REST), Data & Persistence (MongoDB, MySQL).
- **Quick Education Snapshot:** Short teaser linking to `Skills & Education`.

### 4.3 Projects View & Case-Study Detail View
- **Listing View:** Clean 2×2 grid of elevated dark cards with subtle hover rim glow, project index (`01`–`04`), title, one-line pitch, primary tech pills, and a `View Case Study →` affordance. Optional lightweight filter pills: `All`, `Full-Stack`, `Frontend / UI`, `Database`.
- **Detail View (modeled directly on the `Flowstate` card in the reference):**
  - Top-left breadcrumb: `← Back to Projects`
  - Rounded preview media container (browser/device mockup or custom dark visual placeholder until real screenshots are supplied)
  - Project title in `--accent-primary` + project category subtitle
  - Structured sections: **About The Project**, **Tech Stack**, **Key Features**, **Status / Highlights**
  - Action buttons: `View on GitHub` · `Live Demo` *(only shown when URL is confirmed)*

### 4.4 Skills, Languages & Education View
Directly mirrors the middle/bottom-left Apex screen:
- **Tech Stack Icon Grid** (crisp icon + label underneath, grouped or clean grid):
  - **Frontend:** HTML5, CSS3, JavaScript, React, GSAP, Vite
  - **Backend:** Node.js, Express.js
  - **Databases:** MongoDB, MySQL
  - **Other Languages (Basic):** Java, Python, C++
- **Proficiency / Languages Progress Bars** (amber horizontal bars on dark tracks):
  - Option A — Spoken Languages: `Hindi`, `English` `[TBD proficiency levels]`
  - Option B — Stack Focus Bars: `Frontend (HTML/CSS/JS/React)`, `Backend (Node/Express)`, `Databases (MongoDB/MySQL)`, `Core CS (Java/Python/C++)`
  - *Recommendation:* Show **Core Focus** bars *or* keep **Languages** if you want to mirror the resume layout literally — let's confirm below!
- **Education & Certificates** (amber dot timeline):
  - **Bansal College of Engineering, Mandideep** — `B.Tech in Computer Science & Engineering` · Expected `2027` `[TBD confirm]`
  - **Naviotech** — `Web Development Certification` · Date: `[TBD]`

### 4.5 Links & Contact View
- Clean dark contact cards for:
  - **GitHub:** `https://github.com/praveen5925`
  - **LinkedIn:** `https://www.linkedin.com/in/praveen-sahu-268981310/`
  - **Email:** `[TBD]` (with one-click copy-to-clipboard button + toast feedback)
  - **Location:** `Madhya Pradesh, India`
- **Simple Contact Form (optional):** Name, Email, Message — client-side validated with `mailto:` fallback or connected later to Formspree/Web3Forms (no backend required for static hosting).

---

## 5. Project Case Study Content Plan

| # | Project | Category | Verified Details | Placeholders Needed (`[TBD]`) |
| --- | --- | --- | --- | --- |
| **01** | **SYSTEM ZERO** | AI / Full-Stack | AI-powered RPG-style life management platform | Core problem/summary, exact stack list, AI integration details, GitHub URL, live URL, screenshots |
| **02** | **Aeternitas** | MERN E-Commerce | MERN-based jewellery e-commerce platform with planned Razorpay integration | Implemented vs. planned features (auth, cart, catalog, admin?), GitHub URL, live URL, screenshots |
| **03** | **Contact Book** | Backend / Database | MongoDB-based contact management project | CRUD features, auth/search/tags, frontend tech used, GitHub URL, screenshots |
| **04** | **Personal Portfolio** | Frontend / Interactive UI | React, Vite, CSS and GSAP-based interactive desktop experience | Whether this showcases your *separate* desktop-OS-style portfolio or represents this build; GitHub URL, live URL |

---

## 6. Technical Architecture & File Structure

**Recommended Stack (aligned with your stated skills):**
- **Framework:** React 18+ with Vite
- **Styling:** Modern Vanilla CSS with design tokens (`variables.css`) + modular component stylesheets *(zero unnecessary bloat, full control over radial glows & frosted glass)*
- **Animation:** GSAP (entrance choreography, sliding dock indicator, progress bars, view transitions)
- **Icons:** `lucide-react` for UI chrome + crisp Devicon / inline SVG marks for tech stack icons
- **Fonts:** Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Data Architecture:** Single-source content file so updating links, projects, bio, or graduation year never requires touching JSX components.

```text
portfolio/
├── docs/
│   └── PORTFOLIO_SPEC.md          # Approved copy of this documentation
├── public/
│   ├── assets/
│   │   ├── portrait.png           # [TBD] Hero portrait (transparent background)
│   │   ├── projects/              # [TBD] Project screenshots / mockups
│   │   └── Praveen_Sahu_CV.pdf    # [TBD] Resume file for Download CV
│   └── favicon.svg
├── src/
│   ├── data/
│   │   └── portfolio.js           # All personal info, skills, education, projects, links
│   ├── styles/
│   │   ├── variables.css          # Color, typography, radius, glow tokens
│   │   └── global.css             # Reset, framed viewport, background glow, responsive rules
│   ├── components/
│   │   ├── TopBar.jsx             # Open-to-work indicator + Download CV button
│   │   ├── BottomDock.jsx         # Floating pill dock with animated active indicator
│   │   ├── SkillBar.jsx           # Animated amber progress bar
│   │   └── ProjectCard.jsx        # Summary card for the Projects grid
│   ├── views/
│   │   ├── HomeView.jsx           # Asymmetric hero + 2x2 contact grid + backlit portrait
│   │   ├── SummaryView.jsx        # Bio, highlights, and what-I-build pillars
│   │   ├── ProjectsView.jsx       # Filterable 2x2 project showcase grid
│   │   ├── ProjectDetailView.jsx  # Flowstate-inspired case study view
│   │   ├── SkillsEducationView.jsx# Tech icon grid, bars, Education & Certificates
│   │   └── LinksView.jsx          # Social links, copy-email action, optional contact form
│   ├── App.jsx                    # View router + GSAP transition coordinator
│   └── main.jsx
├── index.html
└── package.json
```

### Quality & Verification Targets
- **Responsive:** Desktop (`1440px`, `1280px`), Tablet (`768px`), Mobile (`390px` — dock stays reachable without overlapping content)
- **Accessibility:** Keyboard-navigable dock & project cards, visible focus rings in amber, `alt` text, semantic headings, WCAG AA contrast, `prefers-reduced-motion` support
- **SEO & Sharing:** Proper `<title>`, meta description, Open Graph tags, clean favicon
- **Build Integrity:** Clean `npm run build` with zero console errors or broken links

---

## 7. Open Questions & Assets Checklist

Before we scaffold and build, please confirm:

1. **Graduation year:** Is `2027` confirmed for B.Tech CSE at Bansal College of Engineering, Mandideep?
2. **Hero visual:** Do you want to upload a personal photo (for the backlit silhouette/portrait effect), use a generated stylized dark silhouette, or keep a clean typographic/abstract visual until your photo is ready?
3. **Contact info:** What email address should appear on the Hero & Links views? Should we show GitHub in the hero 2×2 grid instead of a phone number?
4. **CV PDF & Naviotech certificate:** Do you have a resume PDF to wire to `Download CV`, and the completion date (or link) for the Naviotech Web Development Certification?
5. **Project details & links:** Do you want to provide repo/live URLs and short descriptions for `SYSTEM ZERO`, `Aeternitas`, `Contact Book`, and `Personal Portfolio` now—or build with clean editable placeholders in `src/data/portfolio.js`?
6. **Progress bars block:** Should the horizontal amber bars show **spoken languages** (e.g., Hindi, English) like the reference, or **technical proficiency** across your stack (Frontend / Backend / DB / Core CS)?
7. **Deployment target:** Where do you plan to host this (e.g., Vercel, Netlify, GitHub Pages, or local preview first)?

---

## 8. Phased Implementation Roadmap

1. **Phase 1 — Documentation Lock-in (Current):** Confirm open items above and save approved spec to `docs/PORTFOLIO_SPEC.md`.
2. **Phase 2 — Project Scaffold & Design Tokens:** Initialize React + Vite + GSAP + CSS design system and populate `src/data/portfolio.js`.
3. **Phase 3 — Core Shell & Views:** Build the framed canvas, `TopBar`, animated `BottomDock`, `HomeView`, `SummaryView`, `SkillsEducationView`, and `LinksView`.
4. **Phase 4 — Projects & Case Study Experience:** Build `ProjectsView` grid + `ProjectDetailView` (`Flowstate`-inspired layout) for all 4 projects.
5. **Phase 5 — Polish & Verification:** Tune GSAP transitions, responsive mobile dock layout, reduced-motion handling, `npm run build`, and visual inspection via browser preview across desktop and mobile viewports.
