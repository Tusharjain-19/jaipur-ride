"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import stationsData from "@/data/stations.json";
import { useLanguage } from "@/context/LanguageContext";
import { Search, Train, Clock, MapPin, Eye, Filter } from "lucide-react";

interface Station {
  id: string;
  name: string;
  nameHi: string;
  code: string;
  lineId: string;
  type: string;
  platforms: number;
  opened: string;
  facilities: string[];
  connectivity: string[];
  timings: { firstTrain: string; lastTrain: string };
  location: { lat: number; lon: number; mapsLink: string };
  imageUrl?: string;
  imageSource?: string;
  license?: string;
}

export default function MetroStationsClient() {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "Elevated" | "Underground">("all");
  const isEn = language === "en";

  const stations = stationsData as Station[];

  const filteredStations = useMemo(() => {
    return stations.filter((st) => {
      const matchesSearch =
        st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        st.nameHi.includes(searchQuery) ||
        st.code.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = filterType === "all" || st.type === filterType;

      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterType, stations]);

  const translateFacility = (f: string) => {
    if (isEn) return f;
    const map: Record<string, string> = {
      'Toilets': 'शौचालय',
      'Escalator': 'एस्केलेटर',
      'Elevator': 'लिफ्ट',
      'Ticket Counter': 'टिकट काउंटर',
      'Smart Card Recharge': 'स्मार्ट कार्ड रिचार्ज',
      'Wheelchair Access': 'व्हीलचेयर एक्सेस',
      'Parking': 'पार्किंग'
    };
    let res = f;
    for (const key in map) {
      if (res.includes(key)) res = res.replace(key, map[key]);
    }
    return res;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 overflow-x-hidden w-full">
      {/* Title */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight">
          {isEn ? "Jaipur Metro Stations Guide" : "जयपुर मेट्रो स्टेशन गाइड"}
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-foreground/70 font-sans">
          {isEn 
            ? "Complete directory of all 11 stations along the Pink Line. Browse layout types, facilities, timings, and tourist links."
            : "पिंक लाइन के सभी 11 स्टेशनों की विस्तृत सूची। स्टेशन संरचना, सुविधाएं, समय और पर्यटन लिंक देखें।"}
        </p>
      </div>

      {/* Filter and Search Panel */}
      <div className="bg-white dark:bg-navy-dark rounded-3xl p-4 sm:p-6 border border-light-border dark:border-navy-border/40 shadow-xl shadow-slate-200/50 dark:shadow-none mb-8 space-y-4 overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between min-w-0">
          
          {/* Search */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-foreground/45" />
            <input
              type="text"
              placeholder={isEn ? "Search stations (e.g. Mansarovar, Chandpole)..." : "स्टेशन खोजें (जैसे मानसरोवर, चांदपोल)..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-light-accent dark:bg-navy-card border border-light-border dark:border-navy-border/40 rounded-xl text-sm focus:outline-none focus:border-brand-pink transition-colors text-foreground font-medium"
            />
          </div>

          {/* Filter buttons */}
          <div className="flex items-center space-x-2 w-full overflow-x-auto pb-1 pt-1 min-w-0 scrollbar-none">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-foreground/60 mr-2 whitespace-nowrap shrink-0">
              <Filter className="w-4 h-4 text-brand-pink" />
              <span>{isEn ? "Filter Type:" : "फ़िल्टर प्रकार:"}</span>
            </div>
            <button
              onClick={() => setFilterType("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                filterType === "all"
                  ? "bg-brand-pink border-brand-pink text-white shadow-md shadow-brand-pink/20"
                  : "border-light-border dark:border-navy-border/40 hover:border-brand-pink/40 text-foreground bg-light-accent/60 dark:bg-navy-card/60"
              }`}
            >
              {isEn ? "All Stations" : "सभी स्टेशन"}
            </button>
            <button
              onClick={() => setFilterType("Elevated")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                filterType === "Elevated"
                  ? "bg-brand-pink border-brand-pink text-white shadow-md shadow-brand-pink/20"
                  : "border-light-border dark:border-navy-border/40 hover:border-brand-pink/40 text-foreground bg-light-accent/60 dark:bg-navy-card/60"
              }`}
            >
              {isEn ? "Elevated (8)" : "एलिवेटेड (8)"}
            </button>
            <button
              onClick={() => setFilterType("Underground")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                filterType === "Underground"
                  ? "bg-brand-pink border-brand-pink text-white shadow-md shadow-brand-pink/20"
                  : "border-light-border dark:border-navy-border/40 hover:border-brand-pink/40 text-foreground bg-light-accent/60 dark:bg-navy-card/60"
              }`}
            >
              {isEn ? "Underground (3)" : "भूमिगत (3)"}
            </button>
          </div>

        </div>
      </div>

      {/* Stations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredStations.map((st) => (
          <div
            key={st.id}
            className="bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Image Preview */}
              <div className="relative h-48 w-full bg-slate-100 dark:bg-navy-card overflow-hidden">
                <Image
                  src={st.imageUrl || "/images/jaipur_station_theme.png"}
                  alt={isEn ? st.name : st.nameHi}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-brand-pink text-white text-xs font-extrabold uppercase shadow-sm">
                    {st.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                    {isEn ? st.type : (st.type === "Elevated" ? "एलिवेटेड" : "भूमिगत")}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-heading font-extrabold text-xl text-white">
                    {isEn ? st.name : st.nameHi}
                  </h3>
                  <p className="text-xs text-white/80 font-medium">
                    {isEn ? `${st.platforms} Platforms • Opened ${st.opened}` : `${st.platforms} प्लेटफॉर्म • उद्घाटन ${st.opened}`}
                  </p>
                </div>
              </div>

              {/* Station Body */}
              <div className="p-6 space-y-4">
                {/* Timings */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-light-accent dark:bg-navy-card/60 text-xs">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-brand-pink shrink-0" />
                    <div>
                      <p className="text-[10px] text-foreground/50 uppercase font-bold">{isEn ? "First Train" : "पहली ट्रेन"}</p>
                      <p className="font-bold text-foreground">{st.timings.firstTrain}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-right">
                    <div>
                      <p className="text-[10px] text-foreground/50 uppercase font-bold">{isEn ? "Last Train" : "आखिरी ट्रेन"}</p>
                      <p className="font-bold text-foreground">{st.timings.lastTrain}</p>
                    </div>
                    <Clock className="w-4 h-4 text-brand-pink shrink-0" />
                  </div>
                </div>

                {/* Facilities List */}
                <div className="space-y-1.5">
                  <p className="text-[10px] text-foreground/50 uppercase font-extrabold tracking-wider">
                    {isEn ? "Key Facilities" : "प्रमुख सुविधाएं"}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {st.facilities.slice(0, 4).map((f, fIdx) => (
                      <span
                        key={fIdx}
                        className="px-2.5 py-1 rounded-lg bg-light-accent/80 dark:bg-navy-card text-foreground/80 text-[11px] font-medium border border-light-border dark:border-navy-border/20"
                      >
                        {translateFacility(f)}
                      </span>
                    ))}
                    {st.facilities.length > 4 && (
                      <span className="px-2 py-1 text-[11px] font-bold text-brand-pink">
                        +{st.facilities.length - 4} {isEn ? "more" : "और"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 pt-0 flex gap-2">
              <Link
                href={`/metro-stations/${st.id}`}
                className="flex-1 py-3 px-4 rounded-xl bg-brand-pink hover:bg-brand-pink-dark text-white text-xs font-bold transition-all text-center flex items-center justify-center space-x-1 shadow-sm shadow-brand-pink/20"
              >
                <Eye className="w-4 h-4 mr-1" />
                <span>{isEn ? "View Station Guide" : "स्टेशन गाइड देखें"}</span>
              </Link>
              <a
                href={st.location.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-light-border dark:border-navy-border/40 hover:bg-light-accent dark:hover:bg-navy-card text-foreground/75 hover:text-brand-pink transition-colors"
                title={isEn ? "Open in Google Maps" : "गूगल मैप्स में खोलें"}
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredStations.length === 0 && (
        <div className="bg-white dark:bg-navy-dark rounded-3xl p-12 text-center space-y-4 border border-light-border dark:border-navy-border/40 mt-8">
          <Train className="w-12 h-12 text-foreground/20 mx-auto" />
          <h3 className="font-heading font-bold text-xl text-foreground">
            {isEn ? "No stations found matching search" : "खोज से मेल खाता कोई स्टेशन नहीं मिला"}
          </h3>
          <p className="text-sm text-foreground/60 max-w-sm mx-auto">
            {isEn ? "Try adjusting your search query or reset filter type." : "कृपया अपनी खोज बदलें या सभी स्टेशन फ़िल्टर चुनें।"}
          </p>
        </div>
      )}

      {/* SEO & Local GEO Transit Directory */}
      <div className="bg-white dark:bg-navy-dark rounded-3xl p-6 sm:p-10 border border-light-border dark:border-navy-border/40 shadow-xl space-y-8 mt-12 overflow-hidden">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-brand-pink/10 text-brand-pink text-xs font-extrabold uppercase tracking-wider">
            {isEn ? "SEO & Local GEO Transit Directory" : "जयपुर मेट्रो स्थानिक सूचना मार्गदर्शिका"}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground tracking-tight">
            {isEn ? "Jaipur Metro Station Coordinates & Landmark Distances" : "जयपुर मेट्रो स्टेशन निर्देशांक एवं प्रमुख स्थल दूरियां"}
          </h2>
          <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-sans">
            {isEn
              ? "Exact GPS Lat-Long coordinates, fare calculations, walking distances, and landmark transit guides for Jaipur Metro Pink Line."
              : "जयपुर मेट्रो पिंक लाइन के लिए सटीक जीपीएस अक्षांश-देशांतर निर्देशांक, किराया गणना, पैदल मार्ग और प्रमुख स्थल गाइड।"}
          </p>
        </div>

        {/* Coordinates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-sans">
          <div className="p-4 rounded-2xl bg-light-accent/40 dark:bg-navy-card/60 border border-light-border dark:border-navy-border/30 space-y-1.5">
            <span className="font-bold text-brand-pink block font-heading text-sm">Mansarovar Metro Station (J01)</span>
            <p className="text-foreground/70">GPS Coordinates: <strong className="text-foreground font-mono">26.8794444, 75.7500000</strong></p>
            <p className="text-foreground/70">Nearest Landmarks: ISKCON Temple (3.8 km), JECRC / Sitapura (11.5 km), Jaipur Airport (9.8 km)</p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent/40 dark:bg-navy-card/60 border border-light-border dark:border-navy-border/30 space-y-1.5">
            <span className="font-bold text-brand-pink block font-heading text-sm">Badi Chaupar Metro Station (J11)</span>
            <p className="text-foreground/70">GPS Coordinates: <strong className="text-foreground font-mono">26.9229600, 75.8268140</strong></p>
            <p className="text-foreground/70">Nearest Landmarks: Hawa Mahal (300m / 4 min walk), City Palace (500m), Jal Mahal (3.8 km), Amer Fort (7.2 km)</p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent/40 dark:bg-navy-card/60 border border-light-border dark:border-navy-border/30 space-y-1.5">
            <span className="font-bold text-brand-pink block font-heading text-sm">Jaipur Railway Station Metro (J07)</span>
            <p className="text-foreground/70">GPS Coordinates: <strong className="text-foreground font-mono">26.9186111, 75.7900000</strong></p>
            <p className="text-foreground/70">Nearest Landmarks: Raj Mandir Cinema (1.19 km), Hawa Mahal (4 stops, ₹12 ticket), Platform Skywalk</p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent/40 dark:bg-navy-card/60 border border-light-border dark:border-navy-border/30 space-y-1.5">
            <span className="font-bold text-brand-pink block font-heading text-sm">Sindhi Camp Metro Station (J08)</span>
            <p className="text-foreground/70">GPS Coordinates: <strong className="text-foreground font-mono">26.9225000, 75.7997222</strong></p>
            <p className="text-foreground/70">Nearest Landmarks: ISBT Bus Terminal, GT Mall (7.5 km), Patrika Gate (8.5 km), Ajmeri Gate (2.2 km)</p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent/40 dark:bg-navy-card/60 border border-light-border dark:border-navy-border/30 space-y-1.5">
            <span className="font-bold text-brand-pink block font-heading text-sm">Chhoti Chaupar Metro Station (J10)</span>
            <p className="text-foreground/70">GPS Coordinates: <strong className="text-foreground font-mono">26.9247222, 75.8197222</strong></p>
            <p className="text-foreground/70">Nearest Landmarks: Albert Hall Museum (1.8 km), Jantar Mantar (600m), Chandpole Bazaar (300m)</p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent/40 dark:bg-navy-card/60 border border-light-border dark:border-navy-border/30 space-y-1.5">
            <span className="font-bold text-brand-pink block font-heading text-sm">Civil Lines Metro Station (J06)</span>
            <p className="text-foreground/70">GPS Coordinates: <strong className="text-foreground font-mono">26.9077778, 75.7802778</strong></p>
            <p className="text-foreground/70">Nearest Landmarks: Raj Bhavan, Chief Minister Residence, Jacob Road, Secretariat</p>
          </div>
        </div>

        {/* Travel Queries & Answers Table */}
        <div className="overflow-x-auto bg-light-accent/20 dark:bg-navy-card/30 rounded-2xl border border-light-border dark:border-navy-border/20">
          <table className="w-full text-left text-xs min-w-150 border-collapse font-sans">
            <thead>
              <tr className="bg-light-accent/60 dark:bg-navy-card/70 font-heading text-foreground font-bold border-b border-light-border dark:border-navy-border/30">
                <th className="p-3">Commuter Route Query</th>
                <th className="p-3">Nearest Metro Station</th>
                <th className="p-3">Distance &amp; Transit Time</th>
                <th className="p-3">Token &amp; Smart Card Fare</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border dark:divide-navy-border/20 text-foreground/80">
              <tr>
                <td className="p-3 font-semibold text-foreground">Railway Station to Hawa Mahal</td>
                <td className="p-3">Badi Chaupar (J11)</td>
                <td className="p-3">4 Stops (10 min train + 300m / 4 min walk)</td>
                <td className="p-3 text-emerald-500 font-bold">₹12 Token / ₹10.80 Smart Card</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Railway Station to Raj Mandir Cinema</td>
                <td className="p-3">Railway Station (J07) / Sindhi Camp (J08)</td>
                <td className="p-3">1.19 km (15 min walk or 5 min auto)</td>
                <td className="p-3 text-emerald-500 font-bold">₹10 Token / ₹9.00 Smart Card</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Badi Chaupar to Hawa Mahal</td>
                <td className="p-3">Badi Chaupar (J11)</td>
                <td className="p-3">300 meters (4 min walk via Badi Chaupar Gate)</td>
                <td className="p-3 text-emerald-500 font-bold">Direct Walk / ₹6 Local Token</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Badi Chaupar to Jal Mahal / Nearest Station</td>
                <td className="p-3">Badi Chaupar (J11)</td>
                <td className="p-3">3.8 km (10-12 min via Amer Road bus/auto)</td>
                <td className="p-3 text-emerald-500 font-bold">₹18 Metro + Feeder ₹10-15</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Mansarovar to ISKCON Temple Distance</td>
                <td className="p-3">Mansarovar (J01)</td>
                <td className="p-3">3.8 km (10-12 min auto/cab via VT Road)</td>
                <td className="p-3 text-emerald-500 font-bold">₹18 Full Line / Feeder ₹15</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">MNIT Jaipur Nearest Metro Station</td>
                <td className="p-3">Ram Nagar (J05) / Vivek Vihar (J03)</td>
                <td className="p-3">4.5 km (12 min drive via JLN Marg)</td>
                <td className="p-3 text-emerald-500 font-bold">₹12 Metro + Feeder Auto</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Nearest Metro to JECRC University / Sitapura</td>
                <td className="p-3">Mansarovar (J01)</td>
                <td className="p-3">11.5 km (20-25 min via Tonk Road)</td>
                <td className="p-3 text-emerald-500 font-bold">₹18 Metro + RSRTC Bus</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Nearest Metro to SMS Hospital Jaipur</td>
                <td className="p-3">Chandpole (J09) / Badi Chaupar (J11)</td>
                <td className="p-3">2.8 km (8-10 min auto via Sawai Mansingh Road)</td>
                <td className="p-3 text-emerald-500 font-bold">₹12 Metro + ₹20 Auto</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Nearest Metro to Jaipur Airport (JAI)</td>
                <td className="p-3">Mansarovar (J01)</td>
                <td className="p-3">9.8 km (20 min cab via Sanganer)</td>
                <td className="p-3 text-emerald-500 font-bold">₹18 Metro + Taxi Feeder</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
