# 🛡️ CyberShield-X
### AI-Assisted Cybersecurity Operations & Threat Intelligence Platform

<p align="center">
  <b>Detect. Investigate. Analyze. Protect.</b>
</p>

<p align="center">
  <a href="https://kalavakuntapoojitha.github.io/CyberShield-X/">🚀 Live Prototype</a> |
  <a href="https://github.com/KalavakuntaPoojitha/CyberShield-X">💻 GitHub Repository</a>
</p>

---

## 📌 Overview

CyberShield-X is an AI-assisted cybersecurity prototype designed to demonstrate centralized security monitoring, threat detection, incident investigation, and threat intelligence management through an interactive Security Operations Center (SOC) dashboard.

The platform brings multiple cybersecurity capabilities into one interface, helping security analysts monitor suspicious activities, investigate alerts, manage indicators of compromise, and generate structured security reports.

## 🚀 Live Prototype

**Access the deployed dashboard:**

https://kalavakuntapoojitha.github.io/CyberShield-X/

## ✨ Key Features

### 1. SOC Monitoring Dashboard
- Centralized security monitoring interface.
- Critical and high-severity alert tracking.
- Security event statistics and attack distribution.
- Simulated security alerts for demonstrations.

### 2. Network Threat Monitoring
- Interactive live-event-feed simulation.
- Event filtering and CSV export.
- Source IP and destination tracking.
- Protocol distribution and event statistics.

### 3. Detection Rules Engine
- Sigma-style detection rule management.
- Alert severity classification.
- MITRE ATT&CK framework mapping.
- Detection rule creation and export.

### 4. Incident Management
- Create and manage security incidents.
- Incident severity classification.
- Investigation lifecycle tracking.
- Incident escalation and resolution workflow.

### 5. IOC Repository
- Indicators of Compromise management.
- IP addresses, domains, URLs and file hashes.
- Threat actor attribution fields.
- Confidence-level classification.
- STIX 2.1 export support.

### 6. Threat Investigation
- Attack timeline visualization.
- Cyber Kill Chain phase mapping.
- Forensic investigation workflow.
- Incident-linked indicators and MITRE techniques.

### 7. Security Reporting
- Automated incident report generation.
- Executive summaries and investigation details.
- Remediation recommendations.
- Markdown and PDF export options.

### 8. AI-Assisted Detection Modules
The broader CyberShield-X prototype also includes:
- Network-event risk analysis using Random Forest and Isolation Forest.
- Suspicious URL screening using heuristic analysis.
- Synthetic financial transaction-risk assessment.
- Explainable risk indicators and recommended precautions.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Dashboard structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Dashboard interactions and functionality |
| Python | AI-assisted analysis modules |
| Streamlit | Local AI prototype interface |
| Scikit-learn | Random Forest and Isolation Forest models |
| Pandas | Dataset processing and analysis |
| NumPy | Numerical operations |
| SHA-256 | File fingerprinting |
| JSON | Structured security data and exports |
| CSV | Security event data import/export |
| Git & GitHub | Version control and source management |
| GitHub Pages | Static dashboard deployment |

*Note: The dashboard and local Python-based analysis modules are separate parts of the prototype. Not every technology listed is part of the deployed GitHub Pages application.*

---

## ⚙️ System Architecture

```text
             USER / SECURITY ANALYST
                       |
                       v
              CYBERSHIELD-X DASHBOARD
                       |
          +------------+------------+
          |            |            |
          v            v            v
      NETWORK       DETECTION     INCIDENT
      MONITORING      ENGINE     MANAGEMENT
          |            |            |
          +------------+------------+
                       |
                       v
              THREAT INVESTIGATION
                       |
          +------------+------------+
          |            |            |
          v            v            v
         IOC        MITRE ATT&CK   THREAT
      REPOSITORY      MAPPING    INTELLIGENCE
          |            |            |
          +------------+------------+
                       |
                       v
              SECURITY REPORTING
                       |
                       v
               EXPORT & ANALYSIS
```

## 🧠 AI & Detection Methodology

**Random Forest:** Used in the local analysis modules for classification-based risk assessment.

**Isolation Forest:** Used to identify anomalous patterns in network events and synthetic transactions.

**Heuristic Analysis:** Evaluates suspicious URL characteristics using predefined indicators.

**Explainable Risk Assessment:** Provides risk indicators and recommended precautions to help users understand potential threats.

## 🎯 Target Users

- Security Operations Center (SOC) analysts.
- Small and medium-sized businesses.
- IT security teams.
- Cybersecurity students and researchers.
- Organizations exploring security monitoring solutions.

## 🌍 Expected Impact

- Improves visibility into security events.
- Simplifies alert investigation and incident tracking.
- Demonstrates structured threat intelligence management.
- Helps users understand suspicious activity through explainable indicators.
- Encourages proactive cybersecurity awareness.

## 🔬 Demo Workflow

1. Open the CyberShield-X dashboard.
2. Explore the SOC monitoring interface.
3. Simulate security alerts.
4. Examine event feeds and detection rules.
5. Create and investigate security incidents.
6. Manage Indicators of Compromise.
7. Explore MITRE ATT&CK mappings.
8. Generate and export incident reports.

## ⚠️ Limitations

- The deployed dashboard uses simulated security events.
- It does not provide continuous live network monitoring.
- No direct bank integration or real transaction blocking.
- URL screening is not a replacement for live reputation services.
- Financial transaction datasets are synthetic.
- AI-assisted analysis modules are separate from the static dashboard.
- No production authentication or persistent user-account system.

**Security Notice:** Use only data you are authorized to analyze. Never upload real credentials, payment-card details, or confidential customer information.

## 🔮 Future Enhancements

- Integration with real-time security event sources.
- Advanced AI-based threat detection.
- Live threat intelligence API integration.
- Automated incident prioritization.
- Secure analyst authentication and role-based access.
- Integration with external SIEM platforms.
- Advanced security analytics and visualization.

## 👩‍💻 Project Information

**Project:** CyberShield-X  
**Category:** Cybersecurity | Artificial Intelligence | SIEM | Threat Intelligence  
**Developer:** Poojitha K  
**GitHub:** [KalavakuntaPoojitha](https://github.com/KalavakuntaPoojitha)

---

<p align="center">
  <b>CyberShield-X — Making Cybersecurity Monitoring Smarter.</b>
</p>
