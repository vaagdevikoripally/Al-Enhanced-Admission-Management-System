import json
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler


BASE_DIR = Path(__file__).resolve().parent
DATASET_PATH = BASE_DIR / "admission_dataset.csv"
MODEL_PATH = BASE_DIR / "logistic_model.pkl"
METRICS_PATH = BASE_DIR / "model_metrics.json"

FEATURES = [
    "academic_gpa",
    "entrance_score",
    "attendance",
    "previous_performance",
    "category_reserved",
    "extracurricular",
]


def build_dataset(rows=650, seed=42):
    rng = np.random.default_rng(seed)
    academic_gpa = rng.normal(7.0, 1.35, rows).clip(3.0, 10.0)
    entrance_score = rng.normal(67, 17, rows).clip(20, 100)
    attendance = rng.normal(82, 10, rows).clip(45, 100)
    previous_performance = rng.normal(70, 14, rows).clip(35, 100)
    category_reserved = rng.binomial(1, 0.34, rows)
    extracurricular = rng.poisson(1.2, rows).clip(0, 5)

    admission_score = (
        academic_gpa * 7.0
        + entrance_score * 0.28
        + attendance * 0.11
        + previous_performance * 0.18
        + category_reserved * 2.0
        + extracurricular * 1.8
        + rng.normal(0, 4.5, rows)
    )
    eligible = (admission_score >= 92).astype(int)

    return pd.DataFrame(
        {
            "academic_gpa": academic_gpa.round(2),
            "entrance_score": entrance_score.round(1),
            "attendance": attendance.round(1),
            "previous_performance": previous_performance.round(1),
            "category_reserved": category_reserved,
            "extracurricular": extracurricular,
            "eligible": eligible,
        }
    )


def train():
    dataset = build_dataset()
    dataset.to_csv(DATASET_PATH, index=False)

    x_train, x_test, y_train, y_test = train_test_split(
        dataset[FEATURES],
        dataset["eligible"],
        test_size=0.2,
        random_state=42,
        stratify=dataset["eligible"],
    )

    model = Pipeline(
        steps=[
            ("scaler", StandardScaler()),
            ("classifier", LogisticRegression(max_iter=1000, random_state=42)),
        ]
    )
    model.fit(x_train, y_train)

    predictions = model.predict(x_test)
    metrics = {
        "accuracy": round(accuracy_score(y_test, predictions), 4),
        "precision": round(precision_score(y_test, predictions), 4),
        "recall": round(recall_score(y_test, predictions), 4),
        "classification_report": classification_report(y_test, predictions, output_dict=True),
        "features": FEATURES,
        "algorithm": "Logistic Regression",
        "dataset_rows": len(dataset),
    }

    joblib.dump(model, MODEL_PATH)
    METRICS_PATH.write_text(json.dumps(metrics, indent=2), encoding="utf-8")

    print(f"Dataset saved to {DATASET_PATH}")
    print(f"Model saved to {MODEL_PATH}")
    print(f"Accuracy: {metrics['accuracy']}")
    print(f"Precision: {metrics['precision']}")
    print(f"Recall: {metrics['recall']}")


if __name__ == "__main__":
    train()
