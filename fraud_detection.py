import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest, RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.model_selection import train_test_split

FEATURES = ['amount', 'transactions_last_hour', 'distance_from_usual_km', 'account_age_days', 'merchant_risk', 'is_new_device']

def generate_transactions(n=800, random_state=41):
    rng = np.random.default_rng(random_state)
    label = rng.binomial(1, .16, n)
    return pd.DataFrame({
        'transaction_id': [f'TXN-{i+1:05d}' for i in range(n)],
        'amount': rng.lognormal(6 + label, .8, n).round(2),
        'transactions_last_hour': rng.poisson(1.2 + label*4.5, n),
        'distance_from_usual_km': (rng.gamma(1.5, 8, n) + label*rng.gamma(2,45,n)).round(2),
        'account_age_days': rng.integers(30,3000,n),
        'merchant_risk': np.clip(rng.beta(2,8,n) + label*rng.uniform(.25,.7,n),0,1).round(3),
        'is_new_device': rng.binomial(1,.08 + label*.65,n), 'label': label})

def train_fraud_models(random_state=41):
    df=generate_transactions(1600,random_state); X=df[FEATURES]; y=df.label
    Xtr,Xte,ytr,yte=train_test_split(X,y,test_size=.25,random_state=random_state,stratify=y)
    clf=RandomForestClassifier(n_estimators=120,max_depth=8,class_weight='balanced',random_state=random_state).fit(Xtr,ytr)
    pred=clf.predict(Xte); iso=IsolationForest(contamination=.12,random_state=random_state).fit(Xtr)
    return {'classifier':clf,'anomaly':iso,'metrics':{'accuracy':accuracy_score(yte,pred),'precision':precision_score(yte,pred,zero_division=0),'recall':recall_score(yte,pred,zero_division=0),'f1':f1_score(yte,pred,zero_division=0)}}

def analyze_transaction(row, models):
    frame=pd.DataFrame([{k:float(row[k]) for k in FEATURES}])
    probability=float(models['classifier'].predict_proba(frame)[0,1]); anomaly=int(models['anomaly'].predict(frame)[0] == -1)
    score=round(100*(.75*probability+.25*anomaly),1)
    reasons=[]
    if row['amount'] > 100000: reasons.append('Transaction amount is unusually high in this demo profile')
    if row['transactions_last_hour'] >= 5: reasons.append('High transaction frequency in the last hour')
    if row['distance_from_usual_km'] >= 50: reasons.append('Location differs substantially from usual activity')
    if row['is_new_device']: reasons.append('Transaction uses a new device')
    if row['merchant_risk'] >= .6: reasons.append('Merchant risk indicator is elevated')
    return {'fraud_probability':round(probability,3),'anomaly_flag':anomaly,'risk_score':score,
            'classification':'Potentially high risk' if score>=60 else 'Needs review' if score>=30 else 'Fewer risk indicators',
            'reasons':reasons or ['No strong risk indicators in supplied demo features'],
            'disclaimer':'Prototype assessment only; this does not establish that a transaction is fraudulent.'}
