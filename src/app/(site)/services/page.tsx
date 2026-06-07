import { CmsMarketingPage } from "@/components/cms-marketing-page";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return <CmsMarketingPage slug="services" eyebrow="Our Services" ctaLabel="Discuss Your Project" ctaHref="/get-quote" />;
}
