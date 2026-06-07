"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Building2, Factory, HardHat, Landmark, ShieldCheck, UsersRound } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";

export const trustedClients = [
  {
    name: "WHIRLPOOL",
    logo: "/client-logos/whirlpool.svg",
  },
  {
    name: "LODHA",
    logo: "/client-logos/lodha.png",
  },
  {
    name: "ADANI",
    logo: "/client-logos/adani.svg",
  },
  {
    name: "TAHDCO",
    sublabel: "Tamil Nadu Development Corporation",
  },
  {
    name: "PWD",
    sublabel: "Public Works Department",
  },
  {
    name: "DRDA",
    sublabel: "District Rural Development Agency",
  },
  {
    name: "ANABOND",
    logo: "/client-logos/anabond.jpg",
  },
];

export const certificationBadges = [
  {
    code: "ISO 9001",
    label: "Quality Management",
    text: "Documented quality systems for inspection-led delivery.",
  },
  {
    code: "ISO 14001",
    label: "Environmental Management",
    text: "Responsible site practices and environmental control discipline.",
  },
  {
    code: "ISO 45001",
    label: "Occupational Health & Safety",
    text: "Safety governance for field execution and worksite control.",
  },
];

export const enterpriseMetrics = [
  { label: "Years Experience", value: 12, suffix: "+", icon: Building2 },
  { label: "Clients Served", value: 35, suffix: "+", icon: UsersRound },
  { label: "Projects Delivered", value: 65, suffix: "+", icon: HardHat },
  { label: "Industrial Works", value: 20, suffix: "+", icon: Factory },
  { label: "ISO Certifications", value: 3, suffix: "", icon: ShieldCheck },
];

export const departmentContacts = [
  {
    title: "Project Enquiries",
    text: "Industrial, commercial, infrastructure and site-development discussions.",
    href: "mailto:admin@docksideconstructions.com",
  },
  {
    title: "Engineering Review",
    text: "Drawings, scope clarifications, quantities and technical feasibility.",
    href: "mailto:admin@docksideconstructions.com",
  },
  {
    title: "Careers & Internships",
    text: "Site roles, engineering development and learning opportunities.",
    href: "/careers",
  },
];

export function TrustedByStrip() {
  return (
    <section className="trusted-by-strip" aria-label="Trusted by">
      <h2 data-text-reveal>TRUSTED BY INDUSTRIAL, COMMERCIAL AND PUBLIC SECTOR ORGANIZATIONS.</h2>
      <div data-stagger-reveal>
        {trustedClients.slice(0, 6).map((client) => (
          <strong className="trusted-client-logo" key={client.name}>
            {client.logo ? (
              <Image
                src={client.logo}
                alt={`${client.name} logo`}
                width={220}
                height={96}
                sizes="(min-width: 1200px) 13vw, (min-width: 700px) 25vw, 45vw"
              />
            ) : (
              <>
                <span>{client.name}</span>
                <em>{client.sublabel}</em>
              </>
            )}
          </strong>
        ))}
      </div>
    </section>
  );
}

export function EnterpriseMetrics({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`enterprise-metrics ${compact ? "enterprise-metrics--compact" : ""}`} data-stagger-reveal>
      {enterpriseMetrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <article key={metric.label}>
            <Icon className="size-5" aria-hidden="true" />
            <strong>
              <CountUp end={metric.value} suffix={metric.suffix} />
            </strong>
            <span>{metric.label}</span>
          </article>
        );
      })}
    </div>
  );
}

export function CertificationBadges() {
  return (
    <div className="certification-badges" data-stagger-reveal>
      {certificationBadges.map((cert) => (
        <article key={cert.code}>
          <Award className="size-5" aria-hidden="true" />
          <strong>{cert.code}</strong>
          <span>{cert.label}</span>
          <p>{cert.text}</p>
        </article>
      ))}
    </div>
  );
}

export function EnterpriseTrustBar() {
  return (
    <section className="enterprise-trust-bar" aria-label="Enterprise trust indicators">
      <div className="enterprise-trust-bar__copy">
        <ShieldCheck className="size-5" aria-hidden="true" />
        <div>
          <span>Certified delivery systems</span>
          <p>Quality, environment and occupational safety controls visible across the project lifecycle.</p>
        </div>
      </div>
      <CertificationBadges />
    </section>
  );
}

export function DepartmentContacts() {
  return (
    <div className="department-contact-grid">
      {departmentContacts.map((contact) => (
        <Link href={contact.href} key={contact.title}>
          <Landmark className="size-5" aria-hidden="true" />
          <strong>{contact.title}</strong>
          <span>{contact.text}</span>
          <em>
            Contact team <ArrowRight className="size-3.5" aria-hidden="true" />
          </em>
        </Link>
      ))}
    </div>
  );
}
