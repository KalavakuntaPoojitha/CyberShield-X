from src.threat_intelligence import explain_finding

def test_explanation_includes_recommended_action():
    assert explain_finding('URL',{'risk_score':70,'reasons':['Suspicious host']})['recommended_action']
