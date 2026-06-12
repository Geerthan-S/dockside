import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Factory,
  Landmark,
  Network,
  ShieldCheck,
} from "lucide-react";
import { ClientLogoMarquee } from "@/components/client-logo-marquee";
import { seedClients } from "@/lib/content";
import { getClients } from "@/lib/repositories";

export const metadata = {
  title: "Clients",
  description:
    "Client proof for Dockside Constructions across industrial manufacturing, logistics, public infrastructure, commercial campuses and institutional projects.",
};

const clientMetrics = [
  { value: "10+", label: "Key Client References", icon: Building2 },
  { value: "5+", label: "Sectors Served", icon: Network },
  { value: "65+", label: "Works Delivered", icon: ShieldCheck },
  { value: "3", label: "ISO Systems", icon: Landmark },
];

const sectorProof = [
  {
    title: "Industrial Manufacturing",
    text: "Facility works, utility interfaces, renovations and production-support civil execution.",
    icon: Factory,
  },
  {
    title: "Public Infrastructure",
    text: "Roads, drainage, civic works and accountable delivery for government-linked environments.",
    icon: Landmark,
  },
  {
    title: "Logistics & Commercial Campuses",
    text: "Large-format site development, civil works and operating-ready infrastructure support.",
    icon: Building2,
  },
];

export default async function ClientsPage() {
  const clients = await getClients().catch(() => seedClients);

  return (
    <div className="shot-page shot-page--clients">
      <section className="shot-subhero shot-subhero--clients">
        <div className="shot-subhero__inner">
          <p className="shot-breadcrumb">
            Home <span>&gt;</span> Clients
          </p>
          <span className="shot-kicker">Our Clients</span>
          <h1>
            Trusted by industrial, public-sector and infrastructure teams<em>.</em>
          </h1>
          <p>
            Dockside supports organizations that need disciplined civil execution,
            infrastructure readiness and transparent project controls.
          </p>
          <Link href="/contact" className="shot-button shot-button--fill">
            Work With Dockside <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="shot-project-metrics clients-metrics" aria-label="Client proof metrics">
        {clientMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article key={metric.label}>
              <Icon aria-hidden="true" />
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          );
        })}
      </section>

      <section className="clients-logo-section">
        <span>Client References</span>
        <h2>Organizations and sectors represented in Dockside&apos;s delivery record.</h2>
        <ClientLogoMarquee clients={clients} />
      </section>

      <section className="clients-grid-section" aria-labelledby="clients-grid-title">
        <div>
          <span>Delivery Context</span>
          <h2 id="clients-grid-title">Built for owners who value accountable execution.</h2>
          <p>
            The client mix reflects Dockside&apos;s ability to coordinate civil,
            infrastructure and industrial scopes across different operating environments.
          </p>
        </div>
        <div className="clients-sector-grid">
          {sectorProof.map((sector) => {
            const Icon = sector.icon;
            return (
              <article key={sector.title}>
                <Icon aria-hidden="true" />
                <h3>{sector.title}</h3>
                <p>{sector.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="clients-reference-grid" aria-label="Client list">
        {clients.map((client) => (
          <article key={client.slug}>
            <div>
              {client.logoUrl ? (
                <Image
                  src={client.logoUrl}
                  alt={`${client.name} logo`}
                  width={220}
                  height={90}
                />
              ) : (
                <strong>{client.name}</strong>
              )}
            </div>
            <h3>{client.name}</h3>
            {client.industry ? <span>{client.industry}</span> : null}
            {client.testimonial ? <p>{client.testimonial}</p> : null}
          </article>
        ))}
      </section>
    </div>
  );
}
