import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default async function AdminPedLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user || !["admin_ped", "admin_tech"].includes(user.role)) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-6">
        <span className="font-bold text-gray-900 text-sm">Admin Pédagogique</span>
        <Link href="/admin-ped/questions" className="text-sm text-gray-600 hover:text-gray-900">Questions</Link>
        <Link href="/admin-ped/matieres" className="text-sm text-gray-600 hover:text-gray-900">Matières</Link>
        <Link href="/admin-ped/niveaux" className="text-sm text-gray-600 hover:text-gray-900">Niveaux</Link>
        <Link href="/admin-ped/chapitres" className="text-sm text-gray-600 hover:text-gray-900">Chapitres</Link>
        <Link href="/admin-ped/classes" className="text-sm text-gray-600 hover:text-gray-900">Classes</Link>
        <Link href="/admin-ped/magic-links" className="text-sm text-gray-600 hover:text-gray-900">Magic links</Link>
        <div className="ml-auto flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">
            {user.first_name ? `${user.first_name} ${user.last_name ?? ""}`.trim() : user.email}
          </span>
          <form action="/api/auth/logout" method="post">
            <button type="submit" className="text-xs text-red-600 hover:text-red-700 border border-red-200 rounded px-2 py-1 transition-colors">
              Déconnexion
            </button>
          </form>
        </div>
      </nav>
      <main className="p-6">{children}</main>
    </div>
  );
}
