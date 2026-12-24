from src.data import generate_demo_events
from src.detection import analyze_events, train_detection_models

def test_analysis_returns_bounded_scores():
    models = train_detection_models()
    result = analyze_events(generate_demo_events(25), models)
    assert result["risk_score"].between(0, 100).all()
    assert {"severity", "is_alert", "detection_reason"}.issubset(result.columns)
