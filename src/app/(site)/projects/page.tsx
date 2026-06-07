import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  Gauge,
  IndianRupee,
  MapPin,
  Ruler,
  ShieldCheck,
  Timer,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { seedClients, seedProjects, type ProjectView } from "@/lib/content";
import { getClients, getProjects, getSitePage } from "@/lib/repositories";

export const metadata = {
  title: "Projects",
  description:
    "Project showcase for Dockside Constructions across industrial, public infrastructure, logistics, roads, drainage and civil works.",
};

type ProofItem = {
  title: string;
  text: string;
  icon: LucideIcon;
};

const metrics = [
  { value: "65+", label: "Projects Delivered", icon: Building2 },
  { value: "12+", label: "Years Experience", icon: Gauge },
  { value: "35+", label: "Clients Served", icon: UsersRound },
  { value: "\u20B95000+ Cr", label: "Project Value Delivered", icon: TrendingUp },
];

const filters = ["All Projects", "Industrial", "Commercial", "Infrastructure", "Logistics", "Government", "Institutional"];

const projectAreaBySlug: Record<string, string> = {
  "whirlpool-industrial-works-program": "250,000 Sq.ft",
  "lodha-industrial-park-chennai": "500,000 Sq.ft",
  "adani-logistics-civil-structural-works": "300,000 Sq.ft",
  "chennai-one-it-sez-land-development": "200,000 Sq.ft",
  "state-highway-project": "120 Km Stretch",
  "manufacturing-plant": "150,000 Sq.ft",
  "government-college": "75,000 Sq.ft",
  "water-supply-project": "Utility Network",
};

const proofItems: ProofItem[] = [
  { title: "Engineering Led", text: "Technical expertise at every stage.", icon: BadgeCheck },
  { title: "On-Time Delivery", text: "Milestone driven execution.", icon: Timer },
  { title: "Quality Assured", text: "Strict quality control processes.", icon: Gauge },
  { title: "Safety First", text: "Safety integrated across all sites.", icon: ShieldCheck },
];

function getProjectArea(project: ProjectView) {
  return projectAreaBySlug[project.slug] ?? project.scopeOfWork;
}

export default async function ProjectsPage() {
  const [projects, clients, page] = await Promise.all([
    getProjects().catch(() => seedProjects),
    getClients().catch(() => seedClients),
    getSitePage("projects").catch(() => null),
  ]);
  const showcaseProjects = projects.slice(0, 8);

  return (
    <div className="shot-page shot-page--projects">
      <section
        className="shot-subhero shot-subhero--projects"
        style={page?.heroImage ? { backgroundImage: `url(${page.heroImage})` } : undefined}
      >
        <div className="shot-subhero__inner">
          <p className="shot-breadcrumb">Home <span>&gt;</span> Projects</p>
          <span className="shot-kicker">Our Projects</span>
          <h1>
            {(page?.heroTitle ?? "Projects that define our capability").replace(/\|/g, " ")}<em>.</em>
          </h1>
          <p>
            {page?.heroDescription ??
              "From industrial facilities to infrastructure developments, we deliver projects with engineering excellence, safety and on-time execution."}
          </p>
          <Link href="#featured-projects" className="shot-button shot-button--fill">
            View Project Portfolio <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="shot-project-metrics" aria-label="Project metrics">
        {metrics.map((metric) => {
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

      <section className="shot-section shot-projects-main" id="featured-projects">
        <div className="shot-filter-tabs" aria-label="Project categories">
          {filters.map((filter, index) => (
            <button className={index === 0 ? "is-active" : ""} key={filter} type="button">
              {filter}
            </button>
          ))}
        </div>

        <div className="shot-project-grid">
          {showcaseProjects.map((project) => (
            <Link
              className="shot-project-card"
              href={`/projects/${project.slug}`}
              key={project.slug}
              style={{ ["--project-image-position" as string]: project.slug === "whirlpool-industrial-works-program" ? "24% center" : "center" }}
            >
              <div className="shot-project-card__image">
                <Image
                  src={project.featuredImage}
                  alt={project.title}
                  fill
                  loading="eager"
                  sizes="(min-width: 1200px) 24vw, (min-width: 760px) 48vw, 92vw"
                />
                <span>{project.status === "COMPLETED" ? "Completed" : "In Progress"}</span>
              </div>
              <div className="shot-project-card__body">
                <h2>{project.title}</h2>
                <p>{project.industry}</p>
                <dl>
                  <div>
                    <Ruler aria-hidden="true" />
                    <dd>{project.projectCount ?? getProjectArea(project)}</dd>
                  </div>
                  <div>
                    <IndianRupee aria-hidden="true" />
                    <dd>{project.contractValue ?? project.projectValue}</dd>
                  </div>
                  <div>
                    <CalendarClock aria-hidden="true" />
                    <dd>{project.timeline}</dd>
                  </div>
                  <div>
                    <MapPin aria-hidden="true" />
                    <dd>{project.location}</dd>
                  </div>
                </dl>
                <span className="shot-project-card__arrow">
                  <ArrowRight aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <section className="shot-delivery-panel">
          <div>
            <span>Delivering Excellence</span>
            <h2>Large enough to deliver. Agile enough to care.</h2>
            <p>
              Every project is managed with a commitment to quality, safety,
              transparency and reliability.
            </p>
          </div>
          <div>
            {proofItems.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title}>
                  <Icon aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>
      </section>

      <section className="shot-project-cta">
        <div>
          <span>Start your project</span>
          <h2>Ready to build something extraordinary?</h2>
          <p>Connect directly with our team to discuss your project requirements.</p>
        </div>
        <div>
          <Link href="/get-quote" className="shot-button shot-button--fill">
            Get a Quote <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/contact" className="shot-button shot-button--outline">
            Contact Us <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="shot-client-strip shot-client-strip--projects">
        <span>Trusted by industrial leaders & public sector organizations</span>
        <div>
          {clients.map((client) => (
            <strong key={client.name}>
              {client.logoUrl ? (
                <Image src={client.logoUrl} alt={`${client.name} logo`} width={210} height={82} loading="eager" />
              ) : (
                <>
                  {client.name}
                  {client.industry ? <em>{client.industry}</em> : null}
                </>
              )}
            </strong>
          ))}
        </div>
      </section>
    </div>
  );
}
