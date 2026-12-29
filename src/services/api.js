export function checkIPReputation(ip) {
  const parts = ip.split('.').map(Number);
  const hash = parts.reduce((a, b) => a + b, 0);
  const isSuspicious = ip.startsWith('185.220.') || ip.startsWith('91.234.') || ip.startsWith('45.') || hash % 10 < 3;
  return { score: isSuspicious ? 60 + (hash % 40) : hash % 30, reports: isSuspicious ? 5 + (hash % 50) : 0, lastReported: isSuspicious ? new Date(Date.now() - (hash % 7) * 86400000).toISOString() : null, categories: isSuspicious ? ['brute-force', 'scanner', 'proxy'].slice(0, 1 + (hash % 3)) : [] };
}
