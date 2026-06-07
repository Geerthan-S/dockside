import Image from "next/image";
import {
  Building2,
  Factory,
  GraduationCap,
  Landmark,
  Map,
  Truck,
  Warehouse,
  Zap,
} from "lucide-react";
import { homeReferenceImages } from "@/lib/content";

const industriesServed = [
  {
    title: "Manufacturing",
    icon: Factory,
    image: homeReferenceImages.industries.manufacturing,
  },
  {
    title: "Warehousing",
    icon: Warehouse,
    image: homeReferenceImages.industries.warehousing,
  },
  {
    title: "Logistics",
    icon: Truck,
    image: homeReferenceImages.industries.logistics,
  },
  {
    title: "Commercial Buildings",
    icon: Building2,
    image: homeReferenceImages.industries.commercial,
  },
  {
    title: "Utilities",
    icon: Zap,
    image: homeReferenceImages.industries.utilities,
  },
  {
    title: "Industrial Parks",
    icon: Map,
    image: homeReferenceImages.industries.industrialParks,
  },
  {
    title: "Infrastructure",
    icon: Landmark,
    image: homeReferenceImages.industries.infrastructure,
  },
  {
    title: "Institutional",
    icon: GraduationCap,
    image: homeReferenceImages.industries.institutional,
  },
];

export function Services() {
  return (
    <section className="premium-services industries-served" id="industries">
      <div className="premium-services__header">
        <div className="premium-section-heading" data-stagger-reveal>
          <span>Industries we serve</span>
          <h2>INDUSTRIES WE SERVE</h2>
        </div>
      </div>
      <div className="premium-services__grid industries-served__grid" data-stagger-reveal>
        {industriesServed.map((industry) => {
          const Icon = industry.icon;
          return (
            <article key={industry.title} className="premium-service-card industry-card hoverable">
              <Image
                src={industry.image}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 1200px) 12vw, (min-width: 700px) 25vw, 92vw"
              />
              <div className="industry-card__shade" />
              <div className="industry-card__inner">
                <Icon className="size-6" aria-hidden="true" />
                <h3>{industry.title}</h3>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
