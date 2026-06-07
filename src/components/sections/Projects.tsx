import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, IndianRupee, Ruler } from "lucide-react";
import { RevealText } from "@/components/motion/reveal";
import { homeReferenceImages, type ProjectView } from "@/lib/content";

const homeFeaturedProjects = [
  {
    slug: "whirlpool-industrial-works-program",
    client: "WHIRLPOOL INDIA",
    type: "Industrial Facility",
    area: "250,000 Sq.ft",
    value: "INR 40 Cr",
    timeline: "Completed 2024",
    image: homeReferenceImages.projects.whirlpool,
  },
  {
    slug: "lodha-industrial-park-chennai",
    client: "LODHA INDUSTRIAL PARK",
    type: "Industrial Infrastructure",
    area: "500,000 Sq.ft",
    value: "INR 65 Cr",
    timeline: "Completed 2023",
    image: homeReferenceImages.projects.lodha,
  },
  {
    slug: "adani-logistics-civil-structural-works",
    client: "ADANI LOGISTICS",
    type: "Logistics Infrastructure",
    area: "300,000 Sq.ft",
    value: "INR 55 Cr",
    timeline: "2025 Onwards",
    image: homeReferenceImages.projects.adani,
  },
  {
    slug: "chennai-one-it-sez-land-development",
    client: "CHENNAI ONE IT SEZ",
    type: "Commercial Campus",
    area: "200,000 Sq.ft",
    value: "INR 70 Cr",
    timeline: "2025 Onwards",
    image: homeReferenceImages.projects.chennaiOne,
  },
];

export function Projects({ projects }: { projects: ProjectView[] }) {
  const orderedProjects = homeFeaturedProjects
    .map((featured) => {
      const project = projects.find((entry) => entry.slug === featured.slug);
      return project ? { project, featured } : null;
    })
    .filter((entry): entry is { project: ProjectView; featured: (typeof homeFeaturedProjects)[number] } => Boolean(entry));

  const fallbackProjects = projects
    .filter((project) => !orderedProjects.some((entry) => entry.project.slug === project.slug))
    .slice(0, 4 - orderedProjects.length)
    .map((project) => ({
      project,
      featured: {
        slug: project.slug,
        client: project.clientName.toUpperCase(),
        type: project.industry,
        area: project.scopeOfWork,
        value: project.contractValue ?? project.projectValue,
        timeline: project.timeline,
        image: project.featuredImage,
      },
    }));

  const displayProjects = [...orderedProjects, ...fallbackProjects].slice(0, 4);

  return (
    <section className="premium-projects">
      <div className="premium-projects__header">
        <div>
          <span>Featured projects</span>
          <RevealText>
            <h2>PROJECTS THAT DEFINE OUR CAPABILITY.</h2>
          </RevealText>
        </div>
        <Link href="/projects" className="studio-link premium-projects__view-all">
          VIEW ALL PROJECTS <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="premium-project-rail" aria-label="Featured projects">
        {displayProjects.map(({ project, featured }, index) => (
          <Link
            href={`/projects/${project.slug}`}
            className="premium-project-card"
            key={project.id}
            style={{ ["--index" as string]: index }}
          >
            <div className="premium-project-card__image">
              <Image
                src={featured.image}
                alt={project.title}
                fill
                data-parallax-media
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
                sizes="(min-width: 1200px) 24vw, (min-width: 760px) 45vw, 92vw"
              />
              <span>{project.status === "COMPLETED" ? "Completed" : "In Progress"}</span>
            </div>
            <div className="premium-project-card__glass">
              <h3>{featured.client}</h3>
              <p className="premium-project-card__type">{featured.type}</p>
              <dl className="premium-project-card__details" aria-label={`${featured.client} project details`}>
                <div>
                  <Ruler aria-hidden="true" />
                  <dd>{featured.area}</dd>
                </div>
                <div>
                  <IndianRupee aria-hidden="true" />
                  <dd>{featured.value}</dd>
                </div>
                <div>
                  <CalendarClock aria-hidden="true" />
                  <dd>{featured.timeline}</dd>
                </div>
              </dl>
              <span className="premium-project-card__arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
