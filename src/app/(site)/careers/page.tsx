import { CmsMarketingPage } from "@/components/cms-marketing-page";

export const metadata = { title: "Careers" };

export default function CareersPage() {
  return <CmsMarketingPage slug="careers" eyebrow="Careers" ctaLabel="Explore Opportunities" ctaHref="#current-openings" />;
}
