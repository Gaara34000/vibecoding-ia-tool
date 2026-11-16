# WebTest AI - Backend API (Ruby on Rails)

Ce dossier contient le service backend de l'application **WebTest AI**, développé sous la forme d'une API RESTful haute performance avec **Ruby on Rails** (mode API).

---

## 🏗️ Architecture du Projet (MVC & API Mode)

Le projet suit l'architecture standard **MVC (Modèle-Vue-Contrôleur)** adaptée au mode API (`--api`), ce qui signifie que Rails est allégé (pas de gestion des vues HTML, des assets ou des cookies de session) pour se concentrer exclusivement sur le traitement et la restitution de données au format **JSON**.

### 1. Modèles (`app/models/`)
* **Rôle :** Représentation de la logique métier et interaction avec la base de données via l'ORM **ActiveRecord**.
* **Ressource principale :** `Feature` (`app/models/feature.rb`), qui gère les entités dotées des attributs `name` (string) et `description` (text).

### 2. Contrôleurs (`app/controllers/`)
* **Rôle :** Réception des requêtes HTTP, orchestration des appels aux modèles et sérialisation des réponses au format JSON.
* **Composant principal :** `FeaturesController` (`app/controllers/features_controller.rb`), qui implémente les actions CRUD standard.

### 3. Routage (`config/routes.rb`)
* **Rôle :** Cartographie des requêtes HTTP entrantes vers les méthodes correspondantes du contrôleur.

---

## 🛤️ Documentation des Endpoints (Routes de l'API)

L'API expose les points d'entrée suivants pour la ressource `Feature` :

| Méthode HTTP | Endpoint | Action du Contrôleur | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/features` | `index` | Liste l'ensemble des features enregistrées (JSON). |
| **POST** | `/features` | `create` | Crée une nouvelle feature à partir des paramètres fournis. |
| **GET** | `/features/:id` | `show` | Affiche le détail d'une feature spécifique ciblée par son ID. |
| **PATCH / PUT** | `/features/:id` | `update` | Met à jour tout ou partie d'une feature existante. |
| **DELETE** | `/features/:id` | `destroy` | Supprime définitivement une feature de la base de données. |

### 🔍 Route de Supervision / SRE
* **`GET /up`** : Endpoint natif de health check. Utilisé par les sondes de monitoring (Docker healthchecks, orchestrateurs Kubernetes) pour valider la bonne santé et la disponibilité du conteneur Rails.

---

## 🚀 Guide de Démarrage Rapide

Pour initialiser et lancer le projet en local, réfère-toi au fichier [commands.md](./commands.md) ou exécute les commandes suivantes :

1. **Installer les dépendances Ruby :**
   ```bash
   bundle install