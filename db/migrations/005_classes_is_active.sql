-- Ajout de la colonne is_active sur la table classes
-- Objectif : permettre à un admin (admin_ped/admin_tech) ou à l'enseignant
-- créateur de désactiver une classe pour qu'elle soit cachée des listes
-- (notamment des formulaires de création de test).

ALTER TABLE classes
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

CREATE INDEX IF NOT EXISTS idx_classes_is_active ON classes(is_active);
