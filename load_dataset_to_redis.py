import redis
import pandas as pd

# Connexion à Redis
r = redis.Redis(host="localhost", port=6379, decode_responses=True)

# Charger le dataset
df = pd.read_csv("players_clean_dataset.csv")

# Nettoyer Redis (obligatoire pour éviter les anciennes données)
r.flushdb()

# Injection du dataset dans Redis (champ par champ)
for idx, row in df.iterrows():
    key = f"player:{idx + 1}"

    r.hset(key, "position", row["position"])
    r.hset(key, "minutes_played", int(row["minutes_played"]))  # SAISON
    r.hset(key, "shots", int(row["shots"]))                     # SAISON
    r.hset(key, "goals", int(row["goals"]))                     # SAISON

print("✅ Dataset injecté dans Redis (minutes & shots = saison)")
