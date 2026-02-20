from flask import Flask, request, jsonify
import redis
import numpy as np
from sklearn.linear_model import LinearRegression
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Connexion Redis
r = redis.Redis(host="localhost", port=6379, decode_responses=True)

# ==============================
# Charger données Redis
# ==============================
keys = r.keys("player:*")

data_by_position = {
    "Forward": [],
    "Midfielder": [],
    "Defender": [],
    "Goalkeeper": []
}

for key in keys:
    p = r.hgetall(key)

    # Sécurité minimale
    if "position" not in p:
        continue

    data_by_position[p["position"]].append([
        float(p["minutes_played"]),  # minutes SAISON
        float(p["shots"]),           # shots SAISON
        float(p["goals"])            # goals SAISON
    ])

# ==============================
# Entraîner modèles ML
# ==============================
models = {}

for position, data in data_by_position.items():

    if len(data) == 0:
        print(f"⚠️ Aucun joueur pour le poste {position}")
        continue

    data = np.array(data)
    X = data[:, :2]   # minutes, shots
    y = data[:, 2]    # goals

    model = LinearRegression()
    model.fit(X, y)
    models[position] = model

# ==============================
# API Predict
# ==============================
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    position = data["position"]
    minutes = float(data["minutes"])  # SAISON
    shots = float(data["shots"])       # SAISON

    if position not in models:
        return jsonify({"error": "Model not available for this position"}), 400

    model = models[position]
    predicted_goals = model.predict([[minutes, shots]])[0]

    a = model.coef_[0]        # coef minutes
    c = model.coef_[1]        # coef shots
    b = model.intercept_      # intercept

    # Points réels (Redis)
    points = []
    for key in r.keys("player:*"):
        p = r.hgetall(key)
        if p.get("position") == position:
            points.append({
                "minutes": float(p["minutes_played"]),
                "goals": float(p["goals"])
            })

    return jsonify({
        "predicted_goals": round(predicted_goals, 2),
        "a": a,
        "b": b + c * shots,   # droite 2D (shots fixé)
        "points": points
    })

if __name__ == "__main__":
    app.run(debug=True)
