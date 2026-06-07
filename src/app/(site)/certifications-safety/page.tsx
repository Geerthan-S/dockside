import { PageHero } from "@/components/page-hero";
import { certificationCertificates, industrialImages } from "@/lib/content";
import Image from "next/image";

export const metadata = { title: "Certifications & Safety" };

export default function SafetyPage() {
  const safetySystems = [
    ["Method statements", "Work packs clarify sequence, risk controls, equipment interfaces and inspection points before mobilization."],
    ["Toolbox talks", "Field teams align on site hazards, PPE, access constraints and daily work fronts before execution starts."],
    ["QA/QC records", "Measurements, inspection notes and handover records make quality visible to clients and auditors."],
    ["Environmental controls", "Drainage, waste, dust, spill and site housekeeping controls support ISO 14001 operating expectations."],
  ];

  return (
    <>
      <PageHero
        eyebrow="Certifications & Safety"
        title="Safety systems designed into the operating rhythm."
        description="Quality, environmental and occupational-health controls are integrated into planning, procurement, execution and handover."
        image={industrialImages.safety}
      />
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="safety-proof-grid mb-10">
          {safetySystems.map(([title, text]) => (
            <article key={title}>
              <span>[ SYS ]</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="grid gap-5">
          {certificationCertificates.map((certificate) => (
            <div key={certificate.code} className="certification-document-card">
              <div className="certification-document-card__image">
                <Image
                  src={certificate.image}
                  alt={`${certificate.code} ${certificate.title} certificate`}
                  fill
                  sizes="(min-width: 1024px) 260px, 92vw"
                />
              </div>
              <div>
                <span className="font-mono text-primary">[ ISO ]</span>
                <h2 className="mt-2 text-xl font-semibold">
                  {certificate.code} {certificate.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Certificate {certificate.certificateNo}. Supported by documented inspections, method statements, toolbox talks and management reviews.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
