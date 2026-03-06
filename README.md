# Job Notification Tracker

A modern web app for discovering jobs, saving them, tracking application status, and getting a daily digest of top matches. Built with React and Vite.

---

## Features

- **Landing page** — Hero section with job search, trust logos, and feature cards linking to the app.
- **Find Jobs** — Browse jobs with a filter sidebar (keyword, location, mode, experience, status), sort by date/match/salary, pagination, and match scores. Save jobs, update application status, and open apply links.
- **Saved** — View and manage saved jobs with the same filter/sort layout; track status and apply.
- **Digest** — Generate a “Top 10” daily digest by match score; copy to clipboard or create an email draft. Shows recent status updates.
- **Settings** — Set preferences (role keywords, locations, work mode, experience, skills, minimum match score) used for matching. Stored in the browser.
- **Post Jobs** — Placeholder page for posting jobs (form UI only; no backend).
- **Theme** — Light/dark mode toggle; preference persisted in `localStorage`.
- **Match score** — Deterministic score (0–100) from your preferences vs. each job (keywords, location, mode, experience, skills, recency, source).

---

## Screenshots

Add your own screenshots by placing images in `docs/screenshots/` and updating the paths below (or replace the placeholder links with your image URLs).

| Landing | Find Jobs |
|---------|-----------|
| ![Landing page](docs/screenshots/landing.png) | ![Find Jobs](docs/screenshots/find-jobs.png) |

| Saved | Digest |
|-------|--------|
| ![Saved jobs](docs/screenshots/saved.png) | ![Daily digest](docs/screenshots/digest.png) |

| Settings | Post Jobs |
|----------|------------|
| ![Settings](docs/screenshots/settings.png) | ![Post Jobs](docs/screenshots/post-jobs.png) |

**Suggested captures:** Run `npm run dev`, then screenshot the Landing page (`/`), Find Jobs (`/dashboard`), Saved (`/saved`), Digest (`/digest`), Settings (`/settings`), and Post Jobs (`/post-jobs`). Save as PNG or JPG in `docs/screenshots/` with the filenames above.

---

## Tech Stack

| Category   | Choice              |
|------------|---------------------|
| Framework  | React 18            |
| Build      | Vite 5              |
| Routing    | React Router 6      |
| Styling    | CSS Modules + design tokens |
| Data       | In-memory + `localStorage` (no backend) |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Install and run

```bash
# Clone the repo
git clone https://github.com/AtharvaBarche/JobNotification.git
cd JobNotification

# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

### Other scripts

```bash
npm run build   # Production build → dist/
npm run preview # Serve the production build locally
```

---

## Project Structure

```
JobNotification/
├── index.html              # Entry HTML, theme script, fonts
├── package.json
├── vite.config.js
├── DESIGN_SYSTEM.md        # Design tokens and guidelines
├── README.md
└── src/
    ├── main.jsx            # React root + global CSS
    ├── App.jsx             # Router + providers + routes
    ├── data/
    │   └── jobs.js         # Demo job listings (static)
    ├── lib/
    │   ├── preferences.js  # Load/save user preferences (localStorage)
    │   ├── savedJobs.js    # Saved job IDs (localStorage)
    │   ├── jobStatus.js    # Application status + history (localStorage)
    │   ├── matchScore.js   # Match score calculation
    │   └── digest.js       # Daily digest storage + top-10 generation
    ├── context/
    │   ├── ThemeContext.jsx
    │   └── ToastContext.jsx
    ├── components/
    │   ├── AppShell.jsx    # Header nav + layout
    │   ├── ManageLayout.jsx   # Page layout: header, sidebar, main, tabs, toolbar
    │   ├── FilterSidebar.jsx  # Filters + collapsible sections
    │   ├── JobRow.jsx      # Single job row (checkbox, title, meta, stats, actions)
    │   ├── JobModal.jsx
    │   ├── StatusSelect.jsx
    │   ├── Toast.jsx
    │   └── ThemeToggle.jsx
    ├── design-system/      # Buttons, Card, Input, Badge, EmptyState, etc.
    └── pages/
        ├── Landing.jsx
        ├── Dashboard.jsx   # Find Jobs
        ├── Saved.jsx
        ├── Digest.jsx
        ├── Settings.jsx
        ├── PostJobs.jsx
        ├── Proof.jsx
        ├── NotFound.jsx
        └── ...
```

---

## Routes

| Path           | Page        | Description                          |
|----------------|------------|--------------------------------------|
| `/`            | Landing    | Hero, search, trust section, features |
| `/dashboard`   | Find Jobs  | Job list + filters + match score     |
| `/saved`       | Saved      | Saved jobs + filters                 |
| `/digest`      | Digest     | Generate/view daily top 10           |
| `/settings`    | Settings   | Preferences for matching             |
| `/post-jobs`   | Post Jobs  | Placeholder post-a-job form          |
| `/proof`       | Proof      | Placeholder (artifact collection)    |
| `/jt/07-test`  | TestChecklist | Internal test checklist           |
| `/jt/08-ship`  | Ship       | Internal ship checklist              |
| `*`            | NotFound   | 404 page                             |

---

## Data and Storage

- **Jobs** — Static list in `src/data/jobs.js` (no API). Each job has: id, title, company, location, mode, experience, skills, source, postedDaysAgo, salaryRange, applyUrl, description.
- **Preferences** — Stored in `localStorage` under `jobTrackerPreferences` (role keywords, locations, mode, experience, skills, minMatchScore).
- **Saved jobs** — List of job IDs in `jobTrackerSavedIds`.
- **Application status** — Per-job status (Not Applied, Applied, Rejected, Selected) in `jobTrackerStatus`; recent updates in `jobTrackerStatusUpdates`.
- **Digest** — One digest per day in `jobTrackerDigest_YYYY-MM-DD`.
- **Theme** — `jobTrackerTheme`: `"light"` or `"dark"`.

All of this is client-side only; there is no server or database.

---

## Match Score

The app computes a **match score (0–100)** for each job using your settings:

| Rule                    | Points |
|-------------------------|--------|
| Role keyword in title   | +25    |
| Role keyword in description | +15 |
| Preferred location match | +15  |
| Preferred work mode match | +10  |
| Experience level match  | +10    |
| Skills overlap (any)    | +15    |
| Posted ≤ 2 days ago    | +5     |
| Source is LinkedIn     | +5     |

Scores are capped at 100. The digest uses this score to show the top 10 jobs for the day.

---

## Design

- **Design system** — See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) for colors, spacing, and typography.
- **Theme** — Light and dark themes via CSS variables in `src/design-system/tokens/theme.css`.
- **Layout** — Find Jobs, Saved, Digest, Settings, and Post Jobs use a shared **ManageLayout**: header (title + primary action + settings icon), optional sidebar (filters), main area with tabs/toolbar and content.

---

## License

Private/project use. Adjust as needed for your repo.
