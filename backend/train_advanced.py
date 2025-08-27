import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, RandomizedSearchCV
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score
from xgboost import XGBClassifier
import joblib

# ============================
# Load dataset
# ============================
print("Loading dataset...")
df = pd.read_csv("data/train.csv")
print(f"Raw shape: {df.shape}")

# Split X, y
X = df.drop("label", axis=1)
y = df["label"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
print(f"Train shape: {X_train.shape} Test shape: {X_test.shape}")

# ============================
# Preprocessing
# ============================
cat_cols = X.select_dtypes(include=["object", "category"]).columns.tolist()
num_cols = X.select_dtypes(include=[np.number]).columns.tolist()

print("Categorical cols:", cat_cols if cat_cols else "[]")
print("Numeric cols:", num_cols[:8], " (showing first 8)")

preprocessor = ColumnTransformer(
    transformers=[
        ("num", StandardScaler(), num_cols),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
    ]
)

# ============================
# Helper for RandomizedSearchCV
# ============================
def run_search(model, param_dist, X_train, y_train, name, n_iter=10):
    print(f"\n🔎 Running search for {name}...")
    rs = RandomizedSearchCV(
        model, param_distributions=param_dist,
        n_iter=n_iter, cv=3, scoring="accuracy",
        verbose=1, random_state=42, n_jobs=-1, error_score="raise"
    )
    rs.fit(X_train, y_train)
    print(f"✅ Best {name}: {rs.best_params_}")
    return rs.best_estimator_

# ============================
# Random Forest
# ============================
rf_pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("clf", RandomForestClassifier(random_state=42))
])

rf_param_dist = {
    "clf__n_estimators": [100, 200, 300],
    "clf__max_depth": [None, 10, 20, 30],
    "clf__min_samples_split": [2, 5, 10],
    "clf__min_samples_leaf": [1, 2, 4],
}
rf_best = run_search(rf_pipeline, rf_param_dist, X_train, y_train, "RandomForest")

# ============================
# Gradient Boosting
# ============================
gb_pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("clf", GradientBoostingClassifier(random_state=42))
])

gb_param_dist = {
    "clf__n_estimators": [100, 200],
    "clf__learning_rate": [0.01, 0.1, 0.2],
    "clf__max_depth": [3, 5, 7],
}
gb_best = run_search(gb_pipeline, gb_param_dist, X_train, y_train, "GradientBoosting")

# ============================
# XGBoost
# ============================
num_classes = len(np.unique(y))
print(f"Detected {num_classes} unique classes.")

if num_classes > 2:
    xgb_clf = XGBClassifier(
        objective="multi:softmax", num_class=num_classes,
        eval_metric="mlogloss", use_label_encoder=False, random_state=42
    )
else:
    xgb_clf = XGBClassifier(
        objective="binary:logistic",
        eval_metric="logloss", use_label_encoder=False, random_state=42
    )

xgb_pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("clf", xgb_clf)
])

xgb_param_dist = {
    "clf__n_estimators": [100, 200],
    "clf__max_depth": [3, 5, 7],
    "clf__learning_rate": [0.01, 0.1, 0.2],
    "clf__subsample": [0.7, 0.8, 1.0],
}
xgb_best = run_search(xgb_pipeline, xgb_param_dist, X_train, y_train, "XGBoost")

# ============================
# Evaluate
# ============================
models = {
    "RandomForest": rf_best,
    "GradientBoosting": gb_best,
    "XGBoost": xgb_best,
}

for name, model in models.items():
    print(f"\n📊 Evaluating {name}...")
    y_pred = model.predict(X_test)
    print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
    print(classification_report(y_test, y_pred))
    print(confusion_matrix(y_test, y_pred))

# ============================
# Save best model
# ============================
best_model = max(models.items(), key=lambda kv: accuracy_score(y_test, kv[1].predict(X_test)))
print(f"\n Best model: {best_model[0]}")

joblib.dump(best_model[1], "artifacts/model.pkl")
print("Model saved in artifacts/model.pkl")
