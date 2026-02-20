========================================
PROJET NoSQL – REDIS & MACHINE LEARNING
========================================

1. Objectif du projet
--------------------
L’objectif principal de ce projet est de montrer comment une base de données
NoSQL peut être intégrée dans un projet de data analysis et de machine learning.

Le rôle du modèle dans ce projet est de prédire
le nombre de buts qu’un joueur peut marquer
au cours d’une saison de football.

Cette prédiction se base sur plusieurs variables :
- la position du joueur
- le nombre de minutes jouées
- le nombre de tirs cadrés


2. Base de données utilisée
---------------------------
La base de données NoSQL utilisée dans ce projet est Redis,
installée et utilisée en local.

Redis est utilisée pour :
- le stockage des données
- la lecture des données
- l’échange entre les différentes étapes du projet


3. Jeu de données
-----------------
Le projet commence avec un fichier CSV nommé :

players_clean_dataset.csv

Ce fichier représente un mini dataset contenant des informations
sur des joueurs de football, telles que :
- poste du joueur
- nombre de tirs cadrés
- nombre de buts
- minutes jouées
- autres statistiques

Toutes les colonnes ne sont pas utilisées.
Seules les variables essentielles au modèle sont sélectionnées.


4. Chargement des données dans Redis
------------------------------------
Les données du fichier CSV sont lues et traitées
dans le script suivant :

load_dataset_to_redis.py

Ce script :
- lit le fichier CSV
- sélectionne les variables importantes
- stocke ces données dans la base Redis

Redis devient ainsi la source principale de données
pour la suite du projet.


5. Entraînement du modèle
------------------------
L’entraînement du modèle se fait à partir des données
stockées dans Redis, et non directement depuis le fichier CSV.

Le script utilisé est :

train_models_from_redis.py

Ce script :
- lit les données depuis Redis
- entraîne le modèle de machine learning
- sauvegarde le modèle entraîné

Cette étape montre clairement la séparation entre :
- le stockage des données (Redis)
- le traitement et l’apprentissage (Machine Learning)


6. API de prédiction
--------------------
Une API de prédiction est ensuite mise en place
à l’aide du script :

api_predict.py

Cette API permet :
- d’utiliser le modèle déjà entraîné
- de recevoir des données en entrée
- de retourner une prédiction du nombre de buts

Les entrées de l’API sont :
- position du joueur
- minutes jouées
- nombre de tirs cadrés


7. Interface Front-End
---------------------
L’API de prédiction est consommée côté Front-End
à travers une interface développée en React.

Cette interface permet :
- d’entrer les données du joueur
- d’envoyer une requête à l’API
- de visualiser clairement le résultat de la prédiction

Le Front-End sert uniquement à la visualisation
et ne contient aucune logique d’entraînement.


8. Conclusion
-------------
Ce projet illustre une architecture complète
combinant NoSQL, machine learning, API et interface utilisateur.

Il met en évidence :
- l’utilisation de Redis comme couche de stockage
- l’entraînement d’un modèle à partir des données NoSQL
- l’exploitation du modèle via une API de prédiction
- la visualisation des résultats côté Front-End

Une vidéo explicative accompagne ce projet
et permet de comprendre clairement son fonctionnement global.
