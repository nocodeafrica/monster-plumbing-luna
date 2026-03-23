"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function GsapReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let y = 0;
    let x = 0;

    if (direction === "up") y = 50;
    if (direction === "down") y = -50;
    if (direction === "left") x = 50;
    if (direction === "right") x = -50;

    gsap.fromTo(
      el,
      {
        opacity: 0,
        y,
        x,
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.6,
        delay,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      }
    );
  }, [direction, delay]);

  return (
    <div ref={ref} className={"opacity-0 " + className}>
      {children}
    </div>
  );
}
