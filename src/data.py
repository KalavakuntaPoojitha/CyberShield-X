import numpy as np
import pandas as pd

REQUIRED_COLUMNS = [
    "timestamp", "source_ip", "event_type",
    "failed_logins", "bytes_sent", "unique_ports",
    "duration_seconds", "label",
]
FEATURE_COLUMNS = ["failed_logins", "bytes_sent", "unique_ports", "duration_seconds"]

def generate_demo_events(n: int = 700, random_state: int = 23) -> pd.DataFrame:
    """Generate reproducible, fictional event telemetry for local demonstrations."""
    rng = np.random.default_rng(random_state)
    label = rng.binomial(1, 0.24, n)
    failed = rng.poisson(0.8 + label * 7.5, n)
    sent = rng.lognormal(7.8 + label * 0.9, 0.85, n).astype(int)
    ports = rng.poisson(1.5 + label * 7, n) + 1
    duration = rng.gamma(2.2, 3.5, n) + label * rng.uniform(3, 18, n)
    benign_types = np.array(["web_request", "dns_lookup", "normal_login"])
    suspicious_types = np.array(["repeated_login", "wide_port_activity", "unusual_transfer"])
    event_type = [
        rng.choice(suspicious_types) if y else rng.choice(benign_types)
        for y in label
    ]
    base = pd.Timestamp("2026-01-01 09:00:00")
    timestamps = [(base + pd.Timedelta(minutes=i)).isoformat() for i in range(n)]
    source_ips = [f"198.51.100.{x}" for x in rng.integers(1, 250, n)]
    return pd.DataFrame({
        "timestamp": timestamps,
        "source_ip": source_ips,
        "event_type": event_type,
        "failed_logins": failed,
        "bytes_sent": sent,
        "unique_ports": ports,
        "duration_seconds": duration.round(2),
        "label": label,
    })

def load_events(frame: pd.DataFrame) -> pd.DataFrame:
    """Validate and normalize a user-provided event table."""
    missing = [col for col in REQUIRED_COLUMNS if col not in frame.columns]
    if missing:
        raise ValueError("Missing required columns: " + ", ".join(missing))
    data = frame[REQUIRED_COLUMNS].copy()
    data["timestamp"] = data["timestamp"].astype(str)
    data["source_ip"] = data["source_ip"].fillna("unknown").astype(str)
    data["event_type"] = data["event_type"].fillna("unknown").astype(str)
    for col in FEATURE_COLUMNS + ["label"]:
        data[col] = pd.to_numeric(data[col], errors="coerce")
    data = data.dropna(subset=FEATURE_COLUMNS + ["label"])
    data["label"] = data["label"].clip(0, 1).astype(int)
    if data.empty:
        raise ValueError("No valid rows remain after cleaning the uploaded CSV.")
    return data.reset_index(drop=True)
