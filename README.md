# EcoTrace Ghana

EcoTrace Ghana is a responsive civic technology platform for reporting environmental concerns, learning about environmental issues, and supporting transparent follow-up in Ghana.

It combines a community-facing reporting experience with a restricted agency workspace. Citizens can submit observations, explore environmental reports on a map, read awareness resources, and follow public case updates. Agency users can review submissions, maintain case timelines, record public updates, and monitor simulated environmental insights.

> **Demonstration project:** The reports, monitoring readings, agency account, and case data are fictional or seeded for demonstration. EcoTrace Ghana does not provide real-time monitoring, verify wrongdoing, or replace professional environmental assessment, public health guidance, or formal case management.

## Key features

### For communities

- Submit environmental reports with location details, descriptions, categories, and optional images.
- Browse, search, and filter public reports.
- Explore report locations and demonstration monitoring layers on an interactive Ghana map.
- View case status, public timelines, comments, and responsible-reporting guidance.
- Learn through a searchable awareness library covering land, water, forests, data, and community action.
- Review simulated environmental insights and clear explanations of their limitations.

### For authorised agency users

- Sign in to a dedicated agency workspace.
- View reporting and monitoring summaries.
- Search and filter the report register.
- Review case details and evidence summaries.
- Change report status and record official public updates.
- Add private internal case notes.
- Maintain case history and activity records.
- Restore or reset the demonstration dataset.

## Technology

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Lucide React
- Leaflet and React Leaflet
- Recharts
- Browser LocalStorage

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Install and run

```sh
npm install
npm run dev
```

Open the local address printed by Vite, typically `http://localhost:5173`.

### Production build

```sh
npm run lint
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Demo agency access

Visit `/agency/login` and use:

- Email: `admin@ecotrace.gh`
- Password: `EcoTrace@2026`

This authentication is browser-based demonstration logic only. It must not be treated as a production security system.

## Public routes

| Route | Purpose |
| --- | --- |
| `/` | Platform overview and recent reports |
| `/map` | Interactive environmental report and demonstration site map |
| `/reports` | Searchable and filterable public report register |
| `/reports/:id` | Public report details, timeline, updates, and comments |
| `/report` | Community report submission form |
| `/insights` | Simulated environmental readings and charts |
| `/awareness` | Environmental awareness articles |
| `/awareness/:slug` | Full awareness article |
| `/about` | Project purpose, principles, and limitations |

## Agency routes

| Route | Purpose |
| --- | --- |
| `/agency/login` | Demonstration agency sign-in |
| `/agency` | Agency overview |
| `/agency/reports` | Report register and filtering |
| `/agency/reports/:id` | Case review and status management |
| `/agency/monitoring` | Demonstration monitoring view |
| `/agency/analytics` | Reporting and case analytics |
| `/agency/activity` | Administrative activity history |
| `/agency/settings` | Workspace preferences and data reset |

Agency routes are protected in the browser interface. Private notes remain excluded from public pages.

## Project structure

```text
src/
├── admin/
│   ├── components/       # Agency layout and shared page components
│   └── pages/            # Agency workspace routes
├── components/           # Public UI, charts, and map components
├── pages/public/         # Public-facing route pages
├── styles/               # Application design system and responsive styles
├── utils/                # Shared constants and formatting helpers
├── data.js               # Seed reports, articles, and demonstration data
├── store.jsx             # Data state, browser persistence, and operations
├── useEcoTrace.js        # Application data hook
├── ecotrace-context.js   # React data context
├── App.jsx               # Browser router entry
└── AppRoutes.jsx         # Public and protected route definitions
```

## Data behaviour

- EcoTrace Ghana stores demonstration data in browser LocalStorage.
- Report submissions, comments, status changes, public updates, internal notes, and settings persist across page refreshes.
- Uploaded images are previewed locally and limited to three files of 850 KB each to reduce browser storage pressure.
- Use **Agency → Settings → Reset demonstration data** to restore seeded records while keeping the active admin session.
- Clearing site storage removes EcoTrace Ghana's local data and agency session.

## Map behaviour

The interactive map uses OpenStreetMap tiles. An internet connection is required to load those tiles. If tiles are unavailable, the application retains the illustrative Ghana fallback and approximate report locations.

## Responsible use

Community observations can support better-informed attention and follow-up, but they do not prove cause or responsibility. EcoTrace Ghana intentionally separates:

- **Reports** — observations or allegations from community contributors
- **Public updates** — formal updates recorded for public visibility
- **Internal notes** — agency-only case information
- **Risk indicators** — decision-support signals, not determinations of guilt

Any real deployment would require secure authentication, role-based access control, approved data handling, evidence verification, server-side storage, audit controls, legal review, and appropriate independent environmental testing.

## License

Add the project license before distributing EcoTrace Ghana outside this demonstration environment.
