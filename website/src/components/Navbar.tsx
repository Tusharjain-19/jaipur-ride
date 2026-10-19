"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import {
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  Map,
  Train,
  Calculator,
  Compass,
  CreditCard,
  Sparkles,
  Mail,
  Clock,
  Info,
  HelpCircle,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isEn = language === "en";

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Streamlined desktop navigation (clean, comfortable spacing on laptops and monitors)
  const desktopNavLinks = [
    { href: "/", label: t("navHome") },
    { href: "/metro-map", label: t("navMap") },
    { href: "/metro-stations", label: t("navStations") },
    { href: "/fare-calculator", label: t("navFareCalculator") },
    { href: "/simulation", label: t("navSimulation") },
    { href: "/explore-jaipur", label: t("navExplore") },
    { href: "/smart-card", label: t("navSmartCard") },
  ];

  // Categorized mobile navigation links
  const mobileSections = [
    {
      title: isEn ? "Transit & Routes" : "मेट्रो एवं रूट",
      links: [
        { href: "/", label: t("navHome"), icon: Train },
        { href: "/metro-map", label: t("navMap"), icon: Map },
        { href: "/metro-stations", label: t("navStations"), icon: Train },
        { href: "/fare-calculator", label: t("navFareCalculator"), icon: Calculator },
        { href: "/simulation", label: t("navSimulation"), icon: Sparkles },
        { href: "/timings", label: t("navTimingsLink"), icon: Clock },
        { href: "/smart-card", label: t("navSmartCard"), icon: CreditCard, badge: "New" },
      ]
    },
    {
      title: isEn ? "Tourism & Heritage" : "पर्यटन एवं दर्शनीय स्थल",
      links: [
        { href: "/explore-jaipur", label: t("navExplore"), icon: Compass },
        { href: "/features", label: t("navFeatures"), icon: Sparkles },
      ]
    },
    {
      title: isEn ? "Information & Help" : "जानकारी एवं सहायता",
      links: [
        { href: "/about", label: t("navAbout"), icon: Info },
        { href: "/faq", label: t("navFaq"), icon: HelpCircle },
        { href: "/contact", label: t("navContact"), icon: Mail },
      ]
    }
  ];

  const handleLangToggle = () => {
    setLanguage(language === "en" ? "hi" : "en");
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-light-border/40 dark:border-navy-border/40 transition-all duration-300">
      <div className="max-w-360 mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Section (Clickable) */}
          <Link
            href="/"
            className="flex items-center space-x-2 sm:space-x-3 shrink-0 group select-none cursor-pointer"
            aria-label="Jaipur Ride Home"
          >
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-[22.5%] overflow-hidden bg-white dark:bg-navy-card shadow-md p-0.5 border border-slate-200/50 dark:border-navy-border/60 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Image
                src="/logo1.png"
                alt="Jaipur Ride Logo"
                fill
                sizes="(max-width: 640px) 36px, 44px"
                className="object-cover rounded-[19%]"
                priority
              />
            </div>
            <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight whitespace-nowrap group-hover:opacity-90 transition-opacity">
              <span className="text-slate-900 dark:text-white transition-colors duration-300">Jaipur</span>
              <span className="text-brand-pink">Ride</span>
            </span>
          </Link>

          {/* Desktop Navigation Links (Clean, No Overlapping with Simulation Included) */}
          <nav className="hidden xl:flex items-center space-x-0.5 2xl:space-x-1.5 shrink-0">
            {desktopNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl font-semibold transition-all duration-200 whitespace-nowrap px-2.5 py-1.5 2xl:px-3 2xl:py-2 text-xs xl:text-[13px] 2xl:text-sm ${
                    isActive
                      ? "text-brand-pink bg-brand-pink/10 dark:bg-brand-pink/5 font-bold"
                      : "text-foreground/80 hover:text-brand-pink hover:bg-light-accent dark:hover:bg-navy-light/60"
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Utility Buttons (CTA, Theme, Lang, Mobile Menu Toggle) */}
          <div className="flex items-center space-x-2 sm:space-x-2.5 shrink-0 z-20">
            {/* Google Play SVG CTA */}
            <a
              href="https://play.google.com/store/apps/details?id=co.median.android.nmdabkl"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center hover:scale-[1.04] active:scale-[0.96] transition-all shrink-0 cursor-pointer"
              title="Get Jaipur Ride on Google Play"
            >
              <Image
                src="/assets/icons/google-play.svg"
                alt="Get it on Google Play"
                width={120}
                height={35}
                className="h-8 2xl:h-9 w-auto shrink-0 select-none object-contain"
                priority
              />
            </a>

            {/* Language Switcher */}
            <button
              onClick={handleLangToggle}
              className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-1.5 text-foreground/80 hover:text-brand-pink hover:bg-light-accent dark:hover:bg-navy-light/60 transition-colors border border-light-border dark:border-navy-border/40 whitespace-nowrap cursor-pointer shrink-0"
              title="Switch Language / भाषा बदलें"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-pink shrink-0" />
              <span>{language === "en" ? "हिन्दी" : "EN"}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-foreground hover:text-brand-pink hover:bg-light-accent dark:hover:bg-navy-light/60 transition-colors border border-light-border dark:border-navy-border/40 cursor-pointer shrink-0"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4 text-navy-dark" />
              ) : (
                <Sun className="w-4 h-4 text-yellow-400" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 xl:hidden rounded-xl text-foreground hover:bg-light-accent dark:hover:bg-navy-light/60 transition-colors border border-light-border dark:border-navy-border/40 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-pink shrink-0"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5 text-brand-pink" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Comprehensive Full Mobile Menu Drawer Portaled to document.body so it breaks out of header backdrop-filter */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop Blur Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-9998 xl:hidden"
                aria-hidden="true"
              />

              {/* Mobile Slide-In Sheet */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 250 }}
                className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-navy-dark border-l border-light-border dark:border-navy-border/40 z-9999 shadow-2xl flex flex-col xl:hidden overflow-hidden"
              >
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-light-border dark:border-navy-border/40 bg-light-accent/50 dark:bg-navy-card/50">
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-2"
                  >
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white shadow-sm p-0.5 border border-slate-200 shrink-0 flex items-center justify-center">
                      <Image
                        src="/logo1.png"
                        alt="Jaipur Ride"
                        fill
                        className="object-cover"
                        sizes="32px"
                      />
                    </div>
                    <span className="font-heading font-extrabold text-lg text-foreground">
                      Jaipur<span className="text-brand-pink">Ride</span>
                    </span>
                  </Link>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-light-border dark:hover:bg-navy-accent transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Scrollable Content */}
                <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
                  
                  {/* Categorized Links */}
                  {mobileSections.map((section, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-foreground/45 px-3">
                        {section.title}
                      </p>
                      <div className="space-y-1">
                        {section.links.map((link) => {
                          const Icon = link.icon;
                          const isActive = pathname === link.href;
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                                isActive
                                  ? "bg-brand-pink/15 text-brand-pink font-bold"
                                  : "text-foreground/80 hover:bg-light-accent dark:hover:bg-navy-light/60 hover:text-brand-pink"
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <Icon className={`w-4 h-4 ${isActive ? "text-brand-pink" : "text-foreground/60"}`} />
                                <span>{link.label}</span>
                              </div>
                              {link.badge ? (
                                <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-brand-pink text-white rounded-full">
                                  {link.badge}
                                </span>
                              ) : (
                                <ChevronRight className="w-4 h-4 text-foreground/30" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Quick Interactive Contact Actions (Clickable Email) */}
                  <div className="p-3.5 bg-brand-pink/5 dark:bg-brand-pink/10 rounded-2xl border border-brand-pink/20 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-pink">
                      {isEn ? "Direct Email Support" : "ईमेल समर्थन"}
                    </p>

                    {/* Clickable Email */}
                    <a
                      href="mailto:tusharjaincontact09@gmail.com"
                      className="flex items-center space-x-3 p-2.5 bg-white dark:bg-navy-card rounded-xl text-xs font-bold text-foreground hover:text-brand-pink shadow-xs border border-light-border dark:border-navy-border/40 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-lg bg-brand-pink/15 text-brand-pink flex items-center justify-center shrink-0">
                        <Mail className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-foreground/50 uppercase font-semibold">
                          {isEn ? "Email Support Team" : "ईमेल समर्थन"}
                        </p>
                        <p className="truncate">tusharjaincontact09@gmail.com</p>
                      </div>
                    </a>
                  </div>

                  {/* Google Play Store Banner (Adaptive for Light and Dark modes) */}
                  <div className="pt-2">
                    <a
                      href="https://play.google.com/store/apps/details?id=co.median.android.nmdabkl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:scale-[1.02] active:scale-[0.98] transition-transform"
                    >
                      <div className="p-3 bg-light-accent dark:bg-slate-900 text-foreground dark:text-white rounded-2xl flex items-center justify-between border border-light-border dark:border-white/10 shadow-xs">
                        <div className="space-y-0.5">
                          <p className="text-[10px] text-foreground/60 dark:text-white/60 font-semibold uppercase">Android App</p>
                          <p className="text-xs font-bold text-foreground dark:text-white">Get Jaipur Ride on Google Play</p>
                        </div>
                        <Image
                          src="/assets/icons/google-play.svg"
                          alt="Play Store"
                          width={32}
                          height={32}
                          className="w-7 h-7 object-contain shrink-0"
                        />
                      </div>
                    </a>
                  </div>

                </div>

                {/* Drawer Footer with Language & Theme */}
                <div className="p-4 border-t border-light-border dark:border-navy-border/40 bg-light-accent/40 dark:bg-navy-card/40 flex items-center justify-between">
                  <button
                    onClick={handleLangToggle}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 text-foreground"
                  >
                    <Globe className="w-4 h-4 text-brand-pink" />
                    <span>{language === "en" ? "Switch to हिन्दी" : "Switch to EN"}</span>
                  </button>

                  <button
                    onClick={toggleTheme}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 text-foreground"
                  >
                    {theme === "light" ? (
                      <>
                        <Moon className="w-4 h-4 text-navy-dark" />
                        <span>Dark</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-4 h-4 text-yellow-400" />
                        <span>Light</span>
                      </>
                    )}
                  </button>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}
