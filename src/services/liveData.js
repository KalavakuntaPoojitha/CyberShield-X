const EVENT_TEMPLATES = {
  alert: [
    { title: 'Suspicious PowerShell execution', source: 'EDR', severities: ['critical', 'high'] },
    { title: 'Brute force attempt detected', source: 'IDS', severities: ['high', 'medium'] },
    { title: 'Outbound connection to C2 server', source: 'NDR', severities: ['critical', 'high'] },
    { title: 'Anomalous DNS query pattern', source: 'DNS Firewall', severities: ['medium', 'low'] },
    { title: 'Failed authentication spike', source: 'SIEM', severities: ['medium', 'high'] },
    { title: 'Lateral movement detected', source: 'EDR', severities: ['critical', 'high'] },
    { title: 'Privilege escalation attempt', source: 'EDR', severities: ['critical', 'high'] },
    { title: 'Malware signature match', source: 'AV Engine', severities: ['high', 'critical'] },
    { title: 'Unauthorized registry modification', source: 'EDR', severities: ['medium', 'high'] },
    { title: 'Data exfiltration attempt', source: 'DLP', severities: ['critical', 'high'] },
  ],
  incident: [
    { title: 'Incident created from correlated alerts', source: 'SOAR', severities: ['high', 'medium'] },
    { title: 'Incident escalated to Tier 2', source: 'SOAR', severities: ['critical', 'high'] },
    { title: 'Incident assigned to responder', source: 'SOAR', severities: ['medium', 'info'] },
    { title: 'Forensic evidence collected', source: 'Forensics', severities: ['info'] },
  ],
  system: [
    { title: 'Threat feed synchronised', source: 'Intel Platform', severities: ['info'] },
    { title: 'Detection rule deployed', source: 'SIEM', severities: ['info'] },
    { title: 'Agent health check completed', source: 'EDR', severities: ['info'] },
    { title: 'Log ingestion rate normalised', source: 'SIEM', severities: ['low', 'info'] },
  ],
  intel: [
    { title: 'New IOC added to watchlist', source: 'Threat Intel', severities: ['medium', 'high'] },
    { title: 'Threat actor profile updated', source: 'Threat Intel', severities: ['info', 'medium'] },
    { title: 'Campaign activity observed', source: 'Threat Intel', severities: ['high', 'critical'] },
  ],
  scan: [
    { title: 'Port scan detected', source: 'Firewall', severities: ['low', 'medium'] },
    { title: 'Vulnerability scan completed', source: 'Scanner', severities: ['info'] },
    { title: 'Asset discovery sweep finished', source: 'Scanner', severities: ['info'] },
  ],
};

const HOSTS = ['WS-142', 'SRV-DB-03', 'DC-01', 'WS-089', 'PROD-WEB-01', 'SRV-API-02', 'WS-156', 'SRV-MAIL-01'];
const IPS = ['10.0.10.142', '10.0.2.30', '10.0.0.5', '185.220.101.42', '91.234.56.78', '203.0.113.45'];
const USERS = ['j.smith', 'a.johnson', 's.chen', 'm.webb', 'svc_backup'];
const TYPE_WEIGHTS = [['alert', 0.4], ['system', 0.2], ['incident', 0.15], ['intel', 0.15], ['scan', 0.1]];

function pickWeightedType() {
  let r = Math.random();
  for (const [type, weight] of TYPE_WEIGHTS) { r -= weight; if (r <= 0) return type; }
  return 'alert';
}

function pick(items) { return items[Math.floor(Math.random() * items.length)]; }

let eventSequence = 0;

function createEvent(type, timestamp = new Date()) {
  const template = pick(EVENT_TEMPLATES[type]);
  const host = pick(HOSTS);
  const ip = pick(IPS);
  const user = pick(USERS);
  const detailPool = {
    alert: [`Detected on ${host} (${ip})`, `Source ${ip} targeting ${host}`, `User ${user} on ${host}`],
    incident: [`${1 + Math.floor(Math.random() * 5)} alerts correlated`, `Affected asset: ${host}`, 'Assigned to SOC queue'],
    system: [`${50 + Math.floor(Math.random() * 200)} indicators processed`, 'All services operational', `${1 + Math.floor(Math.random() * 9)} rules updated`],
    intel: [`Confidence ${70 + Math.floor(Math.random() * 30)}%`, 'Linked to APT-SHADOW PHOENIX', `${5 + Math.floor(Math.random() * 20)} related IOCs`],
    scan: [`From external IP ${ip}`, `${10 + Math.floor(Math.random() * 50)} assets scanned`, 'No critical findings'],
  };
  eventSequence += 1;
  return { id: `evt-${timestamp.getTime()}-${eventSequence}`, type, severity: pick(template.severities), title: template.title, message: pick(detailPool[type]), timestamp, source: template.source, host };
}

const MAX_BUFFERED_EVENTS = 60;
const EVENT_INTERVAL_MS = { min: 3500, max: 9000 };

function seedEvents(count) {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => createEvent(pickWeightedType(), new Date(now - (i + 1) * (45000 + Math.random() * 120000))));
}

let eventBuffer = seedEvents(10);
const eventListeners = new Set();
let eventTimer = null;

function scheduleEventTick() {
  const delay = EVENT_INTERVAL_MS.min + Math.random() * (EVENT_INTERVAL_MS.max - EVENT_INTERVAL_MS.min);
  eventTimer = setTimeout(() => {
    eventBuffer = [createEvent(pickWeightedType()), ...eventBuffer].slice(0, MAX_BUFFERED_EVENTS);
    eventListeners.forEach(listener => listener());
    scheduleEventTick();
  }, delay);
}

function stopEventTimer() { if (eventTimer !== null) { clearTimeout(eventTimer); eventTimer = null; } }

export function subscribeToEvents(onChange) {
  eventListeners.add(onChange);
  if (eventListeners.size === 1) scheduleEventTick();
  return () => { eventListeners.delete(onChange); if (eventListeners.size === 0) stopEventTimer(); };
}
export function getEventsSnapshot() { return eventBuffer; }

function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

let metricsSnapshot = { alertsPerMinute: 12.4, activeThreats: 4, eventsProcessed: 1247892, avgResponseTime: 42, systemHealth: 98.6, bandwidthUsage: 67 };
const metricsListeners = new Set();
let metricsTimer = null;

function advanceMetrics() {
  const prev = metricsSnapshot;
  metricsSnapshot = {
    alertsPerMinute: Number(clamp(prev.alertsPerMinute + (Math.random() - 0.5) * 3, 5, 25).toFixed(1)),
    activeThreats: clamp(prev.activeThreats + (Math.random() > 0.75 ? 1 : Math.random() > 0.35 ? 0 : -1), 0, 12),
    eventsProcessed: prev.eventsProcessed + Math.floor(20 + Math.random() * 60),
    avgResponseTime: Math.round(clamp(prev.avgResponseTime + (Math.random() - 0.5) * 8, 22, 110)),
    systemHealth: Number(clamp(prev.systemHealth + (Math.random() - 0.42) * 0.4, 95.5, 100).toFixed(1)),
    bandwidthUsage: Math.round(clamp(prev.bandwidthUsage + (Math.random() - 0.5) * 6, 38, 92)),
  };
  metricsListeners.forEach(listener => listener());
}

export function subscribeToMetrics(onChange) {
  metricsListeners.add(onChange);
  if (metricsListeners.size === 1) metricsTimer = setInterval(advanceMetrics, 4000);
  return () => { metricsListeners.delete(onChange); if (metricsListeners.size === 0 && metricsTimer !== null) { clearInterval(metricsTimer); metricsTimer = null; } };
}
export function getMetricsSnapshot() { return metricsSnapshot; }

let networkSnapshot = Array.from({ length: 48 }, (_, i) => 45 + Math.sin(i / 4) * 12 + Math.random() * 8);
const networkListeners = new Set();
let networkTimer = null;

function advanceNetwork() {
  const last = networkSnapshot[networkSnapshot.length - 1];
  const next = clamp(last + (Math.random() - 0.5) * 16, 22, 92);
  networkSnapshot = [...networkSnapshot.slice(1), next];
  networkListeners.forEach(listener => listener());
}

export function subscribeToNetwork(onChange) {
  networkListeners.add(onChange);
  if (networkListeners.size === 1) networkTimer = setInterval(advanceNetwork, 2000);
  return () => { networkListeners.delete(onChange); if (networkListeners.size === 0 && networkTimer !== null) { clearInterval(networkTimer); networkTimer = null; } };
}
export function getNetworkSnapshot() { return networkSnapshot; }

let clockSnapshot = new Date();
const clockListeners = new Set();
let clockTimer = null;

export function subscribeToClock(onChange) {
  clockListeners.add(onChange);
  if (clockListeners.size === 1) clockTimer = setInterval(() => { clockSnapshot = new Date(); clockListeners.forEach(l => l()); }, 1000);
  return () => { clockListeners.delete(onChange); if (clockListeners.size === 0 && clockTimer !== null) { clearInterval(clockTimer); clockTimer = null; } };
}
export function getClockSnapshot() { return clockSnapshot; }
