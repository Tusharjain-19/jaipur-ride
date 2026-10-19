"use client";

import React from "react";
import Link from "next/link";
import { Train, Home, Map, Calculator } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 sm:py-24 bg-light-bg dark:bg-navy-deep text-foreground transition-colors overflow-x-hidden w-full max-w-full">
      <div className="max-w-2xl w-full text-center space-y-8">
        
        {/* Animated Metro Graphic */}
        <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-brand-pink/10 border-2 border-brand-pink/30 flex items-center justify-center text-brand-pink shadow-xl shadow-brand-pink/15">
          <Train className="w-12 h-12 sm:w-14 sm:h-14 animate-bounce" />
          <span className="absolute -top-2 -right-2 px-2.5 py-0.5 rounded-full bg-brand-pink text-white text-xs font-black shadow-md font-mono">
            404
          </span>
        </div>

        {/* Text Details */}
        <div className="space-y-3">
          <span className="px-3 py-1 rounded-full bg-light-accent dark:bg-navy-card text-brand-pink text-xs font-bold uppercase tracking-widest border border-light-border dark:border-navy-border/40 font-mono">
            Error 404 • Station Not Found
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
            Off the Track on the Pink Line
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 max-w-md mx-auto leading-relaxed font-sans">
            The page or station schedule you are looking for has moved, been renamed, or does not exist on Jaipur Metro Line 1.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link
            href="/"
            className="px-6 py-3.5 bg-brand-pink hover:bg-brand-pink-dark text-white rounded-2xl text-xs sm:text-sm font-bold shadow-md shadow-brand-pink/20 hover:scale-105 active:scale-95 transition-all inline-flex items-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/metro-map"
            className="px-5 py-3.5 bg-white dark:bg-navy-dark hover:bg-light-accent dark:hover:bg-navy-card text-foreground border border-light-border dark:border-navy-border/40 rounded-2xl text-xs sm:text-sm font-bold shadow-xs hover:scale-105 active:scale-95 transition-all inline-flex items-center space-x-2"
          >
            <Map className="w-4 h-4 text-brand-pink" />
            <span>View Metro Map</span>
          </Link>

          <Link
            href="/fare-calculator"
            className="px-5 py-3.5 bg-white dark:bg-navy-dark hover:bg-light-accent dark:hover:bg-navy-card text-foreground border border-light-border dark:border-navy-border/40 rounded-2xl text-xs sm:text-sm font-bold shadow-xs hover:scale-105 active:scale-95 transition-all inline-flex items-center space-x-2"
          >
            <Calculator className="w-4 h-4 text-brand-pink" />
            <span>Calculate Fare</span>
          </Link>
        </div>



      </div>
    </div>
  );
}
