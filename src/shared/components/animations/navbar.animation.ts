"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export const useNavbarAnimation = (isOpen: boolean) => {
  const navRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!navRef.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = gsap.utils
        .toArray<HTMLElement>("[data-nav-item]", navRef.current)
        .filter((element) => element.getClientRects().length > 0);

      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: -20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          delay: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    },
    { scope: navRef },
  );

  useGSAP(
    () => {
      if (!isOpen || !mobileNavRef.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline();

      tl.fromTo(
        mobileNavRef.current,
        {
          opacity: 0,
          y: -10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: "power2.out",
        },
      ).fromTo(
        "[data-mobile-nav-item]",
        {
          opacity: 0,
          y: -12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.1",
      );
    },
    {
      scope: mobileNavRef,
      dependencies: [isOpen],
      revertOnUpdate: true,
    },
  );

  return { navRef, mobileNavRef };
};
