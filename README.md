# 🛡️ CyberShield-X
### AI-Assisted Cybersecurity Threat Intelligence Platform

**Team ABHEDYA · NEXITH '26**

CyberShield-X is an educational cybersecurity analytics prototype that combines supervised threat classification, anomaly detection, event prioritization and file-integrity fingerprinting in an interactive dashboard.

> **Project scope:** The default dataset is synthetic. This application does not capture live network traffic, connect to production infrastructure, block traffic, or replace a professional security monitoring system.

## Core capabilities

- **Threat classification:** Random Forest estimates whether event records resemble labelled suspicious examples.
- **Anomaly discovery:** Isolation Forest flags records that differ from patterns learned from the training data.
- **Risk prioritization:** A transparent weighted score combines model probability and anomaly signal to help sort events for review.
- **Investigation dashboard:** Filter alerts, inspect event details, view model metrics and export analysis as CSV.
- **Integrity fingerprint:** SHA-256 computes a fingerprint of an uploaded CSV file. It does not encrypt the file or prove who created it.

## Technology stack

Python · Streamlit · Pandas · NumPy · Scikit-learn · SHA-256 · Pytest

## Project structure

```text
CyberShield-X/
├── app.py
├── src/
│   ├── __init__.py
│   ├── data.py
│   ├── detection.py
│   └── integrity.py
├── data/
│   └── sample_events.csv
├── tests/
│   ├── test_data.py
│   ├── test_detection.py
│   └── test_integrity.py
├── .streamlit/
│   └── config.toml
├── requirements.txt
├── .gitignore
└── README.md
```

## Run locally

Requires Python 3.10 or newer.

### 1. Create and activate a virtual environment

Windows PowerShell:

```powershell
python -m venv .venv
.venv\\Scripts\\Activate.ps1
```

### 2. Install dependencies

```powershell
python -m pip install -r requirements.txt
```

### 3. Launch the dashboard

```powershell
streamlit run app.py
```

Streamlit will display a local URL in the terminal, usually `http://localhost:8501`.

## CSV input format

Uploaded files must contain these columns:

| Column | Meaning |
|---|---|
| `timestamp` | Event time |
| `source_ip` | Fictional or supplied source identifier |
| `event_type` | Event category |
| `failed_logins` | Failed login count |
| `bytes_sent` | Bytes sent |
| `unique_ports` | Number of distinct ports observed |
| `duration_seconds` | Event duration |
| `label` | Demonstration label: 0 benign, 1 suspicious |

A sample file is available at `data/sample_events.csv`.

## Run tests

```powershell
python -m pytest -q
```

## Detection approach

1. The training pipeline creates a reproducible synthetic dataset.
2. Numeric event features are used by a Random Forest classifier.
3. An Isolation Forest learns common feature patterns and flags unusual records.
4. The dashboard combines the classifier probability and anomaly flag into a review-priority score:

`Risk score = 100 × (0.75 × threat probability + 0.25 × anomaly flag)`

The score is a project-defined prioritization heuristic, not a calibrated probability of an attack.

## Evaluation and limitations

The dashboard reports accuracy, precision, recall, F1 score and a confusion matrix on a held-out portion of synthetic training examples. These results only describe performance on that generated dataset. They do not establish performance on real network traffic.

For a stronger research evaluation, the team should later test on a properly licensed, documented public benchmark, avoid training/test leakage, report class balance, and compare results against baselines.

## Team

**Team ABHEDYA** — NEXITH '26

## Responsible-use note

Use this prototype with synthetic, public, or otherwise authorized data. Do not upload confidential logs or personal information to an untrusted environment.
