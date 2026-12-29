// Realistic cybersecurity mock data used across all platform modules

// --- Analysts ---
export const analysts = [
  { id: 'a1', name: 'Sarah Chen', role: 'Senior SOC Analyst', avatar: 'SC', openCases: 4, resolvedToday: 7, status: 'available' },
  { id: 'a2', name: 'Marcus Webb', role: 'Incident Responder', avatar: 'MW', openCases: 2, resolvedToday: 3, status: 'busy' },
  { id: 'a3', name: 'Diana Torres', role: 'Threat Intel Analyst', avatar: 'DT', openCases: 6, resolvedToday: 5, status: 'available' },
  { id: 'a4', name: 'James Park', role: 'SOC Analyst', avatar: 'JP', openCases: 8, resolvedToday: 4, status: 'busy' },
  { id: 'a5', name: 'Aisha Patel', role: 'Security Engineer', avatar: 'AP', openCases: 1, resolvedToday: 9, status: 'available' },
  { id: 'a6', name: 'Robert Kim', role: 'SOC Manager', avatar: 'RK', openCases: 0, resolvedToday: 0, status: 'available' },
];

// --- Roles ---
export const userRoles = [
  { id: 'soc_analyst', name: 'soc_analyst', label: 'SOC Analyst', permissions: ['view_alerts', 'manage_alerts', 'view_incidents', 'view_assets', 'view_logs', 'view_dashboards'] },
  { id: 'incident_responder', name: 'incident_responder', label: 'Incident Responder', permissions: ['view_alerts', 'manage_alerts', 'view_incidents', 'manage_incidents', 'view_assets', 'view_logs', 'view_threat_intel', 'view_dashboards'] },
  { id: 'threat_intel', name: 'threat_intel', label: 'Threat Intelligence Analyst', permissions: ['view_alerts', 'view_incidents', 'view_threat_intel', 'manage_threat_intel', 'view_iocs', 'manage_iocs', 'view_dashboards'] },
  { id: 'security_manager', name: 'security_manager', label: 'Security Manager', permissions: ['view_alerts', 'view_incidents', 'view_assets', 'view_logs', 'view_threat_intel', 'view_reports', 'view_compliance', 'view_dashboards', 'manage_team'] },
  { id: 'compliance_officer', name: 'compliance_officer', label: 'Compliance Officer', permissions: ['view_reports', 'view_compliance', 'view_audit_logs', 'view_dashboards'] },
  { id: 'executive', name: 'executive', label: 'Executive Viewer', permissions: ['view_executive_dashboard', 'view_reports', 'view_dashboards'] },
  { id: 'admin', name: 'admin', label: 'Administrator', permissions: ['*'] },
];

// --- Alerts ---
export const alerts = [
  { id: 'ALT-001', title: 'Brute force login attempts from external IP', severity: 'high', status: 'new', source: 'IDS/IPS', timestamp: '2025-01-15T14:23:00Z', assignee: null, description: 'Multiple failed authentication attempts detected from 185.220.101.42 targeting RDP service on PROD-WEB-01.', category: 'Credential Access', mitreTactic: 'Credential Access', mitreTechnique: 'T1110.001', affectedAsset: 'PROD-WEB-01', count: 847 },
  { id: 'ALT-002', title: 'Suspicious PowerShell execution with encoded command', severity: 'critical', status: 'investigating', source: 'EDR', timestamp: '2025-01-15T14:18:00Z', assignee: 'Sarah Chen', description: 'Encoded PowerShell command detected executing on WORKSTATION-142. Command attempts to download and execute remote payload.', category: 'Execution', mitreTactic: 'Execution', mitreTechnique: 'T1059.001', affectedAsset: 'WS-142', count: 1 },
  { id: 'ALT-003', title: 'Data exfiltration to known C2 domain', severity: 'critical', status: 'new', source: 'NDR', timestamp: '2025-01-15T14:15:00Z', assignee: null, description: 'Outbound traffic to known command and control domain evil-update.xyz detected from internal host 10.0.15.89.', category: 'Exfiltration', mitreTactic: 'Command and Control', mitreTechnique: 'T1071.001', affectedAsset: 'SRV-DB-03', count: 23 },
  { id: 'ALT-004', title: 'Anomalous DNS query volume from single host', severity: 'medium', status: 'acknowledged', source: 'DNS Firewall', timestamp: '2025-01-15T14:10:00Z', assignee: 'Marcus Webb', description: 'Host WS-089 generating 15x normal DNS query volume. Possible DNS tunneling or beaconing activity.', category: 'Command and Control', mitreTactic: 'Command and Control', mitreTechnique: 'T1071.004', affectedAsset: 'WS-089', count: 14520 },
  { id: 'ALT-005', title: 'Privilege escalation via service account', severity: 'high', status: 'new', source: 'SIEM', timestamp: '2025-01-15T14:05:00Z', assignee: null, description: 'Service account svc_backup used to create new admin user on domain controller DC-01.', category: 'Privilege Escalation', mitreTactic: 'Privilege Escalation', mitreTechnique: 'T1078.002', affectedAsset: 'DC-01', count: 1 },
  { id: 'ALT-006', title: 'Lateral movement detected via SMB', severity: 'high', status: 'investigating', source: 'EDR', timestamp: '2025-01-15T13:55:00Z', assignee: 'Sarah Chen', description: 'Sequential SMB connections from compromised host WS-142 to multiple internal servers detected.', category: 'Lateral Movement', mitreTactic: 'Lateral Movement', mitreTechnique: 'T1021.002', affectedAsset: 'WS-142', count: 7 },
  { id: 'ALT-007', title: 'Malware signature detected: Cobalt Strike beacon', severity: 'critical', status: 'investigating', source: 'EDR', timestamp: '2025-01-15T13:48:00Z', assignee: 'Marcus Webb', description: 'Cobalt Strike beacon payload detected in memory on WORKSTATION-142. Process: rundll32.exe loading suspicious DLL.', category: 'Execution', mitreTactic: 'Execution', mitreTechnique: 'T1055.001', affectedAsset: 'WS-142', count: 1 },
  { id: 'ALT-008', title: 'Unusual outbound traffic on port 4444', severity: 'medium', status: 'new', source: 'Firewall', timestamp: '2025-01-15T13:40:00Z', assignee: null, description: 'Outbound connection on non-standard port 4444 from WS-067 to external IP 91.234.56.78.', category: 'Command and Control', mitreTactic: 'Command and Control', mitreTechnique: 'T1095', affectedAsset: 'WS-067', count: 3 },
  { id: 'ALT-009', title: 'Multiple failed VPN authentication attempts', severity: 'medium', status: 'resolved', source: 'VPN Gateway', timestamp: '2025-01-15T13:30:00Z', assignee: 'James Park', description: 'Account john.doe@company.com has 42 failed VPN login attempts from IP 203.0.113.45 in the last hour.', category: 'Credential Access', mitreTactic: 'Credential Access', mitreTechnique: 'T1110.003', affectedAsset: 'VPN-GW-01', count: 42 },
  { id: 'ALT-010', title: 'Unauthorized registry modification', severity: 'low', status: 'false_positive', source: 'EDR', timestamp: '2025-01-15T13:20:00Z', assignee: 'Aisha Patel', description: 'Registry key modification detected for persistence. Investigation revealed legitimate software update.', category: 'Persistence', mitreTactic: 'Persistence', mitreTechnique: 'T1547.001', affectedAsset: 'WS-201', count: 1 },
  { id: 'ALT-011', title: 'TLS certificate mismatch on internal service', severity: 'low', status: 'new', source: 'Network Monitor', timestamp: '2025-01-15T13:10:00Z', assignee: null, description: 'TLS certificate presented by internal service api.internal.corp does not match expected fingerprint.', category: 'Defense Evasion', mitreTactic: 'Defense Evasion', mitreTechnique: 'T1557', affectedAsset: 'SRV-API-02', count: 1 },
  { id: 'ALT-012', title: 'Suspicious scheduled task creation', severity: 'medium', status: 'new', source: 'EDR', timestamp: '2025-01-15T13:00:00Z', assignee: null, description: 'New scheduled task "WindowsUpdateCheck" created by non-admin user on WS-156 executing from temp directory.', category: 'Persistence', mitreTactic: 'Persistence', mitreTechnique: 'T1053.005', affectedAsset: 'WS-156', count: 1 },
];

// --- Incidents ---
export const incidents = [
  { id: 'INC-2025-001', title: 'Active Cobalt Strike Compromise — Finance Department', severity: 'critical', status: 'investigating', createdAt: '2025-01-15T14:00:00Z', updatedAt: '2025-01-15T14:25:00Z', assignee: 'Sarah Chen', alertCount: 4, affectedAssets: ['WS-142', 'SRV-FS-01', 'DC-01'], description: 'Coordinated attack involving initial access via phishing, Cobalt Strike beacon deployment, lateral movement, and attempted privilege escalation.', category: 'Intrusion', ttd: 23, ttr: 0 },
  { id: 'INC-2025-002', title: 'Potential Data Exfiltration via DNS Tunneling', severity: 'high', status: 'investigating', createdAt: '2025-01-15T13:30:00Z', updatedAt: '2025-01-15T14:10:00Z', assignee: 'Marcus Webb', alertCount: 2, affectedAssets: ['WS-089', 'SRV-DB-03'], description: 'Anomalous DNS query patterns consistent with DNS tunneling detected. Potential data exfiltration to external infrastructure.', category: 'Data Breach', ttd: 45, ttr: 0 },
  { id: 'INC-2025-003', title: 'Brute Force Campaign Targeting External Services', severity: 'medium', status: 'contained', createdAt: '2025-01-14T22:00:00Z', updatedAt: '2025-01-15T09:00:00Z', assignee: 'James Park', alertCount: 3, affectedAssets: ['PROD-WEB-01', 'VPN-GW-01'], description: 'Distributed brute force attack targeting RDP and VPN gateways. Source IPs traced to TOR exit nodes and known proxy infrastructure.', category: 'Brute Force', ttd: 15, ttr: 180 },
  { id: 'INC-2025-004', title: 'Unauthorized Access via Compromised Service Account', severity: 'high', status: 'open', createdAt: '2025-01-15T14:05:00Z', updatedAt: '2025-01-15T14:20:00Z', assignee: 'Diana Torres', alertCount: 1, affectedAssets: ['DC-01'], description: 'Service account svc_backup credentials appear compromised. Used to create unauthorized admin account.', category: 'Privilege Escalation', ttd: 10, ttr: 0 },
  { id: 'INC-2025-005', title: 'Phishing Campaign — HR Department Targeted', severity: 'medium', status: 'resolved', createdAt: '2025-01-13T10:00:00Z', updatedAt: '2025-01-14T16:00:00Z', assignee: 'Aisha Patel', alertCount: 8, affectedAssets: ['WS-301', 'WS-302', 'WS-305'], description: 'Targeted phishing campaign using fake benefits enrollment emails. Three users clicked links, credentials harvested. Passwords reset, accounts monitored.', category: 'Social Engineering', ttd: 35, ttr: 420 },
  { id: 'INC-2025-006', title: 'Ransomware Attempt Blocked on Endpoint', severity: 'high', status: 'resolved', createdAt: '2025-01-12T08:00:00Z', updatedAt: '2025-01-12T14:00:00Z', assignee: 'Sarah Chen', alertCount: 2, affectedAssets: ['WS-189'], description: 'LockBit 3.0 ransomware payload detected and blocked by EDR on single workstation. No encryption occurred. Root cause: malicious email attachment.', category: 'Malware', ttd: 5, ttr: 120 },
  { id: 'INC-2025-007', title: 'Supply Chain Risk — Compromised NPM Package', severity: 'medium', status: 'closed', createdAt: '2025-01-10T12:00:00Z', updatedAt: '2025-01-11T18:00:00Z', assignee: 'Marcus Webb', alertCount: 1, affectedAssets: ['SRV-DEV-01', 'SRV-DEV-02'], description: 'Malicious npm package detected in build pipeline. Package contained credential harvesting code. Removed and build artifacts purged.', category: 'Supply Chain', ttd: 120, ttr: 360 },
];

// --- Threat Actors ---
export const threatActors = [
  { id: 'ta1', name: 'APT-SHADOW PHOENIX', aliases: ['DarkVault', 'Group-48'], origin: 'East Asia', motivation: 'Espionage', sophistication: 'Advanced', firstSeen: '2019-03-15', lastSeen: '2025-01-15', targettedSectors: ['Finance', 'Defense', 'Technology'], ttps: ['T1566.001', 'T1059.001', 'T1055.001', 'T1071.001'], confidence: 92, activeCampaigns: 2, iocCount: 347 },
  { id: 'ta2', name: 'CRIMSON SERPENT', aliases: ['RedScale', 'ViperTeam'], origin: 'Eastern Europe', motivation: 'Financial', sophistication: 'Advanced', firstSeen: '2020-07-22', lastSeen: '2025-01-14', targettedSectors: ['Healthcare', 'Finance', 'Retail'], ttps: ['T1190', 'T1078', 'T1486', 'T1027'], confidence: 87, activeCampaigns: 1, iocCount: 213 },
  { id: 'ta3', name: 'GHOST PROTOCOL', aliases: ['PhantomNet'], origin: 'Unknown', motivation: 'Hacktivism', sophistication: 'Intermediate', firstSeen: '2022-01-10', lastSeen: '2025-01-13', targettedSectors: ['Government', 'Energy', 'Media'], ttps: ['T1190', 'T1059.001', 'T1562.001'], confidence: 74, activeCampaigns: 1, iocCount: 89 },
  { id: 'ta4', name: 'SILENT STORM', aliases: ['QuietRain', 'ZeroDayClub'], origin: 'Central Asia', motivation: 'Espionage', sophistication: 'Expert', firstSeen: '2017-11-03', lastSeen: '2025-01-12', targettedSectors: ['Defense', 'Aerospace', 'Government'], ttps: ['T1195.002', 'T1055.012', 'T1547.001', 'T1070'], confidence: 95, activeCampaigns: 3, iocCount: 512 },
  { id: 'ta5', name: 'NEON JACKAL', aliases: ['BrightByte'], origin: 'South America', motivation: 'Financial', sophistication: 'Basic', firstSeen: '2023-06-18', lastSeen: '2025-01-10', targettedSectors: ['Retail', 'Hospitality'], ttps: ['T1566.002', 'T1110'], confidence: 68, activeCampaigns: 0, iocCount: 45 },
];

// --- IOCs ---
export const iocs = [
  { id: 'ioc1', type: 'ip', value: '185.220.101.42', severity: 'high', confidence: 94, source: 'Internal Detection', firstSeen: '2025-01-15T14:00:00Z', lastSeen: '2025-01-15T14:23:00Z', tags: ['brute-force', 'tor-exit'], relatedIncidents: 1, threatActor: 'Unknown', status: 'active' },
  { id: 'ioc2', type: 'domain', value: 'evil-update.xyz', severity: 'critical', confidence: 98, source: 'Threat Intel Feed', firstSeen: '2025-01-10T00:00:00Z', lastSeen: '2025-01-15T14:15:00Z', tags: ['c2', 'cobalt-strike', 'apt'], relatedIncidents: 2, threatActor: 'APT-SHADOW PHOENIX', status: 'active' },
  { id: 'ioc3', type: 'hash', value: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2', severity: 'critical', confidence: 99, source: 'Malware Analysis', firstSeen: '2025-01-15T13:48:00Z', lastSeen: '2025-01-15T14:00:00Z', tags: ['cobalt-strike', 'beacon', 'dll'], relatedIncidents: 1, threatActor: 'APT-SHADOW PHOENIX', status: 'active' },
  { id: 'ioc4', type: 'ip', value: '91.234.56.78', severity: 'medium', confidence: 72, source: 'Threat Intel Feed', firstSeen: '2025-01-14T00:00:00Z', lastSeen: '2025-01-15T13:40:00Z', tags: ['suspicious', 'c2-candidate'], relatedIncidents: 1, threatActor: 'Unknown', status: 'active' },
  { id: 'ioc5', type: 'domain', value: 'cdn-analytics-tracker.com', severity: 'high', confidence: 88, source: 'OSINT', firstSeen: '2025-01-08T00:00:00Z', lastSeen: '2025-01-14T00:00:00Z', tags: ['phishing', 'credential-harvesting'], relatedIncidents: 1, threatActor: 'CRIMSON SERPENT', status: 'active' },
  { id: 'ioc6', type: 'url', value: 'https://cdn-analytics-tracker.com/benefits/enroll.php', severity: 'high', confidence: 91, source: 'Internal Detection', firstSeen: '2025-01-13T10:00:00Z', lastSeen: '2025-01-13T15:00:00Z', tags: ['phishing', 'hr-themed'], relatedIncidents: 1, threatActor: 'CRIMSON SERPENT', status: 'active' },
  { id: 'ioc7', type: 'hash', value: 'ef23ab45cd67ef89ab01cd23ef45ab67cd89ef01ab23cd45ef67ab89cd01ef23', severity: 'high', confidence: 96, source: 'Sandbox Analysis', firstSeen: '2025-01-12T08:00:00Z', lastSeen: '2025-01-12T08:00:00Z', tags: ['ransomware', 'lockbit'], relatedIncidents: 1, threatActor: 'CRIMSON SERPENT', status: 'active' },
  { id: 'ioc8', type: 'ip', value: '203.0.113.45', severity: 'medium', confidence: 65, source: 'VPN Logs', firstSeen: '2025-01-15T12:30:00Z', lastSeen: '2025-01-15T13:30:00Z', tags: ['brute-force', 'vpn'], relatedIncidents: 1, threatActor: 'Unknown', status: 'active' },
  { id: 'ioc9', type: 'email', value: 'hr-benefits@company-updates.net', severity: 'medium', confidence: 82, source: 'Email Gateway', firstSeen: '2025-01-13T09:00:00Z', lastSeen: '2025-01-13T11:00:00Z', tags: ['phishing', 'spoofed-sender'], relatedIncidents: 1, threatActor: 'Unknown', status: 'expired' },
  { id: 'ioc10', type: 'domain', value: 'malicious-npm-pkg.io', severity: 'medium', confidence: 78, source: 'Supply Chain Scanner', firstSeen: '2025-01-10T12:00:00Z', lastSeen: '2025-01-10T18:00:00Z', tags: ['supply-chain', 'npm'], relatedIncidents: 1, threatActor: 'Unknown', status: 'revoked' },
];

// --- CVEs ---
export const cves = [
  { id: 'CVE-2025-0024', title: 'Remote Code Execution in Apache Struts', cvss: 9.8, severity: 'critical', publishedDate: '2025-01-10', affectedProducts: ['Apache Struts 2.x', 'Apache Struts 6.x'], exploitAvailable: true, patchAvailable: true, affectedAssets: 3, description: 'A critical RCE vulnerability in Apache Struts allows unauthenticated attackers to execute arbitrary code via crafted OGNL expressions.', vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', cweId: 'CWE-94' },
  { id: 'CVE-2025-0187', title: 'SQL Injection in WordPress Plugin', cvss: 8.6, severity: 'high', publishedDate: '2025-01-12', affectedProducts: ['WP Contact Form 7 < 5.9.1'], exploitAvailable: true, patchAvailable: true, affectedAssets: 2, description: 'SQL injection vulnerability in Contact Form 7 plugin allows authenticated attackers to extract database contents.', vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H', cweId: 'CWE-89' },
  { id: 'CVE-2025-0342', title: 'Privilege Escalation in Linux Kernel', cvss: 7.8, severity: 'high', publishedDate: '2025-01-08', affectedProducts: ['Linux Kernel 6.7.x', 'Linux Kernel 6.8.x'], exploitAvailable: false, patchAvailable: true, affectedAssets: 45, description: "Local privilege escalation in the kernel's io_uring subsystem allows unprivileged users to gain root access.", vector: 'CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H', cweId: 'CWE-269' },
  { id: 'CVE-2025-0456', title: 'Authentication Bypass in Cisco IOS XE', cvss: 9.1, severity: 'critical', publishedDate: '2025-01-05', affectedProducts: ['Cisco IOS XE 17.x'], exploitAvailable: true, patchAvailable: false, affectedAssets: 8, description: 'Authentication bypass in web UI allows unauthenticated remote attackers to create privileged accounts on affected devices.', vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N', cweId: 'CWE-287' },
  { id: 'CVE-2025-0589', title: 'Cross-Site Scripting in Microsoft Exchange', cvss: 6.1, severity: 'medium', publishedDate: '2025-01-14', affectedProducts: ['Microsoft Exchange 2019 CU14'], exploitAvailable: false, patchAvailable: true, affectedAssets: 1, description: 'Reflected XSS vulnerability in OWA allows attackers to execute scripts in the context of authenticated users.', vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N', cweId: 'CWE-79' },
  { id: 'CVE-2025-0712', title: 'Buffer Overflow in OpenSSL', cvss: 7.5, severity: 'high', publishedDate: '2025-01-03', affectedProducts: ['OpenSSL 3.2.x', 'OpenSSL 3.1.x'], exploitAvailable: false, patchAvailable: true, affectedAssets: 67, description: 'Heap buffer overflow in X.509 certificate parsing can lead to denial of service or potential code execution.', vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H', cweId: 'CWE-120' },
];

// --- Assets ---
export const assets = [
  { id: 'ast1', hostname: 'PROD-WEB-01', ip: '10.0.1.10', type: 'server', os: 'Ubuntu 22.04 LTS', owner: 'DevOps Team', department: 'Engineering', criticality: 'critical', riskScore: 82, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 5, location: 'US-East DC' },
  { id: 'ast2', hostname: 'DC-01', ip: '10.0.0.5', type: 'server', os: 'Windows Server 2022', owner: 'IT Operations', department: 'IT', criticality: 'critical', riskScore: 91, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 2, location: 'US-East DC' },
  { id: 'ast3', hostname: 'WS-142', ip: '10.0.10.142', type: 'workstation', os: 'Windows 11 Pro', owner: 'John Smith', department: 'Finance', criticality: 'high', riskScore: 96, lastSeen: '2025-01-15T14:20:00Z', status: 'online', vulnerabilities: 3, location: 'HQ Floor 4' },
  { id: 'ast4', hostname: 'SRV-DB-03', ip: '10.0.2.30', type: 'server', os: 'RHEL 9.2', owner: 'DBA Team', department: 'Engineering', criticality: 'critical', riskScore: 78, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 4, location: 'US-East DC' },
  { id: 'ast5', hostname: 'WS-089', ip: '10.0.10.89', type: 'workstation', os: 'Windows 11 Pro', owner: 'Lisa Wang', department: 'Marketing', criticality: 'medium', riskScore: 64, lastSeen: '2025-01-15T14:15:00Z', status: 'online', vulnerabilities: 1, location: 'HQ Floor 3' },
  { id: 'ast6', hostname: 'VPN-GW-01', ip: '10.0.0.1', type: 'network', os: 'Palo Alto PAN-OS 11.1', owner: 'Network Team', department: 'IT', criticality: 'critical', riskScore: 45, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 0, location: 'US-East DC' },
  { id: 'ast7', hostname: 'SRV-API-02', ip: '10.0.1.22', type: 'server', os: 'Ubuntu 24.04 LTS', owner: 'DevOps Team', department: 'Engineering', criticality: 'high', riskScore: 35, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 1, location: 'US-West DC' },
  { id: 'ast8', hostname: 'WS-201', ip: '10.0.10.201', type: 'workstation', os: 'macOS Sonoma 14.2', owner: 'Mike Johnson', department: 'Design', criticality: 'low', riskScore: 12, lastSeen: '2025-01-15T14:10:00Z', status: 'online', vulnerabilities: 0, location: 'HQ Floor 2' },
  { id: 'ast9', hostname: 'CLOUD-K8S-01', ip: '172.16.0.10', type: 'cloud', os: 'Kubernetes 1.29', owner: 'Cloud Team', department: 'Engineering', criticality: 'critical', riskScore: 55, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 8, location: 'AWS us-east-1' },
  { id: 'ast10', hostname: 'SRV-MAIL-01', ip: '10.0.1.50', type: 'server', os: 'Windows Server 2022', owner: 'IT Operations', department: 'IT', criticality: 'high', riskScore: 68, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 3, location: 'US-East DC' },
  { id: 'ast11', hostname: 'FW-EDGE-01', ip: '10.0.0.2', type: 'network', os: 'Fortinet FortiOS 7.4', owner: 'Network Team', department: 'IT', criticality: 'critical', riskScore: 22, lastSeen: '2025-01-15T14:25:00Z', status: 'online', vulnerabilities: 0, location: 'US-East DC' },
  { id: 'ast12', hostname: 'SRV-DEV-01', ip: '10.0.3.10', type: 'server', os: 'Ubuntu 22.04 LTS', owner: 'Dev Team', department: 'Engineering', criticality: 'medium', riskScore: 42, lastSeen: '2025-01-15T14:20:00Z', status: 'online', vulnerabilities: 6, location: 'US-West DC' },
];

// --- Log Entries ---
export const logEntries = Array.from({ length: 200 }, (_, i) => {
  const sources = ['firewall', 'ids', 'edr', 'siem', 'proxy', 'dns', 'auth', 'vpn', 'waf', 'email-gw'];
  const levels = ['error', 'warn', 'info', 'debug'];
  const categories = ['authentication', 'network', 'endpoint', 'application', 'system', 'security'];
  const hosts = ['fw-edge-01', 'ids-01', 'edr-mgmt', 'siem-01', 'proxy-01', 'dns-01', 'dc-01', 'vpn-gw-01', 'waf-01', 'mail-gw-01'];
  const messages = [
    'Connection accepted from 10.0.10.142:49832 to 10.0.2.30:443',
    'Blocked outbound connection to 185.220.101.42:4444',
    'User authentication successful: sarah.chen@corp.local',
    'Failed login attempt for user admin from 203.0.113.45',
    'DNS query for evil-update.xyz from 10.0.15.89',
    'Process created: powershell.exe -enc <base64> on WS-142',
    'Firewall rule matched: DROP_SUSPICIOUS_OUTBOUND',
    'Certificate validation failed for api.internal.corp',
    'New scheduled task created on WS-156 by user j.martinez',
    'SMB share access: \\\\SRV-FS-01\\finance from WS-142',
    'Malware signature match: Cobalt Strike Beacon v4.9',
    'IDS alert: ET TROJAN Cobalt Strike Beacon Activity',
    'Proxy blocked: category malware for cdn-analytics-tracker.com',
    'VPN session established: marcus.webb from 10.20.30.40',
    'Endpoint scan completed: WS-201 — 0 threats found',
    'WAF blocked SQL injection attempt on /api/login',
    'Email quarantined: suspicious attachment from hr-benefits@company-updates.net',
    'DHCP lease renewed for WS-089 (10.0.10.89)',
    'Backup job completed successfully for SRV-DB-03',
    'System health check: all services operational',
  ];

  const date = new Date('2025-01-15T14:25:00Z');
  date.setSeconds(date.getSeconds() - i * 15);

  return {
    id: `log-${String(i + 1).padStart(4, '0')}`,
    timestamp: date.toISOString(),
    source: sources[i % sources.length],
    level: levels[Math.floor(Math.random() * (i < 20 ? 3 : 4))] || 'info',
    message: messages[i % messages.length],
    host: hosts[i % hosts.length],
    category: categories[i % categories.length],
  };
});

// --- MITRE ATT&CK ---
export const mitreTactics = [
  'Reconnaissance', 'Resource Development', 'Initial Access', 'Execution',
  'Persistence', 'Privilege Escalation', 'Defense Evasion', 'Credential Access',
  'Discovery', 'Lateral Movement', 'Collection', 'Command and Control',
  'Exfiltration', 'Impact'
];

export const mitreTechniques = [
  { id: 'T1595', name: 'Active Scanning', tactic: 'Reconnaissance', detectionCoverage: 75, incidentCount: 3, description: 'Adversaries scan victim IP blocks to gather information.' },
  { id: 'T1583', name: 'Acquire Infrastructure', tactic: 'Resource Development', detectionCoverage: 20, incidentCount: 1, description: 'Adversaries acquire infrastructure for operations.' },
  { id: 'T1566.001', name: 'Spearphishing Attachment', tactic: 'Initial Access', detectionCoverage: 90, incidentCount: 5, description: 'Adversaries send spearphishing emails with malicious attachments.' },
  { id: 'T1566.002', name: 'Spearphishing Link', tactic: 'Initial Access', detectionCoverage: 85, incidentCount: 3, description: 'Adversaries send spearphishing emails with malicious links.' },
  { id: 'T1190', name: 'Exploit Public-Facing Application', tactic: 'Initial Access', detectionCoverage: 70, incidentCount: 2, description: 'Adversaries exploit vulnerabilities in internet-facing applications.' },
  { id: 'T1059.001', name: 'PowerShell', tactic: 'Execution', detectionCoverage: 95, incidentCount: 8, description: 'Adversaries use PowerShell to execute commands and scripts.' },
  { id: 'T1059.003', name: 'Windows Command Shell', tactic: 'Execution', detectionCoverage: 88, incidentCount: 4, description: 'Adversaries use cmd.exe to execute commands.' },
  { id: 'T1053.005', name: 'Scheduled Task', tactic: 'Persistence', detectionCoverage: 82, incidentCount: 2, description: 'Adversaries abuse task scheduling for persistence.' },
  { id: 'T1547.001', name: 'Registry Run Keys', tactic: 'Persistence', detectionCoverage: 90, incidentCount: 3, description: 'Adversaries use registry run keys for persistence.' },
  { id: 'T1078', name: 'Valid Accounts', tactic: 'Privilege Escalation', detectionCoverage: 60, incidentCount: 4, description: 'Adversaries use valid credentials to maintain access.' },
  { id: 'T1078.002', name: 'Domain Accounts', tactic: 'Privilege Escalation', detectionCoverage: 65, incidentCount: 2, description: 'Adversaries use domain account credentials.' },
  { id: 'T1055.001', name: 'DLL Injection', tactic: 'Defense Evasion', detectionCoverage: 78, incidentCount: 1, description: 'Adversaries inject DLLs into processes to evade defenses.' },
  { id: 'T1027', name: 'Obfuscated Files', tactic: 'Defense Evasion', detectionCoverage: 72, incidentCount: 6, description: 'Adversaries obfuscate payloads to evade detection.' },
  { id: 'T1562.001', name: 'Disable Security Tools', tactic: 'Defense Evasion', detectionCoverage: 85, incidentCount: 1, description: 'Adversaries disable security tools to avoid detection.' },
  { id: 'T1110', name: 'Brute Force', tactic: 'Credential Access', detectionCoverage: 95, incidentCount: 7, description: 'Adversaries use brute force techniques to gain access.' },
  { id: 'T1110.001', name: 'Password Guessing', tactic: 'Credential Access', detectionCoverage: 92, incidentCount: 5, description: 'Adversaries attempt to guess passwords.' },
  { id: 'T1110.003', name: 'Password Spraying', tactic: 'Credential Access', detectionCoverage: 88, incidentCount: 3, description: 'Adversaries spray common passwords across accounts.' },
  { id: 'T1021.002', name: 'SMB/Admin Shares', tactic: 'Lateral Movement', detectionCoverage: 75, incidentCount: 2, description: 'Adversaries use SMB for lateral movement.' },
  { id: 'T1071.001', name: 'Web Protocols', tactic: 'Command and Control', detectionCoverage: 68, incidentCount: 3, description: 'Adversaries use web protocols for C2 communication.' },
  { id: 'T1071.004', name: 'DNS', tactic: 'Command and Control', detectionCoverage: 55, incidentCount: 1, description: 'Adversaries use DNS for C2 communication.' },
  { id: 'T1095', name: 'Non-Application Layer Protocol', tactic: 'Command and Control', detectionCoverage: 62, incidentCount: 1, description: 'Adversaries use non-application layer protocols for C2.' },
  { id: 'T1557', name: 'Adversary-in-the-Middle', tactic: 'Collection', detectionCoverage: 45, incidentCount: 0, description: 'Adversaries position themselves between communications.' },
  { id: 'T1486', name: 'Data Encrypted for Impact', tactic: 'Impact', detectionCoverage: 92, incidentCount: 1, description: 'Adversaries encrypt data to cause impact (ransomware).' },
  { id: 'T1070', name: 'Indicator Removal', tactic: 'Defense Evasion', detectionCoverage: 50, incidentCount: 2, description: 'Adversaries delete logs and artifacts.' },
  { id: 'T1195.002', name: 'Compromise Software Supply Chain', tactic: 'Initial Access', detectionCoverage: 35, incidentCount: 1, description: 'Adversaries compromise software supply chains.' },
];

// --- Chart Data ---
export const alertTrendData = [
  { date: 'Jan 1', critical: 2, high: 5, medium: 12, low: 18 },
  { date: 'Jan 2', critical: 1, high: 8, medium: 15, low: 22 },
  { date: 'Jan 3', critical: 3, high: 6, medium: 10, low: 16 },
  { date: 'Jan 4', critical: 0, high: 4, medium: 14, low: 20 },
  { date: 'Jan 5', critical: 2, high: 7, medium: 11, low: 19 },
  { date: 'Jan 6', critical: 1, high: 3, medium: 9, low: 15 },
  { date: 'Jan 7', critical: 4, high: 9, medium: 16, low: 21 },
  { date: 'Jan 8', critical: 2, high: 6, medium: 13, low: 17 },
  { date: 'Jan 9', critical: 1, high: 5, medium: 8, low: 14 },
  { date: 'Jan 10', critical: 3, high: 7, medium: 12, low: 20 },
  { date: 'Jan 11', critical: 0, high: 4, medium: 10, low: 16 },
  { date: 'Jan 12', critical: 2, high: 8, medium: 14, low: 23 },
  { date: 'Jan 13', critical: 5, high: 10, medium: 18, low: 25 },
  { date: 'Jan 14', critical: 3, high: 7, medium: 13, low: 19 },
  { date: 'Jan 15', critical: 4, high: 9, medium: 15, low: 22 },
];

export const incidentTrendData = [
  { date: 'Jan 1', opened: 2, resolved: 1, escalated: 0 },
  { date: 'Jan 2', opened: 1, resolved: 2, escalated: 0 },
  { date: 'Jan 3', opened: 3, resolved: 1, escalated: 1 },
  { date: 'Jan 4', opened: 0, resolved: 3, escalated: 0 },
  { date: 'Jan 5', opened: 2, resolved: 2, escalated: 0 },
  { date: 'Jan 6', opened: 1, resolved: 1, escalated: 0 },
  { date: 'Jan 7', opened: 4, resolved: 2, escalated: 1 },
  { date: 'Jan 8', opened: 1, resolved: 3, escalated: 0 },
  { date: 'Jan 9', opened: 2, resolved: 1, escalated: 0 },
  { date: 'Jan 10', opened: 1, resolved: 2, escalated: 1 },
  { date: 'Jan 11', opened: 0, resolved: 1, escalated: 0 },
  { date: 'Jan 12', opened: 2, resolved: 2, escalated: 0 },
  { date: 'Jan 13', opened: 3, resolved: 1, escalated: 1 },
  { date: 'Jan 14', opened: 1, resolved: 3, escalated: 0 },
  { date: 'Jan 15', opened: 3, resolved: 1, escalated: 1 },
];

export const departmentRiskData = [
  { department: 'Finance', riskScore: 84, assets: 42, incidents: 3, alerts: 12 },
  { department: 'Engineering', riskScore: 62, assets: 156, incidents: 2, alerts: 8 },
  { department: 'IT Operations', riskScore: 71, assets: 89, incidents: 4, alerts: 15 },
  { department: 'Marketing', riskScore: 45, assets: 34, incidents: 1, alerts: 3 },
  { department: 'HR', riskScore: 55, assets: 28, incidents: 1, alerts: 5 },
  { department: 'Executive', riskScore: 38, assets: 15, incidents: 0, alerts: 2 },
  { department: 'Legal', riskScore: 42, assets: 18, incidents: 0, alerts: 1 },
  { department: 'Sales', riskScore: 48, assets: 65, incidents: 1, alerts: 4 },
];

export const complianceData = [
  { framework: 'SOC 2 Type II', score: 94, status: 'compliant', controls: 312, passing: 293, failing: 12, notApplicable: 7 },
  { framework: 'ISO 27001', score: 89, status: 'compliant', controls: 114, passing: 101, failing: 8, notApplicable: 5 },
  { framework: 'NIST CSF', score: 82, status: 'partial', controls: 108, passing: 89, failing: 14, notApplicable: 5 },
  { framework: 'PCI DSS 4.0', score: 91, status: 'compliant', controls: 64, passing: 58, failing: 4, notApplicable: 2 },
  { framework: 'HIPAA', score: 87, status: 'compliant', controls: 54, passing: 47, failing: 5, notApplicable: 2 },
  { framework: 'GDPR', score: 78, status: 'partial', controls: 42, passing: 33, failing: 7, notApplicable: 2 },
];

// --- Threat Map Attack Data ---
export const attackFlows = [
  { id: 'af1', source: { lat: 55.75, lng: 37.62, city: 'Moscow', country: 'Russia' }, target: { lat: 40.71, lng: -74.01, city: 'New York', country: 'USA' }, type: 'Brute Force', severity: 'high', count: 847 },
  { id: 'af2', source: { lat: 39.91, lng: 116.40, city: 'Beijing', country: 'China' }, target: { lat: 37.77, lng: -122.42, city: 'San Francisco', country: 'USA' }, type: 'C2 Communication', severity: 'critical', count: 23 },
  { id: 'af3', source: { lat: 35.69, lng: 139.69, city: 'Tokyo', country: 'Japan' }, target: { lat: 51.51, lng: -0.13, city: 'London', country: 'UK' }, type: 'Scanning', severity: 'medium', count: 156 },
  { id: 'af4', source: { lat: -23.55, lng: -46.63, city: 'São Paulo', country: 'Brazil' }, target: { lat: 40.71, lng: -74.01, city: 'New York', country: 'USA' }, type: 'Phishing', severity: 'medium', count: 42 },
  { id: 'af5', source: { lat: 50.45, lng: 30.52, city: 'Kyiv', country: 'Ukraine' }, target: { lat: 48.86, lng: 2.35, city: 'Paris', country: 'France' }, type: 'DDoS', severity: 'high', count: 12400 },
  { id: 'af6', source: { lat: 28.61, lng: 77.21, city: 'New Delhi', country: 'India' }, target: { lat: 52.52, lng: 13.41, city: 'Berlin', country: 'Germany' }, type: 'Data Exfiltration', severity: 'critical', count: 8 },
  { id: 'af7', source: { lat: 35.18, lng: 129.08, city: 'Busan', country: 'South Korea' }, target: { lat: -33.87, lng: 151.21, city: 'Sydney', country: 'Australia' }, type: 'Exploitation', severity: 'high', count: 34 },
  { id: 'af8', source: { lat: 41.01, lng: 28.98, city: 'Istanbul', country: 'Turkey' }, target: { lat: 43.65, lng: -79.38, city: 'Toronto', country: 'Canada' }, type: 'Ransomware', severity: 'critical', count: 3 },
];

// --- Notifications ---
export const notifications = [
  { id: 'n1', type: 'alert', title: 'Critical: Cobalt Strike Beacon Detected', message: 'EDR detected Cobalt Strike beacon on WS-142. Immediate investigation required.', timestamp: '2025-01-15T14:18:00Z', read: false, severity: 'critical', actionUrl: '/app/alerts' },
  { id: 'n2', type: 'incident', title: 'New Incident Created: INC-2025-001', message: 'Active compromise in Finance department escalated to incident.', timestamp: '2025-01-15T14:00:00Z', read: false, severity: 'critical', actionUrl: '/app/incidents' },
  { id: 'n3', type: 'alert', title: 'Data Exfiltration Attempt Detected', message: 'Outbound traffic to known C2 domain from SRV-DB-03.', timestamp: '2025-01-15T14:15:00Z', read: false, severity: 'critical', actionUrl: '/app/alerts' },
  { id: 'n4', type: 'system', title: 'Threat Feed Updated', message: 'AlienVault OTX feed updated with 234 new indicators.', timestamp: '2025-01-15T13:00:00Z', read: true },
  { id: 'n5', type: 'task', title: 'Vulnerability Scan Completed', message: 'Weekly vulnerability scan completed. 12 new findings.', timestamp: '2025-01-15T12:00:00Z', read: true, actionUrl: '/app/vulnerabilities' },
  { id: 'n6', type: 'system', title: 'Detection Rule Updated', message: '3 detection rules updated based on latest threat intelligence.', timestamp: '2025-01-15T11:00:00Z', read: true },
];
