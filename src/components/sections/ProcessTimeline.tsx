"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
  CalendarClock,
  ClipboardCheck,
  Handshake,
  HardHat,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    phase: "01",
    title: "Project Review",
    text: "Scope, drawings, site conditions and delivery risks are reviewed with the client before commitment.",
    icon: ClipboardCheck,
    meta: "Scope validation",
  },
  {
    phase: "02",
    title: "Engineering Planning",
    text: "Engineering sequence, procurement windows, manpower plans and milestones are locked before execution.",
    icon: CalendarClock,
    meta: "Controls locked",
  },
  {
    phase: "03",
    title: "Site Execution",
    text: "Disciplined site management, coordination, reporting and safety controls keep work fronts moving.",
    icon: HardHat,
    meta: "Work fronts active",
  },
  {
    phase: "04",
    title: "Quality Control",
    text: "Inspections, compliance checks and documentation protect long-term project performance.",
    icon: ShieldCheck,
    meta: "QA gates cleared",
  },
  {
    phase: "05",
    title: "Final Handover",
    text: "Snag review, closure documentation and handover are managed with clear completion accountability.",
    icon: Handshake,
    meta: "Closure complete",
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let cancelled = false;
    let mediaContext:
      | {
          add: (query: string, callback: () => void | (() => void)) => void;
          revert: () => void;
        }
      | undefined;
    let gsapContext: { revert: () => void } | undefined;

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      gsapContext = gsap.context(() => {
        const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-process-step]"));
        const track = section.querySelector<HTMLElement>("[data-process-track]");
        const strip = section.querySelector<HTMLElement>("[data-process-strip]");
        const pin = section.querySelector<HTMLElement>("[data-process-pin]");
        if (!cards.length || !track || !strip || !pin) return;

        const clamp = (value: number) => Math.min(1, Math.max(0, value));

        const setVisualState = (progress: number, forcedIndex?: number) => {
          if (cancelled) return;

          const safeProgress = clamp(progress);
          const active =
            typeof forcedIndex === "number"
              ? Math.min(cards.length - 1, Math.max(0, forcedIndex))
              : Math.min(cards.length - 1, Math.max(0, Math.round(safeProgress * (cards.length - 1))));

          section.style.setProperty("--timeline-progress", safeProgress.toFixed(4));
          section.style.setProperty("--active-step", String(active + 1));

          cards.forEach((card, index) => {
            const threshold = cards.length > 1 ? index / (cards.length - 1) : 1;
            const stepProgress = clamp((safeProgress - threshold + 0.18) / 0.36);
            card.dataset.state =
              index < active ? "complete" : index === active ? "active" : "upcoming";
            card.style.setProperty("--step-progress", stepProgress.toFixed(3));
          });

          if (activeIndexRef.current !== active) {
            activeIndexRef.current = active;
            setActiveIndex(active);
          }
        };

        setVisualState(0, 0);
        mediaContext = gsap.matchMedia();

        mediaContext.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const horizontalDistance = () => Math.max(0, strip.scrollWidth - track.clientWidth);
          const progressProxy = { value: 0 };

          const horizontalTween = gsap.to(progressProxy, {
            value: 1,
            ease: "none",
            onUpdate: () => {
              const progress = progressProxy.value;
              section.style.setProperty(
                "--timeline-shift",
                `${-(horizontalDistance() * progress).toFixed(2)}px`,
              );
              setVisualState(progress);
            },
            scrollTrigger: {
              trigger: section,
              pin,
              start: "top top+=88",
              end: () => `+=${Math.max(horizontalDistance(), window.innerHeight * 1.35)}`,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefresh: () => {
                section.style.setProperty(
                  "--timeline-shift",
                  `${-(horizontalDistance() * progressProxy.value).toFixed(2)}px`,
                );
              },
            },
          });

          gsap.fromTo(
            cards,
            { y: 34, opacity: 0.28, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              onComplete: () => gsap.set(cards, { clearProps: "transform" }),
              scrollTrigger: { trigger: section, start: "top 74%", once: true },
            },
          );

          ScrollTrigger.refresh();

          return () => {
            horizontalTween.scrollTrigger?.kill();
            horizontalTween.kill();
            section.style.setProperty("--timeline-shift", "0px");
            gsap.set(strip, { clearProps: "transform" });
            setVisualState(0, 0);
          };
        });

        mediaContext.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
          section.style.setProperty("--timeline-shift", "0px");
          gsap.set(strip, { clearProps: "transform" });

          const cardTriggers = cards.map((card, index) =>
            ScrollTrigger.create({
              trigger: card,
              start: "top 62%",
              end: "bottom 38%",
              onEnter: () => setVisualState(index / Math.max(1, cards.length - 1), index),
              onEnterBack: () => setVisualState(index / Math.max(1, cards.length - 1), index),
            }),
          );

          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.075,
              ease: "power3.out",
              onComplete: () => gsap.set(cards, { clearProps: "transform" }),
              scrollTrigger: { trigger: section, start: "top 80%", once: true },
            },
          );

          return () => {
            cardTriggers.forEach((trigger) => trigger.kill());
            gsap.set(strip, { clearProps: "transform,opacity" });
          };
        });

        ScrollTrigger.refresh();
      }, section);
    };

    init();

    return () => {
      cancelled = true;
      mediaContext?.revert();
      gsapContext?.revert();
    };
  }, []);

  return (
    <section
      className="luxury-timeline"
      id="process"
      ref={sectionRef}
      style={{ "--timeline-progress": 0, "--active-step": 1 } as CSSProperties}
    >
      <div className="luxury-timeline__pin" data-process-pin>
        <div className="luxury-timeline__sticky">
          <span className="process-kicker">Project delivery process</span>
          <h2 data-text-reveal>How We Deliver Complex Projects.</h2>
          <p>
            Every project follows a disciplined engineering workflow from
            planning to handover.
          </p>
          <div className="luxury-timeline__meter" aria-label="Project delivery process progress">
            <span>{activeStep.phase}</span>
            <i aria-hidden="true" />
            <span>05</span>
          </div>
          <div className="process-current-step" aria-live="polite">
            <span>Current stage</span>
            <strong>{activeStep.phase}</strong>
            <p>{activeStep.title}</p>
          </div>
        </div>

        <div className="luxury-timeline__track" data-process-track>
          <div className="luxury-timeline__rail" aria-hidden="true">
            <span />
          </div>
          <div className="luxury-timeline__steps" data-process-strip>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  data-process-step
                  data-state={index === 0 ? "active" : "upcoming"}
                  key={step.phase}
                  style={{ "--step-progress": index === 0 ? 1 : 0 } as CSSProperties}
                >
                  <div className="process-step-milestone" aria-hidden="true">
                    <span>{step.phase}</span>
                  </div>
                  <div className="process-step-icon">
                    <Icon aria-hidden="true" />
                  </div>
                  <div className="process-step-visual" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="process-step-number">{step.phase}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <small>{step.meta}</small>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
