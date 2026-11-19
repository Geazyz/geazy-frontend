"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export const useAuthAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          container.querySelectorAll("[data-auth-animate]"),
          {
            opacity: 0,
            y: 24,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: {
              amount: 0.65,
              from: "start",
            },
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        );
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [pathname],
      revertOnUpdate: true,
    },
  );

  return containerRef;
};

export const useAuthLayoutAnimation = () => {
  const containerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          container.querySelectorAll('[data-auth-layout="header"]'),
          {
            opacity: 0,
            y: -20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        );
      });

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const panel = container.querySelector('[data-auth-layout="panel"]');
          const image = container.querySelector('[data-auth-layout="image"]');

          if (!panel || !image) return;

          const tl = gsap.timeline();

          tl.fromTo(
            panel,
            {
              clipPath: "inset(0 0 0 100% round 32px)",
              opacity: 0,
            },
            {
              clipPath: "inset(0 0 0 0% round 32px)",
              opacity: 1,
              duration: 1.2,
              ease: "power4.inOut",
              clearProps: "clipPath,opacity",
            },
          ).fromTo(
            image,
            {
              scale: 1.15,
              x: 40,
            },
            {
              scale: 1,
              x: 0,
              duration: 1.5,
              ease: "power3.out",
              clearProps: "transform",
            },
            0,
          );
        },
      );

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [pathname],
      revertOnUpdate: true,
    },
  );

  return containerRef;
};
