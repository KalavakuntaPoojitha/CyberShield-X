export const APP_BASE = '/app';

export const APP_SEGMENTS = {
  executive: 'executive',
  soc: 'soc',
  alerts: 'alerts',
  incidents: 'incidents',
  threatIntel: 'threat-intel',
  iocExplorer: 'ioc-explorer',
  mitre: 'mitre',
  threatMap: 'threat-map',
  vulnerabilities: 'vulnerabilities',
  assets: 'assets',
  logs: 'logs',
  compliance: 'compliance',
  settings: 'settings',
};

export const ROUTES = {
  home: '/',
  login: '/login',
  app: APP_BASE,
  executive: `${APP_BASE}/${APP_SEGMENTS.executive}`,
  soc: `${APP_BASE}/${APP_SEGMENTS.soc}`,
  alerts: `${APP_BASE}/${APP_SEGMENTS.alerts}`,
  incidents: `${APP_BASE}/${APP_SEGMENTS.incidents}`,
  threatIntel: `${APP_BASE}/${APP_SEGMENTS.threatIntel}`,
  iocExplorer: `${APP_BASE}/${APP_SEGMENTS.iocExplorer}`,
  mitre: `${APP_BASE}/${APP_SEGMENTS.mitre}`,
  threatMap: `${APP_BASE}/${APP_SEGMENTS.threatMap}`,
  vulnerabilities: `${APP_BASE}/${APP_SEGMENTS.vulnerabilities}`,
  assets: `${APP_BASE}/${APP_SEGMENTS.assets}`,
  logs: `${APP_BASE}/${APP_SEGMENTS.logs}`,
  compliance: `${APP_BASE}/${APP_SEGMENTS.compliance}`,
  settings: `${APP_BASE}/${APP_SEGMENTS.settings}`,
};

export function getDefaultRouteForRole(roleName) {
  switch (roleName) {
    case 'executive':
    case 'security_manager':
      return ROUTES.executive;
    case 'compliance_officer':
      return ROUTES.compliance;
    case 'threat_intel':
      return ROUTES.threatIntel;
    default:
      return ROUTES.soc;
  }
}

export const NAV_ITEMS = [
  { id: 'executive', label: 'Executive', path: ROUTES.executive, section: 'Dashboards', permission: 'view_executive_dashboard' },
  { id: 'soc', label: 'SOC Dashboard', path: ROUTES.soc, section: 'Dashboards', permission: 'view_dashboards' },
  { id: 'alerts', label: 'Alerts', path: ROUTES.alerts, section: 'Operations', permission: 'view_alerts', badge: 'alerts' },
  { id: 'incidents', label: 'Incidents', path: ROUTES.incidents, section: 'Operations', permission: 'view_incidents', badge: 'incidents' },
  { id: 'threatIntel', label: 'Threat Intel', path: ROUTES.threatIntel, section: 'Intelligence', permission: 'view_threat_intel' },
  { id: 'iocExplorer', label: 'IOC Explorer', path: ROUTES.iocExplorer, section: 'Intelligence', permission: 'view_iocs' },
  { id: 'mitre', label: 'MITRE ATT&CK', path: ROUTES.mitre, section: 'Intelligence', permission: 'view_threat_intel' },
  { id: 'threatMap', label: 'Threat Map', path: ROUTES.threatMap, section: 'Intelligence', permission: 'view_threat_intel' },
  { id: 'vulnerabilities', label: 'Vulnerabilities', path: ROUTES.vulnerabilities, section: 'Risk', permission: 'view_assets' },
  { id: 'assets', label: 'Assets', path: ROUTES.assets, section: 'Risk', permission: 'view_assets' },
  { id: 'logs', label: 'Log Explorer', path: ROUTES.logs, section: 'Analytics', permission: 'view_logs' },
  { id: 'compliance', label: 'Compliance', path: ROUTES.compliance, section: 'Governance', permission: 'view_compliance' },
  { id: 'settings', label: 'Settings', path: ROUTES.settings, section: 'System' },
];

export const PAGE_TITLES = {
  [ROUTES.executive]: 'Executive Overview',
  [ROUTES.soc]: 'SOC Dashboard',
  [ROUTES.alerts]: 'Alerts',
  [ROUTES.incidents]: 'Incidents',
  [ROUTES.threatIntel]: 'Threat Intelligence',
  [ROUTES.iocExplorer]: 'IOC Explorer',
  [ROUTES.mitre]: 'MITRE ATT&CK',
  [ROUTES.threatMap]: 'Threat Map',
  [ROUTES.vulnerabilities]: 'Vulnerabilities',
  [ROUTES.assets]: 'Assets',
  [ROUTES.logs]: 'Log Explorer',
  [ROUTES.compliance]: 'Compliance',
  [ROUTES.settings]: 'Settings',
};
