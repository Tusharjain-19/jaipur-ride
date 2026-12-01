"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    setIsEnabled(true);
    let rafId: number | null = null;
    let latestX = -100;
    let latestY = -100;
    let isVisible = false;

    const flush = () => {
      rafId = null;
      const el = cursorRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${latestX}px, ${latestY}px, 0) translate(-50%, -50%)`;
      if (!isVisible) {
        isVisible = true;
        el.style.opacity = "1";
      }
    };

    const updateCursor = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = cursorRef.current;
      if (!target || !el) return;
      const isInteractive = target.closest(
        'a, button, [role="button"], input, select, textarea, .cursor-pointer, .bento-card'
      );
      if (isInteractive) {
        el.classList.add("cursor-hover");
      } else {
        el.classList.remove("cursor-hover");
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("mousemove", updateCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", updateCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!isEnabled) return null;

  return (
    <div
      ref={cursorRef}
      className="custom-cursor-glow"
      style={{
        left: 0,
        top: 0,
        opacity: 0,
        transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
      }}
      aria-hidden="true"
    />
  );
}
