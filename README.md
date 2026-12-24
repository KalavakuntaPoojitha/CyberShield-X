# 🛡️ CyberShield X — AI-Powered Cybersecurity Threat Intelligence Platform

<div align="center">

**Intelligent Threat Detection | Anomaly Analysis | Cryptographic Integrity**

A machine-learning-powered cybersecurity platform designed to analyze suspicious activity, identify potential threats, detect anomalies, and support security investigation through an interactive dashboard.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Scikit--learn-orange?style=for-the-badge)
![Streamlit](https://img.shields.io/badge/Dashboard-Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)
![Cryptography](https://img.shields.io/badge/Cryptography-SHA--256-2563EB?style=for-the-badge)
![Hackathon](https://img.shields.io/badge/NEXITH-2026-7C3AED?style=for-the-badge)

**Developed by Team ABHEDYA | NEXITH '26**

</div>

---

## 👨‍💻 Project Team

**Team Name: ABHEDYA**

CyberShield X is developed as a collaborative cybersecurity innovation project for NEXITH '26, a 24-hour national-level hackathon organized by Kuppam Engineering College.

Our goal is to explore how artificial intelligence, machine learning, and cryptographic techniques can contribute to modern defensive cybersecurity systems.

---

## 📌 Project Overview

**CyberShield X** is an AI-powered cybersecurity threat intelligence platform designed to demonstrate intelligent security analysis through machine learning and cryptographic verification.

The platform focuses on identifying suspicious network-like activity, detecting unusual behavioral patterns, and generating security alerts for further investigation.

The current prototype uses a reproducible synthetic dataset containing normal events and simulated attack categories:

- Denial of Service (DoS)
- Brute Force
- Port Scanning
- Malware-like Activity

A **Random Forest classifier** performs binary threat classification, while an **Isolation Forest** identifies anomalous patterns.

The project also selects **SHA-256 cryptographic hashing** for file integrity verification, helping identify unexpected changes to files through hash comparison.

An interactive Streamlit dashboard presents security analytics, detection results, alerts, and model evaluation.

> **Project scope:** The current machine-learning prototype operates on synthetic data. Live network monitoring and production security integrations are not claimed as implemented features.

---

## 🎯 Objectives

- Develop an intelligent cybersecurity analysis platform.
- Identify suspicious activity using machine-learning techniques.
- Detect unusual patterns through anomaly detection.
- Implement SHA-256-based file integrity verification.
- Generate security alerts for investigation.
- Present threat analysis through an interactive dashboard.
- Explore explainable threat scoring and security intelligence.
- Develop a modular and scalable architecture.
- Demonstrate practical applications of AI in defensive cybersecurity.

---

## ✨ Key Features

### Current Prototype

- Synthetic cybersecurity event generation.
- Simulated normal and attack-like activity.
- Random Forest binary threat classification.
- Isolation Forest anomaly detection.
- Security alert generation.
- Model evaluation and performance visualization.
- Interactive Streamlit dashboard.
- Reproducible machine-learning pipeline.
- Automated tests for core functionality.

### Selected / Planned Extensions

- SHA-256 file integrity verification.
- CSV, TXT and log-file analysis interface.
- Explainable threat scoring.
- Security incident management.
- MITRE ATT&CK technique mapping.
- AI-assisted security alert explanations.
- PDF and CSV investigation reports.
- Expanded security analytics.

---

## 🏗️ System Architecture

The proposed CyberShield X architecture follows a modular workflow connecting data ingestion, preprocessing, intelligent analysis, cryptographic verification and security reporting.

```text
                CYBERSHIELD X
        AI-POWERED CYBERSECURITY PLATFORM

                    │
                    ▼
       ┌─────────────────────────┐
       │     Data Collection     │
       │ Synthetic Events / Logs │
       │ Uploaded Files          │
       └────────────┬────────────┘
                    │
                    ▼
       ┌─────────────────────────┐
       │    Data Processing      │
       │ Cleaning & Encoding     │
       │ Feature Preparation     │
       └────────────┬────────────┘
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
 ┌─────────────────┐  ┌─────────────────┐
 │ Random Forest   │  │ Isolation Forest│
 │ Threat Detection│  │ Anomaly Detection│
 └────────┬────────┘  └────────┬────────┘
          │                   │
          └─────────┬─────────┘
                    │
                    ▼
       ┌─────────────────────────┐
       │  Threat Analysis Engine │
       │  Classification         │
       │  Anomaly Scoring        │
       │  Alert Generation       │
       └────────────┬────────────┘
                    │
                    ▼
       ┌─────────────────────────┐
       │ Cryptographic Integrity │
       │ SHA-256 Hash Verification│
       └────────────┬────────────┘
                    │
                    ▼
       ┌─────────────────────────┐
       │ Security Dashboard      │
       │ Alerts & Analytics      │
       │ Investigation Reports   │
       └─────────────────────────┘
```

*The diagram represents the intended expanded architecture. Not every component is currently integrated.*

---

## 🔄 Detection Workflow

```text
Start
  │
  ▼
Generate or Load Security Event Data
  │
  ▼
Validate and Preprocess Data
  │
  ▼
Extract Relevant Features
  │
  ▼
Train / Load Machine Learning Models
  │
  ├───────────────┐
  ▼               ▼
Random Forest   Isolation Forest
  │               │
  ▼               ▼
Threat           Anomaly
Classification   Scoring
  │               │
  └───────┬───────┘
          │
          ▼
    Generate Alerts
          │
          ▼
   Security Analysis
          │
          ▼
  Dashboard & Reporting
          │
          ▼
         End
```

### Threat Classification

The Random Forest model performs binary classification:

- Normal Activity → 0
- Suspicious / Attack Activity → 1

### Anomaly Detection

Isolation Forest identifies observations that differ from the learned distribution of normal event patterns.

### Cryptographic Verification

SHA-256 generates a 256-bit digest for a file. Comparing the digest with a previously trusted digest helps identify unexpected file modifications.

A hash match alone does not establish the authenticity or safety of a file.

---

## 🤖 Algorithms & Technologies

### 1. Random Forest Classifier

A supervised machine-learning algorithm that combines multiple decision trees to perform classification.

**Purpose:**
- Classify normal and suspicious events.
- Identify patterns in event features.
- Support threat classification.

### 2. Isolation Forest

An unsupervised anomaly-detection algorithm.

**Purpose:**
- Identify unusual observations.
- Detect behavioral deviations.
- Provide complementary anomaly scores.

### 3. SHA-256

SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic hash function.

**Purpose:**
- Generate file fingerprints.
- Verify file integrity.
- Detect unexpected modifications through hash comparison.

**Why SHA-256?**

- Widely supported.
- Produces a fixed-length 256-bit digest.
- Suitable for file integrity verification.
- Available through Python's standard `hashlib` library.

---

## 🧪 Dataset & Analysis

The current prototype uses a synthetic cybersecurity dataset containing approximately 5,000 generated network-like events.

| Event category | Description |
|---|---|
| Normal | Simulated normal activity |
| DoS | Simulated denial-of-service activity |
| Brute Force | Simulated repeated login failures |
| Port Scan | Simulated port-scanning activity |
| Malware-like | Simulated suspicious activity |

The dataset includes features such as:

- Protocol
- Connection duration
- Bytes sent and received
- Failed login attempts
- Request frequency
- Packet size
- Ports touched
- Attack category
- Classification label

> **Dataset limitation:** These records are synthetic and are not captured from live network traffic or verified real-world attack traces.

---

## 📊 Model Evaluation

The current prototype evaluates its classification performance using:

| Metric | Purpose |
|---|---|
| Accuracy | Overall prediction correctness |
| Precision | Reliability of predicted attack events |
| Recall | Proportion of attack events identified |
| F1 Score | Balance between precision and recall |
| Confusion Matrix | Classification error analysis |

The initial synthetic-data prototype has reported very high evaluation scores, including 100% on its fixed test split.

These results reflect the deliberately separable generated dataset and should not be interpreted as evidence of real-world cybersecurity effectiveness.

Future evaluation should use independent, documented datasets and report false positives and false negatives.

---

## 💻 Software & Tools

| Technology | Purpose |
|---|---|
| Python | Core development |
| Pandas | Data processing |
| NumPy | Numerical operations |
| Scikit-learn | Machine learning |
| Random Forest | Threat classification |
| Isolation Forest | Anomaly detection |
| Streamlit | Interactive dashboard |
| Matplotlib | Visualization |
| Seaborn | Statistical visualization |
| Joblib | Model serialization |
| Pytest | Automated testing |
| Hashlib | SHA-256 hashing |
| Git & GitHub | Version control |

**Hardware:** A standard laptop or desktop is sufficient for the current local prototype. GPU acceleration is not required.

---

## 📁 Project Structure

The following is the proposed repository organization for CyberShield X as development progresses.

```text
CyberShield-X/
│
├── app.py
├── main.py
├── README.md
├── requirements.txt
├── .gitignore
│
├── data/
│   ├── synthetic_events.csv
│   └── README.md
│
├── src/
│   ├── __init__.py
│   ├── data_generation.py
│   ├── preprocessing.py
│   ├── modeling.py
│   ├── anomaly_detection.py
│   ├── alerting.py
│   └── visualization.py
│
├── security/
│   └── file_integrity.py
│
├── models/
│   └── model files
│
├── outputs/
│   ├── reports/
│   └── visualizations/
│
├── screenshots/
│
├── tests/
│   └── test_pipeline.py
│
└── docs/
    ├── architecture.md
    └── methodology.md
```

*This is a proposed structure, not a claim that every listed file already exists.*

---

## ⚙️ Installation

### Requirements

- Python 3.10 or later
- pip package manager
- Git
- Visual Studio Code or another Python editor

### Clone the Repository

```bash
git clone https://github.com/KalavakuntaPoojitha/CyberShield-X.git

cd CyberShield-X
```

### Create a Virtual Environment

**Windows PowerShell**

```powershell
python -m venv .venv

.\.venv\Scripts\Activate.ps1
```

### Install Dependencies

```bash
python -m pip install --upgrade pip

pip install -r requirements.txt
```

---

## ▶️ How to Run

### Run the Machine Learning Pipeline

```bash
python main.py
```

### Launch the Dashboard

```bash
streamlit run app.py
```

Open the local Streamlit URL displayed in the terminal.

### Run Automated Tests

```bash
python -m pytest -v
```

*Commands should be run after the corresponding modules and dependencies are available in the repository.*

---

## 📸 Project Screenshots

Screenshots will be added as the application interface and modules are finalized.

### Dashboard Overview

`![Dashboard](screenshots/dashboard.png)`

### Threat Detection

`![Threat Detection](screenshots/threat-detection.png)`

### Anomaly Analysis

`![Anomaly Analysis](screenshots/anomaly-analysis.png)`

### File Integrity Verification

`![SHA-256 Verification](screenshots/file-integrity.png)`

### Security Reports

`![Security Reports](screenshots/security-reports.png)`

---

## 🌐 Real-World Applications

CyberShield X explores concepts relevant to:

- Security Operations Centers (SOC).
- Network security monitoring.
- Threat intelligence analysis.
- File integrity monitoring.
- Security incident investigation.
- Suspicious activity classification.
- Anomaly detection in digital systems.

The project is an educational defensive-security prototype and is not a replacement for enterprise security infrastructure.

---

## ⚠️ Limitations & Responsible Use

- The current machine-learning prototype uses synthetic event data.
- Live network monitoring is not currently implemented.
- Model performance on synthetic data does not establish real-world effectiveness.
- SHA-256 verification requires a trusted reference hash.
- AI-generated explanations, where introduced, require independent verification.
- No production SIEM or enterprise security integration is claimed.
- The platform is intended for authorized defensive security research and education.

---

## 🚀 Future Scope

- Integrate SHA-256 file integrity verification.
- Expand log and file analysis capabilities.
- Evaluate models on documented public cybersecurity datasets.
- Improve false-positive and false-negative analysis.
- Introduce explainable AI for security alerts.
- Explore MITRE ATT&CK mapping.
- Develop a centralized incident management interface.
- Add PDF and CSV security reports.
- Explore authorized lab-based network monitoring.
- Improve dashboard usability and security analytics.
- Add automated testing and continuous integration.

---

## 🎓 Skills Demonstrated

**Artificial Intelligence & Machine Learning**
- Supervised learning.
- Unsupervised learning.
- Classification.
- Anomaly detection.
- Model evaluation.

**Cybersecurity**
- Threat detection concepts.
- Security event analysis.
- Cryptographic hashing.
- File integrity verification.
- Defensive security analytics.

**Software Development**
- Python programming.
- Modular architecture.
- Data processing.
- Interactive dashboard development.
- Automated testing.
- Git and GitHub.

---

## 🔬 Project Status

**Current stage: Functional educational ML prototype with planned security extensions.**

| Component | Status |
|---|---|
| Synthetic dataset generation | Implemented |
| Data preprocessing | Implemented |
| Random Forest classification | Implemented |
| Isolation Forest anomaly detection | Implemented |
| Alert generation | Implemented |
| Streamlit dashboard | Implemented |
| Automated tests | 5 passing in the initial prototype |
| SHA-256 integrity module | Selected for implementation |
| Live network monitoring | Not implemented |
| Advanced incident management | Planned |
| MITRE ATT&CK integration | Planned |

---

## 🏆 Hackathon

**NEXITH '26 — 24-Hour National-Level Hackathon**

Organized by Kuppam Engineering College.

**Team: ABHEDYA**

CyberShield X is our attempt to explore the intersection of artificial intelligence, cybersecurity and cryptographic techniques through practical engineering.

---

## ⭐ Conclusion

CyberShield X aims to demonstrate how machine learning and cryptographic techniques can contribute to intelligent defensive cybersecurity.

By combining threat classification, anomaly detection, security analytics and SHA-256-based integrity verification, the project explores a modular approach to identifying suspicious activity and supporting digital security investigations.

Our long-term vision is to evolve CyberShield X into a more comprehensive, explainable and practical cybersecurity intelligence platform.

---

<div align="center">

### 🛡️ CYBERSHIELD X

**Think Secure. Build Intelligent. Protect Digital Trust.**

Developed with ❤️ by **Team ABHEDYA**

**NEXITH '26**

</div>
