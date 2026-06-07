import {
  employeeBenefits,
  faqs,
  homeReferenceImages,
  industrialImages,
  projectReferenceImages,
  applicationTimeline,
  careerOpenings,
  certificationCertificates,
  leadershipProfiles,
  seedProjects,
  serviceCategories,
  technicalCapabilityCards,
} from "@/lib/content";

export type SitePageItem = {
  title: string;
  text?: string;
  meta?: string;
  href?: string;
  image?: string;
  items?: string[];
};

export type SitePageSection = {
  id: string;
  label: string;
  heading: string;
  body?: string;
  layout?:
    | "grid"
    | "split"
    | "timeline"
    | "gallery"
    | "faq"
    | "cta"
    | "list"
    | "metrics"
    | "intro"
    | "approach"
    | "leadership"
    | "certifications"
    | "industries"
    | "project-exposure"
    | "why-trust"
    | "profile-download"
    | "final-cta";
  media?: string;
  items?: SitePageItem[];
  faqs?: Array<{ question: string; answer: string }>;
  cta?: {
    label: string;
    href: string;
    download?: boolean;
  };
  ctaSecondary?: {
    label: string;
    href: string;
  };
};

export type EditableSitePage = {
  slug: string;
  title: string;
  description: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  sections: SitePageSection[];
  published: boolean;
};

export function serviceDetailPageSlug(serviceSlug: string) {
  return `service-${serviceSlug}`;
}

const serviceSectionItems = serviceCategories.map((service) => ({
  title: service.title,
  text: service.description,
  href: `/services/${service.slug}`,
  image: service.image,
  meta: "Service line",
  items: [
    `Benefit: ${service.benefits[0]}`,
    `Typical scope: ${service.deliverables.slice(0, 2).join(", ")}`,
    `Example deliverables: ${service.deliverables.slice(2, 4).join(", ")}`,
  ],
}));

const defaultTopLevelPages: EditableSitePage[] = [
  {
    slug: "home",
    title: "Home",
    description:
      "Premium enterprise homepage for Dockside Constructions Private Limited.",
    heroTitle: "ENGINEERING-LED|INFRASTRUCTURE|DELIVERED WITH|DISCIPLINE.",
    heroDescription:
      "Industrial, commercial and infrastructure projects executed through engineering expertise, structured planning and proven delivery systems.",
    heroImage: homeReferenceImages.hero,
    published: true,
    sections: [
      {
        id: "company-introduction",
        label: "About Dockside",
        heading: "ENGINEERING EXCELLENCE. EXECUTION CERTAINTY.",
        body:
          "Dockside Constructions helps owners move from scope to handover with disciplined planning, documented systems and accountable site execution.",
        layout: "split",
        media: homeReferenceImages.about,
        cta: { label: "ABOUT US", href: "/about" },
        items: [
          { title: "Engineering-led planning" },
          { title: "ISO-certified processes" },
          { title: "Dedicated project controls" },
          { title: "On-time delivery culture" },
          { title: "Experienced site teams" },
        ],
      },
      {
        id: "core-services-overview",
        label: "Core Services Overview",
        heading: "OUR CORE CAPABILITIES",
        body:
          "Industrial, commercial, residential, renovation and interior scopes supported by broader technical infrastructure capability.",
        layout: "grid",
        items: serviceSectionItems,
      },
      {
        id: "why-choose-us",
        label: "Why Dockside",
        heading: "WHY CLIENTS CHOOSE DOCKSIDE.",
        body:
          "Dockside is built for clients who expect engineering leadership, disciplined safety and dependable delivery.",
        layout: "why-trust",
        items: [
          {
            title: "ENGINEERING",
            text: "Technical planning, design coordination and execution control.",
          },
          {
            title: "SAFETY",
            text: "ISO-compliant systems with disciplined site practices.",
          },
          {
            title: "DELIVERY",
            text: "Milestone-driven execution with transparent reporting.",
          },
        ],
      },
      {
        id: "faqs",
        label: "FAQs",
        heading: "Common questions before engaging Dockside.",
        layout: "faq",
        faqs,
      },
      {
        id: "get-a-quote-cta",
        label: "Final CTA",
        heading: "READY TO DISCUSS YOUR NEXT PROJECT?",
        body:
          "Connect with Dockside's engineering and project delivery teams.",
        layout: "cta",
        media: industrialImages.crane,
        cta: { label: "GET A QUOTE", href: "/get-quote" },
      },
    ],
  },
  {
    slug: "about",
    title: "About",
    description:
      "Engineering-led company profile, leadership, certifications, project exposure and trust proof.",
    heroTitle: "An Engineering-Led|Company Built For|Reliable Project Delivery.",
    heroDescription:
      "Dockside Constructions delivers industrial, commercial and infrastructure projects through engineering expertise, disciplined execution and long-term client commitment.",
    heroImage: industrialImages.aboutHero,
    published: true,
    sections: [
      {
        id: "company-snapshot",
        label: "Company Snapshot",
        heading: "At a glance",
        layout: "metrics",
        items: [
          { title: "12+", text: "Years Experience" },
          { title: "35+", text: "Clients Served" },
          { title: "65+", text: "Projects Delivered" },
          { title: "20+", text: "Industrial Works" },
          { title: "3", text: "ISO Certifications" },
        ],
      },
      {
        id: "who-we-are",
        label: "Who We Are",
        heading: "Built on discipline. Driven by engineering.",
        body:
          "Dockside Constructions is a professionally driven construction and infrastructure company focused on delivering industrial, commercial and public-sector projects.\n\nThrough structured planning, technical expertise and quality-focused execution, we help clients transform concepts into dependable long-term assets.",
        layout: "intro",
        media: industrialImages.planning,
        cta: { label: "Download company profile", href: "/Dockside%20Business%20Profile.pdf", download: true },
      },
      {
        id: "our-approach",
        label: "Our Approach",
        heading: "How we think",
        layout: "approach",
        items: [
          {
            title: "Engineering First",
            text: "Every decision is guided by technical expertise and practical execution.",
          },
          {
            title: "Execution Discipline",
            text: "Structured planning and controlled delivery drive project success.",
          },
          {
            title: "Long-Term Value",
            text: "Projects are built for performance, durability and reliability.",
          },
        ],
      },
      {
        id: "leadership-team",
        label: "Leadership Team",
        heading: "Leadership that drives project success",
        layout: "leadership",
        items: leadershipProfiles.map((profile, index) => ({
          ...profile,
          image: [
            industrialImages.planning,
            industrialImages.site,
            industrialImages.foundation,
            industrialImages.structure,
          ][index],
          text: "",
        })),
      },
      {
        id: "certifications",
        label: "Certifications",
        heading: "Certified systems. Consistent standards.",
        layout: "certifications",
        items: certificationCertificates.map((certificate) => ({
          title: certificate.code.split(":")[0],
          text: `${certificate.code} ${certificate.title} - Certificate ${certificate.certificateNo}`,
          image: certificate.image,
        })),
      },
      {
        id: "industries-we-serve",
        label: "Industries We Serve",
        heading: "Industries we support",
        layout: "industries",
        items: [
          { title: "Industrial Manufacturing", text: "Factories, production facilities and industrial support infrastructure." },
          { title: "Logistics & Warehousing", text: "Distribution centers, industrial parks and logistics developments." },
          { title: "Commercial Development", text: "Office spaces, commercial complexes and mixed-use developments." },
          { title: "Government Infrastructure", text: "Roads, drainage systems, public works and civic infrastructure." },
          { title: "Residential Development", text: "Housing projects, structural construction and community developments." },
          { title: "Institutional Projects", text: "Educational, public-service and community-oriented facilities." },
        ],
      },
      {
        id: "project-exposure",
        label: "Project Exposure",
        heading: "Proven through project experience",
        layout: "project-exposure",
        cta: { label: "View project portfolio", href: "/projects" },
        items: [
          { title: "Whirlpool India", meta: "20+ Projects", text: "₹400+ Lakhs" },
          { title: "PWD & DRDA", meta: "15+ Projects", text: "₹400+ Lakhs" },
          { title: "Lodha Industrial Park", meta: "₹5000+ Lakhs (₹50+ Crores)" },
          { title: "Adani Logistics", meta: "₹10 Crores" },
          { title: "Chennai One IT SEZ", meta: "₹300+ Crores Overall Project Value" },
        ],
      },
      {
        id: "why-dockside",
        label: "Why Dockside",
        heading: "Why clients trust Dockside",
        layout: "why-trust",
        items: [
          { title: "Engineering Leadership" },
          { title: "Industrial Expertise" },
          { title: "ISO-Certified Systems" },
          { title: "Infrastructure Capability" },
          { title: "Safety Culture" },
          { title: "Reliable Delivery" },
        ],
      },
      {
        id: "corporate-profile",
        label: "Corporate Profile",
        heading: "Explore our capabilities",
        body:
          "Learn more about Dockside's services, project portfolio and engineering expertise.",
        layout: "profile-download",
        media: industrialImages.site,
        cta: { label: "Download profile", href: "/Dockside%20Business%20Profile.pdf", download: true },
      },
      {
        id: "about-final-cta",
        label: "Next Step",
        heading: "Ready to discuss your next project?",
        body:
          "Connect directly with Dockside's engineering and project delivery teams.",
        layout: "final-cta",
        media: industrialImages.crane,
        cta: { label: "Get a quote", href: "/get-quote" },
        ctaSecondary: { label: "View projects", href: "/projects" },
      },
    ],
  },
  {
    slug: "services",
    title: "Services",
    description:
      "Core services and technical capabilities for residential, commercial, industrial, renovation and interior work.",
    heroTitle: "Core Construction Services From Planning To Handover",
    heroDescription:
      "Residential, commercial, industrial, renovation and interior solutions backed by technical capabilities in roads, utilities, RCC, structural works, drainage and site development.",
    heroImage: industrialImages.servicesHero,
    published: true,
    sections: [
      {
        id: "service-selection",
        label: "Service Selection",
        heading: "Choose the service line that matches your project context.",
        body:
          "Each service page includes an overview, process, benefits, gallery and FAQs so visitors can understand the scope before contacting Dockside.",
        layout: "grid",
        items: serviceSectionItems,
      },
      {
        id: "technical-capabilities",
        label: "Additional Technical Capabilities",
        heading: "Capability cards connected to service delivery.",
        body:
          "These supporting capabilities turn service pages from a menu into a technical capability statement for corporate buyers.",
        layout: "grid",
        items: technicalCapabilityCards,
      },
    ],
  },
  {
    slug: "projects",
    title: "Projects",
    description:
      "Portfolio overview, project categories, gallery, case studies and client success stories.",
    heroTitle: "Project Proof Across Industrial, Commercial And Infrastructure Work",
    heroDescription:
      "Selected programs for Whirlpool, Lodha Industrial Park, Adani Logistics, Chennai One IT SEZ and public infrastructure clients.",
    heroImage: industrialImages.heroCinematic,
    published: true,
    sections: [
      {
        id: "portfolio-overview",
        label: "Portfolio Overview",
        heading: "A portfolio shaped by repeat industrial works and large-format site development.",
        body:
          "The project library highlights execution across active facilities, logistics assets, commercial campus development, public works and civil infrastructure.",
        layout: "split",
        media: projectReferenceImages.lodha,
      },
      {
        id: "project-categories",
        label: "Project Categories",
        heading: "Projects organized for buyers who scan by sector and scope.",
        layout: "grid",
        items: [
          { title: "Residential Projects", text: "Homes, villas, developments and renovation-led residential scopes." },
          { title: "Commercial Projects", text: "Campuses, offices, business infrastructure and mixed-use environments." },
          { title: "Industrial Projects", text: "Warehouses, factories, utilities, RCC, logistics and facility works." },
          { title: "Project Gallery", text: "Visual proof from land development, structure, utility and site work." },
          { title: "Project Case Studies", text: "Deeper context on scope, value, timeline and execution outcomes." },
          { title: "Client Success Stories", text: "Repeat work and client-side delivery confidence across sectors." },
        ],
      },
    ],
  },
  {
    slug: "careers",
    title: "Careers",
    description:
      "Why join Dockside, work culture, current openings, internships and apply now.",
    heroTitle: "Careers For People Who Respect The Craft Of Construction",
    heroDescription:
      "Dockside hires site engineers, planners, safety professionals, project managers and commercial specialists for serious construction delivery.",
    heroImage: industrialImages.careersHero,
    published: true,
    sections: [
      {
        id: "why-join-us",
        label: "Why Join Us",
        heading: "Join a company where site discipline and technical ownership matter.",
        body:
          "Dockside is suited to professionals who want exposure to industrial, commercial and public infrastructure projects with clear accountability and practical field learning.",
        layout: "grid",
        items: [
          { title: "Meaningful project exposure", text: "Work across civil, structural, utility, renovation and infrastructure environments." },
          { title: "Learning from experienced teams", text: "Develop under engineering, project and safety leadership." },
          { title: "Quality and safety culture", text: "Operate inside systems that value preparation and responsible delivery." },
        ],
      },
      {
        id: "work-culture",
        label: "Work Culture",
        heading: "A practical, accountable and field-aware work environment.",
        layout: "grid",
        items: [
          { title: "Site discipline", text: "Clear responsibilities, reporting and milestone awareness." },
          { title: "Team coordination", text: "Collaboration between engineering, procurement, safety and execution teams." },
          { title: "Growth orientation", text: "Opportunities to learn through real site conditions and client requirements." },
        ],
      },
      {
        id: "current-openings",
        label: "Current Openings",
        heading: "Roles currently useful to Dockside's project delivery engine.",
        layout: "list",
        items: careerOpenings,
      },
      {
        id: "employee-benefits",
        label: "Employee Benefits",
        heading: "Professional growth shaped by real site exposure.",
        layout: "grid",
        items: employeeBenefits,
      },
      {
        id: "application-process",
        label: "Application Process",
        heading: "From application to onboarding, the path is clear.",
        layout: "timeline",
        items: applicationTimeline,
      },
      {
        id: "internship-opportunities",
        label: "Internship Opportunities",
        heading: "Internships for engineering and construction management learners.",
        body:
          "Students and early-career professionals can apply for site exposure, planning support, documentation and project coordination opportunities.",
        layout: "cta",
        media: industrialImages.planning,
        cta: { label: "Apply now", href: "/contact" },
      },
    ],
  },
  {
    slug: "contact",
    title: "Contact",
    description:
      "Contact form, phone number, email, office location, maps, social links and WhatsApp.",
    heroTitle: "Speak With Dockside About Your Next Project",
    heroDescription:
      "Connect with DCPL for residential, commercial, industrial, renovation, interior, infrastructure and project management inquiries.",
    heroImage: industrialImages.hero,
    published: true,
    sections: [
      {
        id: "office-information",
        label: "Office Location",
        heading: "Registered office, response promise and direct contact channels.",
        body: "No.56, V.G.P. Nagar East, Salamedu, Villupuram - 605401",
        layout: "grid",
        items: [
          { title: "Phone Number", text: "+91 89259 22737", href: "tel:+918925922737" },
          { title: "Email Address", text: "admin@docksideconstructions.com", href: "mailto:admin@docksideconstructions.com" },
          { title: "Response Time Promise", text: "Every serious project enquiry is reviewed by the appropriate engineering or delivery team." },
          { title: "Business Hours", text: "Monday to Saturday, 9:30 AM to 6:30 PM IST." },
          { title: "WhatsApp Chat", text: "+91 89259 22737", href: "https://wa.me/918925922737" },
          { title: "Google Maps", text: "Open Dockside's registered office location.", href: "https://www.google.com/maps/search/?api=1&query=No.56%20V.G.P.%20Nagar%20East%20Salamedu%20Villupuram%20605401" },
          { title: "Social Media Links", text: "LinkedIn, Instagram and corporate updates." },
        ],
      },
      {
        id: "department-contacts",
        label: "Direct Department Contacts",
        heading: "Route your enquiry to the right team faster.",
        layout: "grid",
        items: [
          { title: "Project Enquiries", text: "Industrial, commercial, infrastructure and site-development discussions.", href: "mailto:admin@docksideconstructions.com" },
          { title: "Engineering Review", text: "Drawings, quantities, technical scope and feasibility clarifications.", href: "mailto:admin@docksideconstructions.com" },
          { title: "Careers & Internships", text: "Site roles, engineering development and practical learning opportunities.", href: "/careers" },
        ],
      },
    ],
  },
  {
    slug: "get-quote",
    title: "Get a Quote",
    description:
      "Project information form, service selection, budget range, site location, document links and request submission.",
    heroTitle: "Convert Your Scope Into An Execution-Ready Project Discussion",
    heroDescription:
      "Share service needs, budget range, site location, project details and supporting document links so Dockside can respond with the right technical and commercial next step.",
    heroImage: industrialImages.structure,
    published: true,
    sections: [
      {
        id: "quote-form-sections",
        label: "Get a Quote",
        heading: "The inquiry form captures the details needed for a serious first response.",
        layout: "grid",
        items: [
          { title: "Project Information Form", text: "Name, company, contact details and project brief." },
          { title: "Service Selection", text: "Residential, commercial, industrial, renovation or interior scope." },
          { title: "Budget Range", text: "Indicative commercial range for routing and feasibility review." },
          { title: "Site Location", text: "City, state and site context for planning conversation." },
          { title: "Upload Documents", text: "Supporting document links, drawings or tender references." },
          { title: "Request Submission", text: "A stored request in the backend for admin follow-up." },
        ],
      },
    ],
  },
];

const defaultServicePages: EditableSitePage[] = serviceCategories.map((service) => ({
  slug: serviceDetailPageSlug(service.slug),
  title: service.title,
  description: service.description,
  heroTitle: service.title,
  heroDescription: service.description,
  heroImage: service.image,
  published: true,
  sections: [
    {
      id: "overview",
      label: "Overview",
      heading: service.title,
      body: service.overview,
      layout: "split",
      media: service.image,
      items: service.deliverables.map((item) => ({ title: item })),
    },
    {
      id: "scope-benefits-deliverables",
      label: "Scope & Benefits",
      heading: "What owners can expect from this service line.",
      body: service.proof,
      layout: "grid",
      items: [
        { title: "Key benefits", items: service.benefits },
        { title: "Typical project scope", items: service.deliverables },
        {
          title: "Related project examples",
          items: seedProjects
            .filter((project) =>
              project.servicesUsed.some((entry) =>
                entry.toLowerCase().includes(service.title.split(" ")[0].toLowerCase()),
              ),
            )
            .slice(0, 3)
            .map((project) => project.title),
        },
      ],
    },
    {
      id: "process",
      label: "Process",
      heading: `How Dockside manages ${service.title.toLowerCase()}.`,
      layout: "timeline",
      items: service.process.map((step, index) => ({
        title: `Step ${index + 1}`,
        text: step,
      })),
    },
    {
      id: "benefits",
      label: "Benefits",
      heading: "Benefits for owners and project teams.",
      body: service.proof,
      layout: "grid",
      items: service.benefits.map((benefit) => ({ title: benefit })),
    },
    {
      id: "gallery",
      label: "Gallery",
      heading: `${service.title} gallery`,
      layout: "gallery",
      items: service.gallery.map((image, index) => ({
        title: `${service.title} visual ${index + 1}`,
        image,
      })),
    },
    {
      id: "faqs",
      label: "FAQs",
      heading: `Questions about ${service.title.toLowerCase()}.`,
      layout: "faq",
      faqs: service.faqs,
    },
  ],
}));

export const defaultSitePages = [...defaultTopLevelPages, ...defaultServicePages];

export const sitePageRouteBySlug = new Map<string, string>([
  ["home", "/"],
  ["about", "/about"],
  ["services", "/services"],
  ["projects", "/projects"],
  ["careers", "/careers"],
  ["contact", "/contact"],
  ["get-quote", "/get-quote"],
  ...serviceCategories.map((service) => [
    serviceDetailPageSlug(service.slug),
    `/services/${service.slug}`,
  ] as const),
]);

export function getDefaultSitePage(slug: string) {
  return defaultSitePages.find((page) => page.slug === slug) ?? null;
}

export function getSitePageRoute(slug: string) {
  return sitePageRouteBySlug.get(slug) ?? `/${slug}`;
}
