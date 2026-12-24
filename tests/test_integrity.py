import hashlib
from src.integrity import sha256_bytes

def test_sha256_fingerprint():
    payload = b"CyberShield-X"
    assert sha256_bytes(payload) == hashlib.sha256(payload).hexdigest()
