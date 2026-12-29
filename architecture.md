# CyberShield-X Architecture

Input/synthetic data → validation and feature extraction → detection engines → risk assessment → explanation → dashboard.

- Network event analytics: Random Forest + Isolation Forest.
- URL screening: URL parsing and transparent heuristic indicators.
- Transaction screening: Random Forest + Isolation Forest trained on generated synthetic records.
- Threat intelligence: rule-grounded explanations and safe next-step recommendations.
- File integrity: SHA-256 fingerprint for uploaded event CSVs.

This educational prototype does not capture live network traffic, access bank systems, block transactions, or query a live malicious-URL reputation service. Synthetic model metrics are not evidence of real-world performance.
