import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  Download,
  HardHat,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
} from "lucide-react";
import { serviceCategories } from "@/lib/content";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="industrial-footer" id="site-footer">
      <div className="industrial-footer__grid">
        <div className="industrial-footer__brand">
          <Logo className="industrial-wordmark--footer" />
          <p className="industrial-footer__tagline">
            Engineering-led construction for industrial, commercial,
            infrastructure and institutional projects. Built around disciplined
            planning, controlled execution and reliable handover.
          </p>
          <div className="iso-cluster" aria-label="Certification badges">
            {["9001", "14001", "45001"].map((iso) => (
              <span key={iso}>ISO<br />{iso}</span>
            ))}
          </div>
        </div>
        <div>
          <h3>
            <span className="footer-heading-icon"><Building2 aria-hidden="true" /></span>
            QUICK LINKS
          </h3>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/services">Services</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h3>
            <span className="footer-heading-icon"><HardHat aria-hidden="true" /></span>
            SERVICES
          </h3>
          {serviceCategories.slice(0, 5).map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>
            <span className="footer-heading-icon"><BriefcaseBusiness aria-hidden="true" /></span>
            DOWNLOADS
          </h3>
          <a href="/downloads/dockside-corporate-profile.pdf" download>
            Corporate Profile <Download className="size-3.5" aria-hidden="true" />
          </a>
          <a href="/downloads/dockside-capability-statement.pdf" download>
            Capability Statement <Download className="size-3.5" aria-hidden="true" />
          </a>
          <Link href="/certifications-safety">ISO Certifications</Link>
          <Link href="/projects">Project Proof</Link>
        </div>
        <div>
          <h3>
            <span className="footer-heading-icon"><PhoneCall aria-hidden="true" /></span>
            CONTACT
          </h3>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><MapPin aria-hidden="true" /></span>
              <address>
                Registered Office<br />
                No.56, V.G.P. Nagar East<br />
                Salamedu, Villupuram - 605401
              </address>
            </div>
            <a className="footer-contact-item footer-contact-item--phone" href="tel:+918925922737">
              <span className="footer-contact-icon"><Phone aria-hidden="true" /></span>
              <strong>+91 89259 22737</strong>
            </a>
            <a className="footer-contact-item" href="mailto:admin@docksideconstructions.com">
              <span className="footer-contact-icon"><Mail aria-hidden="true" /></span>
              <span>admin@docksideconstructions.com</span>
            </a>
            <a
              className="footer-contact-item"
              href="https://wa.me/918925922737"
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer-contact-icon"><MessageCircle aria-hidden="true" /></span>
              <span>WhatsApp</span>
            </a>
            <a
              className="footer-contact-item"
              href="https://www.linkedin.com/search/results/companies/?keywords=Dockside%20Constructions"
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer-contact-icon"><Linkedin aria-hidden="true" /></span>
              <span>LinkedIn</span>
            </a>
            <a
              className="footer-contact-item"
              href="https://www.instagram.com/explore/search/keyword/?q=Dockside%20Constructions"
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer-contact-icon"><Instagram aria-hidden="true" /></span>
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
      <div className="industrial-footer__bar">
        <span>&copy; 2026 Dockside Constructions Pvt Ltd</span>
        <span>Engineering Excellence &bull; Safety First &bull; Reliable Delivery</span>
        <span>Designed &amp; Developed by Dockside</span>
      </div>
    </footer>
  );
}
