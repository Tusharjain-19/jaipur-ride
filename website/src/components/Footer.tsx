"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Train, Info, Heart, ArrowRight, ShieldCheck, Download, Users, Signal, BookOpen } from "lucide-react";
import GooglePreferredSource from "@/components/GooglePreferredSource";

export default function Footer() {
  const { t, language } = useLanguage();
  const [currentYear, setCurrentYear] = React.useState(2026);
  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  const isEn = language === "en";

  const quickLinks = [
    { href: "/", label: t("navHome") },
    { href: "/journey-planner", label: t("navPlanner") },
    { href: "/metro-map", label: t("navMap") },
    { href: "/metro-stations", label: t("navStations") },
    { href: "/fare-calculator", label: t("navFareCalculator") },
    { href: "/smart-card", label: isEn ? "Smart Card & Pass" : "स्मार्ट कार्ड एवं पास" },
    { href: "/timings", label: t("navTimingsLink") },
    { href: "/explore-jaipur", label: t("navExplore") },
    { href: "/features", label: t("navFeatures") },
  ];

  const seoGuides = [
    { href: "/blog", label: isEn ? "Transit Blog & Orange Line News" : "ट्रांजिट ब्लॉग एवं ऑरेंज लाइन न्यूज़" },
    { href: "/jaipur-metro", label: isEn ? "Jaipur Metro Hub" : "जयपुर मेट्रो हब" },
    { href: "/jaipur-metro-route", label: isEn ? "Pink Line Route & Map" : "पिंक लाइन रूट और नक्शा" },
    { href: "/jaipur-metro-fare", label: isEn ? "Ticket Prices & Fares" : "टिकट किराया सूची" },
    { href: "/jaipur-metro-timings", label: isEn ? "First & Last Train Timings" : "ट्रेन का समय सारणी" },
    { href: "/jaipur-metro-tourist-places", label: isEn ? "Tourist Places By Metro" : "मेट्रो से घूमने की जगह" },
    { href: "/smart-card", label: isEn ? "Smart Card Guide" : "स्मार्ट कार्ड गाइड" },
  ];

  const infoLinks = [
    { href: "/download", label: t("navDownload") },
    { href: "/about", label: t("navAbout") },
    { href: "/contact", label: t("navContact") },
    { href: "/faq", label: t("navFaq") },
    { href: "/changelog", label: t("navChangelog") },
    { href: "/privacy-policy", label: t("navPrivacy") },
    { href: "/terms", label: t("navTerms") }
  ];

  return (
    <footer className="w-full bg-[#070b16] border-t border-navy-border/40 text-slate-300 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-navy-border/20">
          
          {/* Brand Col - Span 4 */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="relative w-8 h-8 rounded-[22.5%] overflow-hidden bg-white shadow-sm p-0.5 border border-slate-200/50 shrink-0 flex items-center justify-center">
                <Image
                  src="/logo1.png"
                  alt="Jaipur Ride Logo"
                  fill
                  sizes="32px"
                  className="object-cover rounded-[19%]"
                />
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight whitespace-nowrap">
                <span className="text-white">Jaipur</span>
                <span className="text-brand-pink">Ride</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {isEn 
                ? "The premier companion guide to navigating the Jaipur Metro system. Fast, modern, offline-capable, and designed with travelers in mind."
                : "जयपुर मेट्रो प्रणाली को नेविगेट करने के लिए प्रमुख गाइड। तेज, आधुनिक, ऑफ़लाइन-सक्षम, और यात्रियों को ध्यान में रखकर तैयार की गई है।"}
            </p>
            <div className="space-y-1.5 text-xs text-slate-400">
              <div>
                <strong>{isEn ? "Email Support:" : "ईमेल समर्थन:"}</strong>{" "}
                <a href="mailto:tusharjaincontact09@gmail.com" className="text-brand-pink hover:underline">
                  tusharjaincontact09@gmail.com
                </a>
              </div>
              <div>
                <strong>{isEn ? "Developer Contact:" : "डेवलपर संपर्क:"}</strong>{" "}
                <a href="https://www.tusharjain.in/contact" target="_blank" rel="noopener noreferrer" className="text-brand-pink hover:underline">
                  tusharjain.in/contact
                </a>
              </div>
            </div>
            <div className="pt-1 text-xs text-slate-500 leading-relaxed border-l-2 border-brand-pink pl-3">
              <strong>{isEn ? "Disclaimer:" : "अस्वीकरण:"}</strong>{" "}
              {isEn
                ? "Not affiliated with JMRC (Jaipur Metro Rail Corporation). Fares and timings are estimates for guidance only."
                : "JMRC (जयपुर मेट्रो रेल कॉर्पोरेशन) से संबद्ध नहीं है। किराए और समय केवल मार्गदर्शन के लिए अनुमान हैं।"}
            </div>
            <div className="pt-2">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-pink hover:bg-brand-pink-dark text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-brand-pink/20 transition-all hover:scale-[1.02]"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isEn ? "Read Transit Blog & Orange Line News" : "ट्रांजिट ब्लॉग और ऑरेंज लाइन न्यूज़ पढ़ें"}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Quick Links - Span 2 */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-slate-200 mb-5 flex items-center space-x-2">
              <Train className="w-3.5 h-3.5 text-brand-pink" />
              <span>{isEn ? "Explore" : "एक्सप्लोर करें"}</span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center space-x-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-brand-pink" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Station Hubs - Span 2 */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-slate-200 mb-5 flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-pink"></span>
              <span>{isEn ? "Metro Guides" : "मेट्रो गाइड"}</span>
            </h3>
            <ul className="space-y-3">
              {seoGuides.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center space-x-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-brand-pink" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info & Legal - Span 2 */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-slate-200 mb-5 flex items-center space-x-2">
              <Info className="w-3.5 h-3.5 text-brand-pink" />
              <span>{isEn ? "Information" : "जानकारी"}</span>
            </h3>
            <ul className="space-y-3">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center space-x-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-brand-pink" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Metrics Panel - Span 2 */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-slate-200 mb-5 flex items-center space-x-2">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-pink" />
              <span>{isEn ? "Platform Specs" : "विशेषताएं"}</span>
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              <div className="p-3 bg-navy-card/40 rounded-xl border border-navy-border/40 flex items-center space-x-2">
                <Download className="w-4 h-4 text-brand-pink shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold leading-none">{isEn ? "Downloads" : "डाउनलोड"}</p>
                  <p className="text-xs font-semibold text-slate-200">1.7k+</p>
                </div>
              </div>
              <div className="p-3 bg-navy-card/40 rounded-xl border border-navy-border/40 flex items-center space-x-2">
                <Users className="w-4 h-4 text-brand-pink shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold leading-none">{isEn ? "Active Users" : "सक्रिय उपयोगकर्ता"}</p>
                  <p className="text-xs font-semibold text-slate-200">{isEn ? "250+ Monthly" : "250+ मासिक"}</p>
                </div>
              </div>
              <div className="p-3 bg-navy-card/40 rounded-xl border border-navy-border/40 flex items-center space-x-2">
                <Signal className="w-4 h-4 text-brand-pink shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold leading-none">{isEn ? "Offline Ready" : "ऑफ़लाइन तैयार"}</p>
                  <p className="text-xs font-semibold text-slate-200">{isEn ? "100% Standalone" : "100% स्टैंडअलोन"}</p>
                </div>
              </div>

              {/* Google Preferred Source Widget */}
              <div className="pt-2">
                <GooglePreferredSource variant="button" theme="dark" domain="jaipurride.vercel.app" />
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center md:text-left leading-relaxed">
            {isEn
              ? `© ${currentYear} Jaipur Ride & Jaipur Metro Transit Guide. All rights reserved. Built for fast, modern & offline transit navigation across the Pink City.`
              : `© ${currentYear} जयपुर राइड एवं जयपुर मेट्रो ट्रांजिट गाइड। सर्वाधिकार सुरक्षित। गुलाबी शहर में तेज़, आधुनिक एवं ऑफ़लाइन यात्रा के लिए निर्मित।`}
          </p>
          <div className="text-xs text-slate-500 flex items-center justify-center gap-1">
            <span>{isEn ? "Made with" : "जयपुर शहर के लिए"}</span>
            <Heart className="w-3.5 h-3.5 text-brand-pink fill-brand-pink animate-pulse" />
            <span>{isEn ? "for the Pink City" : "प्रेम पूर्वक निर्मित"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
