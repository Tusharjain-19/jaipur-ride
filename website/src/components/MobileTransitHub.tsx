"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import stationsData from "@/data/stations.json";
import {
  Train,
  Map,
  Calculator,
  Compass,
  CreditCard,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

export default function MobileTransitHub() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [selectedStationId, setSelectedStationId] = useState("J01");
  const selectedStation = stationsData.find((s) => s.id === selectedStationId) || stationsData[0];

  const quickActions = [
    {
      title: isEn ? "Fare Calculator" : "किराया कैलकुलेटर",
      subtitle: isEn ? "Single token & 10% Smart Card" : "टोकन एवं 10% स्मार्ट कार्ड",
      href: "/fare-calculator",
      icon: Calculator,
      color: "from-pink-500/15 to-rose-500/15 text-brand-pink border-brand-pink/25",
    },
    {
      title: isEn ? "Pink Line Map" : "पिंक लाइन मैप",
      subtitle: isEn ? "11 stations interactive map" : "11 स्टेशनों का इंटरैक्टिव रूट",
      href: "/metro-map",
      icon: Map,
      color: "from-blue-500/15 to-indigo-500/15 text-blue-500 border-blue-500/25",
    },
    {
      title: isEn ? "Tourist Sights" : "दर्शनीय स्थल",
      subtitle: isEn ? "Hawa Mahal, Amer, Forts" : "हवा महल, आमेर, किले",
      href: "/explore-jaipur",
      icon: Compass,
      color: "from-amber-500/15 to-orange-500/15 text-amber-500 border-amber-500/25",
    },
    {
      title: isEn ? "Smart Card Pass" : "स्मार्ट कार्ड पास",
      subtitle: isEn ? "Save 10%–25% on travel" : "10%–25% तक यात्रा छूट",
      href: "/smart-card",
      icon: CreditCard,
      color: "from-emerald-500/15 to-teal-500/15 text-emerald-500 border-emerald-500/25",
    },
  ];

  return (
    <div className="w-full space-y-5 lg:hidden pt-4 pb-2">
      {/* 1. Live Metro Status Chip */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 shadow-sm">
        <div className="flex items-center space-x-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-beacon-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <div>
            <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
              <span>{isEn ? "Pink Line Active" : "पिंक लाइन चालू"}</span>
              <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.2 rounded-md">Live</span>
            </p>
            <p className="text-[10px] text-foreground/50 font-medium">05:50 AM – 11:00 PM • Freq: 5–7 mins</p>
          </div>
        </div>
        <Link
          href="/timings"
          className="text-[11px] font-bold text-brand-pink hover:underline flex items-center gap-0.5 shrink-0"
        >
          <span>{isEn ? "Timings" : "समय"}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 2. Quick Station Picker Card */}
      <div className="p-4 bg-linear-to-br from-white to-pink-50/30 dark:from-navy-card dark:to-navy-card/80 rounded-3xl border border-brand-pink/25 shadow-md shadow-brand-pink/5 space-y-3 animate-border-glow">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black uppercase tracking-wider text-brand-pink flex items-center gap-1.5">
            <Train className="w-3.5 h-3.5" />
            <span>{isEn ? "Quick Station Finder" : "त्वरित स्टेशन खोज"}</span>
          </label>
          <span className="text-[10px] text-foreground/50 font-semibold">{stationsData.length} Stations</span>
        </div>

        {/* Dropdown */}
        <div className="relative">
          <select
            value={selectedStationId}
            onChange={(e) => setSelectedStationId(e.target.value)}
            className="w-full px-3.5 py-3 bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/50 rounded-2xl text-xs sm:text-sm font-bold text-foreground focus:outline-none focus:border-brand-pink cursor-pointer shadow-xs appearance-none pr-9"
          >
            {stationsData.map((st) => (
              <option key={st.id} value={st.id}>
                {st.id} — {isEn ? st.name : st.nameHi} ({st.type})
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/50">
            <ChevronRight className="w-4 h-4 rotate-90" />
          </div>
        </div>

        {/* Selected Station Quick Summary */}
        <div className="p-3 bg-white/80 dark:bg-navy-dark/60 rounded-2xl border border-light-border/60 dark:border-navy-border/30 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="font-heading font-extrabold text-sm text-foreground truncate">
              {isEn ? selectedStation.name : selectedStation.nameHi}
            </p>
            <p className="text-[10px] text-foreground/50 flex items-center gap-1.5 mt-0.5">
              <span>{selectedStation.type} Station</span>
              <span>•</span>
              <span className="truncate">{selectedStation.facilities.slice(0, 2).join(", ")}</span>
            </p>
          </div>
          <Link
            href={`/metro-stations/${selectedStation.id}`}
            className="shrink-0 px-3 py-1.5 rounded-xl bg-brand-pink text-white text-xs font-bold shadow-xs hover:bg-brand-pink-dark transition-colors flex items-center gap-1"
          >
            <span>{isEn ? "Details" : "विवरण"}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* 3. 2x2 Thumb-Friendly Native Action Tiles */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <Link
              key={idx}
              href={action.href}
              className={`p-3.5 rounded-2xl border bg-linear-to-br ${action.color} bg-white dark:bg-navy-card shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex flex-col justify-between space-y-2`}
            >
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-white dark:bg-navy-dark flex items-center justify-center shadow-xs">
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-foreground/40" />
              </div>
              <div>
                <p className="font-heading font-extrabold text-xs text-foreground leading-tight">
                  {action.title}
                </p>
                <p className="text-[9.5px] text-foreground/50 font-medium leading-tight mt-0.5 line-clamp-1">
                  {action.subtitle}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 4. One-Tap App Download Card for Mobile Commuters (Light Mode in Light, Dark in Dark) */}
      <div className="p-4 bg-white dark:bg-linear-to-r dark:from-slate-900 dark:to-navy-dark text-slate-900 dark:text-white rounded-3xl border border-light-border dark:border-brand-pink/30 shadow-md space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-white p-0.5 shrink-0 border border-slate-200 dark:border-white/10 shadow-xs">
              <Image src="/logo1.png" alt="Jaipur Ride" fill className="object-cover rounded-lg" sizes="40px" />
            </div>
            <div>
              <p className="font-heading font-extrabold text-xs text-slate-900 dark:text-white">JaipurRide Android App</p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>100% Offline • Zero Ads</span>
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-600 dark:text-amber-300 font-mono text-[10px] font-bold border border-amber-400/30">
            ★ 4.8
          </span>
        </div>

        <a
          href="https://play.google.com/store/apps/details?id=co.median.android.nmdabkl"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center py-1 hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
          title="Install Free from Google Play"
        >
          <Image
            src="/assets/icons/google-play.svg"
            alt="Get it on Google Play"
            width={160}
            height={48}
            className="h-11 w-auto object-contain select-none"
          />
        </a>
      </div>
    </div>
  );
}
