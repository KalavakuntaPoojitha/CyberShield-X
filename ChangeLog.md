# Changelog — CyberSOC SIEM Dashboard

All notable changes are documented here following [Keep a Changelog](https://keepachangelog.com/).

---

## [2.0.0] — 2026-06-28 — Major Feature Release

### Added
- **localStorage persistence** — all state (alerts, incidents, IOCs, rules, mentor replies) saved automatically with 2s debounce; restored on page load
- **Global Threat Map** — geo-IP visualisation of attacking IPs with country statistics bar chart
- **STIX 2.1 Export** — full bundle generation for IOC sharing; filter by type and confidence
- **Events/Min Sparkline** — 20-minute rolling history chart in Live Feed view
- **Feed CSV Export** — download raw event log as CSV
- **YAML Rule Export** — export detection rules in Sigma-compatible YAML format
- **Markdown Report Export** — download incident reports as `.md` files
- **VirusTotal IOC Lookup** — one-click VT link for all IOC types
- **Rule Test Button** — simulate rule hits to verify logic
- **DPDPA 2023 Compliance** — Dr. Ch A S Murty feedback covers Digital Personal Data Protection Act
- **Feed Protocol Filter** — filter live feed by HTTP/SSH/DNS/SMB/RDP
- **IOC Confidence Filter** — filter IOC repository by High/Medium/Low confidence
- **Real Payload Examples** — each alert type shows actual malicious payloads
- **Forensic Evidence Chain** — per-incident evidence log (log entries, EDR alerts, captures)
- **Threat Level Indicator** — header badge auto-updates: CRITICAL/HIGH/MEDIUM/LOW
- **Incident Severity Borders** — colour-coded left border on incident cards
- **Storage Usage Indicator** — sidebar shows localStorage utilisation
- **IOC Tags System** — tag-based categorisation for IOC entries
- **15th Attack Type** — WAF Bypass (Defense Evasion, T1027) added to simulation
- **LDAP Enumeration** — 13th attack type covering Discovery, T1018
- **IOC Email Type** — Email indicator support in repository
- **IOC Linked Incidents** — IOCs can be linked to specific incidents
- **Mentor Organisation Info** — added org/batch context to mentor profiles
- **MTTD Display** — Mean Time to Detect shown in dashboard stats

### Changed
- Alert generation interval: 4000ms → 4500ms (reduces CPU on idle)
- Feed generation interval: 600ms → 650ms
- Max alerts in state: 100 → 200
- Max feed lines in DOM: 150 → 200
- Feed lines in state: 500 → 800
- Stat card numbers now animate on update
- Incident cards now have coloured left border by severity
- IOC rows show tags inline below actor name
- Feed lines show protocol in separate column
- Navbar badge counts now include proper severity filter
- Report builder: org field added, evidence section added, lessons learned added
- All export filenames now include Unix timestamp

### Fixed
- Alert modal closing when clicking overlay (works correctly now)
- Incident select dropdowns not syncing across views
- Timeline not rendering when "all" is selected with no incidents
- Sparkline not initialising on page load
- Rule stats not updating after save
- Badge count including dismissed alerts

---

## [1.0.0] — 2026-06-01 — Initial Release

### Added
- Live Dashboard with real-time stat counters and attack distribution charts
- Alert Queue — 12 attack types, live generation every 4 seconds
- Detection Rules Engine — 8 Sigma-style rules with MITRE mapping
- Incident Management — full Open → Investigating → Contained → Resolved lifecycle
- IOC Repository — 10 pre-seeded IOCs, searchable, filterable by type
- Event Timeline — per-incident kill chain view with linked IOCs
- Incident Report Builder — auto-generated CERT-In compatible reports with print support
- MITRE ATT&CK Matrix — 24 techniques mapped, active detections highlighted
- Mentor Review System — feedback from Shivam Agarwal (UptoSkills) and Dr. Ch A S Murty (CDAC ISEA)
- Live Event Feed — ~100 events/minute, pause/filter/clear controls
- JSON export for incidents
- Single-file zero-dependency architecture

---

## [Planned] — v2.1.0

- [ ] WebSocket connector for real SIEM integration
- [ ] PDF export (client-side rendering)
- [ ] Elasticsearch query builder UI
- [ ] Alert correlation engine (group related alerts into incidents automatically)
- [ ] Custom IOC import via CSV upload
- [ ] Dark/light theme toggle
- [ ] Keyboard shortcuts (j/k navigation, e=escalate, d=dismiss)
- [ ] Alert sound notifications (toggleable)
- [ ] Incident severity auto-suggestion based on rule hits
- [ ] MITRE navigator-style heat map export
