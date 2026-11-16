# Commandes essentielles pour le projet Backend Rails

## 1. Initialisation du projet
* `rails new backend --api` : Initialise une nouvelle application Ruby on Rails configurée uniquement en mode API (sans les vues HTML/assets).

## 2. Gestion des dépendances (si besoin)
* `bundle install` : Installe l'ensemble des gems et dépendances listées dans le Gemfile.

## 3. Base de données et migrations
* `rails db:create` : Crée la base de données SQLite (ou PostgreSQL) du projet.
* `rails db:migrate` : Exécute les fichiers de migration pour créer les tables dans la base de données.

## 4. Génération de ressources (Scaffold)
* `rails g scaffold Feature name:string description:text` : Génère automatiquement le modèle, le contrôleur, les routes et les migrations pour la ressource `Feature`.

## 5. Lancement et test de l'API
* `rails server` (ou `rails s`) : Démarre le serveur de développement local (généralement sur `http://localhost:3000`).
* `rails c` : Ouvre la console interactive Rails pour manipuler les données en direct.