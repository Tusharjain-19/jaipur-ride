"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  CreditCard,
  Percent,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Coins,
  MapPin,
  Sparkles,
  Check,
  Copy
} from "lucide-react";

export default function SmartCardClient() {
  const { language } = useLanguage();
  const isEn = language === "en";

  // Savings calculator state
  const [dailyRides, setDailyRides] = useState<number>(2);
  const [avgFare, setAvgFare] = useState<number>(18);
  const [copiedInfo, setCopiedInfo] = useState(false);

  // Calculate monthly costs and savings
  const daysPerMonth = 26; // typical commuter days
  const tokenMonthlyCost = dailyRides * avgFare * daysPerMonth;
  // JMRC offers 10% discount for fares up to Rs 10, 15% for Rs 11-20, 20% for > Rs 20
  const discountRate = avgFare > 20 ? 0.20 : avgFare >= 12 ? 0.15 : 0.10;
  const smartCardMonthlyCost = Math.round(tokenMonthlyCost * (1 - discountRate));
  const monthlySavings = tokenMonthlyCost - smartCardMonthlyCost;
  const yearlySavings = monthlySavings * 12;

  const cardTypes = [
    {
      title: isEn ? "Metro Smart Card (Daily Commuter)" : "मेट्रो स्मार्ट कार्ड (दैनिक यात्री)",
      price: "₹100",
      details: isEn ? "₹50 Security Deposit (Refundable) + ₹50 Travel Balance" : "₹50 सुरक्षा जमा (वापसी योग्य) + ₹50 यात्रा शेष",
      discount: "10% – 20% OFF",
      discountDesc: isEn ? "Flat discount applied automatically on every ride tap-in/tap-out" : "प्रत्येक यात्रा पर स्वचालित रूप से छूट लागू होती है",
      validity: isEn ? "1 Year (Extended on every recharge)" : "1 वर्ष (प्रत्येक रिचार्ज पर नवीनीकृत)",
      features: isEn ? [
        "10% discount on journeys up to ₹10",
        "15% discount on journeys between ₹11 – ₹20",
        "20% discount on journeys above ₹20",
        "Reusable, transferable, and recharge up to ₹1,000",
        "No waiting in ticket token counter queues"
      ] : [
        "₹10 तक की यात्रा पर 10% छूट",
        "₹11 से ₹20 की यात्रा पर 15% छूट",
        "₹20 से अधिक की यात्रा पर 20% छूट",
        "पुन: प्रयोज्य, हस्तांतरणीय, ₹1,000 तक रिचार्ज",
        "टोकन काउंटर की कतारों में खड़े होने से मुक्ति"
      ]
    },
    {
      title: isEn ? "1-Day Tourist Card" : "1-दिवसीय टूरिस्ट कार्ड",
      price: "₹100",
      details: isEn ? "₹50 Security Deposit + ₹50 Unlimited Travel Fare" : "₹50 सुरक्षा जमा + ₹50 असीमित यात्रा किराया",
      discount: isEn ? "Unlimited Rides" : "असीमित यात्रा",
      discountDesc: isEn ? "Unlimited travel across all Pink Line stations for 1 full operating day" : "1 पूरे परिचालन दिवस के लिए सभी स्टेशनों पर असीमित यात्रा",
      validity: isEn ? "Valid until last train on date of purchase" : "खरीद की तारीख पर अंतिम ट्रेन तक मान्य",
      highlight: true,
      features: isEn ? [
        "Hop-on hop-off at all 11 stations unlimited times",
        "Ideal for sightseeing (Hawa Mahal, City Palace, Bazaars)",
        "₹50 deposit refunded upon returning undamaged card at any counter",
        "Zero token queues all day"
      ] : [
        "सभी 11 स्टेशनों पर जितनी बार चाहें उतनी बार उतरें-चढ़ें",
        "पर्यटन के लिए सर्वश्रेष्ठ (हवा महल, सिटी पैलेस, बाजार)",
        "कार्ड वापस करने पर काउंटर पर ₹50 जमा वापस",
        "पूरे दिन टोकन कतार से आजादी"
      ]
    },
    {
      title: isEn ? "3-Day Tourist Card" : "3-दिवसीय टूरिस्ट कार्ड",
      price: "₹200",
      details: isEn ? "₹50 Security Deposit + ₹150 Unlimited 3-Day Travel Fare" : "₹50 सुरक्षा जमा + ₹150 असीमित 3-दिवसीय यात्रा किराया",
      discount: isEn ? "3-Day Unlimited" : "3-दिन असीमित",
      discountDesc: isEn ? "3 consecutive operating days of unlimited metro rides" : "लगातार 3 दिनों तक असीमित मेट्रो यात्राएं",
      validity: isEn ? "Valid for 3 consecutive days from first tap" : "पहले उपयोग से लगातार 3 दिनों तक मान्य",
      features: isEn ? [
        "Continuous 72-hour transit access across Jaipur",
        "Explore old city markets, museums & monuments over a weekend",
        "₹50 refundable deposit upon return",
        "Best value for weekend vacationers and heritage tourists"
      ] : [
        "जयपुर भर में 72 घंटे निरंतर पारगमन पहुंच",
        "सप्ताहांत में पुराने शहर के बाजार, संग्रहालय और स्मारक घूमें",
        "वापस करने पर ₹50 वापसी योग्य सुरक्षा जमा",
        "सप्ताहांत पर्यटकों के लिए सर्वोत्तम मूल्य"
      ]
    }
  ];

  const handleCopyGuide = () => {
    const text = isEn
      ? "Jaipur Metro Smart Card Guide: Buy smart cards at any Pink Line metro station counter for ₹100 (₹50 deposit + ₹50 travel balance). Save 10-20% on every ride. Tourist passes available for ₹100 (1-day) and ₹200 (3-day). Visit https://jaipurride.vercel.app/smart-card"
      : "जयपुर मेट्रो स्मार्ट कार्ड गाइड: किसी भी पिंक लाइन स्टेशन से ₹100 में स्मार्ट कार्ड खरीदें (₹50 जमा + ₹50 बैलेंस)। हर राइड पर 10-20% बचत। टूरिस्ट पास ₹100 (1-दिन) और ₹200 (3-दिन)। देखें https://jaipurride.vercel.app/smart-card";
    navigator.clipboard.writeText(text);
    setCopiedInfo(true);
    setTimeout(() => setCopiedInfo(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16 overflow-x-hidden w-full">
      
      {/* 1. HERO SECTION (Light Mode in Light, Dark in Dark) */}
      <div className="bg-linear-to-br from-white via-pink-50/60 to-rose-50/40 dark:from-navy-dark dark:via-navy-card dark:to-slate-900 text-slate-900 dark:text-white rounded-[36px] p-6 sm:p-10 lg:p-16 border border-light-border dark:border-navy-border shadow-xl shadow-pink-500/5 dark:shadow-none relative overflow-hidden">
        {/* Glow orb */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-pink/10 dark:bg-brand-pink/15 rounded-full blur-3xl pointer-events-none animate-parallax-drift"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-pink/10 dark:bg-brand-pink/20 text-brand-pink border border-brand-pink/25 text-xs font-bold uppercase tracking-wider badge-flash">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isEn ? "Commuter & Tourist Fare Guide" : "यात्री एवं पर्यटक किराया गाइड"}</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
            {isEn ? (
              <>
                Jaipur Metro <span className="bg-linear-to-r from-brand-pink via-pink-city to-brand-pink-dark bg-clip-text text-transparent animate-text-shimmer inline-block">Smart Card</span> & Tourist Pass
              </>
            ) : (
              <>
                जयपुर मेट्रो <span className="bg-linear-to-r from-brand-pink via-pink-city to-brand-pink-dark bg-clip-text text-transparent animate-text-shimmer inline-block">स्मार्ट कार्ड</span> एवं टूरिस्ट पास
              </>
            )}
          </h1>

          <p className="text-slate-600 dark:text-white/80 leading-relaxed text-sm sm:text-base font-sans">
            {isEn
              ? "Save up to 20% on every ride across the Pink Line, skip token counter queues, or get unlimited 1-day & 3-day tourist cards for sightseeing across the Pink City."
              : "पिंक लाइन पर हर यात्रा पर 20% तक की छूट पाएं, टोकन लाइनों से बचें, या गुलाबी शहर में पर्यटन के लिए 1-दिवसीय और 3-दिवसीय असीमित टूरिस्ट कार्ड प्राप्त करें।"}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#calculator"
              className="px-6 py-3.5 bg-brand-pink hover:bg-brand-pink-dark text-white rounded-2xl text-xs sm:text-sm font-bold shadow-md shadow-brand-pink/25 hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center space-x-2 btn-magnetic tap-ripple"
            >
              <Coins className="w-4 h-4" />
              <span>{isEn ? "Calculate Your Savings" : "अपनी बचत की गणना करें"}</span>
            </a>

            <button
              onClick={handleCopyGuide}
              className="px-5 py-3.5 bg-white dark:bg-white/10 hover:bg-slate-50 dark:hover:bg-white/15 text-slate-800 dark:text-white border border-light-border dark:border-white/20 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-2 active:scale-95 shadow-xs btn-magnetic"
            >
              {copiedInfo ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                  <span className="text-emerald-500 dark:text-emerald-400 font-extrabold">{isEn ? "Summary Copied!" : "विवरण कॉपी हो गया!"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-brand-pink" />
                  <span>{isEn ? "Share Smart Card Guide" : "गाइड शेयर करें"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 2. CARD OPTIONS COMPARISON */}
      <div className="space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-foreground tracking-tight">
            {isEn ? "Choose Your Metro Card" : "अपना मेट्रो कार्ड चुनें"}
          </h2>
          <p className="text-sm text-foreground/70 font-sans">
            {isEn
              ? "Whether you commute daily to work or are visiting Jaipur's palaces for a weekend, JMRC offers a pass tailored to your needs."
              : "चाहे आप रोजाना काम पर जाते हों या सप्ताहांत में जयपुर के महलों को देखने आए हों, जेएमआरसी आपकी आवश्यकताओं के अनुसार कार्ड प्रदान करता है।"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cardTypes.map((card, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative card-tilt-hover glass-glare ${
                card.highlight
                  ? "bg-linear-to-b from-brand-pink/15 to-transparent border-2 border-brand-pink shadow-xl shadow-brand-pink/10 animate-border-glow"
                  : "bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 shadow-lg hover:-translate-y-1"
              }`}
            >
              {card.highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-pink text-white rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                  {isEn ? "Most Popular for Tourists" : "पर्यटकों के लिए लोकप्रिय"}
                </span>
              )}

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-brand-pink/10 text-brand-pink flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-foreground/50 font-bold uppercase">{isEn ? "Price" : "मूल्य"}</span>
                    <p className="font-heading font-extrabold text-2xl text-foreground">{card.price}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-xl text-foreground">{card.title}</h3>
                  <p className="text-xs text-foreground/60 mt-1 font-sans">{card.details}</p>
                </div>

                <div className="p-3 rounded-2xl bg-brand-pink/10 border border-brand-pink/20">
                  <div className="flex items-center space-x-1.5 text-brand-pink font-bold text-xs">
                    <Percent className="w-4 h-4 shrink-0" />
                    <span>{card.discount}</span>
                  </div>
                  <p className="text-[11px] text-foreground/70 mt-1 font-sans">{card.discountDesc}</p>
                </div>

                <ul className="space-y-2.5 text-xs text-foreground/80 font-sans">
                  {card.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-light-border dark:border-navy-border/30 mt-6 text-xs text-foreground/60">
                <strong>{isEn ? "Validity:" : "वैधता:"}</strong> {card.validity}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE SAVINGS CALCULATOR */}
      <div id="calculator" className="bg-white dark:bg-navy-dark rounded-3xl p-6 sm:p-10 border border-light-border dark:border-navy-border/40 shadow-xl space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 text-brand-pink text-xs font-extrabold uppercase tracking-wider">
            <Coins className="w-4 h-4" />
            <span>{isEn ? "Interactive Tool" : "इंटरएक्टिव टूल"}</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground tracking-tight">
            {isEn ? "Smart Card Fare Savings Calculator" : "स्मार्ट कार्ड बचत कैलकुलेटर"}
          </h2>
          <p className="text-xs sm:text-sm text-foreground/70 font-sans">
            {isEn
              ? "See how much money you save every month by using a rechargeable smart card instead of single-journey paper tokens."
              : "देखें कि सिंगल टोकन की तुलना में रिचार्जेबल स्मार्ट कार्ड का उपयोग करके आप हर महीने कितने पैसे बचाते हैं।"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs sm:text-sm font-bold text-foreground">
                <span>{isEn ? "Rides Per Day:" : "प्रति दिन यात्राएं:"}</span>
                <span className="text-brand-pink font-extrabold font-mono text-base">{dailyRides} {isEn ? "Rides" : "यात्राएं"}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={dailyRides}
                onChange={(e) => setDailyRides(Number(e.target.value))}
                className="w-full accent-brand-pink cursor-pointer h-2 bg-light-accent dark:bg-navy-card rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-foreground/45">
                <span>1 (One-way)</span>
                <span>2 (Round-trip)</span>
                <span>4 (Frequent)</span>
                <span>6 (Daily Power User)</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs sm:text-sm font-bold text-foreground">
                <span>{isEn ? "Average Single Token Fare:" : "औसत सिंगल टोकन किराया:"}</span>
                <span className="text-brand-pink font-extrabold font-mono text-base">₹{avgFare}</span>
              </div>
              <input
                type="range"
                min={6}
                max={22}
                step={2}
                value={avgFare}
                onChange={(e) => setAvgFare(Number(e.target.value))}
                className="w-full accent-brand-pink cursor-pointer h-2 bg-light-accent dark:bg-navy-card rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-foreground/45">
                <span>₹6 (1 stop)</span>
                <span>₹12 (4 stops)</span>
                <span>₹18 (Terminals)</span>
                <span>₹22 (Peak maximum)</span>
              </div>
            </div>

            <div className="p-4 bg-light-accent/60 dark:bg-navy-card/60 rounded-2xl text-xs text-foreground/75 leading-relaxed border border-light-border dark:border-navy-border/20">
              {isEn ? (
                <>JMRC applies a <strong>{discountRate * 100}% discount</strong> for this ticket tier. Commuters traveling 26 days a month quickly recover the ₹50 refundable card deposit within the first week.</>
              ) : (
                <>JMRC इस टिकट स्तर के लिए <strong>{discountRate * 100}% छूट</strong> लागू करता है। महीने में 26 दिन यात्रा करने वाले यात्री पहले सप्ताह में ही ₹50 वापसी योग्य जमा राशि वसूल कर लेते हैं।</>
              )}
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 bg-linear-to-br from-brand-pink/10 via-light-accent dark:via-navy-card to-brand-pink/5 rounded-3xl p-6 sm:p-8 border border-brand-pink/20 space-y-5 text-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-pink">
                {isEn ? "Estimated Monthly Savings" : "अनुमानित मासिक बचत"}
              </p>
              <p className="font-heading font-black text-4xl sm:text-5xl text-foreground mt-1">
                ₹{monthlySavings}
              </p>
              <p className="text-xs text-foreground/60 mt-1 font-sans">
                {isEn ? `You save approx. ₹${yearlySavings} per year!` : `आप प्रति वर्ष लगभग ₹${yearlySavings} बचाते हैं!`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-light-border dark:border-navy-border/30 text-left font-sans">
              <div className="p-3 bg-white dark:bg-navy-dark rounded-xl border border-light-border dark:border-navy-border/20">
                <p className="text-[10px] text-foreground/50 uppercase font-bold">{isEn ? "Cash Tokens" : "नकद टोकन"}</p>
                <p className="text-base font-extrabold text-foreground">₹{tokenMonthlyCost}</p>
              </div>
              <div className="p-3 bg-white dark:bg-navy-dark rounded-xl border border-brand-pink/30">
                <p className="text-[10px] text-brand-pink uppercase font-bold">{isEn ? "With Smart Card" : "स्मार्ट कार्ड से"}</p>
                <p className="text-base font-extrabold text-brand-pink">₹{smartCardMonthlyCost}</p>
              </div>
            </div>

            <Link
              href="/fare-calculator"
              className="inline-flex items-center justify-center space-x-2 w-full py-3 bg-brand-pink hover:bg-brand-pink-dark text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-pink/20"
            >
              <span>{isEn ? "Open Route Fare Calculator" : "किराया कैलकुलेटर खोलें"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4. PURCHASE & RECHARGE INSTRUCTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 sm:p-8 bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 shadow-lg space-y-4">
          <h3 className="font-heading font-bold text-xl text-foreground flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-brand-pink shrink-0" />
            <span>{isEn ? "Where to Buy & Recharge" : "कहाँ से खरीदें और रिचार्ज करें"}</span>
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-foreground/80 font-sans">
            <li className="flex items-start space-x-2">
              <span className="w-5 h-5 rounded-full bg-brand-pink/10 text-brand-pink text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
              <span><strong>{isEn ? "Customer Care Counters:" : "कस्टमर केयर काउंटर:"}</strong> {isEn ? "Available at all 11 stations (Mansarovar to Badi Chaupar). Pay by Cash, UPI, Debit/Credit Card." : "सभी 11 स्टेशनों पर उपलब्ध। नकद, यूपीआई या कार्ड से भुगतान करें।"}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-5 h-5 rounded-full bg-brand-pink/10 text-brand-pink text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
              <span><strong>{isEn ? "Ticket Vending Machines (TVMs):" : "टिकट वेंडिंग मशीन (TVM):"}</strong> {isEn ? "Selected busy stations (Railway Station, Sindhi Camp, Badi Chaupar) support automatic recharge." : "रेलवे स्टेशन, सिंधी कैंप, बड़ी चौपड़ पर ऑटोमैटिक रिचार्ज उपलब्ध।"}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-5 h-5 rounded-full bg-brand-pink/10 text-brand-pink text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
              <span><strong>{isEn ? "Online Recharge:" : "ऑनलाइन रिचार्ज:"}</strong> {isEn ? "Can be recharged via JMRC portal or partner payment apps (tap card at AVM at station to validate balance)." : "JMRC पोर्टल या पेमेंट ऐप्स से रिचार्ज करें, फिर स्टेशन AVM पर कार्ड टैप करें।"}</span>
            </li>
          </ul>
        </div>

        <div className="p-6 sm:p-8 bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 shadow-lg space-y-4">
          <h3 className="font-heading font-bold text-xl text-foreground flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-brand-pink shrink-0" />
            <span>{isEn ? "Important Card Rules & Refund" : "महत्वपूर्ण नियम एवं रिफंड"}</span>
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-foreground/80 font-sans">
            <li className="flex items-start space-x-2">
              <span className="w-5 h-5 rounded-full bg-brand-pink/10 text-brand-pink text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">✓</span>
              <span><strong>{isEn ? "Deposit Refund:" : "जमा राशि रिफंड:"}</strong> {isEn ? "The ₹50 security deposit is 100% refundable when you return an undamaged card at any metro station counter." : "किसी भी काउंटर पर सही स्थिति में कार्ड वापस करने पर ₹50 सुरक्षा जमा पूरी तरह वापस मिलती है।"}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-5 h-5 rounded-full bg-brand-pink/10 text-brand-pink text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">✓</span>
              <span><strong>{isEn ? "Minimum Balance:" : "न्यूनतम शेष:"}</strong> {isEn ? "A minimum balance of ₹10 is required on the card to enter through the AFC automatic gates." : "स्वचालित गेट से प्रवेश करने के लिए कार्ड में न्यूनतम ₹10 का बैलेंस आवश्यक है।"}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-5 h-5 rounded-full bg-brand-pink/10 text-brand-pink text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">✓</span>
              <span><strong>{isEn ? "Multiple Passengers:" : "कई यात्री:"}</strong> {isEn ? "Smart cards can only be used by one commuter per journey (tap-in must match tap-out sequence)." : "एक यात्रा में केवल एक ही व्यक्ति स्मार्ट कार्ड का उपयोग कर सकता है।"}</span>
            </li>
          </ul>
        </div>
      </div>

    </div>
  );
}
