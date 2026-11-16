# frozen_string_literal: true

Rails.application.routes.draw do
  # =========================================================================
  # ROUTES DE L'API REST (Ressource principale : Feature)
  # =========================================================================
  # Génère automatiquement les 5 routes CRUD standard en JSON :
  # - GET    /features          (index  - lister toutes les ressources)
  # - POST   /features          (create - créer une ressource)
  # - GET    /features/:id      (show   - afficher une ressource)
  # - PATCH  /features/:id      (update - modifier une ressource)
  # - DELETE /features/:id      (destroy - supprimer une ressource)
  resources :features

  # =========================================================================
  # ROUTE DE SUPERVISION / HEALTH CHECK (DevOps & Monitoring)
  # =========================================================================
  # Permet à Docker, Kubernetes ou un load balancer de vérifier que l'API répond (HTTP 200)
  get '/up', to: 'rails/health#show', as: :rails_health_check
end
