# CyberShield-X | Cyber Threat Intelligence & Security Operations Platform
## 🌐 Live Prototype

[CyberShield-X – Live Dashboard](https://sentinelcore-platform.vercel.app/)
A full-featured cybersecurity SOC (Security Operations Center) platform built with React. It looks and works like a real product that security teams use to monitor threats, investigate alerts, and respond to incidents. Everything updates in real time events stream in, charts move, metrics change so it feels alive, not like a static demo.

You can try different user roles (SOC Analyst, Executive, Compliance Officer, etc.) and the navigation, dashboards, and permissions change based on who you are.

---

## What is This

This is a frontend-only web application. There is no backend server. All the data comes from a built-in mock data layer that generates realistic cybersecurity events, alerts, incidents, and metrics. The live data system uses singleton timers and `useSyncExternalStore` so everything stays in sync without the flickering problems you get from multiple independent timers.

The idea is to show what a production SOC platform looks like — the kind of tool that security analysts sit in front of for 8-12 hours a day. So the design is calm, data-dense, and easy on the eyes. No flashy animations, no "hacker movie" aesthetics.

---

## Pages and Features

### Public Pages

- **Landing Page** (`/`) — Product introduction with live data previews. The event stream, metrics, threat map preview, and MITRE coverage bars all update in real time, right on the marketing page. This is not a static mockup — it pulls from the same live data engine as the app itself.

- **Login Page** (`/login`) — Pick a role and sign in. Each role has different permissions, so the sidebar and available pages change.

### Application Pages (after sign-in)

| Page | Path | What it Does |
|------|------|-------------|
| Executive Dashboard | `/app/executive` | Security posture score, alert trends (area chart), severity breakdown (pie chart), department risk scores (bar chart), compliance overview, operational health status. All charts are interactive. The posture score drifts slowly in real time. |
| SOC Dashboard | `/app/soc` | The main analyst view. Live alert queue with sortable status filters, hourly alert volume chart, team status with online/busy indicators, open investigations table, network activity chart, system health indicators. New alerts appear while you watch. |
| Alerts | `/app/alerts` | Full alert management. Status filter chips with live counts, searchable table with severity/status filters, detail panel that opens on click. New alerts arrive automatically every few seconds with a highlight animation. You can acknowledge alerts from the detail panel. |
| Incidents | `/app/incidents` | Incident list with status filtering (open, investigating, contained, resolved, closed). Click any incident to see the timeline, affected assets, assignee, and time-to-detect/time-to-respond metrics. |
| Threat Intelligence | `/app/threat-intel` | Threat actor profiles with cards showing origin, motivation, sophistication level, confidence score, targeted sectors, and known TTPs (MITRE technique IDs). Click a card to see the full profile. |
| IOC Explorer | `/app/ioc-explorer` | Search and filter indicators of compromise (IPs, domains, hashes, URLs, emails). Filter by type. Click any IOC to see details. The "Enrich" button simulates a threat intelligence lookup — it shows a loading spinner, then displays a risk score, report count, and threat categories. |
| MITRE ATT&CK | `/app/mitre` | Interactive technique matrix organized by tactic columns. Each cell is color-coded by detection coverage (green = good, red = gaps). Click any technique to see the description, coverage percentage, and related incident count. Filter by tactic or search by name/ID. |
| Threat Map | `/app/threat-map` | SVG world map with animated attack flows between source and target cities. New attacks appear periodically. Click any flow to see details (type, source city, target city, event count). Filter by severity. Attack counts increment live. |
| Vulnerabilities | `/app/vulnerabilities` | CVE database with CVSS scores, exploit availability, patch status, and affected asset counts. Click any CVE to see the full description, CVSS vector, CWE ID, and affected products. |
| Assets | `/app/assets` | Asset inventory with type filters (workstation, server, network, cloud, mobile). Shows hostname, IP, OS, criticality, risk score (with color-coded bar), vulnerability count, owner, and location. |
| Log Explorer | `/app/logs` | Live log streaming. New log lines appear every ~1.6 seconds when streaming is active. You can pause/resume the stream. Filter by log level (error, warn, info, debug) and source. Search highlights matching text in log messages. Pagination for older entries. |
| Compliance | `/app/compliance` | Framework compliance scores (SOC 2, ISO 27001, NIST CSF, PCI DSS, HIPAA, GDPR) with a horizontal bar chart and individual framework cards showing passing/failing/N/A control counts. |
| Settings | `/app/settings` | Profile, security (password, 2FA, sessions), notification preferences (toggles), appearance (theme, density, date format), and integrations (SIEM, EDR, threat intel, ticketing, Slack). |

### Shared Features

- **Global Search** — Press `Cmd+K` (or `Ctrl+K`) anywhere to open a search modal. Type at least 2 characters to search across alerts, incidents, IOCs, and assets. Navigate results with arrow keys, press Enter to go.

- **Live Metrics Bar** — Below the header, shows current time (UTC), alerts per minute, active threats count, total events processed, and system health percentage. All values update automatically.

- **Live Event Stream** — Used in the SOC Dashboard and landing page. Shows a scrolling feed of security events (alerts, incidents, system updates, intel updates, scans) with severity badges and timestamps.

- **Toast Notifications** — Critical and high-severity events trigger a toast popup in the bottom-right corner. Toasts auto-dismiss after 6 seconds.

- **Notification Bell** — Shows unread count. Click to see recent notifications. Click a notification to navigate to the relevant page.

- **Collapsible Sidebar** — Full navigation with section grouping (Dashboards, Operations, Intelligence, Risk, Analytics, Governance, System). Collapses to icon-only mode on desktop. Slides out as an overlay on mobile.

---

## User Roles

When you log in, you pick one of these roles:

| Role | What They See |
|------|--------------|
| SOC Analyst | SOC Dashboard, Alerts, Incidents, Assets, Logs, general dashboards |
| Incident Responder | Everything the SOC Analyst sees, plus Threat Intel |
| Threat Intelligence Analyst | Alerts, Incidents, Threat Intel, IOC Explorer, MITRE ATT&CK, Threat Map |
| Security Manager | Almost everything — alerts, incidents, assets, logs, threat intel, reports, compliance |
| Compliance Officer | Compliance, Reports, Audit Logs, dashboards |
| Executive Viewer | Executive Dashboard, Reports |
| Administrator | Full access to everything |

The sidebar navigation adjusts automatically. Pages you do not have permission to see do not appear in the menu.

---

## How the Live Data Works

There is no WebSocket or real API server. Instead, the app uses a singleton pattern in `src/services/liveData.js`:

- **One timer per data domain** — Events, metrics, network activity, and the clock each have exactly one timer, no matter how many components are subscribed.
- **Reference counting** — The timer starts when the first component subscribes and stops when the last one unsubscribes.
- **`useSyncExternalStore`** — React's built-in mechanism for reading external state without tearing or extra re-renders. Every component that reads the same data domain gets the same snapshot.

This is the same pattern you would use with a real WebSocket connection. To switch from mock data to a real backend, you would only need to change the `tick()` functions inside `liveData.js` to read from a WebSocket instead of generating data with `Math.random()`.

---

## Tech Stack

| What | Why |
|------|-----|
| React 19 | UI framework |
| Vite 7 | Build tool, fast dev server, hot module replacement |
| Tailwind CSS 4 | Utility-first styling with `@utility` directives for component classes |
| React Router 7 | Client-side routing with hash-based navigation |
| Zustand 5 | Global state management (auth, sidebar, notifications, search) |
| Recharts 3 | Charts — area, bar, pie, all with tooltips |
| Lucide React | Icon library (consistent, tree-shakeable) |
| clsx + tailwind-merge | Conditional class name joining without conflicts |
| date-fns | Date formatting utilities |
| vite-plugin-singlefile | Bundles everything into a single HTML file for easy deployment |

No TypeScript. The project uses plain JavaScript with JSX.

---

## Project Structure

```
src/
├── App.jsx                          # Root component, routing setup
├── main.jsx                         # Entry point, renders App into #root
├── index.css                        # Tailwind imports, design tokens, @utility definitions
│
├── config/
│   ├── routes.js                    # All route paths in one place
│   └── chartTheme.js                # Chart colors, tooltip styles, axis tick config
│
├── data/
│   └── mock.js                      # All mock data (alerts, incidents, actors, IOCs, CVEs, assets, logs, etc.)
│
├── store/
│   └── useAppStore.js               # Zustand store with atomic selector hooks
│
├── services/
│   ├── liveData.js                  # Singleton event/metrics/network/clock generators
│   └── api.js                       # IP reputation check (simulated)
│
├── hooks/
│   └── useRealtime.js               # useLiveClock, useLiveMetrics, useLiveEvents, useInterval, etc.
│
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx            # Shell: sidebar + header + metrics bar + main content area
│   │   ├── Sidebar.jsx              # Navigation sidebar with role-based filtering
│   │   └── Header.jsx               # Top bar: search, clock, notifications, logout
│   │
│   └── ui/
│       ├── ErrorBoundary.jsx        # Catches render errors, shows retry button
│       ├── LiveEventFeed.jsx        # Streaming event list with severity badges
│       ├── LiveMetrics.jsx          # Metrics bar, network chart, system health indicators
│       ├── LoadingScreen.jsx        # Spinner shown during lazy-load
│       ├── SearchModal.jsx          # Cmd+K search overlay
│       ├── SeverityBadge.jsx        # Colored severity labels and risk score helpers
│       └── Toast.jsx                # Toast notification system (provider + consumer)
│
└── pages/
    ├── LandingPage.jsx              # Public marketing page with live previews
    ├── LoginPage.jsx                # Role selector
    ├── ExecutiveDashboard.jsx       # KPIs, charts, compliance, operational health
    ├── SOCDashboard.jsx             # Alert queue, team status, hourly volume
    ├── AlertsPage.jsx               # Alert list + detail panel
    ├── IncidentsPage.jsx            # Incident list + detail panel
    ├── ThreatIntelPage.jsx          # Threat actor cards + profiles
    ├── IOCExplorer.jsx              # IOC search + enrichment
    ├── MitreAttackPage.jsx          # ATT&CK matrix + technique details
    ├── ThreatMapPage.jsx            # SVG world map with animated attack flows
    ├── VulnerabilitiesPage.jsx      # CVE table + detail panel
    ├── AssetsPage.jsx               # Asset inventory table
    ├── LogExplorer.jsx              # Live log stream with filters
    ├── CompliancePage.jsx           # Framework compliance scores
    └── SettingsPage.jsx             # Profile, security, notifications, appearance, integrations
```

---

## How to Run

You need Node.js 18 or later.

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

The dev server starts at `http://localhost:5173` (or whatever port Vite picks). Changes to any file will hot-reload instantly.

---

## Scripts

| Command | What it Does |
|---------|-------------|
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Build for production into `dist/` folder. Output is a single HTML file. |
| `npm run preview` | Serve the production build locally to check it before deploying |

---

## Build Output

Because of `vite-plugin-singlefile`, the production build creates one file: `dist/index.html`. All JavaScript, CSS, and assets are inlined into that file. You can open it directly in a browser, host it on any static server, or drop it into an S3 bucket.

The build is usually around 900KB (260KB gzipped).

---

## Design Decisions

### Color Palette

The dark theme uses a cool-slate scale with a slight blue undertone. This is intentional — security analysts look at this kind of interface for full work shifts, and warm or pure-gray tones cause more eye fatigue. The primary accent is cyan-blue (`#0ea5e9`), which feels technical and trustworthy without being generic stock-blue.

Severity colors follow the industry standard: red for critical, amber for high, yellow for medium, green for low, cyan for informational. These are the same colors used in most SIEM products, so they feel immediately familiar to anyone who works in security.

### Why Not TypeScript

The project was converted from TypeScript to plain JavaScript to reduce tooling complexity. All the logic, data flow, and component contracts are the same — just without type annotations. If you want to add TypeScript back, you can rename `.js` to `.ts` and `.jsx` to `.tsx` and add types gradually.

### Why Zustand Instead of Context

React Context re-renders every consumer when any value in the context changes. In a dashboard with live-updating metrics, notifications, and sidebar state, this would cause the entire UI to repaint on every metric tick. Zustand lets each component subscribe to just the slice of state it needs (like `useUnreadCount()` or `useSidebarCollapsed()`), so a metric update does not re-render the sidebar.

### Why `useSyncExternalStore`

The live data (events, metrics, network activity) lives outside React in plain JavaScript singletons. `useSyncExternalStore` is React's official way to read external mutable data safely. It prevents tearing (where different components show different values from the same source during a single render) and it automatically subscribes/unsubscribes without manual `useEffect` cleanup.

### Why Hash Router

The app uses `HashRouter` (`/#/app/alerts`) instead of `BrowserRouter` (`/app/alerts`). This is because the build output is a single HTML file that can be served from any static host without server-side URL rewriting. Hash-based routing works everywhere — S3, GitHub Pages, local file system, any CDN.

### Routing Architecture

All authenticated pages live under `/app/`. The router uses nested routes with `<Outlet />`, so the shell (sidebar, header, metrics bar) mounts once and only the page content swaps on navigation. This prevents the layout from unmounting and remounting on every page change, which would restart all the live data subscriptions.

All route paths are defined in `src/config/routes.js`. No component has a hardcoded path string. If you need to change a URL, you change it in one place.

---

## How to Replace Mock Data with Real APIs

The architecture is designed so you can swap in real backends without changing any UI components.

1. **Live events** — Open `src/services/liveData.js`. The `scheduleEventTick()` function currently generates random events. Replace it with a WebSocket or SSE listener that pushes events into `eventBuffer` and calls `eventListeners.forEach(l => l())`.

2. **Static data** — Open `src/data/mock.js`. Replace the exported arrays (`alerts`, `incidents`, `assets`, etc.) with API fetch calls. The page components just import these arrays, so you could turn them into async fetches with React Suspense or TanStack Query.

3. **IOC enrichment** — Open `src/services/api.js`. The `checkIPReputation()` function returns fake data. Replace it with a real call to AbuseIPDB, VirusTotal, or your internal threat intel API.

4. **Authentication** — Open `src/store/useAppStore.js`. The `login()` function currently picks from a hardcoded user profile list. Replace it with a real OAuth/SAML/API auth flow that sets the user and their permissions.

---

## Responsive Design

The app works on phones, tablets, and desktops:

- **Mobile** (< 640px) — Sidebar becomes a slide-out overlay with a hamburger menu. Tables scroll horizontally with a fade hint. Metrics bar is hidden to save space. Stat cards stack in 2 columns. Detail panels stack below the list instead of beside it. Input fields use 16px font to prevent iOS zoom. Touch targets are at least 44px.

- **Tablet** (640-1024px) — Sidebar is still overlay-based. Grids use 2-3 columns. Metrics bar shows up. Charts use reduced heights.

- **Desktop** (1024px+) — Sidebar is always visible and can be collapsed to icon-only. Full grid layouts with detail panels side-by-side. All metrics and clock are visible.

The CSS uses `100dvh` for the layout height (works correctly on mobile browsers where the address bar changes the viewport height), safe-area insets for notched phones, and `prefers-reduced-motion` to disable animations for users who need it.

---

## Accessibility

- Semantic HTML (`<nav>`, `<main>`, `<header>`, `<section>`, `<ul>`, `<li>`, `<button>`, `<table>`)
- Skip-to-content link (visible on keyboard focus)
- ARIA labels on icon-only buttons, the sidebar, the search modal, the notification panel
- Focus-visible outlines on all interactive elements
- Role attributes on radio groups, dialogs, alerts, and live regions (`aria-live="polite"`)
- Reduced motion support — all animations and transitions are suppressed when the OS setting is enabled
- Color contrast follows WCAG AA against the dark backgrounds

---

## Browser Support

Works in all modern browsers: Chrome, Firefox, Safari, Edge. The SVG threat map uses SMIL animations (`<animate>`) which work in all these browsers.

No IE11 support. The code uses ES2020+ features (optional chaining, nullish coalescing, `Array.from`, etc.).

---

## License

This project is licensed under the **MIT License**.
