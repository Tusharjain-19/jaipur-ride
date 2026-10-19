"use client";

import React, { useState, useMemo } from "react";
import stationsData from "@/data/stations.json";
import faresData from "@/data/fares.json";
import { Calculator, CreditCard, Award, ArrowUpDown, Copy, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function FareCalculatorClient() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [origin, setOrigin] = useState("J01");
  const [destination, setDestination] = useState("J02");
  const [copied, setCopied] = useState(false);
  
  const calculatedFares = useMemo(() => {
    const originIdx = stationsData.findIndex((s) => s.id === origin);
    const destIdx = stationsData.findIndex((s) => s.id === destination);

    if (originIdx !== -1 && destIdx !== -1) {
      const hops = Math.abs(originIdx - destIdx);
      
      const rule = faresData.rules.find((r) => hops >= r.minStations && hops <= r.maxStations);
      const cash = rule ? rule.cashFare : 0;

      const smartCard = Math.round((cash * (1 - faresData.discounts.smartCard)) * 100) / 100;
      const student = Math.round((cash * (1 - faresData.discounts.student)) * 100) / 100;
      const senior = Math.round((cash * (1 - faresData.discounts.seniorCitizen)) * 100) / 100;

      return {
        stationsCount: hops,
        cash,
        smartCard,
        student,
        senior,
      };
    }
    return {
      stationsCount: 0,
      cash: 0,
      smartCard: 0,
      student: 0,
      senior: 0,
    };
  }, [origin, destination]);

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleCopySummary = () => {
    const originStation = stationsData.find((s) => s.id === origin);
    const destStation = stationsData.find((s) => s.id === destination);
    const originName = originStation ? (isEn ? originStation.name : originStation.nameHi) : origin;
    const destName = destStation ? (isEn ? destStation.name : destStation.nameHi) : destination;

    const summary = isEn
      ? `🚇 Jaipur Metro Fare Summary\nFrom: ${originName} (${origin})\nTo: ${destName} (${destination})\nHops: ${calculatedFares.stationsCount} stations\n• Cash Token: ₹${calculatedFares.cash}\n• Smart Card (10% OFF): ₹${calculatedFares.smartCard}\n• Senior Citizen Pass: ₹${calculatedFares.senior}\nOfficial route & fare details on Jaipur Ride.`
      : `🚇 जयपुर मेट्रो किराया विवरण\nप्रस्थान: ${originName} (${origin})\nगंतव्य: ${destName} (${destination})\nस्टेशन: ${calculatedFares.stationsCount}\n• नकद टोकन: ₹${calculatedFares.cash}\n• स्मार्ट कार्ड (10% छूट): ₹${calculatedFares.smartCard}\n• वरिष्ठ नागरिक पास: ₹${calculatedFares.senior}\nआधिकारिक मार्ग व किराया जयपुर राइड पर उपलब्ध।`;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-10">
      {/* Dynamic Bilingual Header */}
      <div className="text-center lg:text-left space-y-3 max-w-3xl">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground tracking-tight">
          {isEn ? "Jaipur Metro Fare Calculator" : "जयपुर मेट्रो किराया कैलकुलेटर"}
        </h1>
        <p className="text-sm sm:text-base text-foreground/75 leading-relaxed font-sans">
          {isEn
            ? "Estimate trip ticketing costs across the Pink Line instantly. Compare cash tickets, smart cards, and concession passes."
            : "पिंक लाइन पर तुरंत यात्रा टिकट खर्च की गणना करें। नकद टिकट, स्मार्ट कार्ड और रियायती पास की दरों की तुलना करें।"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Side: Inputs & Fare Calculations */}
        <div className="md:col-span-7 space-y-6">
          <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-6 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6">
            <h2 className="font-heading font-bold text-lg text-foreground flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-brand-pink" />
              <span>{isEn ? "Select Route Details" : "मार्ग विवरण चुनें"}</span>
            </h2>

            {/* Inputs Container */}
            <div className="space-y-4 relative">
              
              {/* Origin Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider">
                  {isEn ? "Starting Station" : "प्रस्थान स्टेशन"}
                </label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full px-4 py-3.5 bg-light-accent dark:bg-navy-card border border-light-border dark:border-navy-border/40 rounded-xl text-sm text-foreground focus:outline-none focus:border-brand-pink cursor-pointer font-medium"
                >
                  {stationsData.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.id} - {isEn ? st.name : st.nameHi}
                    </option>
                  ))}
                </select>
              </div>

              {/* Swap Button */}
              <div className="flex justify-center -my-2 relative z-10">
                <button
                  onClick={handleSwap}
                  className="p-2.5 rounded-full bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/50 text-brand-pink shadow-md hover:scale-105 active:scale-95 transition-all btn-magnetic"
                  title={isEn ? "Swap Stations" : "स्टेशन आपस में बदलें"}
                >
                  <ArrowUpDown className="w-4 h-4" />
                </button>
              </div>

              {/* Destination Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider">
                  {isEn ? "Destination Station" : "गंतव्य स्टेशन"}
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-3.5 bg-light-accent dark:bg-navy-card border border-light-border dark:border-navy-border/40 rounded-xl text-sm text-foreground focus:outline-none focus:border-brand-pink cursor-pointer font-medium"
                >
                  {stationsData.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.id} - {isEn ? st.name : st.nameHi}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Calculations Card Panel */}
            {origin === destination ? (
              <div className="p-4 bg-amber-500/10 dark:bg-amber-500/15 rounded-2xl border border-amber-500/25 text-center text-sm text-amber-700 dark:text-amber-400 font-medium flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span>
                  {isEn 
                    ? "Please select different starting and destination stations to calculate fare." 
                    : "किराया जानने के लिए कृपया अलग प्रस्थान और गंतव्य स्टेशन चुनें।"}
                </span>
              </div>
            ) : (
              <div className="space-y-4 animate-hop-in">
                <div className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-3 pt-2">
                  {/* Cash Token */}
                  <div className="p-4 bg-brand-pink/5 rounded-2xl border border-brand-pink/15 text-center space-y-1">
                    <p className="text-[10px] text-brand-pink font-bold uppercase tracking-wider leading-none">
                      {isEn ? "Single Cash" : "नकद टोकन"}
                    </p>
                    <p className="font-heading font-extrabold text-2xl text-brand-pink">₹{calculatedFares.cash}</p>
                    <p className="text-[9px] text-foreground/40 font-medium">
                      {isEn ? "Token Purchase" : "काउंटर टोकन"}
                    </p>
                  </div>

                  {/* Smart Card */}
                  <div className="p-4 bg-light-accent dark:bg-navy-card rounded-2xl border border-light-border dark:border-navy-border/40 text-center space-y-1">
                    <p className="text-[10px] text-foreground/60 font-bold uppercase tracking-wider leading-none">
                      {isEn ? "Smart Card" : "स्मार्ट कार्ड"}
                    </p>
                    <p className="font-heading font-extrabold text-2xl text-foreground">₹{calculatedFares.smartCard}</p>
                    <p className="text-[9px] text-emerald-500 font-bold">
                      {isEn ? "Save 10%" : "10% छूट"}
                    </p>
                  </div>

                  {/* Senior Citizen */}
                  <div className="p-4 bg-light-accent dark:bg-navy-card rounded-2xl border border-light-border dark:border-navy-border/40 text-center space-y-1">
                    <p className="text-[10px] text-foreground/60 font-bold uppercase tracking-wider leading-none">
                      {isEn ? "Senior Pass" : "वरिष्ठ नागरिक"}
                    </p>
                    <p className="font-heading font-extrabold text-2xl text-foreground">₹{calculatedFares.senior}</p>
                    <p className="text-[9px] text-emerald-500 font-bold">
                      {isEn ? "Save 25%" : "25% छूट"}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-light-border/60 dark:border-navy-border/20">
                  <div className="text-xs text-foreground/50 text-center sm:text-left leading-relaxed">
                    {isEn ? (
                      <>Calculated for <strong>{calculatedFares.stationsCount} station hops</strong>. Ticketing transactions occur at JMRC counters.</>
                    ) : (
                      <><strong>{calculatedFares.stationsCount} स्टेशन पार</strong> के लिए गणना की गई। टिकट JMRC काउंटरों व स्मार्ट कार्ड पर मान्य।</>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-brand-pink/10 hover:bg-brand-pink/20 text-brand-pink border border-brand-pink/20 transition-all cursor-pointer shrink-0 btn-magnetic"
                    aria-label="Copy fare calculation summary"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500">{isEn ? "Summary Copied!" : "कॉपी हो गया!"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isEn ? "Copy Fare Details" : "किराया विवरण कॉपी करें"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Side: Fare Matrix Explanation */}
        <div className="md:col-span-5 space-y-6">
          {/* Official JMRC Fare Table */}
          <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-6 rounded-3xl shadow-sm space-y-5">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-foreground flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-brand-pink" />
              <span>{isEn ? "Official Bracket Rates" : "आधिकारिक किराया स्लैब"}</span>
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-light-border dark:border-navy-border/20 text-foreground/50 font-bold">
                    <th className="pb-2">{isEn ? "Station Hops" : "स्टेशन अंतर"}</th>
                    <th className="pb-2 text-right">{isEn ? "Cash Token" : "नकद टोकन"}</th>
                    <th className="pb-2 text-right">{isEn ? "Smart Card" : "स्मार्ट कार्ड"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border/40 dark:divide-navy-border/10">
                  {faresData.rules.map((rule, idx) => (
                    <tr key={idx} className="text-foreground/80 font-medium">
                      <td className="py-2.5">
                        {isEn ? (
                          rule.minStations === rule.maxStations
                            ? `${rule.minStations} Station`
                            : rule.maxStations === 99
                            ? `${rule.minStations}+ Stations`
                            : `${rule.minStations} - ${rule.maxStations} Stations`
                        ) : (
                          rule.minStations === rule.maxStations
                            ? `${rule.minStations} स्टेशन`
                            : rule.maxStations === 99
                            ? `${rule.minStations}+ स्टेशन`
                            : `${rule.minStations} से ${rule.maxStations} स्टेशन`
                        )}
                      </td>
                      <td className="py-2.5 text-right font-semibold">₹{rule.cashFare}</td>
                      <td className="py-2.5 text-right text-emerald-500 font-semibold">
                        ₹{Math.round((rule.cashFare * 0.9) * 100) / 100}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Discounts details */}
          <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-6 rounded-3xl shadow-sm space-y-4">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-foreground flex items-center space-x-2">
              <Award className="w-4 h-4 text-brand-pink" />
              <span>{isEn ? "Concession Passes" : "रियायती पास नियम"}</span>
            </h3>
            <ul className="text-xs space-y-2 text-foreground/75 leading-relaxed font-sans">
              <li>• <strong>{isEn ? "Smart Card Users:" : "स्मार्ट कार्ड धारक:"}</strong> {isEn ? "10% to 20% discount on every transaction. Rechargeable at stations." : "प्रत्येक यात्रा पर 10% से 20% तक की सीधी छूट।"}</li>
              <li>• <strong>{isEn ? "Student Concessions:" : "विद्यार्थी रियायत:"}</strong> {isEn ? "15% off JMRC fares with verified institutional IDs." : "मान्य संस्थान पहचान पत्र के साथ 15% की छूट।"}</li>
              <li>• <strong>{isEn ? "Senior Citizens (60+):" : "वरिष्ठ नागरिक (60+):"}</strong> {isEn ? "25% direct concession on metro gates." : "मेट्रो गेट पर 25% की सीधी रियायत।"}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Popular Route Fares Matrix (Bilingual) */}
      <div className="bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 p-8 rounded-3xl shadow-sm space-y-6">
        <h2 className="font-heading font-bold text-xl text-foreground">
          {isEn ? "Popular Route Ticket Prices & Fares" : "लोकप्रिय मार्गों की टिकट दरें एवं किराया"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
          <div className="p-4 rounded-2xl bg-light-accent dark:bg-navy-card/50 border border-light-border dark:border-navy-border/30 space-y-2 card-tilt-hover">
            <h3 className="font-bold text-brand-pink text-sm font-heading">
              {isEn ? "Railway Station to Hawa Mahal" : "रेलवे स्टेशन से हवा महल"}
            </h3>
            <p className="text-foreground/70">
              {isEn ? "Station Route: J07 (Railway Station) to J11 (Badi Chaupar)" : "रूट: J07 (रेलवे स्टेशन) से J11 (बड़ी चौपड़)"}
            </p>
            <p className="text-foreground/70">
              {isEn ? "4 Station Hops (10 min ride)" : "4 स्टेशन (10 मिनट का सफर)"}
            </p>
            <p className="font-extrabold text-emerald-600 dark:text-emerald-400">
              {isEn ? "Cash Token: ₹12 | Smart Card: ₹10.80" : "नकद टोकन: ₹12 | स्मार्ट कार्ड: ₹10.80"}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent dark:bg-navy-card/50 border border-light-border dark:border-navy-border/30 space-y-2 card-tilt-hover">
            <h3 className="font-bold text-brand-pink text-sm font-heading">
              {isEn ? "Mansarovar to Badi Chaupar" : "मानसरोवर से बड़ी चौपड़"}
            </h3>
            <p className="text-foreground/70">
              {isEn ? "Station Route: J01 (Mansarovar) to J11 (Badi Chaupar)" : "रूट: J01 (मानसरोवर) से J11 (बड़ी चौपड़)"}
            </p>
            <p className="text-foreground/70">
              {isEn ? "10 Station Hops (Full Pink Line)" : "10 स्टेशन (पूरी पिंक लाइन)"}
            </p>
            <p className="font-extrabold text-emerald-600 dark:text-emerald-400">
              {isEn ? "Cash Token: ₹18 | Smart Card: ₹16.20" : "नकद टोकन: ₹18 | स्मार्ट कार्ड: ₹16.20"}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-light-accent dark:bg-navy-card/50 border border-light-border dark:border-navy-border/30 space-y-2 card-tilt-hover">
            <h3 className="font-bold text-brand-pink text-sm font-heading">
              {isEn ? "Sindhi Camp to Chhoti Chaupar" : "सिंधी कैंप से छोटी चौपड़"}
            </h3>
            <p className="text-foreground/70">
              {isEn ? "Station Route: J08 (Sindhi Camp) to J10 (Chhoti Chaupar)" : "रूट: J08 (सिंधी कैंप) से J10 (छोटी चौपड़)"}
            </p>
            <p className="text-foreground/70">
              {isEn ? "2 Station Hops (5 min ride)" : "2 स्टेशन (5 मिनट का सफर)"}
            </p>
            <p className="font-extrabold text-emerald-600 dark:text-emerald-400">
              {isEn ? "Cash Token: ₹10 | Smart Card: ₹9.00" : "नकद टोकन: ₹10 | स्मार्ट कार्ड: ₹9.00"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
