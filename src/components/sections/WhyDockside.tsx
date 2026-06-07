import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Clock3,
  DraftingCompass,
  HardHat,
  ShieldCheck,
} from "lucide-react";

const stats = [
  { value: "65+", label: "Projects Delivered" },
  { value: "12+", label: "Years Experience" },
  { value: "35+", label: "Clients Served" },
  { value: "ISO", label: "Certified Systems" },
];

const features = [
  {
    icon: DraftingCompass,
    title: "Engineering Excellence",
    text: "Technical planning, design coordination and execution controls that keep project decisions grounded in engineering.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Compliance",
    text: "ISO-aligned site practices, documentation discipline and safety-first supervision across active work fronts.",
  },
  {
    icon: Clock3,
    title: "Reliable Delivery",
    text: "Milestone-led planning, transparent reporting and accountable teams focused on dependable project handover.",
  },
];

export function WhyDockside() {
  return (
    <section className="home-why" id="why-dockside" aria-labelledby="home-why-title">
      <div className="home-why__intro">
        <span>Why clients choose Dockside</span>
        <h2 id="home-why-title">Built For Engineering-Led Project Certainty.</h2>
        <p>
          Dockside supports industrial, commercial and infrastructure owners who need
          disciplined safety standards, controlled execution and reliable delivery
          from planning through handover.
        </p>
        <Link href="/get-quote" className="studio-button studio-button--fill home-why__cta">
          Get A Quote <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <div className="home-why__stats" aria-label="Dockside performance statistics">
          {stats.map((stat) => (
            <article key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="home-why__cards" aria-label="Dockside advantages">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const AccentIcon = index === 0 ? Building2 : index === 1 ? HardHat : Award;
          return (
            <article className="home-why-card" key={feature.title}>
              <div className="home-why-card__icon">
                <Icon aria-hidden="true" />
                <AccentIcon aria-hidden="true" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
