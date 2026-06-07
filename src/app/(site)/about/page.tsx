import { CmsMarketingPage } from "@/components/cms-marketing-page";

export const metadata = { title: "About" };

export default function AboutPage() {
  return <CmsMarketingPage slug="about" eyebrow="About Dockside" ctaLabel="Download Profile" ctaHref="/Dockside%20Business%20Profile.pdf" />;
}
