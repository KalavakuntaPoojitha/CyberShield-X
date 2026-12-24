import pandas as pd
import pytest
from src.data import generate_demo_events, load_events

def test_demo_data_has_expected_schema():
    frame = generate_demo_events(30)
    assert len(frame) == 30
    assert {"timestamp", "source_ip", "label"}.issubset(frame.columns)

def test_loader_rejects_missing_columns():
    with pytest.raises(ValueError, match="Missing required columns"):
        load_events(pd.DataFrame({"timestamp": ["now"]}))
