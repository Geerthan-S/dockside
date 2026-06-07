import Link from "next/link";
import { redirect } from "next/navigation";
import { FileCog, LayoutDashboard, LogOut, Users, Wrench, type LucideIcon } from "lucide-react";
import { signOut } from "@/auth";
import { requireAdmin } from "@/lib/admin";

const adminNav: Array<[string, string, LucideIcon]> = [
  ["Overview", "/admin", LayoutDashboard],
  ["Projects", "/admin/projects", Wrench],
  ["Site Content", "/admin/site-content", FileCog],
  ["Clients", "/admin/clients", Users],
];

async function logout() {
  "use server";
  await signOut({ redirect: false });
  redirect("/");
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();

  return (
    <main className="admin-shell">
      <div className="admin-shell__grid">
        <aside className="admin-sidebar">
          <Link href="/admin" className="admin-brand">
            <div>
              <p className="font-semibold uppercase tracking-[0.12em]">Dockside Ops</p>
              <p className="text-xs text-muted-foreground">{session.user.role} control surface</p>
            </div>
          </Link>
          <nav className="admin-nav" aria-label="Admin navigation">
            {adminNav.map(([label, href, Icon]) => (
              <Link key={href as string} href={href as string} className="admin-nav-link">
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
              </Link>
            ))}
          </nav>
          <form action={logout} className="mt-8">
            <button className="admin-nav-link w-full" type="submit">
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </form>
        </aside>
        <section className="admin-content">{children}</section>
      </div>
    </main>
  );
}
