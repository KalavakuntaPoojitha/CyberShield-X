from pathlib import Path
import tempfile

import pandas as pd
import streamlit as st

from src.data import REQUIRED_COLUMNS, generate_demo_events, load_events
from src.detection import analyze_events, train_detection_models
from src.integrity import sha256_bytes

st.set_page_config(
    page_title="CyberShield-X | Threat Intelligence",
    page_icon="🛡️",
    layout="wide",
)

st.markdown("""
<style>
.stApp { background: #0b1220; color: #e8eef8; }
[data-testid="stSidebar"] { background: #101b2c; }
.block-container { max-width: 1500px; padding-top: 2rem; }
.hero {
  padding: 1.6rem 1.8rem; border: 1px solid #263a55; border-radius: 18px;
  background: linear-gradient(120deg,#13243a,#102d38);
  margin-bottom: 1.2rem;
}
.hero small { color: #55dfbd; letter-spacing: .15em; font-weight: 700; }
.hero h1 { color: #f2f6fc; margin: .35rem 0; }
.hero p { color: #b5c4d8; margin-bottom: 0; }
div[data-testid="stMetric"] {
  background: #111e30; border: 1px solid #263a55;
  padding: 12px; border-radius: 12px;
}
</style>
<div class="hero">
  <small>TEAM ABHEDYA · NEXITH '26</small>
  <h1>🛡️ CyberShield-X</h1>
  <p>AI-assisted network threat intelligence, anomaly discovery and investigation support.</p>
</div>
""", unsafe_allow_html=True)

with st.sidebar:
    st.header("Analysis controls")
    source = st.radio("Choose data source", ["Synthetic demonstration data", "Upload event CSV"])
    uploaded = st.file_uploader("Upload CSV", type=["csv"]) if source == "Upload event CSV" else None
    st.divider()
    st.caption("This prototype analyzes supplied or synthetic event records. It does not monitor live networks or block traffic.")

if source == "Upload event CSV":
    if uploaded is None:
        st.info("Upload a CSV to begin. Required columns: " + ", ".join(REQUIRED_COLUMNS))
        st.stop()
    raw = uploaded.getvalue()
    try:
        events = load_events(pd.read_csv(uploaded))
    except Exception as exc:
        st.error(f"Could not read this dataset: {exc}")
        st.stop()
    st.caption(f"Uploaded file SHA-256: `{sha256_bytes(raw)}`")
else:
    events = generate_demo_events()

with st.spinner("Training demonstration models and analyzing events..."):
    models = train_detection_models()
    results = analyze_events(events, models)

total = len(results)
alerts = int(results["is_alert"].sum())
critical = int((results["severity"] == "Critical").sum())
avg_risk = results["risk_score"].mean() if total else 0

m1, m2, m3, m4 = st.columns(4)
m1.metric("Events analyzed", f"{total:,}")
m2.metric("Flagged events", f"{alerts:,}")
m3.metric("Critical priority", f"{critical:,}")
m4.metric("Average risk score", f"{avg_risk:.1f}/100")

overview, queue, data_tab, model_tab = st.tabs(
    ["Overview", "Alert investigation", "Event data", "Model evaluation"]
)

with overview:
    c1, c2 = st.columns(2)
    with c1:
        st.subheader("Events by category")
        st.bar_chart(results["event_type"].value_counts())
    with c2:
        st.subheader("Risk distribution")
        st.bar_chart(results["severity"].value_counts().reindex(["Low", "Medium", "High", "Critical"]).fillna(0))
    st.subheader("Highest-priority events")
    st.dataframe(
        results.sort_values("risk_score", ascending=False)[
            ["timestamp", "source_ip", "event_type", "risk_score", "severity", "detection_reason"]
        ].head(12),
        use_container_width=True,
        hide_index=True,
    )

with queue:
    st.subheader("Investigation queue")
    severities = st.multiselect(
        "Show severity",
        ["Critical", "High", "Medium", "Low"],
        default=["Critical", "High", "Medium"],
    )
    only_alerts = st.toggle("Only show flagged events", value=True)
    view = results[results["severity"].isin(severities)].copy()
    if only_alerts:
        view = view[view["is_alert"]]
    view = view.sort_values("risk_score", ascending=False)
    st.caption(f"{len(view)} events match the current filters.")
    st.dataframe(view, use_container_width=True, hide_index=True)
    st.download_button(
        "Download filtered investigation CSV",
        view.to_csv(index=False).encode("utf-8"),
        "cybershield_investigation.csv",
        "text/csv",
    )

with data_tab:
    st.subheader("Analyzed event records")
    st.dataframe(results, use_container_width=True, hide_index=True)
    st.download_button(
        "Download full analysis CSV",
        results.to_csv(index=False).encode("utf-8"),
        "cybershield_analysis.csv",
        "text/csv",
    )

with model_tab:
    st.subheader("Held-out model evaluation")
    metrics = models["metrics"]
    cols = st.columns(4)
    for col, name in zip(cols, ["accuracy", "precision", "recall", "f1"]):
        col.metric(name.title(), f"{metrics[name]:.1%}")
    st.caption(
        "These metrics are calculated on a held-out split of generated synthetic examples. "
        "They are not evidence of real-world detection performance."
    )
    st.subheader("Feature importance")
    importance = pd.Series(
        models["classifier"].feature_importances_,
        index=models["feature_names"],
        name="Importance",
    ).sort_values(ascending=False)
    st.bar_chart(importance)
    st.subheader("Confusion matrix")
    st.dataframe(
        pd.DataFrame(
            models["confusion_matrix"],
            index=["Actual benign", "Actual suspicious"],
            columns=["Predicted benign", "Predicted suspicious"],
        ),
        use_container_width=True,
    )

with st.expander("How the prototype works"):
    st.markdown("""
    1. **Random Forest** estimates the likelihood that an event resembles labelled suspicious examples.
    2. **Isolation Forest** identifies records that differ from common feature patterns.
    3. A transparent weighted score combines the two signals to prioritize review.
    4. **SHA-256** fingerprints an uploaded file; it does not encrypt or authenticate the file by itself.
    """)

st.caption("CyberShield-X · Independent educational prototype · Synthetic data by default")
