"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { Train, Map, Calculator, Download, Compass } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isEn = language === "en";

  const navItems = [
    {
      href: "/",
      label: isEn ? "Home" : "होम",
      icon: Train,
    },
    {
      href: "/metro-map",
      label: isEn ? "Map" : "मैप",
      icon: Map,
    },
    {
      href: "/fare-calculator",
      label: isEn ? "Fare" : "किराया",
      icon: Calculator,
    },
    {
      href: "/explore-jaipur",
      label: isEn ? "Explore" : "पर्यटन",
      icon: Compass,
    },
    {
      href: "/download",
      label: isEn ? "Play Store" : "प्ले स्टोर",
      icon: Download,
      isPlayStore: true,
      badge: "App",
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 dark:bg-[#070b14]/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-white/10 shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.08)] dark:shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.5)] transition-colors duration-200"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 px-1 py-1.5 items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all duration-150 select-none ${
                isActive
                  ? "text-brand-pink font-bold"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {/* Badge for App tab */}
              {item.badge && (
                <span className="absolute -top-1 right-2 px-1 py-0.2 rounded-full bg-linear-to-r from-brand-pink to-rose-500 text-[8px] font-black text-white shadow-xs leading-none">
                  ★
                </span>
              )}

              <div
                className={`p-1 rounded-lg transition-transform ${
                  isActive ? "scale-110 bg-brand-pink/10 dark:bg-brand-pink/15" : ""
                }`}
              >
                {item.isPlayStore ? (
                  <Image
                    src="/assets/icons/google-play.svg"
                    alt="Google Play"
                    width={20}
                    height={20}
                    className="w-5 h-5 object-contain shrink-0"
                  />
                ) : (
                  <Icon className="w-5 h-5 shrink-0" />
                )}
              </div>

              <span className="text-[10px] tracking-tight leading-tight mt-0.5 whitespace-nowrap">
                {item.label}
              </span>

              {/* Active dot indicator */}
              {isActive && (
                <span className="absolute bottom-0 w-1.5 h-1 rounded-full bg-brand-pink" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
