"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export const useNotFoundAnimation = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        tl.fromTo(
          '[data-not-found="header"]',
          {
            opacity: 0,
            y: -20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            clearProps: "opacity,transform",
          },
          0,
        )
          .fromTo(
            '[data-not-found="illustration"]',
            {
              opacity: 0,
              x: -40,
              scale: 0.9,
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 1,
            },
            0.1,
          )
          .fromTo(
            '[data-not-found="content"]',
            {
              opacity: 0,
              y: 24,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.12,
              clearProps: "opacity,transform",
            },
            0.25,
          );

        gsap.to('[data-not-found="illustration"]', {
          y: -10,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.3,
        });
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
    },
  );

  return containerRef;
};
