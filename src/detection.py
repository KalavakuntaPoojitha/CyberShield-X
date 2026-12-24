import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest, RandomForestClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split

from src.data import FEATURE_COLUMNS, generate_demo_events

def train_detection_models(random_state: int = 23) -> dict:
    """Train a supervised classifier and unsupervised anomaly model on demo data."""
    training = generate_demo_events(1800, random_state)
    x = training[FEATURE_COLUMNS]
    y = training["label"]
    x_train, x_test, y_train, y_test = train_test_split(
        x, y, test_size=0.25, random_state=random_state, stratify=y
    )
    classifier = RandomForestClassifier(
        n_estimators=140,
        max_depth=9,
        min_samples_leaf=2,
        class_weight="balanced",
        random_state=random_state,
    )
    classifier.fit(x_train, y_train)
    predictions = classifier.predict(x_test)
    metrics = {
        "accuracy": accuracy_score(y_test, predictions),
        "precision": precision_score(y_test, predictions, zero_division=0),
        "recall": recall_score(y_test, predictions, zero_division=0),
        "f1": f1_score(y_test, predictions, zero_division=0),
    }
    anomaly_model = IsolationForest(
        n_estimators=120,
        contamination=0.10,
        random_state=random_state,
    )
    anomaly_model.fit(x_train)
    return {
        "classifier": classifier,
        "anomaly_model": anomaly_model,
        "metrics": metrics,
        "confusion_matrix": confusion_matrix(y_test, predictions, labels=[0, 1]),
        "feature_names": FEATURE_COLUMNS,
    }

def analyze_events(events: pd.DataFrame, models: dict) -> pd.DataFrame:
    """Add probability, anomaly flag, explainable risk score and review severity."""
    result = events.copy()
    features = result[FEATURE_COLUMNS].astype(float)
    probability = models["classifier"].predict_proba(features)[:, 1]
    anomaly = (models["anomaly_model"].predict(features) == -1).astype(int)
    result["threat_probability"] = probability.round(3)
    result["anomaly_flag"] = anomaly
    result["risk_score"] = np.round(
        np.clip(100 * (0.75 * probability + 0.25 * anomaly), 0, 100), 1
    )
    result["severity"] = pd.cut(
        result["risk_score"],
        bins=[-0.01, 24, 49, 74, 100],
        labels=["Low", "Medium", "High", "Critical"],
    ).astype(str)
    result["is_alert"] = (result["risk_score"] >= 50) | (result["anomaly_flag"] == 1)
    result["detection_reason"] = np.select(
        [
            (result["anomaly_flag"] == 1) & (result["threat_probability"] >= 0.5),
            result["anomaly_flag"] == 1,
            result["threat_probability"] >= 0.5,
        ],
        [
            "Classifier and anomaly model signals",
            "Unusual feature pattern",
            "Classifier indicates suspicious pattern",
        ],
        default="No strong signal from demonstration models",
    )
    return result
