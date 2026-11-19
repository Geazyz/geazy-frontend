"use client";

import type { ReactNode } from "react";
import { useHomeAnimation } from "../animations/home.animation";

interface HomeAnimationProps {
  children: ReactNode;
}

const HomeAnimation = ({ children }: HomeAnimationProps) => {
  const containerRef = useHomeAnimation();

  return (
    <div ref={containerRef} className="w-full overflow-x-clip">
      {children}
    </div>
  );
};

export default HomeAnimation;
