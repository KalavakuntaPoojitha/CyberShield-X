import hashlib
import io
from datetime import datetime

import pandas as pd
import streamlit as st

from src.data import REQUIRED_COLUMNS, generate_demo_events, load_events
from src.detection import analyze_events, train_detection_models
from src.integrity import sha256_bytes
from src.url_detection import analyze_url
from src.fraud_detection import generate_transactions, train_fraud_models, analyze_transaction
from src.threat_intelligence import explain_finding


st.set_page_config(
    page_title="CyberShield-X | Security Operations",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ---------- Theme ----------
st.markdown(
    """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');
    :root { --bg:#080e1b; --panel:#101a2b; --panel2:#132238; --line:#22344d;
            --muted:#8fa3bd; --text:#edf4ff; --cyan:#42d9e8; --green:#42d6a4;
            --red:#ff647c; --amber:#ffbd59; }
    html, body, [class*="css"] { font-family:'Manrope',sans-serif; }
    .stApp { background:radial-gradient(ellipse at 15% 0%, #142943 0%, #080e1b 42%); color:var(--text); }
    [data-testid="stHeader"] { background:transparent; }
    [data-testid="stSidebar"] { background:#0b1423; border-right:1px solid var(--line); }
    [data-testid="stSidebar"] * { color:var(--text); }
    .block-container { max-width:1500px; padding-top:1.35rem; padding-bottom:3rem; }
    h1,h2,h3 { color:var(--text)!important; letter-spacing:-.035em; }
    p, label, .stMarkdown { color:#c6d3e4; }
    div[data-testid="stMetric"] { background:linear-gradient(145deg,#14243a,#101a2b);
        border:1px solid #263c56; border-radius:14px; padding:15px 17px; }
    div[data-testid="stMetricLabel"] { color:#9eb2ca; }
    div[data-testid="stMetricValue"] { color:#f4f8ff; }
    div[data-testid="stMetricDelta"] { font-size:.78rem; }
    .hero { border:1px solid #294660; border-radius:18px; padding:24px 26px;
        background:linear-gradient(110deg,rgba(20,48,75,.96),rgba(13,39,51,.92));
        margin-bottom:20px; position:relative; overflow:hidden; }
    .eyebrow { color:var(--cyan); font:500 11px 'DM Mono',monospace; letter-spacing:.18em; }
    .hero-title { color:#f5f9ff; font-size:34px; font-weight:800; margin:5px 0 2px; }
    .hero-sub { color:#a9bdd3; font-size:14px; margin:0; }
    .section-kicker { color:var(--cyan); font:500 11px 'DM Mono',monospace;
        letter-spacing:.15em; text-transform:uppercase; margin-bottom:5px; }
    .panel { background:linear-gradient(145deg,#111e30,#0d1726); border:1px solid #223750;
        border-radius:15px; padding:17px 18px; margin-bottom:12px; }
    .panel-title { color:#eff6ff; font-weight:700; font-size:15px; margin-bottom:10px; }
    .muted { color:#8fa3bd; font-size:12px; }
    .status-dot { display:inline-block; width:7px; height:7px; border-radius:50%;
        background:#42d6a4; margin-right:7px; box-shadow:0 0 10px #42d6a4; }
    .mono { font-family:'DM Mono',monospace; }
    .stButton>button, .stDownloadButton>button { border-radius:9px; border:1px solid #2c526e;
        background:linear-gradient(90deg,#11627a,#147f86); color:white; font-weight:700; }
    .stButton>button:hover, .stDownloadButton>button:hover { border-color:#54dbe8; color:white; }
    .stTextInput input, .stNumberInput input, .stTextArea textarea {
        background:#0b1727!important; color:#edf4ff!important; border:1px solid #2a405b!important; }
    [data-baseweb="select"] > div { background:#0b1727; border-color:#2a405b; }
    div[data-testid="stDataFrame"] { border:1px solid #263c56; border-radius:12px; overflow:hidden; }
    hr { border-color:#22344d; }
    </style>
    """,
    unsafe_allow_html=True,
)

# ---------- Model cache ----------
@st.cache_resource
def net_models():
    return train_detection_models()

@st.cache_resource
def fraud_models():
    return train_fraud_models()

# ---------- Session state ----------
if "network_result" not in st.session_state:
    st.session_state.network_result = None
if "fraud_result" not in st.session_state:
    st.session_state.fraud_result = None
if "url_result" not in st.session_state:
    st.session_state.url_result = None
if "activity" not in st.session_state:
    st.session_state.activity = []

def log_activity(message, level="INFO"):
    st.session_state.activity.insert(
        0, {"Time": datetime.now().strftime("%H:%M:%S"), "Event": message, "Status": level}
    )
    st.session_state.activity = st.session_state.activity[:12]

def severity_counts(df):
    if df is None or df.empty or "severity" not in df.columns:
        return pd.Series(dtype="int64")
    return df["severity"].value_counts()

# ---------- Sidebar ----------
with st.sidebar:
    st.markdown('<div class="eyebrow">SECURITY OPERATIONS CENTER</div>', unsafe_allow_html=True)
    st.markdown("## 🛡️ CyberShield-X")
    st.caption("TEAM ABHEDYA  ·  NEXITH '26")
    st.markdown("---")
    page = st.radio(
        "NAVIGATION",
        ["Overview", "Network Detection", "Phishing Scanner", "Fraud Monitor", "Threat Intelligence", "About"],
        label_visibility="collapsed",
    )
    st.markdown("---")
    st.markdown('<span class="status-dot"></span> **LOCAL SYSTEM READY**', unsafe_allow_html=True)
    st.caption("Prototype mode · Synthetic data")
    st.caption("No live network or bank connection")

# ---------- Header ----------
st.markdown(
    """
    <div class="hero">
      <div class="eyebrow">TEAM ABHEDYA &nbsp;·&nbsp; NEXITH '26 &nbsp;·&nbsp; SECURITY ANALYTICS</div>
      <div class="hero-title">🛡️ CyberShield-X</div>
      <p class="hero-sub">Unified threat visibility for network events, suspicious URLs and transaction risk.</p>
    </div>
    """,
    unsafe_allow_html=True,
)
st.warning("Educational prototype. Results are model-based or heuristic indicators, not verified threat verdicts. No live network monitoring, bank connection, or automatic blocking is performed.")

# ---------- Overview ----------
if page == "Overview":
    st.markdown('<div class="section-kicker">COMMAND CENTER / 01</div>', unsafe_allow_html=True)
    st.title("Security Overview")
    st.caption("A live view of analyses performed in this session, with a synthetic baseline when no analysis has been run.")

    if st.session_state.network_result is None:
        baseline = analyze_events(generate_demo_events(350), net_models())
        net_df = baseline
        baseline_label = "Synthetic baseline"
    else:
        net_df = st.session_state.network_result
        baseline_label = "Latest uploaded analysis"

    flagged = int(net_df["is_alert"].sum()) if "is_alert" in net_df else 0
    critical = int((net_df["severity"] == "Critical").sum()) if "severity" in net_df else 0
    avg_risk = float(net_df["risk_score"].mean()) if "risk_score" in net_df and len(net_df) else 0
    fraud_count = len(st.session_state.fraud_result) if st.session_state.fraud_result is not None else 0
    url_count = 1 if st.session_state.url_result is not None else 0

    a,b,c,d,e = st.columns(5)
    a.metric("Events analyzed", f"{len(net_df):,}", baseline_label)
    b.metric("Network alerts", f"{flagged:,}")
    c.metric("Critical events", f"{critical:,}")
    d.metric("Average risk", f"{avg_risk:.1f}/100")
    e.metric("Session checks", fraud_count + url_count)

    left, right = st.columns([1.25, 1])
    with left:
        st.markdown('<div class="panel"><div class="panel-title">Network severity distribution</div>', unsafe_allow_html=True)
        counts = severity_counts(net_df)
        if not counts.empty:
            st.bar_chart(counts, color="#42d9e8", use_container_width=True)
        else:
            st.info("Run a network analysis to populate this chart.")
        st.markdown("</div>", unsafe_allow_html=True)
    with right:
        st.markdown('<div class="panel"><div class="panel-title">Risk score distribution</div>', unsafe_allow_html=True)
        if "risk_score" in net_df.columns:
            hist = pd.cut(net_df["risk_score"], bins=[-1, 25, 50, 75, 100],
                          labels=["0–25", "26–50", "51–75", "76–100"]).value_counts().sort_index()
            st.bar_chart(hist, color="#42d6a4", use_container_width=True)
        st.markdown("</div>", unsafe_allow_html=True)

    st.subheader("Latest security activity")
    if st.session_state.activity:
        st.dataframe(pd.DataFrame(st.session_state.activity), use_container_width=True, hide_index=True)
    else:
        st.info("No user-triggered analyses yet. Open Network Detection, Phishing Scanner or Fraud Monitor to begin.")
    st.caption("Dashboard figures update from the latest analyses performed in this browser session.")

# ---------- Network ----------
elif page == "Network Detection":
    st.markdown('<div class="section-kicker">DETECTION ENGINE / 02</div>', unsafe_allow_html=True)
    st.title("Network Threat Detection")
    st.caption("Analyze a CSV of network events or run a synthetic demonstration.")
    source = st.radio("Analysis source", ["Upload event CSV", "Generate demo events"], horizontal=True)
    uploaded = st.file_uploader("Choose network event CSV", type=["csv"]) if source == "Upload event CSV" else None
    st.caption("Required columns: " + ", ".join(REQUIRED_COLUMNS))
    if source == "Upload event CSV" and uploaded is None:
        st.info("Upload a CSV to start analysis.")
    elif st.button("Run network analysis", type="primary", disabled=(source == "Upload event CSV" and uploaded is None)):
        try:
            if uploaded is not None:
                raw = uploaded.getvalue()
                events = load_events(pd.read_csv(io.BytesIO(raw)))
                file_hash = sha256_bytes(raw)
                st.caption("SHA-256: " + file_hash)
            else:
                events = generate_demo_events(350)
            result = analyze_events(events, net_models())
            st.session_state.network_result = result
            log_activity(f"Network analysis completed: {len(result)} events", "COMPLETE")
            st.success("Analysis completed.")
        except Exception as exc:
            st.error(f"Could not analyze this file: {exc}")

    result = st.session_state.network_result
    if result is not None:
        a,b,c,d = st.columns(4)
        a.metric("Events", len(result))
        b.metric("Flagged", int(result.is_alert.sum()))
        c.metric("Critical", int((result.severity == "Critical").sum()))
        d.metric("Mean risk", f"{result.risk_score.mean():.1f}/100")
        f1, f2 = st.columns(2)
        with f1:
            st.subheader("Severity")
            st.bar_chart(severity_counts(result), color="#42d9e8")
        with f2:
            st.subheader("Highest-risk events")
            st.dataframe(result.sort_values("risk_score", ascending=False).head(12), use_container_width=True, hide_index=True)
        st.subheader("Analyzed events")
        search = st.text_input("Filter table (search visible values)", key="network_filter")
        view = result
        if search:
            mask = view.astype(str).apply(lambda col: col.str.contains(search, case=False, na=False)).any(axis=1)
            view = view[mask]
        st.dataframe(view, use_container_width=True, hide_index=True)
        st.download_button("Download network report CSV", result.to_csv(index=False), "cybershield_network_report.csv", "text/csv")
    else:
        st.markdown('<div class="panel"><div class="panel-title">Awaiting network telemetry</div><span class="muted">Choose a source and run analysis. Results will appear here.</span></div>', unsafe_allow_html=True)

# ---------- URL ----------
elif page == "Phishing Scanner":
    st.markdown('<div class="section-kicker">URL INSPECTION / 03</div>', unsafe_allow_html=True)
    st.title("Phishing URL Scanner")
    st.caption("Screen a URL using transparent heuristic indicators. Do not enter private or authenticated links.")
    with st.form("url_scan_form"):
        url = st.text_input("URL to inspect", placeholder="https://example.com")
        scan = st.form_submit_button("Analyze URL", type="primary")
    if scan:
        if not url.strip():
            st.error("Enter a URL first.")
        else:
            try:
                r = analyze_url(url.strip())
                st.session_state.url_result = {"url": url.strip(), **r}
                log_activity("URL screened: " + url.strip()[:65], "COMPLETE")
            except Exception as exc:
                st.error(f"URL analysis failed: {exc}")
    r = st.session_state.url_result
    if r:
        score = int(r.get("risk_score", 0))
        label = r.get("classification", "Unclassified")
        x,y = st.columns([1,2])
        with x:
            st.metric("Heuristic risk score", f"{score}/100", label)
        with y:
            st.markdown('<div class="panel"><div class="panel-title">Inspection target</div><span class="mono">' + str(r.get("url",""))[:180] + '</span></div>', unsafe_allow_html=True)
        st.subheader("Detected indicators")
        reasons = r.get("reasons", [])
        if reasons:
            for reason in reasons:
                st.write("• " + str(reason))
        else:
            st.info("No heuristic indicators were returned.")
        st.info(r.get("disclaimer", "Heuristic screening only; not a reputation lookup."))
        st.write(explain_finding("URL", r))
    else:
        st.info("Submit a URL to see its risk score and indicators.")

# ---------- Fraud ----------
elif page == "Fraud Monitor":
    st.markdown('<div class="section-kicker">TRANSACTION RISK / 04</div>', unsafe_allow_html=True)
    st.title("Financial Fraud Monitor")
    st.caption("Assess fictional transaction attributes with the locally trained model. No bank connection.")
    with st.form("fraud_form"):
        x1,x2,x3 = st.columns(3)
        amount = x1.number_input("Transaction amount (₹)", min_value=1.0, value=2500.0, step=500.0)
        freq = x2.number_input("Transactions in last hour", min_value=0, max_value=100, value=1)
        distance = x3.number_input("Distance from usual location (km)", min_value=0.0, value=5.0)
        x4,x5,x6 = st.columns(3)
        age = x4.number_input("Account age (days)", min_value=1, value=500)
        merchant = x5.slider("Merchant risk indicator", 0.0, 1.0, 0.15, 0.05)
        device = x6.selectbox("New device?", ["No", "Yes"])
        submitted = st.form_submit_button("Assess transaction", type="primary")
    if submitted:
        row = {"amount": amount, "transactions_last_hour": freq, "distance_from_usual_km": distance,
               "account_age_days": age, "merchant_risk": merchant, "is_new_device": int(device == "Yes")}
        try:
            r = analyze_transaction(row, fraud_models())
            st.session_state.fraud_result = r
            log_activity("Fictional transaction assessed", "COMPLETE")
        except Exception as exc:
            st.error(f"Transaction analysis failed: {exc}")
    if st.session_state.fraud_result:
        r = st.session_state.fraud_result
        a,b = st.columns([1,2])
        a.metric("Fraud risk score", f"{r.get('risk_score', 0)}/100", r.get("classification", ""))
        with b:
            st.markdown('<div class="panel"><div class="panel-title">Model indicators</div>' +
                        "<br>".join("• " + str(v) for v in r.get("reasons", [])) + "</div>", unsafe_allow_html=True)
        st.info(r.get("disclaimer", "Model output is an educational risk indicator, not a fraud determination."))
        st.write(explain_finding("TRANSACTION", r))
    st.markdown("---")
    st.subheader("Synthetic transaction dataset")
    sample_size = st.slider("Rows to generate", 10, 200, 30, 10)
    if st.button("Generate sample dataset"):
        st.session_state["fraud_sample"] = generate_transactions(sample_size).drop(columns=["label"], errors="ignore")
        log_activity(f"Generated {sample_size} synthetic transaction rows", "COMPLETE")
    if "fraud_sample" in st.session_state:
        sample = st.session_state.fraud_sample
        st.dataframe(sample, use_container_width=True, hide_index=True)
        st.download_button("Download synthetic transactions", sample.to_csv(index=False), "synthetic_transactions.csv", "text/csv")

# ---------- Threat intelligence ----------
elif page == "Threat Intelligence":
    st.markdown('<div class="section-kicker">ANALYST WORKSPACE / 05</div>', unsafe_allow_html=True)
    st.title("Threat Intelligence")
    st.caption("Generate an explainable summary from indicators supplied by the analyst.")
    kind = st.selectbox("Finding category", ["URL", "TRANSACTION", "NETWORK"])
    score = st.slider("Risk score", 0, 100, 72)
    indicators = st.text_area("Indicators (one per line)", "Unusual activity pattern\nMultiple risk signals")
    if st.button("Generate intelligence assessment", type="primary"):
        items = [s.strip() for s in indicators.splitlines() if s.strip()]
        r = explain_finding(kind, {"risk_score": score, "reasons": items})
        st.session_state["intel_result"] = r
        log_activity(f"Threat intelligence explanation generated ({kind})", "COMPLETE")
    if "intel_result" in st.session_state:
        r = st.session_state.intel_result
        st.metric(r.get("title", "Risk assessment"), f"{score}/100")
        st.subheader("Indicators")
        for item in r.get("indicators", []):
            st.write("• " + str(item))
        st.success(r.get("recommended_action", "Review the finding and validate it."))
        st.caption(r.get("note", "Rule-grounded explanation; validate independently."))

# ---------- About ----------
elif page == "About":
    st.markdown('<div class="section-kicker">PROJECT INFORMATION / 06</div>', unsafe_allow_html=True)
    st.title("About CyberShield-X")
    st.markdown("""
    **CyberShield-X** is an educational, multi-module cybersecurity analytics prototype.

    - **Network detection:** Random Forest and Isolation Forest analysis of structured event data.
    - **Phishing screening:** URL and domain heuristics with explainable indicators.
    - **Financial fraud screening:** ML-based risk assessment using synthetic transaction data.
    - **Threat intelligence:** Rule-grounded explanations and recommended precautions.
    - **File integrity:** SHA-256 fingerprinting for uploaded network CSV files.

    ### Current limitations
    - No live packet capture, endpoint agent, or intrusion prevention.
    - No real bank/payment integration or automatic transaction blocking.
    - No live malicious-URL reputation API.
    - Synthetic training and demo data do not establish real-world accuracy.
    - No authentication, persistent user accounts, or external notifications.
    """)
    st.code("python -m streamlit run app.py", language="powershell")

st.markdown("---")
st.markdown(
    '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#71869f;font-size:11px;">'
    '<span>CYBERSHIELD-X · TEAM ABHEDYA · NEXITH ’26</span>'
    '<span>EDUCATIONAL PROTOTYPE · LOCAL SESSION</span></div>',
    unsafe_allow_html=True,
)
