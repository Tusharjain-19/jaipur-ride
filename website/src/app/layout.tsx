import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppDownloadBanner from "@/components/AppDownloadBanner";
import MobileBottomNav from "@/components/MobileBottomNav";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jaipur Metro Timings Today, Route Map & Fare [2026] - जयपुर मेट्रो",
    template: "%s | Jaipur Metro [2026] - जयपुर मेट्रो",
  },
  description: "⚡ 2026 Jaipur Metro Transit Guide: Check first & last train timings today (5:50 AM - 10:50 PM), full Pink Line route map, ticket fare chart (₹6 - ₹22), smart card discounts, and nearest stations to Hawa Mahal & Railway Station. जयपुर मेट्रो रूट, समय सारणी और किराया। 100% offline app!",
  keywords: [
    "Jaipur Metro",
    "Jaipur Metro Route",
    "Jaipur Metro Map",
    "Jaipur Metro Timings",
    "Jaipur Metro Fare",
    "Jaipur Metro Stations",
    "Jaipur Metro Ticket Price",
    "Jaipur Railway Station to Hawa Mahal Metro",
    "Nearest Metro Station to Hawa Mahal",
    "Jaipur Metro App",
    "Jaipur Ride",
    "Jaipur Metro Pink Line",
    "Mansarovar to Badi Chaupar Metro",
    "Sindhi Camp to Jaipur Junction Metro",
    "Jaipur Metro First and Last Train",
    "Jaipur Metro Fare Chart 2026",
    "Jaipur Metro Smart Card Discount",
    "Jaipur Metro Tourist Pass",
    "Jaipur Metro Map HD",
    "Best Metro App Jaipur",
    "जयपुर मेट्रो",
    "जयपुर मेट्रो रूट",
    "जयपुर मेट्रो टाइम टेबल",
    "जयपुर मेट्रो किराया",
    "जयपुर मेट्रो मैप",
    "हवा महल मेट्रो स्टेशन",
    "जयपुर जंक्शन मेट्रो",
    "सिंधी कैंप मेट्रो"
  ],
  metadataBase: new URL("https://jaipurride.vercel.app"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://jaipurride.vercel.app",
    languages: {
      "en-IN": "https://jaipurride.vercel.app",
      "hi-IN": "https://jaipurmetro.xyz",
    },
  },
  other: {
    "google-site-verification": "XZVEE03vf-otD9SoWv7imPWO1N1UxZYtBlnYekxD6fo",
    "geo.position": "26.9124;75.7873",
    "geo.placename": "Jaipur, Rajasthan, India",
    "geo.region": "IN-RJ",
    "ICBM": "26.9124, 75.7873",
    "DC.coverage": "Jaipur, Rajasthan, India",
    "DC.subject": "Jaipur Metro Pink Line Transit Guide & Route Map",
    "target-audience": "Commuters, tourists, students, and daily transit passengers in Jaipur",
  },
  openGraph: {
    title: "Jaipur Metro Timings Today, Route Map & Fare [2026] - जयपुर मेट्रो",
    description: "Check first & last train timings today (5:50 AM - 10:50 PM), full Pink Line route map, ticket fare chart (₹6 - ₹22), and nearest stations to Hawa Mahal & Railway Station.",
    url: "https://jaipurride.vercel.app",
    siteName: "Jaipur Ride - Jaipur Metro Transit Guide",
    images: [
      {
        url: "/splash.png",
        width: 1200,
        height: 630,
        alt: "Jaipur Ride Jaipur Metro Guide",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaipur Metro Timings Today, Route Map & Fare [2026] - जयपुर मेट्रो",
    description: "Find Jaipur Metro stations, route map, ticket price, timings today, and travel guide.",
    images: ["/splash.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Jaipur Ride Metro",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://jaipurride.vercel.app/#website",
        "name": "Jaipur Ride",
        "alternateName": ["Jaipur Metro Guide", "जयपुर मेट्रो गाइड"],
        "url": "https://jaipurride.vercel.app",
        "description": "Comprehensive authority guide for Jaipur Metro Pink Line routes, station timings, ticket fares, map, and tourist attractions."
      },
      {
        "@type": "SoftwareApplication",
        "name": "Jaipur Ride",
        "operatingSystem": "Android, Web, PWA",
        "applicationCategory": "TravelApplication",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "ratingCount": "1700",
          "bestRating": "5",
          "worstRating": "1"
        },
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR"
        },
        "description": "Companion guide app for navigating Jaipur Metro Pink Line with offline routing, station listings, ticket pricing, and tourist guides with 1.7K+ active commuters."
      },
      {
        "@type": "Organization",
        "@id": "https://jaipurride.vercel.app/#organization",
        "name": "Jaipur Ride",
        "url": "https://jaipurride.vercel.app",
        "logo": {
          "@type": "ImageObject",
          "url": "https://jaipurride.vercel.app/logo1.png",
          "width": 512,
          "height": 512
        },
        "email": "tusharjaincontact09@gmail.com",
        "sameAs": [
          "https://jaipurmetro.xyz",
          "https://play.google.com/store/apps/details?id=co.median.android.nmdabkl"
        ]
      },
      {
        "@type": "TransitSystem",
        "name": "Jaipur Metro (Pink Line & Phase 2 Orange Line)",
        "description": "Rapid transit rail network in Jaipur, Rajasthan, spanning the operational 11.97 km East-West Pink Line (Mansarovar J01 to Badi Chaupar J11) with Phase 1C/1D extensions under construction, and the newly launched 41 km North-South Phase 2 Orange Line (Prahladpura to Todi Mod, 36 stations, ₹13,037.66 crore).",
        "areaServed": {
          "@type": "City",
          "name": "Jaipur",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://jaipurride.vercel.app/#faq-aeo",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are Jaipur Metro timings today?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Jaipur Metro operates daily from 05:50 AM (first train from Mansarovar) and 06:20 AM (first train from Badi Chaupar) until 10:50 PM. Train frequency is every 5-7 minutes during peak office hours and 8-10 minutes during non-peak hours."
            }
          },
          {
            "@type": "Question",
            "name": "What is the Jaipur Metro Orange Line (Phase 2) route, stations, and launch news?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Jaipur Metro Orange Line (Phase 2) is a 41 km North-South corridor from Prahladpura (Sitapura) to Todi Mod with 36 stations (34 elevated, 2 underground near Jaipur International Airport) at an estimated cost of ₹13,037.66 crore. Approved by the Union Cabinet on April 8, 2026 with foundation stone laid on July 4, 2026, it connects Sitapura, Airport, Tonk Road, SMS Hospital, Chandpole/Khasa Kothi interchange, Ambabari, Vidhyadhar Nagar, and VKIA, with target completion by September 2031."
            }
          },
          {
            "@type": "Question",
            "name": "जयपुर मेट्रो आज कितने बजे चलेगी? (प्रथम व अंतिम ट्रेन)",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "जयपुर मेट्रो प्रतिदिन सुबह 05:50 बजे (मानसरोवर) व 06:20 बजे (बड़ी चौपड़) से रात 10:50 बजे तक चलती है। पीक समय में ट्रेन हर 5-7 मिनट और सामान्य समय में हर 8-10 मिनट पर उपलब्ध है।"
            }
          },
          {
            "@type": "Question",
            "name": "What is the Jaipur Metro ticket price and smart card discount?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Jaipur Metro fares range between ₹6 (1-2 stations) and ₹22 (terminal to terminal). Using a Metro Smart Card provides a 10% to 20% discount on every journey, with refundable card security deposit."
            }
          },
          {
            "@type": "Question",
            "name": "जयपुर मेट्रो का टिकट किराया कितना है?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "जयपुर मेट्रो का किराया दूरी के अनुसार ₹6 से ₹22 के बीच है। स्मार्ट कार्ड उपयोग करने पर 10% से 20% तक की बचत होती है।"
            }
          },
          {
            "@type": "Question",
            "name": "Which metro station is nearest to Hawa Mahal and City Palace?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Badi Chaupar Metro Station (J11) is the nearest station to Hawa Mahal (300 meters, 4 min walk), City Palace (400 meters, 6 min walk), and Jantar Mantar inside Jaipur's walled city."
            }
          },
          {
            "@type": "Question",
            "name": "हवा महल और सिटी पैलेस के सबसे पास कौन सा मेट्रो स्टेशन है?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "हवा महल, सिटी पैलेस और जंतर मंतर के सबसे करीब बड़ी चौपड़ मेट्रो स्टेशन (J11) है, जो केवल 300 से 400 मीटर (4-6 मिनट पैदल) की दूरी पर स्थित है।"
            }
          },
          {
            "@type": "Question",
            "name": "Which metro station connects to Jaipur Railway Station and Sindhi Camp Bus Stand?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Jaipur Junction Railway Station has direct underground concourse connection with Railway Station Metro Station (J07). Sindhi Camp Central Bus Stand connects directly to Sindhi Camp Metro Station (J08)."
            }
          }
        ]
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased overflow-x-hidden`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <meta name="google-site-verification" content="XZVEE03vf-otD9SoWv7imPWO1N1UxZYtBlnYekxD6fo" />
        <meta name="geo.region" content="IN-RJ" />
        <meta name="geo.placename" content="Jaipur, Rajasthan, India" />
        <meta name="geo.position" content="26.9124;75.7873" />
        <meta name="ICBM" content="26.9124, 75.7873" />
        <meta name="keywords" content="Jaipur Ride, best metro app jaipur, jaipur metro route, jaipur metro map, jaipur metro timings, jaipur metro fare, jaipur metro stations, jaipur metro orange line, jaipur metro phase 2, geo map jaipur metro, route planner" />
        <link rel="alternate" href="https://jaipurmetro.xyz" hrefLang="hi-IN" />
        <link rel="alternate" href="https://jaipurride.vercel.app" hrefLang="en-IN" />
        <Script
          id="google-preferred-sources-lib"
          src="https://www.gstatic.com/s2/preferred-sources/v1/preferred-sources.js"
          strategy="afterInteractive"
          async
        />
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var saved = localStorage.getItem('jaipur-ride-theme');
                if (saved === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-light-bg dark:bg-navy-deep text-foreground font-sans selection:bg-brand-pink/30 selection:text-brand-pink overflow-x-hidden w-full max-w-full">
        {/* Top Scroll Depth Progress Line */}
        <ScrollProgressBar />

        {/* Desktop Ambient Interactive Cursor Follower */}
        <CustomCursor />

        <Providers>
          <Navbar />
          <main className="flex-1 w-full overflow-x-hidden max-w-full pb-16 md:pb-0">{children}</main>
          <Footer />
          <AppDownloadBanner />
          <MobileBottomNav />
        </Providers>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}


