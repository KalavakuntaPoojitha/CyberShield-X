# 🏗️ Technical Architecture — CyberSOC SIEM v2.0

---

## System Overview

```
index.html (~135 KB)
├── <style>   — 700+ lines CSS (dark theme, responsive, animations)
├── <body>    — 12 views, 5 modals, sidebar, header
└── <script>  — 900+ lines JS (state, events, rendering, persistence)
```

---

## State Management

```javascript
// Single global state object
const S = {
  alerts:        [],    // Alert queue (max 200, FIFO)
  incidents:     [],    // Incident cases
  iocs:          [],    // IOC repository
  rules:         [],    // Detection rules
  feedLines:     [],    // Live event feed (max 800)
  paused:        false, // Live feed pause state
  alertIdCounter: 1,    // Auto-increment alert ID
  incCounter:     1,    // Incident ID counter
  eventCount:     0,    // Total events generated
  eventsPerMin:   0,    // Current EPM rate
  eventsThisMin:  0,    // Counter for current minute
  epmHistory:     [],   // 20-minute EPM rolling history
  critLastHour:   0,    // Critical alerts last hour
};

// Mentor data (separate to allow score mutation)
let mentorData = JSON.parse(JSON.stringify(MENTOR_SEED));
```

---

## Event Generation Engine

```javascript
// 10 event templates, fires every 650ms (~92 events/min)
const EVT_TEMPLATES = [
  (ip, p) => ({ msg: `${ip} [${p}] connection to ${dest}`, lvl: 'INF' }),
  (ip)    => ({ msg: `AUTH: Failed login from ${ip}`,       lvl: 'WRN' }),
  (ip)    => ({ msg: `ALERT: Known malicious IP ${ip}`,     lvl: 'ALR' }),
  // ... 7 more templates
];

setInterval(() => {
  const tmpl = rnd(EVT_TEMPLATES)(rnd(IPS), rnd(PROTOS));
  addFeed(tmpl.msg, tmpl.lvl, proto, ip);
}, 650);
```

---

## Alert Detection Engine

```javascript
// 15 attack types, fires every 4500ms, 32% probability
setInterval(() => { if(Math.random() < 0.32) generateAlert(); }, 4500);

// Each alert: MITRE tactic, technique, severity, payload example
const ATYPES = [
  { name: 'SQL Injection Attack', sev: 'CRITICAL', tactic: 'Initial Access', tech: 'T1190', cat: 'SQLi', payloads: [...] },
  // ... 14 more attack types
];
```

---

## Data Structures

### Alert Object
```javascript
{
  id: 'ALT-0001',          // Auto-incremented
  time: '2026-06-28 14:22:01 UTC',
  srcIP: '185.220.101.42',
  rule: 'SQL Injection Attack',
  dest: 'web-server-01',
  sev: 'CRITICAL',          // CRITICAL|HIGH|MEDIUM|LOW
  count: 15,                // Hit count
  tactic: 'Initial Access', // MITRE tactic
  tech: 'T1190',            // MITRE technique
  cat: 'SQLi',              // Internal category
  status: 'open',           // open|dismissed
  payload: "' UNION SELECT...", // Real payload example
}
```

### Incident Object
```javascript
{
  id: 'INC-0001',
  title: 'SQL Injection Campaign on /login.php',
  sev: 'CRITICAL',
  type: 'SQL Injection',
  status: 'investigating',  // open|investigating|contained|resolved
  srcIP: '185.220.101.42',
  target: 'web-server-01',
  analyst: 'Rishabh Sankhla',
  cvss: '9.8',
  created: '2026-06-28 14:00:00 UTC',
  desc: 'Description...',
  timeline: [{ time, title, desc, color }],
  mitre_tactics: ['T1190', 'T1078'],
  iocs: ['185.220.101.42'],
  evidence: ['Apache access.log: ...'],
  remediation: ['Apply parameterised queries...'],
}
```

### IOC Object
```javascript
{
  id: 'IOC-001',
  type: 'IP',         // IP|Hash|Domain|URL|Email
  val: '185.220.101.42',
  actor: 'APT28',
  conf: 'High',       // High|Medium|Low
  notes: 'SQLi source...',
  linked: 'INC-0001', // Linked incident ID
  added: '2026-06-28 14:22:00 UTC',
  tags: ['sql-injection', 'tor'],
}
```

---

## Persistence Layer

```javascript
// Auto-save with 2s debounce on every state mutation
function autoSave() {
  clearTimeout(_ast);
  _ast = setTimeout(saveState, 2000);
}

// localStorage key: 'cybersoc_siem_v2'
// Saves: alerts(50), incidents, iocs, rules, mentor data
// Max ~5MB per localStorage spec
```

---

## Performance Profile

| Metric | Value |
|--------|-------|
| Initial load | < 200ms |
| Event generation | ~92/minute |
| Alert generation | ~4-5/minute |
| DOM updates | Every 650ms (feed), 5.5s (dashboard) |
| Memory usage | < 60MB (Chrome) |
| CPU at idle | < 3% |
| localStorage size | ~50-150 KB typical |

---

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Mobile Chrome | Latest | ✅ Responsive |
| IE 11 | Any | ❌ Not supported |

---

*Author: Rishabh Sankhla | CEH v13 | CyberSOC SIEM Platform v2.0 | 2026*
