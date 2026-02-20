import pandas as pd

# 1️⃣ Charger le dataset propre
df = pd.read_csv("players_clean_dataset.csv")

# 2️⃣ Colonnes utiles (déjà propres)
cols = [
    "position",
    "minutes_played",
    "shots",
    "goals"
]
df = df[cols]

# 3️⃣ Nettoyage minimal (sécurité)
df = df[df["minutes_played"] > 0]
df = df.dropna()

# 4️⃣ Contrôles
print("Dataset prêt pour ML + Redis :")
print("Nombre de lignes :", df.shape[0])

print("\nRépartition par poste :")
print(df["position"].value_counts())

print("\nAperçu :")
print(df.head())
