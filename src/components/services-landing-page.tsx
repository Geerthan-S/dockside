"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  ClipboardList,
  Droplets,
  Factory,
  HardHat,
  Mail,
  Phone,
  Route,
  ShieldCheck,
  TrainTrack,
  TrafficCone,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type ServicesLandingService = {
  title: string;
  slug: string;
  image: string;
  description: string;
  deliverables: string[];
  benefits: string[];
  relatedProjectCount: number;
};

type ServiceCardConfig = {
  label: string;
  category: ServiceFilter;
  icon: LucideIcon;
  trust: string;
  stats: Array<{ value: string; label: string }>;
};

const filters = [
  "All",
  "Civil Construction",
  "Infrastructure",
  "Industrial",
  "Electrical",
  "Project Management",
] as const;

type ServiceFilter = (typeof filters)[number];

const serviceCardConfig: Record<string, ServiceCardConfig> = {
  "civil-construction": {
    label: "Civil Construction",
    category: "Civil Construction",
    icon: Building2,
    trust: "Safety-compliant delivery",
    stats: [
      { value: "50+", label: "Projects" },
      { value: "100%", label: "Quality Focus" },
      { value: "10+", label: "Years Exp." },
    ],
  },
  "road-highways": {
    label: "Road & Highways",
    category: "Infrastructure",
    icon: Route,
    trust: "BT and CC road capability",
    stats: [
      { value: "30+", label: "Road Projects" },
      { value: "On-Time", label: "Delivery" },
      { value: "Quality", label: "Assured" },
    ],
  },
  "railway-works": {
    label: "Railway Works",
    category: "Infrastructure",
    icon: TrainTrack,
    trust: "Rail-linked civil support",
    stats: [
      { value: "20+", label: "Rail Projects" },
      { value: "Safety", label: "Compliant" },
      { value: "Expert", label: "Team" },
    ],
  },
  "electrical-works": {
    label: "Electrical Works",
    category: "Electrical",
    icon: Zap,
    trust: "HT/LT installation support",
    stats: [
      { value: "25+", label: "Installations" },
      { value: "Safety", label: "Compliant" },
      { value: "Reliable", label: "Execution" },
    ],
  },
  "industrial-projects": {
    label: "Industrial Projects",
    category: "Industrial",
    icon: Factory,
    trust: "End-to-end industrial execution",
    stats: [
      { value: "15+", label: "Industrial Sites" },
      { value: "End-to-End", label: "Execution" },
      { value: "High", label: "Durability" },
    ],
  },
  "project-management": {
    label: "Project Management",
    category: "Project Management",
    icon: ClipboardList,
    trust: "Transparent owner-side controls",
    stats: [
      { value: "100%", label: "Transparency" },
      { value: "Expert", label: "Planning" },
      { value: "Timely", label: "Handover" },
    ],
  },
  "water-infrastructure-drainage-works": {
    label: "Water Infrastructure & Drainage Works",
    category: "Infrastructure",
    icon: Droplets,
    trust: "Drainage-aware civil delivery",
    stats: [
      { value: "Flow", label: "Managed" },
      { value: "Levels", label: "Controlled" },
      { value: "Durable", label: "Systems" },
    ],
  },
  "road-safety-traffic-management-systems": {
    label: "Road Safety & Traffic Management Systems",
    category: "Infrastructure",
    icon: TrafficCone,
    trust: "Safety-led movement systems",
    stats: [
      { value: "Safer", label: "Corridors" },
      { value: "Clear", label: "Guidance" },
      { value: "Traffic", label: "Ready" },
    ],
  },
};

const heroTrustItems = [
  { title: "Safety First", text: "Compliant execution", icon: ShieldCheck },
  { title: "Quality Assured", text: "High standards", icon: ClipboardCheck },
  { title: "On-Time Delivery", text: "Deadline focused", icon: CalendarCheck },
  { title: "End-to-End Support", text: "Concept to handover", icon: HardHat },
];

const proofMetrics = [
  { value: 100, suffix: "+", label: "Projects Completed", icon: Building2 },
  { value: 8, suffix: "+", label: "Industries Served", icon: Users },
  { value: 3, suffix: "", label: "ISO Safety Standards", icon: ShieldCheck },
  { value: 98, suffix: "%", label: "On-Time Delivery Rate", icon: CalendarCheck },
];

const processSteps = [
  {
    title: "Consultation",
    text: "Understand project needs, scope, site realities and owner priorities.",
    icon: Users,
  },
  {
    title: "Planning",
    text: "Lock methodology, BOQ inputs, milestones, procurement and site controls.",
    icon: ClipboardList,
  },
  {
    title: "Execution",
    text: "Coordinate manpower, materials, safety and daily site reporting.",
    icon: HardHat,
  },
  {
    title: "Quality Checks",
    text: "Run inspections, documentation, compliance checks and snag control.",
    icon: ShieldCheck,
  },
  {
    title: "Handover",
    text: "Complete approvals, closure records and accountable project handover.",
    icon: ClipboardCheck,
  },
];

const trustStripItems = [
  {
    title: "ISO 9001:2015",
    text: "Quality management certified",
    icon: ClipboardCheck,
  },
  {
    title: "Safety Standards",
    text: "Follow international safety protocols",
    icon: ShieldCheck,
  },
  {
    title: "Service Areas",
    text: "Tamil Nadu and surrounding regions",
    icon: Route,
  },
  {
    title: "10+ Years",
    text: "Delivering excellence since inception",
    icon: CalendarCheck,
  },
];

function CounterMetric({
  value,
  suffix,
  label,
  icon: Icon,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const fallbackTimer = window.setTimeout(() => {
      setVisible(true);
    }, 900);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.clearTimeout(fallbackTimer);
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible) return;

    let frame = 0;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, visible]);

  return (
    <div className="services-proof-card" ref={ref}>
      <Icon aria-hidden="true" />
      <strong>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

export function ServicesLandingPage({ services }: { services: ServicesLandingService[] }) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>("All");
  const [openSlug, setOpenSlug] = useState(services[0]?.slug ?? "");

  const filteredServices = useMemo(() => {
    if (activeFilter === "All") return services;
    return services.filter((service) => serviceCardConfig[service.slug]?.category === activeFilter);
  }, [activeFilter, services]);

  return (
    <main className="services-conversion-page flex-1">
      <section className="services-hero">
        <div className="services-hero__copy">
          <span>Our Services</span>
          <h1>BUILDING INFRASTRUCTURE. DELIVERING EXCELLENCE.</h1>
          <p>
            From planning to handover, we deliver high-quality construction and infrastructure
            solutions tailored to your project needs.
          </p>
          <div className="services-hero__trust" aria-label="Service delivery commitments">
            {heroTrustItems.map((item) => (
              <div key={item.title}>
                <item.icon aria-hidden="true" />
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="services-hero__image" aria-hidden="true">
          <Image
            src="/services-reference/hd-services-hero.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
      </section>

      <section className="services-catalog" aria-labelledby="services-catalog-title">
        <div className="services-filter" aria-label="Filter services">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "is-active" : ""}
              type="button"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="services-catalog__heading">
          <span>Core Capabilities</span>
          <h2 id="services-catalog-title">Choose the service line for your project context.</h2>
        </div>

        <div className="services-card-grid">
          {filteredServices.map((service) => {
            const config = serviceCardConfig[service.slug];
            const Icon = config.icon;
            const isOpen = openSlug === service.slug;

            return (
              <article className={`services-card ${isOpen ? "is-open" : ""}`} key={service.slug}>
                <button
                  className="services-card__mobile-toggle"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSlug(isOpen ? "" : service.slug)}
                >
                  <span>{config.label}</span>
                  <ArrowRight aria-hidden="true" />
                </button>
                <div className="services-card__media">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 29vw, (min-width: 760px) 45vw, 100vw"
                  />
                  <div className="services-card__icon">
                    <Icon aria-hidden="true" />
                  </div>
                </div>
                <div className="services-card__body">
                  <div className="services-card__title-row">
                    <Icon aria-hidden="true" />
                    <div>
                      <span>{config.category}</span>
                      <h3>{config.label}</h3>
                    </div>
                  </div>
                  <p>{service.description}</p>
                  <div className="services-card__trust">{config.trust}</div>
                  <div className="services-card__stats">
                    {config.stats.map((stat) => (
                      <div key={`${service.slug}-${stat.label}`}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="services-card__actions">
                    <Link href="/contact">
                      Request Consultation
                      <ArrowRight aria-hidden="true" />
                    </Link>
                    <Link href="/projects">View Related Projects</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-proof" aria-labelledby="services-proof-title">
        <div className="services-proof__heading">
          <span>Why Clients Choose Dockside</span>
          <h2 id="services-proof-title">Built for disciplined project delivery.</h2>
        </div>
        <div className="services-proof__grid">
          {proofMetrics.map((metric) => (
            <CounterMetric key={metric.label} {...metric} />
          ))}
        </div>
      </section>

      <section className="services-process" aria-labelledby="services-process-title">
        <div className="services-process__heading">
          <span>How We Deliver Projects</span>
          <h2 id="services-process-title">A controlled path from consultation to handover.</h2>
        </div>
        <div className="services-process__timeline">
          {processSteps.map((step, index) => (
            <article className="services-process-card" key={step.title}>
              <div className="services-process-card__number">{String(index + 1).padStart(2, "0")}</div>
              <div className="services-process-card__icon">
                <step.icon aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="services-lead">
        <div>
          <span>Project Consultation</span>
          <h2>Need Support For Your Next Infrastructure Project?</h2>
          <p>
            Let&apos;s understand your scope, site requirements and delivery timeline, then route
            your enquiry to the right engineering team.
          </p>
        </div>
        <div className="services-lead__actions">
          <Link href="/contact">
            Discuss Your Project
            <ArrowRight aria-hidden="true" />
          </Link>
          <a href="tel:+918825922737">
            <Phone aria-hidden="true" />
            Call Now
          </a>
          <span>
            <Phone aria-hidden="true" />
            +91 88259 22737
          </span>
          <span>
            <Mail aria-hidden="true" />
            admin@docksideconstructions.com
          </span>
        </div>
      </section>

      <section className="services-trust-strip" aria-label="Dockside trust indicators">
        {trustStripItems.map((item) => (
          <div key={item.title}>
            <item.icon aria-hidden="true" />
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </div>
        ))}
      </section>

      <Link className="services-mobile-sticky-cta" href="/contact">
        Get Free Consultation
        <ArrowRight aria-hidden="true" />
      </Link>
    </main>
  );
}
