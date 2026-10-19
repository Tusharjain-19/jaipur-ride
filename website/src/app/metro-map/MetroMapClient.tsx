"use client";

import React from "react";
import InteractiveMap from "@/components/InteractiveMap";
import { Train, Clock, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function MetroMapClient() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="space-y-12">
      {/* Dynamic Bilingual Title */}
      <div className="text-center space-y-4 mb-6">
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-foreground tracking-tight">
          {isEn ? "Jaipur Metro Interactive Route Map" : "जयपुर मेट्रो इंटरैक्टिव रूट मैप"}
        </h1>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-foreground/70 font-sans">
          {isEn
            ? "Navigate the 11 stations of the Pink Line. Search for stations, highlight nodes, and explore terminal links."
            : "पिंक लाइन के सभी 11 स्टेशनों का अन्वेषण करें। स्टेशन खोजें, रूट देखें और टर्मिनल लिंक जानें।"}
        </p>
      </div>

      {/* Main Interactive Map Canvas */}
      <InteractiveMap />

      {/* Auxiliary Transit Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 font-sans">
        <div className="p-6 bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 shadow-md space-y-4 card-tilt-hover">
          <h3 className="font-heading font-bold text-lg text-foreground flex items-center space-x-2">
            <Clock className="w-5 h-5 text-brand-pink" />
            <span>{isEn ? "Operating Hours" : "संचालन समय"}</span>
          </h3>
          <p className="text-sm text-foreground/75 leading-relaxed">
            {isEn ? (
              <>Trains operate daily from <strong>05:50 AM</strong> to <strong>11:00 PM</strong>. Frequencies range from <strong>5–7 minutes</strong> during peak commute hours, and <strong>8–10 minutes</strong> during off-peak hours.</>
            ) : (
              <>ट्रेनें प्रतिदिन सुबह <strong>05:50 बजे</strong> से रात <strong>11:00 बजे</strong> तक संचालित होती हैं। पीक समय में ट्रेन हर <strong>5–7 मिनट</strong> और सामान्य समय में हर <strong>8–10 मिनट</strong> पर उपलब्ध हैं।</>
            )}
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 shadow-md space-y-4 card-tilt-hover">
          <h3 className="font-heading font-bold text-lg text-foreground flex items-center space-x-2">
            <Train className="w-5 h-5 text-brand-pink" />
            <span>{isEn ? "Line Specification" : "लाइन विनिर्देश"}</span>
          </h3>
          <p className="text-sm text-foreground/75 leading-relaxed">
            {isEn ? (
              <>The Pink Line covers 11 stations spanning 11.3 kilometers. It transitions from an <strong>Elevated</strong> configuration into <strong>3 Underground</strong> stations through the historical walled city: <strong>Chandpole</strong>, <strong>Chhoti Chaupar</strong>, and <strong>Badi Chaupar</strong>.</>
            ) : (
              <>पिंक लाइन 11.3 किमी में 11 स्टेशनों को जोड़ती है। यह <strong>एलिवेटेड</strong> से शुरू होकर पुराने शहर के 3 <strong>भूमिगत</strong> स्टेशनों: <strong>चांदपोल</strong>, <strong>छोटी चौपड़</strong> और <strong>बड़ी चौपड़</strong> से गुजरती है।</>
            )}
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 shadow-md space-y-4 card-tilt-hover">
          <h3 className="font-heading font-bold text-lg text-foreground flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-brand-pink" />
            <span>{isEn ? "Phase 2 Ready" : "फेज़ 2 तैयार"}</span>
          </h3>
          <p className="text-sm text-foreground/75 leading-relaxed">
            {isEn ? (
              <>Our map database is built using a relational node schema. This allows seamless future integration of interchanges, future station platforms, and new transit lines (e.g. Orange Line) when JMRC updates services.</>
            ) : (
              <>हमारा मैप डेटाबेस भविष्य के नए इंटरचेंज और नई मेट्रो लाइनों (जैसे ऑरेंज लाइन) के साथ तुरंत अपडेट होने के लिए तैयार है।</>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
