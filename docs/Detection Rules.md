# ⚙️ Detection Rules Reference

> Complete documentation for all 8 detection rules in CyberSOC SIEM v2.0.
> Rules use Sigma-inspired pseudo-syntax.

---

## Rule 1 — SQL Injection Detection

```yaml
id: RULE-001
title: SQL Injection Attack Detected
severity: CRITICAL
tactic: Initial Access
technique: T1190
description: >
  Detects UNION SELECT, OR 1=1, comment sequences in HTTP request
  parameters and POST body. Threshold: 2+ matches within 60s.

detection:
  event_type: http_request
  condition:
    uri|re: "('|UNION|SELECT|OR 1=1|--|%27)"
    OR body|re: "(DROP|INSERT|EXEC|INFORMATION_SCHEMA)"
    AND status_code IN [200, 500]
  threshold:
    count > 2 WITHIN 60s
    GROUP BY: src.ip, dst.uri

false_positives:
  - Burp Suite / SQLmap during authorised testing
  - Developers testing SQL in dev environments

remediation:
  - Block source IP at WAF
  - Apply parameterised queries to endpoint
  - Review database query logs for exfiltration
  - DPDPA 2023 assessment if personal data accessed
```

---

## Rule 2 — Brute Force / Password Spray

```yaml
id: RULE-002
title: Brute Force Login Attempt
severity: HIGH
tactic: Credential Access
technique: T1110
description: >
  Detects brute-force and password spray by monitoring failed
  authentication events per source IP. Two thresholds: aggressive
  (5/60s) and slow spray (20/300s).

detection:
  event_type: authentication
  outcome: failure
  group_by: [src.ip, dst.service]
  thresholds:
    - count > 5 WITHIN 60s PER src.ip     # Aggressive brute force
    - count > 20 WITHIN 300s PER src.ip   # Slow password spray

remediation:
  - Block source IP at firewall
  - Enforce account lockout (5 attempts/10 min)
  - Implement MFA on targeted service
  - Reset credentials for targeted accounts
```

---

## Rule 3 — C2 Beacon Pattern

```yaml
id: RULE-003
title: Command and Control Beacon Detected
severity: CRITICAL
tactic: Command and Control
technique: T1071
description: >
  Detects periodic beaconing using statistical interval analysis.
  Catches Cobalt Strike, Meterpeter, and custom RATs.

detection:
  event_type: network_connection
  direction: outbound
  filter:
    dst.ip NOT IN trusted_destinations
    dst.port IN [80, 443, 4444, 8080, 8443]
  condition:
    interval BETWEEN 30 AND 300 seconds    # beacon jitter
    bytes_out_per_session < 1024
    beacon_regularity_score > 0.85

remediation:
  - IMMEDIATELY isolate affected host
  - Capture memory before reboot
  - Block C2 IP/domain at DNS sink and firewall
  - Hunt for same IOC across all endpoints
```

---

## Rule 4 — Port Scan Detection

```yaml
id: RULE-004
title: Network Port Scan Detected
severity: LOW
tactic: Reconnaissance
technique: T1046
detection:
  event_type: network_connection
  outcome: failed
  group_by: src.ip
  thresholds:
    - distinct_ports > 10 WITHIN 60s         # Vertical scan
    - distinct_hosts > 20 WITHIN 120s        # Horizontal scan
    - total_connections > 100 WITHIN 60s     # High-speed sweep
```

---

## Rule 5 — DNS Exfiltration / Tunneling

```yaml
id: RULE-005
title: DNS Tunneling / Data Exfiltration via DNS
severity: HIGH
tactic: Exfiltration
technique: T1048
detection:
  event_type: dns_query
  group_by: src.ip
  condition: ANY of:
    query_length > 50 chars           # encoded data in subdomain
    count > 100 WITHIN 60s            # high volume
    distinct_subdomains > 50 WITHIN 300s per domain
```

---

## Rule 6 — Lateral Movement via SMB

```yaml
id: RULE-006
title: Lateral Movement via SMB Admin Shares
severity: HIGH
tactic: Lateral Movement
technique: T1021
status: disabled   # Enable after whitelisting backup servers
detection:
  event_type: smb_connection
  share_name IN ['C$','ADMIN$','IPC$']
  filter:
    src.ip NOT IN domain_controllers
    src.ip NOT IN backup_servers
  threshold:
    distinct_dst_hosts > 3 WITHIN 300s per src.ip
```

---

## Rule 7 — Ransomware File Encryption

```yaml
id: RULE-007
title: Ransomware File Encryption Activity
severity: CRITICAL
tactic: Impact
technique: T1486
detection:
  event_type: file_modification
  ANY of:
    extension IN ['.locked','.encrypted','.crypt','.WNCRY','.enc']
    count > 100 WITHIN 60s per process
    shannon_entropy(file_content) > 7.5
  threshold: ALERT IMMEDIATELY

remediation:
  - DISCONNECT host — do NOT reboot
  - Memory may contain decryption keys
  - Restore from verified clean backup
  - Report to CERT-In if government data
```

---

## Rule 8 — Command Injection

```yaml
id: RULE-008
title: OS Command Injection Attempt
severity: CRITICAL
tactic: Execution
technique: T1059
detection:
  event_type: http_request
  parameter_value|re:
    "(&&|;\s*[a-z]|\$\(|`[^`]+`)"     # Shell metacharacters
    OR "/etc/passwd|/etc/shadow|/bin/bash"  # Unix paths
    OR "whoami|id\b|uname|netstat"         # OS commands
    OR "nc\s+-|bash\s+-i|ncat"           # Reverse shell
  threshold: ANY match = IMMEDIATE alert
```

---

## Custom Rule Development Guide

### Quality Checklist

```
[ ] False positive rate below 5% in testing?
[ ] Threshold calibrated to your baseline?
[ ] Clear remediation action defined?
[ ] MITRE tactic and technique mapped?
[ ] Tested against known-good traffic?
[ ] Documented with payload examples?
```

---

*Author: Rishabh Sankhla | CEH v13 | CyberSOC SIEM Platform v2.0 | 2026*
