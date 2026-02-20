import redis
import numpy as np
from sklearn.linear_model import LinearRegression

# Connexion Redis
r = redis.Redis(host="localhost", port=6379, decode_responses=True)

# Récupérer toutes les clés joueurs
keys = r.keys("player:*")

# Stockage par poste
data_by_position = {
    "Forward": [],
    "Midfielder": [],
    "Defender": [],
    "Goalkeeper": []
}

# Lecture des données depuis Redis (SAISON)
for key in keys:
    player = r.hgetall(key)

    position = player["position"]
    minutes = float(player["minutes_played"])  # minutes SAISON
    shots = float(player["shots"])              # shots SAISON
    goals = float(player["goals"])              # goals SAISON

    data_by_position[position].append([minutes, shots, goals])

# Entraînement des modèles (1 par poste)
models = {}

for position, data in data_by_position.items():

    if len(data) == 0:
        print(f"⚠️ Aucun joueur pour le poste {position}")
        continue

    data = np.array(data)

    X = data[:, :2]   # minutes, shots (SAISON)
    y = data[:, 2]    # goals (SAISON)

    model = LinearRegression()
    model.fit(X, y)

    models[position] = model

    print(f"\n===== Modèle : {position} =====")
    print("Coefficient minutes :", model.coef_[0])
    print("Coefficient shots   :", model.coef_[1])
    print("Intercept           :", model.intercept_)

print("\n✅ Entraînement terminé pour les 4 postes")
