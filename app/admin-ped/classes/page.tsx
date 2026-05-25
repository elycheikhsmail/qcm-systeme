"use client";

import { useEffect, useState, useCallback } from "react";

type Classe = {
  id: number;
  nom: string;
  niveau: string;
  filiere: string | null;
  annee_scolaire: string;
  is_active: boolean;
  etablissement_nom: string | null;
  createur_nom: string | null;
  createur_email: string | null;
  nb_eleves: number;
};

export default function AdminPedClassesPage() {
  const [items, setItems] = useState<Classe[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin-ped/classes");
    const data = await res.json();
    setItems(data.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function toggle(id: number, is_active: boolean) {
    const res = await fetch(`/api/classes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !is_active }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      alert(data.error ?? "Erreur lors de la mise à jour");
      return;
    }
    setItems((arr) =>
      arr.map((c) => (c.id === id ? { ...c, is_active: !is_active } : c)),
    );
  }

  const filtered = items.filter((c) =>
    filter === "all" ? true : filter === "active" ? c.is_active : !c.is_active,
  );

  return (
    <div className="max-w-5xl">
      <h1 className="text-lg font-bold text-gray-900 mb-2">Classes</h1>
      <p className="text-sm text-gray-500 mb-6">
        Activez ou désactivez une classe. Les classes désactivées restent en
        base mais sont masquées des listes de sélection (création de tests…).
      </p>

      <div className="flex gap-2 mb-4">
        {(["all", "active", "inactive"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              filter === f
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {f === "all" ? "Toutes" : f === "active" ? "Actives" : "Inactives"}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Chargement…</p>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {filtered.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">Aucune classe.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">Nom</th>
                  <th className="px-4 py-3 text-left">Niveau</th>
                  <th className="px-4 py-3 text-left">Année</th>
                  <th className="px-4 py-3 text-left">Établissement</th>
                  <th className="px-4 py-3 text-left">Créateur</th>
                  <th className="px-4 py-3 text-right">Élèves</th>
                  <th className="px-4 py-3 text-left">Statut</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((c) => (
                  <tr key={c.id} className={`hover:bg-gray-50 ${c.is_active ? "" : "opacity-60"}`}>
                    <td className="px-4 py-3 font-medium text-gray-900">{c.nom}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {c.niveau}
                      {c.filiere ? ` · ${c.filiere}` : ""}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{c.annee_scolaire}</td>
                    <td className="px-4 py-3 text-gray-700">{c.etablissement_nom ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {c.createur_nom?.trim() || c.createur_email || "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-700">{c.nb_eleves}</td>
                    <td className="px-4 py-3">
                      {c.is_active ? (
                        <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">Active</span>
                      ) : (
                        <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-600">Inactive</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => toggle(c.id, c.is_active)}
                        className={`text-xs px-3 py-1 rounded-lg border transition-colors ${
                          c.is_active
                            ? "border-orange-300 text-orange-700 hover:bg-orange-50"
                            : "border-green-300 text-green-700 hover:bg-green-50"
                        }`}
                      >
                        {c.is_active ? "Désactiver" : "Activer"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
