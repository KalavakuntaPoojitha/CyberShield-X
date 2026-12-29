from src.fraud_detection import generate_transactions, train_fraud_models, analyze_transaction

def test_synthetic_transaction_columns():
    assert {'amount','transactions_last_hour','label'}.issubset(generate_transactions(20).columns)

def test_transaction_risk_output():
    models=train_fraud_models()
    row={'amount':250000,'transactions_last_hour':8,'distance_from_usual_km':120,'account_age_days':20,'merchant_risk':.9,'is_new_device':1}
    assert 0 <= analyze_transaction(row,models)['risk_score'] <= 100
