"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Check if device has a fine pointer (desktop mouse/trackpad)
    if (typeof window !== "undefined") {
      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
      if (!hasFinePointer) return;
      setIsTouchDevice(false);

      const updateCursor = (e: MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY });
        if (!isVisible) setIsVisible(true);

        // Update CSS variable for glass glare effects
        document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      };

      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;
        const isInteractive = target.closest(
          'a, button, [role="button"], input, select, textarea, .cursor-pointer, .bento-card'
        );
        setIsHovered(!!isInteractive);
      };

      const handleMouseLeave = () => {
        setIsVisible(false);
      };

      window.addEventListener("mousemove", updateCursor, { passive: true });
      window.addEventListener("mouseover", handleMouseOver, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        window.removeEventListener("mousemove", updateCursor);
        window.removeEventListener("mouseover", handleMouseOver);
        document.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div
      className={`custom-cursor-glow ${isHovered ? "cursor-hover" : ""}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      aria-hidden="true"
    />
  );
}
