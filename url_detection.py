import re
from urllib.parse import urlparse

SUSPICIOUS_TLDS = {'.zip', '.mov', '.top', '.xyz', '.click', '.work'}
SHORTENERS = {'bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'cutt.ly'}

def analyze_url(url: str) -> dict:
    raw = (url or '').strip()
    parsed = urlparse(raw if '://' in raw else 'http://' + raw)
    host = (parsed.hostname or '').lower()
    flags = {
        'IP address used': bool(re.fullmatch(r'(?:\d{1,3}\.){3}\d{1,3}', host)),
        'Contains @ symbol': '@' in raw,
        'Suspicious top-level domain': any(host.endswith(tld) for tld in SUSPICIOUS_TLDS),
        'URL shortener used': host in SHORTENERS,
        'Account/login wording': bool(re.search(r'login|verify|account|secure|update|bank', raw, re.I)),
        'Punycode domain': 'xn--' in host,
        'Many subdomains': host.count('.') >= 3,
        'Unusually long URL': len(raw) > 90,
        'HTTPS not used': parsed.scheme.lower() != 'https',
    }
    weights = [22,18,15,12,8,12,10,8,8]
    score = min(100, 8 + sum(w for (_, hit), w in zip(flags.items(), weights) if hit))
    reasons = [name for name, hit in flags.items() if hit]
    return {'url': raw, 'risk_score': score,
            'classification': 'High risk indicators' if score >= 60 else 'Suspicious indicators' if score >= 30 else 'Fewer obvious indicators',
            'reasons': reasons or ['No obvious heuristic warning signs found'],
            'disclaimer': 'Heuristic screening only. A low score does not prove a URL is safe.'}
