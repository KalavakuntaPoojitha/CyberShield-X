# 📋 Incident Response Workflow Guide

> Standard Operating Procedures for the CyberSOC SIEM Platform.
> Based on NIST SP 800-61r2 and CERT-In guidelines.

---

## Incident Lifecycle

```
DETECT → TRIAGE → ESCALATE → CONTAIN → ERADICATE → RECOVER → CLOSE → REVIEW
```

**Status flow in SIEM:** `OPEN → INVESTIGATING → CONTAINED → RESOLVED`

---

## Severity Classification

| Severity | Definition | Response SLA |
|----------|-----------|--------------|
| CRITICAL | Active exploit, confirmed breach, data exfiltration in progress | < 15 min |
| HIGH | Likely compromise, high-risk vulnerability exploited | 1 hour |
| MEDIUM | Suspicious activity, potential indicator | 4 hours |
| LOW | Informational, policy violation, low-risk indicator | 24 hours |

**Golden Rules:**
- C2 detection → Isolate host within **15 minutes** (Golden Hour principle)
- Ransomware → **DO NOT REBOOT** — disconnect from network immediately
- Data breach → Notify DPO within **72 hours** (DPDPA 2023 requirement)

---

## Phase 1 — Detection & Analysis

### Alert Triage Checklist

```
[ ] Note alert ID, timestamp, severity, source IP
[ ] Check if source IP is in IOC repository
[ ] Check if source IP has previous alert history
[ ] Determine if destination asset is critical or non-critical
[ ] Verify alert is not a false positive (check rule logic)
[ ] Search for correlated events in the same time window
[ ] Calculate CVSS score if vulnerability-related
[ ] Assign priority: Critical/High = immediate, Medium/Low = queue
```

### Evidence Collection

```
Network Evidence:
  [ ] Full packet capture (pcap) if available
  [ ] Firewall logs for source IP (24h window)
  [ ] DNS query logs for affected host
  [ ] NetFlow/IPFIX data

Host Evidence:
  [ ] Running process list: ps aux / tasklist
  [ ] Active connections: netstat -tulnp / ss -tulnp
  [ ] Recently modified files: find / -mmin -60 2>/dev/null
  [ ] Scheduled tasks: crontab -l / schtasks /query
  [ ] System logs: /var/log/syslog, /var/log/auth.log

Application Evidence:
  [ ] WAF logs for the affected endpoint
  [ ] Application error logs
  [ ] Database query logs (if SQLi suspected)
```

---

## Phase 2 — Containment

### Short-Term Containment

```
CRITICAL INCIDENTS:
  [ ] Block source IP at perimeter firewall
  [ ] Add source IP to WAF blocklist
  [ ] Disable compromised user accounts
  [ ] Isolate affected host (remove from network, keep powered on)
  [ ] Preserve memory: dump RAM before any other action
  [ ] Notify SOC Lead

HIGH INCIDENTS:
  [ ] Block source IP at firewall
  [ ] Reset passwords for targeted accounts
  [ ] Increase monitoring on affected systems
```

### Network Containment Commands

```bash
# Linux — Block source IP
iptables -A INPUT -s 185.220.101.42 -j DROP
iptables -A OUTPUT -d 185.220.101.42 -j DROP

# Windows — Block via Windows Firewall
netsh advfirewall firewall add rule name="BLOCK_C2" dir=out action=block remoteip=89.248.165.12

# DNS Sink — Block malicious domain
echo "127.0.0.1 evil.corp.ru" >> /etc/hosts
```

### Memory Acquisition

```bash
# Linux — LiME
sudo insmod lime.ko "path=/mnt/usb/memory.lime format=lime"

# Windows — WinPMem
winpmem.exe /output memory.raw

# Hash immediately
sha256sum memory.lime > memory.lime.sha256
```

---

## Phase 3 — Eradication

```
[ ] Identify all malicious files and hashes
[ ] Check persistence mechanisms (cron, registry Run keys, services, startup)
[ ] Remove malicious files (preserve copy first)
[ ] Delete persistence entries
[ ] Remove malicious user accounts
[ ] Revoke and rotate all potentially compromised credentials
[ ] Scan for additional backdoors or webshells
[ ] Patch exploited vulnerability
```

---

## Phase 4 — Recovery

```
[ ] Verify all malicious artifacts removed
[ ] Restore from clean backup if system integrity suspect
[ ] Verify backup integrity before restoration (hash check)
[ ] Test system functionality before reconnecting to network
[ ] Monitor closely for 72 hours after recovery
[ ] Rotate ALL passwords
[ ] Update and patch before going live
```

---

## Phase 5 — Post-Incident

### Lessons Learned Meeting (within 7 days)

```
Agenda:
  1. Timeline review
  2. Detection: Was MTTD within SLA?
  3. Response: Was containment within SLA?
  4. Root cause: What gap allowed this?
  5. Action items with owners and deadlines
```

### Key Metrics

```
MTTD (Mean Time to Detect):  Target < 24h (alert to detection)
MTTR (Mean Time to Respond): Target < 4h (alert to containment)
False Positive Rate:         Target < 10%
```

---

## CERT-In Reporting (India)

For incidents involving government systems, critical infrastructure, or personal data:

- **Email:** incident@cert-in.org.in
- **Portal:** https://www.cert-in.org.in/
- **Deadline:** Within 6 hours for critical; 72 hours for data breaches

---

*Author: Rishabh Sankhla | CEH v13 | CyberSOC SIEM Platform v2.0 | 2026*
