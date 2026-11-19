"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const useHomeAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const select = gsap.utils.selector(container);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

        const heroTimeline = gsap.timeline({
          delay: 0.2,
          defaults: {
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        });

        heroTimeline
          .fromTo(
            select('[data-hero="line"]'),
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              stagger: 0.12,
            },
          )
          .fromTo(
            select('[data-hero="description"]'),
            {
              opacity: 0,
              y: 25,
            },
            {
              opacity: 1,
              y: 0,
            },
            "-=0.45",
          )
          .fromTo(
            select('[data-hero="button"]'),
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              stagger: 0.15,
            },
            "-=0.45",
          )
          .fromTo(
            select('[data-hero="image"]'),
            {
              opacity: 0,
              x: isDesktop ? 50 : 0,
              y: isDesktop ? 0 : 30,
              scale: 0.96,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 1.2,
            },
            0.3,
          );

        const reveal = (
          selector: string,
          options: {
            x?: number;
            y?: number;
            duration?: number;
            stagger?: number;
          } = {},
        ) => {
          const elements = select(selector);

          if (!elements.length) return;

          gsap.fromTo(
            elements,
            {
              opacity: 0,
              x: options.x ?? 0,
              y: options.y ?? 35,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: options.duration ?? 0.8,
              stagger: options.stagger ?? 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",

              scrollTrigger: {
                trigger: elements[0],
                start: "top 85%",
                once: true,
              },
            },
          );
        };

        const revealCards = (selector: string, columns = isDesktop ? 3 : 1) => {
          const cards = select(selector);

          cards.forEach((card, index) => {
            gsap.fromTo(
              card,
              {
                opacity: 0,
                y: 40,
                scale: 0.96,
              },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.75,
                delay: (index % columns) * 0.12,
                ease: "power3.out",
                clearProps: "transform,opacity",

                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  once: true,
                },
              },
            );
          });
        };

        reveal('[data-problem="heading"]');
        revealCards('[data-problem="stat-card"]');

        select('[data-problem="progress"]').forEach((progress) => {
          gsap.fromTo(
            progress,
            {
              scaleX: 0,
              transformOrigin: "left center",
            },
            {
              scaleX: 1,
              duration: 1.4,
              delay: 0.25,
              ease: "power3.out",
              clearProps: "transform,transformOrigin",

              scrollTrigger: {
                trigger: progress,
                start: "top 90%",
                once: true,
              },
            },
          );
        });

        reveal('[data-problem="challenge-heading"]');

        revealCards('[data-problem="challenge-card"]');

        reveal('[data-meet="image"]', {
          x: isDesktop ? -50 : 0,
          y: isDesktop ? 0 : 30,
          duration: 1.1,
        });

        reveal('[data-meet="content"]', {
          x: isDesktop ? 35 : 0,
          y: isDesktop ? 0 : 30,
          stagger: 0.15,
          duration: 0.85,
        });

        reveal('[data-how="heading"]', {
          y: 30,
          duration: 0.8,
          stagger: 0.15,
        });

        const howColumns = isDesktop
          ? 4
          : window.matchMedia("(min-width: 640px)").matches
            ? 2
            : 1;

        revealCards('[data-how="card"]', howColumns);

        reveal('[data-cta="content"]', {
          y: 30,
          stagger: 0.2,
          duration: 0.85,
        });

        const footer = select('[data-footer="root"]')[0];

        if (footer) {
          const footerTimeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              once: true,
            },
          });

          footerTimeline
            .fromTo(
              select('[data-footer="column"]'),
              {
                opacity: 0,
                y: 30,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
              },
            )
            .fromTo(
              select('[data-footer="bottom"]'),
              {
                opacity: 0,
                y: 15,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
              },
              "-=0.3",
            );
        }
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
    },
  );

  return containerRef;
};
