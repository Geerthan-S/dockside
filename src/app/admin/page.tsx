import Link from "next/link";
import { Activity, ArrowRight, FileCog, Inbox, Users, Wrench, type LucideIcon } from "lucide-react";
import { getAdminMetrics } from "@/lib/repositories";
import { requireAdmin } from "@/lib/admin";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminPage() {
  await requireAdmin();
  const metrics = await getAdminMetrics();

  const cards: Array<[string, number, LucideIcon]> = [
    ["Projects", metrics.projects, Wrench],
    ["Site Pages", metrics.sitePages, FileCog],
    ["Clients", metrics.clients, Users],
    ["Quote Requests", metrics.quoteRequests, Inbox],
  ];

  const controls = [
    {
      title: "Project portfolio",
      href: "/admin/projects",
      text: "Update project titles, images, status, values, location, scope and case-study content.",
      impact: "Updates home featured work, project listing and project detail pages.",
      icon: Wrench,
    },
    {
      title: "Site content",
      href: "/admin/site-content",
      text: "Edit page hero copy, page descriptions, imagery and structured page sections.",
      impact: "Updates public pages after save and revalidation.",
      icon: FileCog,
    },
    {
      title: "Client logos",
      href: "/admin/clients",
      text: "Manage trusted client records, logo URLs, industries and featured visibility.",
      impact: "Updates the trust strips and client proof areas.",
      icon: Users,
    },
  ];

  return (
    <div>
      <div className="admin-page-title flex items-center justify-between gap-4">
        <div>
          <h1>Operations dashboard</h1>
          <p className="mt-3">
            Manage the live site content that powers Dockside projects, page copy and client proof.
          </p>
        </div>
        <Activity className="size-8 text-primary" />
      </div>
      <div className="admin-metrics">
        {cards.map(([label, value, Icon]) => (
          <article key={label as string} className="admin-card">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{label}</span>
              <Icon className="size-5 text-primary" aria-hidden="true" />
            </div>
            <strong>{String(value)}</strong>
          </article>
        ))}
      </div>
      <section className="admin-table-shell">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Live content controls</p>
          <h2 className="mt-2 text-2xl font-semibold">Edit here. See it reflected on the website.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {controls.map((control) => {
            const Icon = control.icon;
            return (
              <Link
                key={control.href}
                href={control.href}
                className="group rounded-[18px] border border-white/10 bg-black/25 p-5 transition hover:-translate-y-1 hover:border-primary/45 hover:bg-primary/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-md border border-primary/25 bg-primary/10 p-2 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowRight className="size-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{control.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{control.text}</p>
                <p className="mt-4 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.12em] text-primary/80">
                  {control.impact}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
