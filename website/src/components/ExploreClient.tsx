"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Ticket, Clock, Compass, Filter, ExternalLink, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Attraction {
  id: string;
  name: string;
  nameHi: string;
  type: string;
  typeHi: string;
  stationId: string;
  distance_km: number;
  walk_time_min: number | null;
  approx_drive_distance_km: number | null;
  approx_drive_time_min: number | null;
  last_mile: boolean;
  entry_fee: string;
  best_time: string;
  maps_link: string;
  image: string;
  summary: string;
  summaryHi: string;
  description: string;
  descriptionHi: string;
}

interface ExploreClientProps {
  initialAttractions: Attraction[];
  language?: string;
}

export default function ExploreClient({ initialAttractions, language: propLang }: ExploreClientProps) {
  const { language: contextLang } = useLanguage();
  const currentLang = contextLang || propLang || "en";
  const isEn = currentLang === "en";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");

  // Get unique attraction types
  const types = useMemo(() => {
    const allTypes = initialAttractions.map((a) => a.type);
    return ["all", ...Array.from(new Set(allTypes))];
  }, [initialAttractions]);

  // Filter based on search query and type
  const filteredAttractions = useMemo(() => {
    return initialAttractions.filter((att) => {
      const matchesSearch =
        att.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (att.nameHi && att.nameHi.includes(searchQuery)) ||
        att.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (att.summaryHi && att.summaryHi.includes(searchQuery));

      const matchesType = selectedType === "all" || att.type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType, initialAttractions]);

  const T_STATION = (idOrName: string): string => {
    const stationTranslations: Record<string, string> = {
      "J01": "मानसरोवर (J01)",
      "J02": "न्यू आतिश मार्केट (J02)",
      "J03": "विवेक विहार (J03)",
      "J04": "श्याम नगर (J04)",
      "J05": "राम नगर (J05)",
      "J06": "सिविल लाइन्स (J06)",
      "J07": "रेलवे स्टेशन (J07)",
      "J08": "सिंधी कैंप (J08)",
      "J09": "चांदपोल (J09)",
      "J10": "छोटी चौपड़ (J10)",
      "J11": "बड़ी चौपड़ (J11)",
      "Mansarovar": "मानसरोवर",
      "New Aatish Market": "न्यू आतिश मार्केट",
      "Vivek Vihar": "विवेक विहार",
      "Shyam Nagar": "श्याम नगर",
      "Ram Nagar": "राम नगर",
      "Civil Lines": "सिविल लाइन्स",
      "Railway Station": "रेलवे स्टेशन",
      "Sindhi Camp": "सिंधी कैंप",
      "Chandpole": "चांदपोल",
      "Chhoti Chaupar": "छोटी चौपड़",
      "Badi Chaupar": "बड़ी चौपड़"
    };
    return stationTranslations[idOrName] || idOrName;
  };

  const getCategoryLabel = (type: string) => {
    if (type === "all") return isEn ? "All Places" : "सभी स्थल";
    if (isEn) return type;
    const catMap: Record<string, string> = {
      "Temple": "मंदिर",
      "Park": "उद्यान / पार्क",
      "Market": "बाजार",
      "Hospital": "अस्पताल",
      "Railway Station": "रेलवे स्टेशन",
      "Education": "शिक्षा",
      "Monument": "स्मारक",
      "Palace": "राजमहल"
    };
    return catMap[type] || type;
  };

  return (
    <div className="space-y-10">
      {/* Dynamic Header */}
      <div className="text-center space-y-4">
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-foreground tracking-tight">
          {isEn ? "Explore Jaipur Local Sightseeing" : "जयपुर दर्शनीय स्थल व पर्यटन गाइड"}
        </h1>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-foreground/70 font-sans">
          {isEn
            ? "Discover historical palaces, fort complexes, traditional bazaars, and temples connected by the Jaipur Metro Pink Line."
            : "पिंक लाइन मेट्रो से जुड़े ऐतिहासिक राजमहल, किले, पारंपरिक बाजार और प्रमुख मंदिरों का अन्वेषण करें।"}
        </p>
      </div>

      {/* Filters and Search Panel */}
      <div className="glass-panel rounded-3xl p-6 shadow-xl space-y-4 overflow-hidden border border-light-border dark:border-navy-border/40">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between min-w-0">
          
          {/* Search */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-foreground/45" />
            <input
              type="text"
              placeholder={isEn ? "Search attractions (e.g. Hawa Mahal, Amer Fort)..." : "आकर्षण खोजें (जैसे हवा महल, आमेर किला)..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-light-accent dark:bg-navy-card/85 border border-light-border dark:border-white/5 rounded-xl text-sm focus:outline-none focus:border-brand-pink transition-colors text-foreground"
            />
          </div>

          {/* Filter categories */}
          <div className="flex items-center space-x-2 w-full overflow-x-auto pb-1 pt-1 min-w-0 scrollbar-none">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-foreground/60 mr-2 whitespace-nowrap shrink-0">
              <Filter className="w-4 h-4 text-brand-pink" />
              <span>{isEn ? "Category:" : "श्रेणी:"}</span>
            </div>
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border capitalize transition-all cursor-pointer whitespace-nowrap shrink-0 btn-magnetic ${
                  selectedType === type
                    ? "bg-brand-pink border-brand-pink text-white shadow-md shadow-brand-pink/20 font-bold"
                    : "border-light-border dark:border-white/5 hover:border-brand-pink/40 text-foreground bg-white/50 dark:bg-navy-card/50"
                }`}
              >
                {getCategoryLabel(type)}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Attraction Cards Grid */}
      {filteredAttractions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAttractions.map((att, idx) => (
            <div
              key={`${att.id}-${idx}`}
              className="bento-card glass-panel rounded-3xl overflow-hidden shadow-lg flex flex-col justify-between group border border-light-border dark:border-navy-border/40 card-tilt-hover glass-glare"
            >
              {/* Image Banner */}
              <div className="relative h-56 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <Image
                  src={att.image}
                  alt={isEn ? att.name : (att.nameHi || att.name)}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-navy-dark/90 backdrop-blur-md text-brand-pink font-bold uppercase tracking-wider text-[10px] shadow-xs">
                    {isEn ? att.type : (att.typeHi || getCategoryLabel(att.type))}
                  </span>
                </div>
              </div>

              {/* Body details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-foreground/60 font-semibold flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-pink shrink-0" />
                      <span>{isEn ? "Nearest:" : "निकटतम:"} {isEn ? att.stationId : T_STATION(att.stationId)}</span>
                    </span>
                    {att.entry_fee && (
                      <span className="text-[11px] font-bold text-foreground/50">
                        {isEn ? att.entry_fee : (att.entry_fee.toLowerCase().includes("free") ? "निःशुल्क" : att.entry_fee)}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-foreground">
                    {isEn ? att.name : (att.nameHi || att.name)}
                  </h3>

                  <p className="text-xs text-foreground/75 leading-relaxed line-clamp-3 font-sans">
                    {isEn ? att.description : (att.descriptionHi || att.description)}
                  </p>
                </div>

                {/* Additional metadata */}
                <div className="space-y-2.5 pt-4 border-t border-light-border dark:border-white/5 text-xs font-sans">
                  <div className="flex items-center space-x-2 text-foreground/75">
                    <Ticket className="w-4 h-4 text-brand-pink shrink-0" />
                    <span><strong>{isEn ? "Entry:" : "प्रवेश:"}</strong> {isEn ? att.entry_fee : (att.entry_fee.toLowerCase().includes("free") ? "निःशुल्क" : att.entry_fee)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-foreground/75">
                    <Clock className="w-4 h-4 text-brand-pink shrink-0" />
                    <span><strong>{isEn ? "Best Hours:" : "सर्वोत्तम समय:"}</strong> {att.best_time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-foreground/75">
                    <MapPin className="w-4 h-4 text-brand-pink shrink-0" />
                    <span>
                      <strong>{isEn ? "Proximity:" : "दूरी:"}</strong>{" "}
                      {att.walk_time_min
                        ? (isEn 
                            ? `${att.distance_km} km (~${att.walk_time_min} min walk)`
                            : `${att.distance_km} किमी (~${att.walk_time_min} मिनट पैदल)`)
                        : (isEn
                            ? `${att.approx_drive_distance_km} km (~${att.approx_drive_time_min} min drive)`
                            : `${att.approx_drive_distance_km} किमी (~${att.approx_drive_time_min} मिनट ड्राइव)`)}
                    </span>
                  </div>
                </div>

                {/* Details & Directions CTA Grid */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Link
                    href={`/explore-jaipur/${att.id}`}
                    className="flex items-center justify-center space-x-1 px-3 py-2.5 bg-brand-pink hover:bg-brand-pink-dark text-white rounded-xl text-[11px] font-bold transition-all shadow-sm hover:scale-[1.02] border-none text-center btn-magnetic"
                  >
                    <span>{isEn ? "View Details" : "विवरण देखें"}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <a
                    href={att.maps_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-1 px-3 py-2.5 bg-light-accent hover:bg-light-border dark:bg-navy-card dark:hover:bg-navy-accent text-foreground rounded-xl text-[11px] font-bold transition-all border border-light-border dark:border-white/5 btn-magnetic"
                  >
                    <ExternalLink className="w-3 h-3 text-brand-pink" />
                    <span>{isEn ? "Directions" : "दिशा-निर्देश"}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-3">
          <Compass className="w-12 h-12 text-foreground/20 mx-auto" />
          <h3 className="font-heading font-bold text-lg text-foreground">
            {isEn ? "No places match search" : "कोई स्थान खोज से मेल नहीं खाता"}
          </h3>
          <p className="text-sm text-foreground/60 max-w-sm mx-auto">
            {isEn 
              ? "Try adjusting search text filters to explore other heritage sights."
              : "अन्य ऐतिहासिक स्थलों को खोजने के लिए खोज फ़िल्टर बदलने का प्रयास करें।"}
          </p>
        </div>
      )}
    </div>
  );
}
