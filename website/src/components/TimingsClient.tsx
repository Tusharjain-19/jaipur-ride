"use client";

import React from "react";
import { Info, Clock, Train, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Station {
  id: string;
  name: string;
  nameHi: string;
  type: string;
  timings: {
    firstTrain: string;
    lastTrain: string;
  };
}

interface TimingsClientProps {
  stations: Station[];
  language?: string;
}

export default function TimingsClient({ stations, language: propLang }: TimingsClientProps) {
  const { language: contextLang } = useLanguage();
  const currentLang = contextLang || propLang || "en";
  const isEn = currentLang === "en";

  return (
    <div className="space-y-10">
      {/* Dynamic Bilingual Header */}
      <div className="text-center lg:text-left space-y-3 max-w-3xl">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
          {isEn ? "Jaipur Metro Train Timings Today" : "जयपुर मेट्रो ट्रेन समय सारणी (आज का समय)"}
        </h1>
        <p className="text-sm sm:text-base text-foreground/75 leading-relaxed font-sans">
          {isEn
            ? "Live operational hours, peak frequencies, and first/last train departure logs across Line 1 (Pink Line)."
            : "पिंक लाइन के सभी स्टेशनों के संचालन समय, पीक आवर्स की आवृत्ति और पहली/आखिरी ट्रेन प्रस्थान समय की जानकारी।"}
        </p>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
        {/* Card 1: Operating Hours */}
        <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-6 rounded-3xl space-y-4 shadow-sm card-tilt-hover">
          <div className="w-10 h-10 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-foreground">
              {isEn ? "Operational Hours" : "संचालन समय"}
            </h3>
            <p className="text-xs text-foreground/50 mt-1">
              {isEn ? "Daily Pink Line timings" : "दैनिक पिंक लाइन समय"}
            </p>
          </div>
          <div className="space-y-1.5 text-sm text-foreground/80 font-medium">
            <div className="flex justify-between">
              <span>{isEn ? "First Train:" : "पहली ट्रेन:"}</span>
              <span className="font-bold text-foreground">05:50 AM</span>
            </div>
            <div className="flex justify-between">
              <span>{isEn ? "Last Train:" : "आखिरी ट्रेन:"}</span>
              <span className="font-bold text-foreground">10:50 PM</span>
            </div>
          </div>
        </div>

        {/* Card 2: Frequency */}
        <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-6 rounded-3xl space-y-4 shadow-sm card-tilt-hover">
          <div className="w-10 h-10 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
            <Train className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-foreground">
              {isEn ? "Train Frequency" : "ट्रेन अंतराल (आवृत्ति)"}
            </h3>
            <p className="text-xs text-foreground/50 mt-1">
              {isEn ? "Headway & arrival gaps" : "आगमन समय अंतर"}
            </p>
          </div>
          <div className="space-y-1.5 text-sm text-foreground/80 font-medium">
            <div className="flex justify-between">
              <span>{isEn ? "Peak Hours:" : "पीक आवर्स:"}</span>
              <span className="font-bold text-emerald-500">{isEn ? "Every 5–7 mins" : "हर 5–7 मिनट"}</span>
            </div>
            <div className="flex justify-between">
              <span>{isEn ? "Off-Peak Hours:" : "सामान्य समय:"}</span>
              <span className="font-bold text-foreground">{isEn ? "Every 8–10 mins" : "हर 8–10 मिनट"}</span>
            </div>
          </div>
        </div>

        {/* Card 3: Days Active */}
        <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-6 rounded-3xl space-y-4 shadow-sm card-tilt-hover">
          <div className="w-10 h-10 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-foreground">
              {isEn ? "Service Days" : "कार्य दिवस"}
            </h3>
            <p className="text-xs text-foreground/50 mt-1">
              {isEn ? "Weekly availability" : "साप्ताहिक उपलब्धता"}
            </p>
          </div>
          <div className="space-y-1.5 text-sm text-foreground/80 font-medium">
            <div className="flex justify-between">
              <span>{isEn ? "All 7 Days:" : "सातों दिन:"}</span>
              <span className="font-bold text-emerald-500">{isEn ? "Operational" : "संचालित"}</span>
            </div>
            <div className="flex justify-between">
              <span>{isEn ? "Sundays & Holidays:" : "रविवार व अवकाश:"}</span>
              <span className="font-bold text-foreground">{isEn ? "Normal Schedule" : "सामान्य समय सारणी"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Timetable Table */}
      <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="font-heading font-bold text-xl text-foreground flex items-center space-x-2">
            <Info className="w-5 h-5 text-brand-pink" />
            <span>{isEn ? "First & Last Train Timings by Station" : "स्टेशनवार प्रथम और अंतिम ट्रेन समय सूची"}</span>
          </h2>
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-semibold border border-emerald-500/20">
            {isEn ? "• Live Timetable Synced" : "• लाइव समय सारणी"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead>
              <tr className="border-b border-light-border dark:border-navy-border/20 text-foreground/50 font-bold text-xs uppercase tracking-wider">
                <th className="pb-3">{isEn ? "Station Node" : "मेट्रो स्टेशन"}</th>
                <th className="pb-3 text-center">{isEn ? "First Train (Eastbound)" : "पहली ट्रेन (पूर्व दिशा)"}</th>
                <th className="pb-3 text-center">{isEn ? "Last Train (Eastbound)" : "आखिरी ट्रेन (पूर्व दिशा)"}</th>
                <th className="pb-3 text-center">{isEn ? "First Train (Westbound)" : "पहली ट्रेन (पश्चिम दिशा)"}</th>
                <th className="pb-3 text-center">{isEn ? "Last Train (Westbound)" : "आखिरी ट्रेन (पश्चिम दिशा)"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border/40 dark:divide-navy-border/10 font-medium text-foreground/80">
              {stations.map((st) => (
                <tr key={st.id} className="hover:bg-light-accent/30 dark:hover:bg-navy-card/30 transition-colors">
                  <td className="py-3.5 pr-4">
                    <div className="font-bold text-foreground">
                      {isEn ? st.name : st.nameHi}
                    </div>
                    <div className="text-[10px] text-foreground/40">{st.id} • {st.type}</div>
                  </td>
                  <td className="py-3.5 text-center font-mono text-xs">
                    {st.id === "J11" ? "-" : st.timings.firstTrain}
                  </td>
                  <td className="py-3.5 text-center font-mono text-xs">
                    {st.id === "J11" ? "-" : st.timings.lastTrain}
                  </td>
                  <td className="py-3.5 text-center font-mono text-xs">
                    {st.id === "J01" ? "-" : st.timings.firstTrain}
                  </td>
                  <td className="py-3.5 text-center font-mono text-xs">
                    {st.id === "J01" ? "-" : st.timings.lastTrain}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="text-xs text-foreground/50 italic leading-relaxed text-center sm:text-left font-sans">
          {isEn
            ? "* Note: Eastbound trains travel towards Badi Chaupar (J11). Westbound trains travel towards Mansarovar (J01). Please arrive at platforms 5 minutes prior to departure."
            : "* नोट: पूर्व दिशा की ट्रेनें बड़ी चौपड़ (J11) और पश्चिम दिशा की ट्रेनें मानसरोवर (J01) की ओर जाती हैं। प्रस्थान से 5 मिनट पूर्व प्लेटफॉर्म पर पहुंचे।"}
        </div>
      </div>
    </div>
  );
}
