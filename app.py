import pandas as pd
import streamlit as st
from src.data import REQUIRED_COLUMNS, generate_demo_events, load_events
from src.detection import analyze_events, train_detection_models
from src.integrity import sha256_bytes
from src.url_detection import analyze_url
from src.fraud_detection import generate_transactions, train_fraud_models, analyze_transaction
from src.threat_intelligence import explain_finding

st.set_page_config(page_title='CyberShield-X', page_icon='🛡️', layout='wide')
st.markdown('''<style>.stApp{background:#0b1220;color:#e8eef8}.block-container{max-width:1450px;padding-top:1.5rem}.hero{padding:1.4rem 1.7rem;border:1px solid #29425f;border-radius:18px;background:linear-gradient(120deg,#13243a,#102d38);margin-bottom:1rem}.hero small{color:#55dfbd;letter-spacing:.12em;font-weight:700}.hero h1{color:#f2f6fc;margin:.3rem 0}.hero p{color:#b5c4d8;margin:0}</style><div class="hero"><small>TEAM ABHEDYA · NEXITH '26</small><h1>🛡️ CyberShield-X</h1><p>Network threat analytics · Phishing URL screening · Financial fraud risk · Threat intelligence</p></div>''', unsafe_allow_html=True)
st.warning('Educational prototype. It does not monitor live networks, connect to banks, block transactions, or guarantee that a URL is safe.')

@st.cache_resource
def net_models(): return train_detection_models()
@st.cache_resource
def fraud_models(): return train_fraud_models()

tabs=st.tabs(['Security Overview','Network Threats','Phishing URL Scanner','Financial Fraud Monitor','Threat Intelligence','About & Limitations'])
with tabs[0]:
    net=analyze_events(generate_demo_events(350),net_models()); tx=generate_transactions(120)
    a,b,c=st.columns(3); a.metric('Network events analyzed',len(net)); b.metric('Network alerts',int(net.is_alert.sum())); c.metric('Synthetic fraud-labelled records',int(tx.label.sum()))
    x,y=st.columns(2)
    with x: st.subheader('Network severity'); st.bar_chart(net.severity.value_counts())
    with y: st.subheader('Synthetic transaction labels'); st.bar_chart(tx.label.map({0:'Benign',1:'Fraud-labelled'}).value_counts())
    st.caption('Overview metrics are generated from fictional demonstration data, not live activity.')
with tabs[1]:
    source=st.radio('Event source',['Synthetic events','Upload event CSV'],horizontal=True)
    uploaded=st.file_uploader('Upload event CSV',type=['csv']) if source=='Upload event CSV' else None
    if source=='Upload event CSV' and uploaded is None: st.info('Required columns: '+', '.join(REQUIRED_COLUMNS))
    else:
        if uploaded:
            raw=uploaded.getvalue()
            try: events=load_events(pd.read_csv(uploaded)); st.caption('File SHA-256: '+sha256_bytes(raw))
            except Exception as exc: st.error(str(exc)); events=None
        else: events=generate_demo_events()
        if events is not None:
            result=analyze_events(events,net_models()); a,b,c,d=st.columns(4)
            a.metric('Events',len(result)); b.metric('Flagged',int(result.is_alert.sum())); c.metric('Critical',int((result.severity=='Critical').sum())); d.metric('Average risk',f'{result.risk_score.mean():.1f}/100')
            st.dataframe(result.sort_values('risk_score',ascending=False),use_container_width=True,hide_index=True)
            st.download_button('Download network analysis',result.to_csv(index=False),'network_analysis.csv','text/csv')
            st.caption('Metrics are evaluated on generated synthetic examples; they do not establish real-world performance.')
with tabs[2]:
    st.subheader('Check a suspicious URL')
    url=st.text_input('URL',placeholder='https://example.com')
    if st.button('Analyze URL',type='primary'):
        if not url.strip(): st.error('Enter a URL first.')
        else:
            r=analyze_url(url); st.metric('Heuristic risk score',f"{r['risk_score']}/100",r['classification'])
            st.write('**Indicators**'); [st.write('• '+v) for v in r['reasons']]
            st.info(r['disclaimer'])
            st.write(explain_finding('URL',r))
with tabs[3]:
    st.subheader('Assess a fictional transaction')
    st.caption('No real banking connection. Use fictional values only.')
    with st.form('fraud_form'):
        amount=st.number_input('Transaction amount (₹)',min_value=1.0,value=2500.0,step=500.0)
        freq=st.number_input('Transactions in last hour',min_value=0,max_value=100,value=1)
        distance=st.number_input('Distance from usual location (km)',min_value=0.0,value=5.0)
        age=st.number_input('Account age (days)',min_value=1,value=500)
        merchant=st.slider('Merchant risk indicator',0.0,1.0,.15,.05)
        device=st.selectbox('New device?',['No','Yes'])
        submitted=st.form_submit_button('Assess transaction',type='primary')
    if submitted:
        row={'amount':amount,'transactions_last_hour':freq,'distance_from_usual_km':distance,'account_age_days':age,'merchant_risk':merchant,'is_new_device':int(device=='Yes')}
        r=analyze_transaction(row,fraud_models()); st.metric('Fraud risk score',f"{r['risk_score']}/100",r['classification'])
        for reason in r['reasons']: st.write('• '+reason)
        st.info(r['disclaimer']); st.write(explain_finding('TRANSACTION',r))
    sample=generate_transactions(30).drop(columns=['label']); st.subheader('Synthetic sample data'); st.dataframe(sample,use_container_width=True,hide_index=True)
    st.download_button('Download synthetic transactions',sample.to_csv(index=False),'synthetic_transactions.csv','text/csv')
with tabs[4]:
    st.subheader('Explain a security finding')
    kind=st.selectbox('Finding type',['URL','TRANSACTION','NETWORK']); score=st.slider('Example risk score',0,100,72)
    indicators=st.text_area('Indicators, one per line','Unusual activity pattern\nMultiple risk signals')
    if st.button('Generate explanation'):
        r=explain_finding(kind,{'risk_score':score,'reasons':[s for s in indicators.splitlines() if s.strip()]})
        st.metric(r['title'],f'{score}/100')
        for item in r['indicators']: st.write('• '+item)
        st.success(r['recommended_action']); st.caption(r['note'])
with tabs[5]:
    st.markdown('''### Included capabilities
- **Network event analysis:** Random Forest + Isolation Forest.
- **Phishing URL screening:** transparent URL/domain heuristics.
- **Financial fraud screening:** Random Forest + Isolation Forest trained on synthetic transactions.
- **Threat intelligence:** rule-grounded explanations and recommended precautions.
- **File integrity:** SHA-256 fingerprint for uploaded event CSV files.

### Limitations
- No live network packet capture or intrusion prevention.
- No real bank/payment integration or automatic transaction blocking.
- URL checks are heuristics, not a live malicious-URL reputation service.
- Synthetic metrics are not proof of real-world accuracy.
- No user authentication, persistent accounts, or external notifications.

### Run locally
`pip install -r requirements.txt` then `streamlit run app.py`''')
st.caption('CyberShield-X · Educational prototype · Synthetic data by default')
