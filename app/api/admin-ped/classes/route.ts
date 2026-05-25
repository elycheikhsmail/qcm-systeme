// GET /api/admin-ped/classes — liste toutes les classes pour l'admin pédagogique
// avec leur statut, l'enseignant créateur et le nb d'élèves actifs.

import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAdminPed, isNextResponse } from "@/lib/auth-guard";

export async function GET() {
  const auth = await requireAdminPed();
  if (isNextResponse(auth)) return auth;

  const rows = await sql`
    SELECT
      c.id,
      c.nom,
      c.niveau,
      c.filiere,
      c.annee_scolaire,
      c.is_active,
      c.created_at,
      e.nom AS etablissement_nom,
      u.first_name || ' ' || COALESCE(u.last_name, '') AS createur_nom,
      u.email AS createur_email,
      COUNT(ce.eleve_id) FILTER (WHERE ce.status = 'active')::int AS nb_eleves
    FROM classes c
    LEFT JOIN etablissements e ON e.id = c.etablissement_id
    LEFT JOIN users u ON u.id = c.created_by
    LEFT JOIN classe_eleves ce ON ce.classe_id = c.id
    GROUP BY c.id, e.nom, u.first_name, u.last_name, u.email
    ORDER BY c.is_active DESC, c.created_at DESC
  `;

  return NextResponse.json({ ok: true, data: rows });
}
