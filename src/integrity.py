import hashlib

def sha256_bytes(content: bytes) -> str:
    """Return a SHA-256 fingerprint for bytes supplied by the caller."""
    return hashlib.sha256(content).hexdigest()
