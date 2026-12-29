# Contributing to CyberSOC SIEM Dashboard

Thank you for contributing! This project demonstrates practical cybersecurity skills.

## Ways to Contribute

**Bug Reports** — Open an issue with browser, steps to reproduce, expected vs actual.

**New Detection Rules** (Most Valuable):
1. Find `ruleSeed` array in `index.html`
2. Add your rule with the existing schema (name, sev, tactic, tech, desc, logic)
3. Include MITRE tactic/technique mapping
4. Submit PR with rule name and technique ID in title

**New Attack Types** — Find `ATYPES` array; add name, sev, tactic, tech, cat, payloads.

**MITRE Coverage** — Add missing techniques to `MITRE_FULL` array.

## Development Setup

```bash
git clone https://github.com/Rishi7714/cybersoc-siem-dashboard.git
cd cybersoc-siem-dashboard
open index.html   # No build step needed
```

## Code Style

- Vanilla JS only — no frameworks
- `const`/`let` — no `var`
- Keep single-file architecture
- Use `esc()` helper for all user-displayable strings
- Comment sections with `// ── SECTION ──` headers

## PR Checklist

- [ ] Tested in Chrome + Firefox
- [ ] No new external dependencies
- [ ] README updated if new features added
- [ ] CHANGELOG.md entry added
- [ ] New rules include MITRE mapping
- [ ] No console errors in default state

## Commit Format

```
feat: add DNS exfiltration detection rule (T1048)
fix: alert modal not closing on overlay click
docs: update MITRE coverage in README
```

Be professional, respectful, and educational. No offensive tools or exploit code.
