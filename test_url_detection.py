from src.url_detection import analyze_url

def test_url_screening_returns_bounded_score_and_reason():
    result=analyze_url('http://192.0.2.1/login/verify')
    assert 0 <= result['risk_score'] <= 100
    assert result['reasons']
