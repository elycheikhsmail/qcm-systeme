# Activation / désactivation des classes

## Objectif

Permettre de désactiver une classe pour qu'elle ne pollue plus les listes de
sélection (notamment le formulaire de création de test côté enseignant) tout en
la conservant en base. La donnée historique (élèves, tests, sessions) reste
intacte ; seule la visibilité change.

## Acteurs autorisés

- **Admin pédagogique** (`admin_ped`, `admin_tech`) — voit toutes les classes
  et peut activer/désactiver n'importe laquelle.
- **Enseignant** créateur / gestionnaire de la classe (dans
  `classe_enseignants`) — peut activer/désactiver ses propres classes.

## Comportements

- **Liste enseignant `GET /api/classes`** : par défaut, ne renvoie que les
  classes actives. Paramètre `?include_inactive=1` pour la page de gestion.
- **Liste élève `GET /api/classes`** : ne renvoie jamais les classes
  inactives, même si l'élève en est membre.
- **Détail `GET /api/classes/:id`** : renvoie le champ `is_active` (pas de
  filtrage — utile pour afficher le statut sur la page).
- **`PATCH /api/classes/:id { is_active }`** : seule mise à jour autorisée
  pour l'instant.
- **Admin pédagogique** : nouvelle page `/admin-ped/classes` avec liste
  complète + filtre Actives/Inactives + bouton toggle par ligne. Alimentée
  par `GET /api/admin-ped/classes`.
- **Enseignant** : bouton toggle dans le header de
  `/enseignant/classes/[id]`, badge "Inactive" sur la carte dans la liste
  et masquage du bouton "+ Créer un test" si la classe est inactive.

## Schéma

- Colonne ajoutée : `classes.is_active BOOLEAN NOT NULL DEFAULT TRUE`
- Index : `idx_classes_is_active`
- Migration : `db/migrations/005_classes_is_active.sql`

## Hors scope (à faire plus tard si besoin)

- Empêcher de joindre une classe inactive (`/classes/join`)
- Refuser le démarrage d'une session si la classe assignée est inactive
- Désactiver les magic links rattachés à une classe inactive

Aujourd'hui ces flux restent ouverts : l'objectif explicite est uniquement
l'allègement des listes/formulaires.
