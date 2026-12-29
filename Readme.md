# 🛡️ CyberSOC — Live SIEM Dashboard v2.0

![SIEM](https://img.shields.io/badge/Type-SIEM%20Dashboard-red?style=flat&logo=shield&logoColor=white)
![Tech](https://img.shields.io/badge/Tech-Pure%20HTML%2FCSS%2FJS-blue?style=flat&logo=javascript&logoColor=white)
![Live](https://img.shields.io/badge/Status-Live%20Demo-brightgreen?style=flat)
![Author](https://img.shields.io/badge/Author-Rishabh%20Sankhla-00ccff?style=flat)
![CEH](https://img.shields.io/badge/Cert-CEH%20v13-orange?style=flat)
![CRTOM](https://img.shields.io/badge/Cert-CRTOM-purple?style=flat)
![TryHackMe](https://img.shields.io/badge/TryHackMe-Top%202%25-red?style=flat)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)
![Version](https://img.shields.io/badge/Version-2.0.0-cyan?style=flat)

> A **fully functional Security Operations Centre (SOC) SIEM Dashboard** built as a
> single-file zero-dependency web application. Features live event simulation, real
> Sigma-style detection rules, full NIST IR lifecycle management, IOC repository with
> VirusTotal integration, STIX 2.1 export, geolocation threat map, CERT-In compatible
> report builder, and a mentor feedback/revision system.

**🌐 Live Demo:** [rishi7714.github.io/cybersoc-siem-dashboard](https://rishi7714.github.io/cybersoc-siem-dashboard)

---

## 📸 Screenshots

| Dashboard | Alert Queue | Incident Detail |
|-----------|-------------|-----------------|
| Live stats, attack charts, MITRE widget | Full triage with MITRE mapping | Status workflow + evidence chain |

| Detection Rules | IOC Repository | Mentor Review |
|----------------|----------------|---------------|
| 8 Sigma-style rules, enable/disable/test | IOC tracking + VirusTotal links | Scored feedback with revision workflow |

| Threat Map | STIX Export | Report Builder |
|-----------|-------------|----------------|
| Geolocation of attacking IPs | STIX 2.1 bundle download | CERT-In compatible auto-reports |

---

## 📑 Table of Contents

- [What This Is](#what-this-is)
- [New in v2.0](#new-in-v20)
- [Features](#features)
- [Live Detection Rules](#live-detection-rules)
- [SIEM Architecture](#siem-architecture)
- [Screens Overview](#screens-overview)
- [How to Run](#how-to-run)
- [MITRE ATT&CK Coverage](#mitre-attck-coverage)
- [IOC Management](#ioc-management)
- [Mentor Feedback System](#mentor-feedback-system)
- [Project Structure](#project-structure)
- [Technical Details](#technical-details)
- [Extending the Dashboard](#extending-the-dashboard)
- [Author](#author)

---

## 🧠 What This Is

A **portfolio-quality SOC SIEM dashboard** demonstrating practical cybersecurity skills:

- **Real-time event monitoring** — live event feed ~100 events/minute
- **Alert detection and triage** — 15 attack types, live generation every 4.5s
- **Incident management** — NIST SP 800-61r2 full lifecycle with evidence chains
- **IOC tracking** — repository with threat actor attribution + VirusTotal integration
- **MITRE ATT&CK mapping** — 24 techniques across all kill chain phases
- **Detection rule engine** — 8 Sigma-style rules with test functionality
- **Automated report generation** — CERT-In compatible reports with Markdown export
- **STIX 2.1 export** — structured threat intelligence for sharing
- **Geo threat map** — attacker IP geolocation visualisation
- **localStorage persistence** — state survives page refresh
- **Mentor review workflow** — scored feedback with response/revision tracking

Everything runs in a **single HTML file**. No server, no npm, no dependencies.

---

## ⚡ New in v2.0

| Feature | v1.0 | v2.0 |
|---------|------|------|
| localStorage persistence | ❌ | ✅ Session survives refresh |
| Global Threat Map | ❌ | ✅ Geo IP visualisation |
| STIX 2.1 Export | ❌ | ✅ Full bundle download |
| Events/Min sparkline | ❌ | ✅ Rolling 20-min history |
| Feed CSV export | ❌ | ✅ Download raw events |
| YAML rule export | ❌ | ✅ Sigma-compatible YAML |
| Markdown report export | ❌ | ✅ .md download |
| VirusTotal IOC lookup | ❌ | ✅ One-click VT links |
| Rule test button | ❌ | ✅ Simulate rule hits |
| DPDPA 2023 compliance | ❌ | ✅ In mentor feedback |
| Feed protocol filter | ❌ | ✅ HTTP/SSH/DNS/SMB etc |
| IOC confidence filter | ❌ | ✅ High/Medium/Low |
| Attack payloads | ❌ | ✅ Real payload examples |
| Evidence chain | ❌ | ✅ Per-incident evidence |
| Threat level indicator | ❌ | ✅ Header threat badge |

---

## ⚡ Features

### 📊 Live Dashboard
- Real-time counters: Critical Alerts, High Severity, Open Incidents, IOCs, Events/Min
- Threat level indicator: CRITICAL / HIGH / MEDIUM / LOW (auto-updates)
- Auto-refreshing alert table with severity colour coding
- Attack distribution bar chart (by attack category)
- Top attacking IP addresses chart
- Live event feed preview
- MITRE ATT&CK coverage quick-view

### 🚨 Alert Queue
- Live alert generation every 4.5 seconds (15 attack types)
- Search, filter by severity, filter by status
- One-click escalation: alert → incident (pre-fills all fields)
- One-click IOC extraction from alert
- Alert detail modal: raw log, geo info, MITRE mapping, recommendations
- JSON export of full alert queue
- Dismiss workflow for false positives

### ⚙️ Detection Rules Engine

Eight production-quality rules with real Sigma-style logic:

| Rule | MITRE | Severity | Hits/24h |
|------|-------|----------|----------|
| SQL Injection Detection | T1190 | CRITICAL | Live |
| Brute Force / Password Spray | T1110 | HIGH | Live |
| C2 Beacon Pattern | T1071 | CRITICAL | Live |
| Port Scan Detection | T1046 | LOW | Live |
| DNS Exfiltration / Tunneling | T1048 | HIGH | Live |
| Lateral Movement via SMB | T1021 | HIGH | Disabled |
| Ransomware Encryption Activity | T1486 | CRITICAL | Live |
| Command Injection Detection | T1059 | CRITICAL | Live |

- Enable/disable with toggle switch
- Test button simulates rule hits
- YAML export (Sigma-compatible format)
- Custom rule creation with full Sigma-style editor

### 📋 Incident Management

Three pre-loaded realistic incidents:
1. **SQL Injection Campaign on /login.php** — CRITICAL, Investigating, CVSS 9.8
2. **Brute Force Attack on SSH Service** — HIGH, Contained, CVSS 7.5
3. **C2 Beacon (Cobalt Strike) from Workstation-07** — CRITICAL, Open, CVSS 10.0

Each incident includes:
- Full 5-6 step attack timeline with timestamps
- MITRE ATT&CK technique mapping (up to 6 techniques)
- Linked IOCs with threat actor attribution
- Forensic evidence chain (log entries, EDR alerts, network captures)
- Specific remediation checklist
- Status workflow: Open → Investigating → Contained → Resolved
- Direct links to Timeline view and Report Builder

### 🔍 IOC Repository
- 12 pre-loaded IOCs (IPs, Hashes, Domains, URLs, Emails)
- IOC types: IP, MD5/SHA256 Hash, Domain, URL, Email
- Confidence scoring (High/Medium/Low)
- Threat actor attribution (APT28, Lazarus Group, REvil, LockBit, Fin7...)
- Tag system for categorisation
- Search and filter by type + confidence
- One-click VirusTotal lookup (opens VT in new tab)
- One-click copy to clipboard
- CSV export
- Add IOC directly from alert modal
- Linked to incidents

### 🌍 Global Threat Map
- Geolocation of attacking IPs visualised on world map
- Dot size proportional to alert count
- Country statistics bar chart
- Active attack origins list with flags
- Simulated geo intelligence data

### ⏱️ Event Timeline
- Per-incident forensic timeline with colour-coded events
- Cyber Kill Chain phase coverage bar (7 phases)
- Linked IOCs panel with threat actor attribution
- MITRE technique cards for each incident
- Incident summary with status and event count

### 📄 Incident Report Builder
- Select any incident and auto-generate professional report
- Configurable sections: Timeline, IOCs, MITRE, Remediation, Evidence, Lessons Learned
- Report classification: CONFIDENTIAL / INTERNAL / PUBLIC
- CERT-In compatible structure
- Print to PDF functionality
- Markdown export (.md download)

### 📦 STIX 2.1 Export
- Export IOC repository as STIX 2.1 bundle
- Filter by IOC type (IP, Hash, Domain, URL)
- Filter by confidence threshold (High/Medium/Low)
- Producer identity metadata
- JSON download
- Bundle statistics panel


### 🗺️ MITRE ATT&CK Matrix
- Full 24-technique matrix across all tactics
- Active detections highlighted in red with "● ACTIVE" label
- Click any cell to see technique detail as toast

### 💾 Persistence
- All state saved to `localStorage` automatically (2s debounce)
- Manual save button in header
- State restored on page load
- Storage usage indicator in sidebar
- Saves: alerts, incidents, IOCs, rules, mentor replies/scores

---

## 🔒 Live Detection Rules

### Rule 1 — SQL Injection (CRITICAL · T1190)
```yaml
event.type = 'http_request'
AND (
  uri|re: "('|UNION|SELECT|OR 1=1|--|%27)"
  OR body|re: "(DROP|INSERT|EXEC|INFORMATION_SCHEMA)"
)
AND status_code IN [200, 500]
THRESHOLD: count > 2 WITHIN 60s
GROUP BY: src.ip, dst.uri
```

### Rule 2 — Brute Force / Password Spray (HIGH · T1110)
```yaml
event.type = 'authentication'
AND event.outcome = 'failure'
GROUP BY src.ip, dst.service
THRESHOLD_1: count > 5 WITHIN 60s    -- Aggressive
THRESHOLD_2: count > 20 WITHIN 300s  -- Spray
```

### Rule 3 — C2 Beacon Pattern (CRITICAL · T1071)
```yaml
event.type = 'network_connection'
AND direction = 'outbound'
AND dst.ip NOT IN trusted_destinations
AND interval BETWEEN 30 AND 300 seconds
AND bytes_out_per_session < 1024
AND beacon_regularity_score > 0.85
```

### Rule 4 — Command Injection (CRITICAL · T1059)
```yaml
event.type = 'http_request'
AND parameter_value|re:
  '(&&|;\s*[a-z]|\$\(|`[^`]+`)'
  OR '/etc/passwd|/bin/bash|whoami'
  OR 'nc -e|bash -i|ncat'
ALERT ON ANY MATCH — IMMEDIATE
```

### Rule 5 — Ransomware Encryption (CRITICAL · T1486)
```yaml
event.type = 'file_modification'
AND (
  extension IN ['.locked','.encrypted','.crypt','.WNCRY']
  OR count > 100 WITHIN 60s per process
  OR shannon_entropy(content) > 7.5
)
ALERT IMMEDIATELY
```

---

## 🏗️ SIEM Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    CyberSOC SIEM Platform v2.0                   │
│                    Single-File Architecture                       │
│                                                                   │
│  ┌──────────────┐   ┌───────────────┐   ┌────────────────────┐  │
│  │ Event Engine │   │ Detection     │   │ Alert Queue        │  │
│  │ 650ms interval│──►│ Rules Engine  │──►│ & Triage           │  │
│  │ ~100 evt/min │   │ 8 Sigma rules │   │ 15 attack types    │  │
│  └──────────────┘   └───────────────┘   └────────┬───────────┘  │
│                                                   │              │
│  ┌────────────────────────────────────────────────▼──────────┐  │
│  │              Incident Management Platform                   │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐   │  │
│  │  │ Incidents │ │ Timeline │ │   IOC    │ │   MITRE    │   │  │
│  │  │ NIST IR  │ │ Kill Chain│ │ Repo+VT  │ │ ATT&CK 24  │   │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────────┘   │  │
│  └───────────────────────────────┬────────────────────────────┘  │
│                                  │                               │
│  ┌───────────────────────────────▼────────────────────────────┐  │
│  │              Reporting & Intelligence Layer                  │  │
│  │  ┌────────────────┐  ┌──────────────┐  ┌────────────────┐  │  │
│  │  │ Report Builder │  │ STIX 2.1     │  │ Mentor Review  │  │  │
│  │  │ CERT-In style  │  │ IOC Export   │  │ Feedback+Score │  │  │
│  │  └────────────────┘  └──────────────┘  └────────────────┘  │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌──────────────────────────┐  ┌───────────────────────────────┐ │
│  │ Global Threat Map        │  │ localStorage Persistence       │ │
│  │ Geo IP visualisation     │  │ Auto-save · State restore      │ │
│  └──────────────────────────┘  └───────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🖥️ Screens Overview

| Screen | Key Features |
|--------|-------------|
| Dashboard | Live stats, recent alerts, attack distribution, MITRE widget |
| Live Feed | Real-time events, protocol filter, CSV export, EPM sparkline |
| Threat Map | Geo IP map, country stats, active origins list |
| Alert Queue | Full triage, escalation, IOC extraction, JSON export |
| Detection Rules | 8 rules, enable/disable, test, YAML export, custom creation |
| MITRE ATT&CK | 24-technique matrix, active detection highlights |
| Incidents | Full lifecycle, evidence chains, timeline/report shortcuts |
| IOC Repository | IOC tracking, VT lookup, confidence filter, CSV/STIX export |
| Event Timeline | Kill chain bar, forensic timeline, linked IOCs, techniques |
| Report Builder | Auto-generated reports, print/PDF, Markdown export |
| STIX 2.1 Export | Bundle generation, type/confidence filter, JSON download |
| Mentor Review | Scored feedback, response system, revision tracking |

---

## 🚀 How to Run

### Option 1 — Direct (Simplest)
```bash
git clone https://github.com/Rishi7714/cybersoc-siem-dashboard.git
cd cybersoc-siem-dashboard
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Option 2 — Local Server
```bash
# Python
python3 -m http.server 8080
# Visit: http://localhost:8080

# Node.js
npx serve .
# Visit: http://localhost:3000
```

### Option 3 — GitHub Pages
```bash
git clone https://github.com/Rishi7714/cybersoc-siem-dashboard.git
cd cybersoc-siem-dashboard
git push origin main
# Enable: Settings → Pages → Source: main branch / root
# Live at: https://Rishi7714.github.io/cybersoc-siem-dashboard
```

**No dependencies required:**
- Zero npm packages · Zero pip installs
- No backend · No API keys
- Works offline · Works from file:// protocol

---

## 🗺️ MITRE ATT&CK Coverage

| Tactic | Technique | ID | Detected |
|--------|-----------|-----|----------|
| Reconnaissance | Active Scanning | T1595 | ✅ |
| Reconnaissance | Phishing for Info | T1598 | — |
| Initial Access | Phishing | T1566 | ✅ |
| Initial Access | Exploit Public App | T1190 | ✅ |
| Initial Access | External Remote Svc | T1133 | — |
| Execution | Command Scripting | T1059 | ✅ |
| Execution | Exploit Client | T1203 | — |
| Persistence | Boot Autostart | T1547 | ✅ |
| Persistence | Create System Svc | T1543 | — |
| Privilege Escalation | Exploit Priv Esc | T1068 | ✅ |
| Privilege Escalation | Process Injection | T1055 | — |
| Defense Evasion | Obfuscated Files | T1027 | ✅ |
| Defense Evasion | Impair Defenses | T1562 | — |
| Credential Access | Brute Force | T1110 | ✅ |
| Credential Access | Credential Dumping | T1003 | ✅ |
| Discovery | Network Svc Scan | T1046 | ✅ |
| Discovery | Remote System Disc. | T1018 | ✅ |
| Lateral Movement | Remote Svc (SMB) | T1021 | — |
| Lateral Movement | Lateral Transfer | T1570 | — |
| Collection | Local Data Collect | T1005 | ✅ |
| Command & Control | App Layer Protocol | T1071 | ✅ |
| Command & Control | Protocol Tunneling | T1572 | ✅ |
| Exfiltration | Exfil Alt Protocol | T1048 | ✅ |
| Impact | Data Encrypted | T1486 | ✅ |

**Coverage: 24/24 techniques mapped · 15/24 actively detected**

---

## 🔍 IOC Management

| Type | Example | VT Integration |
|------|---------|---------------|
| IP Address | 185.220.101.42 | ✅ /gui/ip-address/ |
| MD5 Hash | a1b2c3d4... | ✅ /gui/file/ |
| SHA256 Hash | deadbeef... | ✅ /gui/file/ |
| Domain | evil.corp.ru | ✅ /gui/domain/ |
| URL | http://bad.com/x.exe | ✅ /gui/url/ |
| Email | attacker@evil.ru | — |

Each IOC stores: type · value · threat actor · confidence · notes · tags · linked incident · date added

---


## 📁 Project Structure

```
cybersoc-siem-dashboard/
│
├── index.html                  ← Complete SIEM dashboard (single file, ~135 KB)
├── README.md                   ← This file
├── CHANGELOG.md                ← Version history
├── CONTRIBUTING.md             ← Contribution guidelines
├── LICENSE                     ← MIT License
│
├── docs/
│   ├── architecture.md         ← Technical architecture documentation
│   ├── detection-rules.md      ← Full detection rules reference
│   └── incident-workflow.md    ← NIST IR workflow SOPs
│
└── sample-data/
    ├── sample-alerts.json      ← Alert data format reference
    ├── sample-incidents.json   ← Incident data format reference
    └── sample-iocs.json        ← IOC data format with STIX note
```

---

## 🔧 Technical Details

| Aspect | Detail |
|--------|--------|
| **Frontend** | Pure HTML5, CSS3, Vanilla JavaScript (ES6+) |
| **Dependencies** | None — zero external libraries |
| **Fonts** | JetBrains Mono + Inter via Google Fonts |
| **State** | Single JS object `S` + `mentorData` array |
| **Persistence** | `localStorage` key: `cybersoc_siem_v2` |
| **Event Generation** | `setInterval` at 650ms (~92 events/min) |
| **Alert Generation** | `setInterval` at 4500ms, 32% probability |
| **File Size** | ~135 KB uncompressed, ~38 KB gzipped |
| **Browser Support** | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| **Responsive** | Yes — sidebar collapses on mobile |
| **Theme** | Dark only (SOC aesthetic) |

---

## 🛠️ Extending the Dashboard

### Add Real WebSocket Data
```javascript
const ws = new WebSocket('wss://your-siem.corp/events');
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'alert') {
    S.alerts.unshift({
      id: data.alert_id, time: data.timestamp,
      srcIP: data.src_ip, rule: data.rule_name,
      sev: data.severity, // ...
    });
    updateStats(); renderDashAlerts();
  }
};
```

### Connect to Elasticsearch
```javascript
async function queryElastic() {
  const resp = await fetch('https://elastic:9200/alerts/_search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: { range: { '@timestamp': { gte: 'now-5m' } } },
      sort: [{ '@timestamp': { order: 'desc' } }],
      size: 20
    })
  });
  const data = await resp.json();
  data.hits.hits.forEach(hit => S.alerts.unshift(parseElasticAlert(hit._source)));
}
setInterval(queryElastic, 5000);
```

---

## ⚠️ Disclaimer

> This is a **simulation tool** for educational and portfolio purposes.
> All event data, IP addresses, threat actors, and incidents are **fictional
> and randomly generated**. No real network traffic is monitored.
> IP addresses used are documentation ranges (RFC 5737) or known public
> threat intelligence examples. This tool does not collect, transmit,
> or store any real security data.

---

## 👤 Author

**Rishabh Sankhla**
- 🛡️ Certified Ethical Hacker (CEH v13) — EC-Council
- 🔴 CRTOM — Red Team Operations & Management
- 🏆 Top 2% Globally — TryHackMe (Risank7714)
- 🇮🇳 CDAC Master Trainer — MeitY ISEA Project Phase III
- 🎓 MCA 2024-2026 — ACMRC, Jodhpur (Bikaner Technical University)

**Connect:**
- 🔗 [LinkedIn](https://linkedin.com/in/rishabhsankhla771401)
- 🔒 [TryHackMe](https://tryhackme.com/p/Risank7714)
- 💻 [GitHub](https://github.com/Rishi7714)

---

## 📄 License

MIT License — Free to use, modify, and distribute with attribution.

---

*Built with purpose — not just to look like a SIEM, but to work like one.*

*CyberSOC SIEM v2.0 · June 2026*
