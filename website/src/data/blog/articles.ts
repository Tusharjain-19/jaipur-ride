import { BlogArticle, countArticleWords } from "./types";
import { orangeLineCoreSections, orangeLineFaqs } from "./editorialOrangeLine";
import { news2026Sections, news2026Faqs } from "./editorialNews2026";
import {
  airportTunnelSections,
  pinkExtensionsSections,
  faresAndTimingsSections,
  commuterSafetyEngineeringSections,
} from "./editorialOperationsAndSafety";
import {
  buildOrangeLineAll36StationSections,
  buildAirportTransitSections,
  buildPinkLine11StationsAndNearbySections,
  buildTouristEncyclopediaSections,
  build110RoutePairsSections,
  buildOrangePinkInterchangeSections,
  buildVoiceAndAeoEncyclopediaSections,
  buildTimingsTableSection,
} from "./encyclopediaBuilders";

type RawArticle = Omit<BlogArticle, "wordCount" | "readTimeMinutes">;

const rawArticles: RawArticle[] = [
  {
    slug: "jaipur-metro-orange-line-phase-2-complete-guide-2026",
    title: "Jaipur Metro Orange Line (Phase 2) Complete Guide 2026: Prahladpura to Todi Mod Route, 36 Stations & Blueprint",
    titleHi: "जयपुर मेट्रो ऑरेंज लाइन (फेज 2) संपूर्ण गाइड 2026: प्रहलादपुरा से टोडी मोड़ रूट, 36 स्टेशन और ब्लूप्रिंट",
    description:
      "Definitive 2026 guide to the newly launched 41 km Jaipur Metro Orange Line (Phase 2): Prahladpura to Todi Mod route, all 36 stations, ₹13,037.66 crore budget, Sitapura Depot, Jaipur Airport underground station, and Chandpole interchange.",
    category: "Orange Line Phase 2",
    schemaType: "BlogPosting",
    publishedAt: "2026-07-05T09:00:00+05:30",
    updatedAt: "2026-12-01T10:00:00+05:30",
    author: "Jaipur Ride Transit Research Desk",
    tags: ["Orange Line", "Phase 2", "Prahladpura to Todi Mod", "Sitapura Metro", "Jaipur Airport Metro", "RMRCL"],
    keywords: [
      "Jaipur Metro Orange Line",
      "Jaipur Metro Phase 2 route map",
      "Jaipur Metro Phase 2 36 stations list",
      "Prahladpura to Todi Mod metro",
      "Sitapura metro station Jaipur",
      "Jaipur Airport metro station",
      "Jaipur Metro Orange Line cost 13037 crore"
    ],
    answerFirstTitle: "Quick Summary: Jaipur Metro Orange Line (Phase 2)",
    answerFirstContent:
      "Jaipur Metro Orange Line (Phase 2) is a 41 km North–South corridor spanning 36 stations (34 elevated, 2 underground near Jaipur Airport) from Prahladpura (Sitapura) to Todi Mod (Sikar Road) at a sanctioned cost of ₹13,037.66 crore. Approved by the Union Cabinet on April 8, 2026, its foundation stone was laid on July 4, 2026, with commercial completion targeted by September 2031.",
    highlightStat: "41 km • 36 Stations • ₹13,037.66 Cr",
    sections: [
      ...orangeLineCoreSections,
      buildOrangeLineAll36StationSections()[0],
    ],
    faqs: orangeLineFaqs,
  },
  {
    slug: "jaipur-metro-orange-line-news-2026-timeline-updates",
    title: "Jaipur Metro Orange Line News 2026: Cabinet Approval, July 4 Foundation Stone, TBM Launch & 2031 Timeline",
    titleHi: "जयपुर मेट्रो ऑरेंज लाइन न्यूज़ 2026: कैबिनेट मंजूरी, 4 जुलाई शिलान्यास, TBM खुदाई और 2031 टाइमलाइन",
    description:
      "Latest 2026 news coverage on Jaipur Metro Orange Line (Phase 2) and Pink Line Phase 1C/1D extensions: April 8 Cabinet approval, July 4 foundation stone, Sitapura Depot mobilization, and October 2026 Galta Gate TBM tunneling launch.",
    category: "2026 Metro News",
    schemaType: "NewsArticle",
    publishedAt: "2026-10-20T09:00:00+05:30",
    updatedAt: "2026-12-01T10:30:00+05:30",
    author: "Jaipur Ride Newsroom",
    tags: ["Jaipur Metro News 2026", "Orange Line Foundation Stone", "RMRCL", "Galta Gate TBM", "Sitapura Depot"],
    keywords: [
      "Jaipur Metro Orange Line news today",
      "Jaipur Metro Phase 2 foundation stone July 4 2026",
      "Jaipur Metro Cabinet approval April 2026",
      "Jaipur Metro Phase 1C Galta Gate TBM",
      "Jaipur Metro completion date 2031"
    ],
    answerFirstTitle: "2026 Breaking Transit Update",
    answerFirstContent:
      "2026 delivered dual breakthroughs for Jaipur Metro: the Union Cabinet approved the ₹13,037.66 crore Orange Line on April 8, 2026, PM Narendra Modi laid its foundation stone on July 4, 2026 (prioritizing Sitapura Depot and the 12 km Tonk Road stretch), and in October 2026 TBM tunneling launched at Galta Gate for the Pink Line Phase 1C extension toward Transport Nagar.",
    highlightStat: "Apr 8 Cabinet • Jul 4 Foundation • Oct TBM Launch",
    sections: [
      ...news2026Sections,
      ...pinkExtensionsSections,
    ],
    faqs: news2026Faqs,
  },
  {
    slug: "jaipur-metro-orange-line-all-36-stations-directory-geo-guide",
    title: "Jaipur Metro Orange Line Station-by-Station Directory (All 36 Stations): Prahladpura to Todi Mod GEO Guide",
    titleHi: "जयपुर मेट्रो ऑरेंज लाइन के सभी 36 स्टेशनों की निर्देशिका: प्रहलादपुरा से टोडी मोड़",
    description:
      "Exhaustive GEO and neighborhood directory for every single one of the 36 stations on the Jaipur Metro Orange Line (O01 Prahladpura to O36 Todi Mod), covering Sitapura, JECC, Pratap Nagar, Sanganer, Airport, Durgapura, Gandhinagar, SMS Hospital, Chandpole, Ambabari, Vidhyadhar Nagar, and VKIA.",
    category: "Orange Line Phase 2",
    schemaType: "BlogPosting",
    publishedAt: "2026-08-10T10:00:00+05:30",
    updatedAt: "2026-12-01T11:00:00+05:30",
    author: "Jaipur Ride GEO Mapping Team",
    tags: ["36 Stations Orange Line", "Prahladpura", "Sitapura", "Tonk Road", "Ambabari", "VKIA", "Todi Mod"],
    keywords: [
      "Jaipur Metro Orange Line all 36 stations",
      "Prahladpura to Todi Mod station list",
      "Gopalpura metro station Jaipur",
      "Gandhinagar Jaipur railway station metro",
      "SMS Hospital metro station",
      "Vidhyadhar Nagar metro station",
      "VKIA metro station Jaipur"
    ],
    answerFirstTitle: "All 36 Orange Line Stations at a Glance",
    answerFirstContent:
      "Running 41 km South-to-North, the 36 Orange Line stations are: Prahladpura, Manpura, Bilwa Kalan, Beelwa, Goner Mod, Sitapura, JECC, Kumbha Marg, Haldighati Gate, Pinjrapol Gaushala, Sanganer PS, Jaipur International Airport, B-2 Bypass Circle, Durgapura, Gopalpura, Gandhinagar Jaipur Railway Station, Nehru Place, Rambagh Circle, Narayan Singh Circle, SMS Hospital, Ashok Marg, Government Hostel, Khasa Kothi, Chandpole, Collectorate, Pani Pech, Ambabari, Chomu Puliya, Vidhyadhar Nagar Sector-2, Vidhyadhar Nagar, VKIA Road No. 5, 9, 14, Harmada, Harmada Ghati, and Todi Mod.",
    highlightStat: "O01–O36 • 34 Elevated + 2 Underground",
    sections: buildOrangeLineAll36StationSections(),
    faqs: orangeLineFaqs,
  },
  {
    slug: "jaipur-airport-to-city-orange-line-underground-transit-guide",
    title: "Jaipur International Airport Metro Guide (Orange Line Underground O12): Twin-Tunnel & City Transfers",
    titleHi: "जयपुर एयरपोर्ट मेट्रो गाइड (ऑरेंज लाइन भूमिगत O12): ट्विन-टनल और सिटी कनेक्टिविटी",
    description:
      "Complete guide to Jaipur International Airport's upcoming underground metro station (O12) on the Orange Line: twin-tunnel engineering, travel times to Sitapura, Railway Station, and Hawa Mahal, plus 2026 interim transit options.",
    category: "Orange Line Phase 2",
    schemaType: "BlogPosting",
    publishedAt: "2026-08-18T11:00:00+05:30",
    updatedAt: "2026-12-01T11:15:00+05:30",
    author: "Jaipur Ride Transit Research Desk",
    tags: ["Jaipur Airport Metro", "Underground Station O12", "Sanganer Tunnel", "Air-to-Rail"],
    keywords: [
      "Jaipur Airport metro station",
      "Jaipur Airport to Railway Station metro",
      "Jaipur Airport to Hawa Mahal metro",
      "Jaipur Airport nearest metro station 2026",
      "Mansarovar to Jaipur Airport distance"
    ],
    answerFirstTitle: "Jaipur Airport Metro Connectivity Status (2026 & Phase 2)",
    answerFirstContent:
      "Under Phase 2 (Orange Line), Jaipur International Airport (O12) gets a direct underground metro station built with twin-tunnel boring technology, linking flyers to Sitapura/JECC in ~10 min, Gandhinagar Rail Station in ~9 min, and Hawa Mahal (via Chandpole) in ~32 min. In 2026 while under construction, Mansarovar (J01, 9.8 km) is the nearest active Pink Line station.",
    highlightStat: "Underground Station O12 • Twin-Tunnel TBM",
    sections: [
      ...airportTunnelSections,
      ...buildAirportTransitSections(),
    ],
    faqs: [
      {
        question: "Which metro station is currently closest to Jaipur Airport in 2026?",
        answer: "In 2026, Mansarovar Metro Station (J01) on the Pink Line is the closest operational metro station to Jaipur International Airport (JAI), situated 9.8 km west (roughly 20 minutes by cab or auto)."
      },
      {
        question: "Will Jaipur Airport have its own underground metro station?",
        answer: "Yes. Station O12 (Jaipur International Airport) on the newly launched Phase 2 Orange Line is one of two underground stations engineered specifically to serve Sanganer and Airport Terminals."
      },
      {
        question: "Can I carry airport luggage inside Jaipur Metro?",
        answer: "Yes, up to 15 kg of personal baggage within 80 cm × 50 cm × 30 cm dimensions is allowed free of charge after standard X-ray security screening."
      }
    ],
  },
  {
    slug: "jaipur-metro-pink-line-phase-1c-1d-extensions-2026-2028",
    title: "Jaipur Metro Pink Line Phase 1C & 1D Extensions (2026–2028): Transport Nagar & Ajmer Road 200 Ft Bypass",
    titleHi: "जयपुर मेट्रो पिंक लाइन फेज 1C और 1D विस्तार (2026–2028): ट्रांसपोर्ट नगर और अजमेर रोड 200 फीट बाईपास",
    description:
      "Detailed progress report on Jaipur Metro Pink Line Phase 1C (Badi Chaupar to Transport Nagar via Ramganj Chaupar) and Phase 1D (Mansarovar to Ajmer Road 200 Feet Bypass), including October 2026 Galta Gate TBM news and March–April 2028 target opening.",
    category: "Pink Line & Extensions",
    schemaType: "NewsArticle",
    publishedAt: "2026-10-25T09:30:00+05:30",
    updatedAt: "2026-12-01T11:30:00+05:30",
    author: "Jaipur Ride Newsroom",
    tags: ["Phase 1C", "Phase 1D", "Ramganj Chaupar", "Transport Nagar", "Ajmer Road 200 Ft Bypass"],
    keywords: [
      "Jaipur Metro Phase 1C Transport Nagar",
      "Jaipur Metro Phase 1D Ajmer Road",
      "Ramganj Chaupar metro station",
      "Galta Gate metro TBM 2026",
      "Jaipur Metro Pink Line extension completion date"
    ],
    answerFirstTitle: "Phase 1C & 1D Status (Late 2026 Update)",
    answerFirstContent:
      "Pink Line Phase 1C (3.41 km, Badi Chaupar to Transport Nagar via Ramganj Chaupar) launched TBM tunneling at Galta Gate in October 2026, while Phase 1D (1.35 km elevated from Mansarovar to Ajmer Road 200 Feet Bypass) is advancing viaducts and track tenders toward a unified March–April 2028 launch.",
    highlightStat: "4.76 km Expansion • 3 New Stations • Target 2028",
    sections: [
      ...pinkExtensionsSections,
      news2026Sections[2],
    ],
    faqs: news2026Faqs,
  },
  {
    slug: "jaipur-metro-pink-line-all-11-stations-deep-dive-geo",
    title: "Pink Line Encyclopedia: All 11 Operational Stations (J01–J11) GPS Coordinates, Exits & 3km Locality Matrix",
    titleHi: "पिंक लाइन के सभी 11 सक्रिय मेट्रो स्टेशन (J01–J11): जीपीएस निर्देशांक और 3 किमी स्थानीय गाइड",
    description:
      "Authoritative station-by-station GEO encyclopedia covering all 11 operational Pink Line stations from Mansarovar (J01) to Badi Chaupar (J11), exact lat-long coordinates, facilities, timings, and 54 mapped nearby hospitals, malls, markets, and landmarks within 3 km.",
    category: "Stations & GEO",
    schemaType: "BlogPosting",
    publishedAt: "2026-06-15T08:00:00+05:30",
    updatedAt: "2026-12-01T11:45:00+05:30",
    author: "Jaipur Ride GEO Mapping Team",
    tags: ["Pink Line Stations", "J01 to J11", "GPS Coordinates", "Mansarovar", "Badi Chaupar", "Nearby Places"],
    keywords: [
      "Jaipur Metro station list with code",
      "Mansarovar metro station GPS coordinates",
      "Badi Chaupar metro station coordinates",
      "Jaipur metro stations facilities parking",
      "Hospitals near Jaipur Metro stations"
    ],
    answerFirstTitle: "All 11 Operational Pink Line Stations (J01–J11)",
    answerFirstContent:
      "Jaipur Metro Pink Line connects 11 stations across 11.97 km: Mansarovar (J01), New Aatish Market (J02), Vivek Vihar (J03), Shyam Nagar (J04), Ram Nagar (J05), Civil Lines (J06), Railway Station (J07), Sindhi Camp (J08), Chandpole (J09), Chhoti Chaupar (J10), and Badi Chaupar (J11).",
    highlightStat: "11 Stations • 54 Mapped 3km Localities",
    sections: buildPinkLine11StationsAndNearbySections(),
    faqs: [
      {
        question: "Which Jaipur Metro Pink Line stations are underground vs elevated?",
        answer: "Eight stations from Mansarovar (J01) to Sindhi Camp (J08) are elevated, while three heritage Walled City stations—Chandpole (J09), Chhoti Chaupar (J10), and Badi Chaupar (J11)—are underground."
      },
      {
        question: "Which Pink Line stations offer parking and Smart Card recharge?",
        answer: "Mansarovar (J01) and Railway Station (J07) offer dedicated parking facilities, while Mansarovar (J01), Civil Lines (J06), Railway Station (J07), Sindhi Camp (J08), and Badi Chaupar (J11) feature Smart Card recharge counters."
      }
    ],
  },
  {
    slug: "jaipur-metro-tourist-places-heritage-walking-itineraries",
    title: "Jaipur Metro Tourist Places & Heritage Itineraries 2026: Complete Transit Guide to 60+ Monuments & Bazaars",
    titleHi: "जयपुर मेट्रो से घूमने की जगह (2026): 60+ ऐतिहासिक महल, किले, मंदिर और बाजारों की संपूर्ण गाइड",
    description:
      "Bilingual sightseeing encyclopedia mapping Hawa Mahal, City Palace, Jantar Mantar, Amer Fort, Jal Mahal, Nahargarh Fort, Albert Hall, Birla Mandir, Patrika Gate, ISKCON Temple, and 50+ markets & parks to their nearest Jaipur Metro stations.",
    category: "Tourism & Heritage",
    schemaType: "BlogPosting",
    publishedAt: "2026-07-12T08:00:00+05:30",
    updatedAt: "2026-12-01T12:00:00+05:30",
    author: "Jaipur Ride Tourism Desk",
    tags: ["Jaipur Sightseeing", "Hawa Mahal Metro", "City Palace", "Amer Fort", "Bapu Bazaar", "Itineraries"],
    keywords: [
      "Jaipur me metro se ghumne ki jagah",
      "Hawa Mahal nearest metro station",
      "City Palace Jantar Mantar metro",
      "Amer Fort Jal Mahal from Badi Chaupar",
      "1 day Jaipur itinerary by metro"
    ],
    answerFirstTitle: "Best Metro Stations for Pink City Sightseeing",
    answerFirstContent:
      "Exit at Badi Chaupar (J11) for Hawa Mahal (300m walk), City Palace (500m), Jantar Mantar (600m), Johari Bazaar, and Jal Mahal/Amer Fort feeders; use Chhoti Chaupar (J10) for Bapu & Tripolia Bazaars and Albert Hall; and Chandpole (J09) for Govind Dev Ji Temple and Nahargarh Fort.",
    highlightStat: "60+ Landmarks • 1/2/3-Day Metro Plans",
    sections: buildTouristEncyclopediaSections(),
    faqs: [
      {
        question: "How far is Hawa Mahal from Badi Chaupar Metro Station?",
        answer: "Hawa Mahal is roughly 300 to 400 meters from Badi Chaupar Metro Station (J11)—just a 4-minute walk through Sireh Deori / Badi Chaupar Bazaar."
      },
      {
        question: "Can I visit Amer Fort and Jal Mahal by Jaipur Metro?",
        answer: "Take the metro to Badi Chaupar (J11), then take a low-floor AC city bus or auto northbound along Amer Road—3.8 km to Jal Mahal and 7.2 km to Amer Fort."
      }
    ],
  },
  {
    slug: "jaipur-metro-pink-line-complete-route-fare-matrix-110-pairs",
    title: "Jaipur Metro Complete Route & Fare Matrix: All 110 Station-to-Station Pairs (Stops, Distance, Time & Token vs Card)",
    titleHi: "जयपुर मेट्रो संपूर्ण रूट एवं किराया मैट्रिक्स: सभी 110 स्टेशन जोड़ों की दूरी, समय और टिकट दरें",
    description:
      "Exhaustive 110-route reference covering every possible origin-to-destination combination across Jaipur Metro Pink Line (J01–J11), including exact stop counts, kilometer distances, ride duration, platform directions, and cash vs Smart Card fares.",
    category: "Fares & Timings",
    schemaType: "BlogPosting",
    publishedAt: "2026-06-28T08:00:00+05:30",
    updatedAt: "2026-12-01T12:15:00+05:30",
    author: "Jaipur Ride Operations Desk",
    tags: ["Route Matrix", "Fare Chart", "110 Routes", "Platform Guide", "Smart Card Savings"],
    keywords: [
      "Jaipur Metro route fare chart",
      "Mansarovar to Badi Chaupar fare and time",
      "Railway station to Sindhi camp metro fare",
      "Jaipur metro platform direction guide"
    ],
    answerFirstTitle: "How to Read the 110-Pair Route & Fare Matrix",
    answerFirstContent:
      "Every journey across the 11 Pink Line stations follows two directions: Eastbound toward Badi Chaupar (J11) and Westbound toward Mansarovar (J01). Full terminal-to-terminal rides cover 10 stops (~11.1 km) in ~24–26 minutes, with Smart Cards saving 10% on every trip.",
    highlightStat: "110 Verified O-D Pairs • Exact Distance & Time",
    sections: build110RoutePairsSections(),
    faqs: [
      {
        question: "How long does the full Mansarovar to Badi Chaupar metro journey take?",
        answer: "The complete 10-stop journey from Mansarovar (J01) to Badi Chaupar (J11) takes approximately 24 to 26 minutes."
      },
      {
        question: "Which platform do I take at Jaipur Railway Station (J07) to reach Hawa Mahal?",
        answer: "Board the Eastbound train heading toward Badi Chaupar (J11) for 4 stops (approx. 9–10 minutes), passing Sindhi Camp, Chandpole, and Chhoti Chaupar."
      }
    ],
  },
  {
    slug: "jaipur-metro-orange-pink-interchange-corridor-routes",
    title: "Orange Line + Pink Line Interchange Guide: Cross-City Routes via Chandpole & Khasa Kothi Hubs",
    titleHi: "ऑरेंज लाइन + पिंक लाइन इंटरचेंज गाइड: चांदपोल और खासा कोठी से पूरे जयपुर की कनेक्टिविटी",
    description:
      "How the 36-station North–South Orange Line integrates with the East–West Pink Line at Chandpole and Khasa Kothi: projected cross-city transit times from Sitapura, Airport, Durgapura, Gandhinagar, Ambabari, Vidhyadhar Nagar, and VKIA to Badi Chaupar, Sindhi Camp, and Mansarovar.",
    category: "Orange Line Phase 2",
    schemaType: "BlogPosting",
    publishedAt: "2026-09-02T09:00:00+05:30",
    updatedAt: "2026-12-01T12:30:00+05:30",
    author: "Jaipur Ride Transit Research Desk",
    tags: ["Orange-Pink Interchange", "Chandpole Interchange", "Khasa Kothi", "Cross-City Metro"],
    keywords: [
      "Jaipur Metro Orange Line Pink Line interchange",
      "Chandpole metro interchange Orange Line",
      "Khasa Kothi metro interchange",
      "Sitapura to Badi Chaupar metro route",
      "VKIA to Jaipur Railway Station metro"
    ],
    answerFirstTitle: "Unified Pink + Orange Line Network Transfers",
    answerFirstContent:
      "Once Phase 2 (Orange Line) links into Chandpole (J09/O24) and the Khasa Kothi / Station Road hub (O23), commuters from Sitapura, Airport, Gandhinagar, Vidhyadhar Nagar, and VKIA can transfer once to reach any Pink Line destination—cutting cross-city travel times by 45% to 65% versus peak road traffic.",
    highlightStat: "2-Line Grid • 47+ Combined Stations",
    sections: buildOrangePinkInterchangeSections(),
    faqs: orangeLineFaqs.slice(0, 4),
  },
  {
    slug: "jaipur-metro-fare-chart-smart-card-tourist-pass-guide-2026",
    title: "Jaipur Metro Fare Chart, Smart Card Discounts & 1-Day / 3-Day Tourist Passes (2026 Complete Guide)",
    titleHi: "जयपुर मेट्रो किराया सूची, स्मार्ट कार्ड छूट और 1-दिन / 3-दिन टूरिस्ट पास गाइड (2026)",
    description:
      "Everything about Jaipur Metro ticket pricing in 2026: zone-based token fares, Smart Card security deposit & 10–20% discount math, 1-Day (₹100) and 3-Day (₹200) Tourist Cards, TVMs, and overstay/penalty rules.",
    category: "Fares & Timings",
    schemaType: "BlogPosting",
    publishedAt: "2026-06-10T08:00:00+05:30",
    updatedAt: "2026-12-01T12:45:00+05:30",
    author: "Jaipur Ride Operations Desk",
    tags: ["Fare Chart", "Smart Card", "Tourist Pass", "Tokens", "AFC Gates"],
    keywords: [
      "Jaipur Metro ticket price 2026",
      "Jaipur Metro smart card price and discount",
      "Jaipur Metro 1 day tourist pass",
      "Jaipur Metro fine without ticket"
    ],
    answerFirstTitle: "Jaipur Metro Ticket & Pass Pricing Summary",
    answerFirstContent:
      "Token fares depend on stations traveled (₹6–₹10 for 1–2 stations up to ₹18–₹30 for full-line trips). Smart Cards cost ₹100 (₹50 refundable deposit + ₹50 balance) and give 10%–20% savings per ride, while unlimited 1-Day (₹100) and 3-Day (₹200) Tourist Passes suit heavy sightseeing.",
    highlightStat: "10%–20% Smart Card Discount • ₹100 Day Pass",
    sections: [
      faresAndTimingsSections[0],
      build110RoutePairsSections()[0],
      build110RoutePairsSections()[6],
    ],
    faqs: [
      {
        question: "How much is the refundable security deposit on a Jaipur Metro Smart Card?",
        answer: "A standard Smart Card requires a ₹50 refundable security deposit plus initial travel recharge (typically ₹100 total upfront for ₹50 balance)."
      },
      {
        question: "Where can I recharge my Jaipur Metro Smart Card?",
        answer: "You can top up Smart Cards at Customer Care / Ticket Counters inside any metro station using cash or UPI, as well as Ticket Vending Machines (TVMs)."
      }
    ],
  },
  {
    slug: "jaipur-metro-timings-headway-first-last-train-timetable",
    title: "Jaipur Metro Timings & Operational Timetable 2026: First Train, Last Train & Peak Rush Headways",
    titleHi: "जयपुर मेट्रो समय सारणी 2026: पहली और आखिरी ट्रेन का समय, पीक आवर्स और छुट्टियों का शेड्यूल",
    description:
      "Station-by-station first and last train timings across Jaipur Metro Pink Line, morning & evening peak rush hour frequencies, Sunday/holiday schedules, and festival crowd management plans.",
    category: "Fares & Timings",
    schemaType: "BlogPosting",
    publishedAt: "2026-06-12T08:00:00+05:30",
    updatedAt: "2026-12-01T13:00:00+05:30",
    author: "Jaipur Ride Operations Desk",
    tags: ["Timings", "First Train", "Last Train", "Peak Hours", "Sunday Metro"],
    keywords: [
      "Jaipur Metro timings today",
      "Jaipur Metro first train time Mansarovar",
      "Jaipur Metro last train Badi Chaupar",
      "Jaipur Metro Sunday timing"
    ],
    answerFirstTitle: "Daily Jaipur Metro Operating Hours",
    answerFirstContent:
      "Jaipur Metro runs 365 days a year starting at 05:50 AM from Mansarovar (06:20 AM from Badi Chaupar) and continuing late evening until 09:20 PM–10:50 PM depending on terminal shift, with 6–10 minute peak frequencies and 10–15 minute off-peak intervals.",
    highlightStat: "05:50 AM – 10:50 PM • 365 Days Operational",
    sections: [
      faresAndTimingsSections[1],
      buildTimingsTableSection(),
    ],
    faqs: [
      {
        question: "Does Jaipur Metro run on Sundays and public holidays?",
        answer: "Yes, Jaipur Metro operates 365 days a year including Sundays, Holi, Diwali, Teej, and national holidays."
      },
      {
        question: "What is the train frequency during office rush hours?",
        answer: "Trains run every 6 to 10 minutes during morning (08:00 AM–11:00 AM) and evening (05:00 PM–08:30 PM) peak commuter shifts."
      }
    ],
  },
  {
    slug: "jaipur-railway-station-sindhi-camp-bus-stand-intermodal-guide",
    title: "Jaipur Railway Station (J07), Sindhi Camp ISBT (J08) & Gandhinagar / Durgapura Rail-Metro Transfer Guide",
    titleHi: "जयपुर जंक्शन (J07), सिंधी कैंप बस स्टैंड (J08) और गांधीनगर / दुर्गापुरा इंटरमोडल ट्रांसफर गाइड",
    description:
      "Complete intermodal transfer playbook for rail and bus travelers arriving at Jaipur Junction (J07), Sindhi Camp Interstate Bus Terminal (J08), and future Orange Line hubs at Gandhinagar Jaipur (O16), Durgapura (O14), Narayan Singh Circle (O19), and Transport Nagar (1C).",
    category: "Stations & GEO",
    schemaType: "BlogPosting",
    publishedAt: "2026-07-20T09:00:00+05:30",
    updatedAt: "2026-12-01T13:15:00+05:30",
    author: "Jaipur Ride Operations Desk",
    tags: ["Jaipur Junction", "Sindhi Camp ISBT", "Gandhinagar Jaipur", "Durgapura", "Intermodal"],
    keywords: [
      "Jaipur Railway Station to Metro Station",
      "Sindhi Camp bus stand nearest metro",
      "Gandhinagar Jaipur railway station metro",
      "Durgapura railway station metro Orange Line"
    ],
    answerFirstTitle: "Direct Rail & Bus Terminal Connections",
    answerFirstContent:
      "Jaipur Junction connects directly via skywalk to Railway Station Metro (J07), while Sindhi Camp ISBT connects directly to Sindhi Camp Metro (J08). Under Phase 2 Orange Line, Gandhinagar Jaipur (O16), Durgapura (O14), and Narayan Singh Circle Bus Stand (O19) will also gain direct metro stations.",
    highlightStat: "2 Active Hubs + 4 Upcoming Rail/Bus Interchanges",
    sections: [
      commuterSafetyEngineeringSections[0],
      build110RoutePairsSections()[6],
      build110RoutePairsSections()[7],
    ],
    faqs: [
      {
        question: "How do I walk from Jaipur Junction Railway Station to the Metro?",
        answer: "Exit toward Platform 1 / main concourse and follow signage onto the elevated skywalk connecting directly into Railway Station Metro (J07)."
      },
      {
        question: "Which metro line will connect Gandhinagar Jaipur Railway Station?",
        answer: "The newly launched Phase 2 Orange Line includes a dedicated elevated station (O16) at Gandhinagar Jaipur Railway Station."
      }
    ],
  },
  {
    slug: "jaipur-metro-students-hospitals-it-hubs-commuter-guide",
    title: "Students, Hospitals & Industrial Commuter Guide: Sitapura, JECC, VKIA, Gopalpura, MNIT & SMS Hospital",
    titleHi: "छात्र, अस्पताल और औद्योगिक यात्री गाइड: सीतापुरा, जेईसीसी, वीकेआईए, गोपालपुरा और एसएमएस अस्पताल",
    description:
      "Targeted corridor guide for Jaipur students, healthcare patients, and industrial/IT professionals traveling to Sitapura RIICO/SEZ, JECC, VKIA, Gopalpura coaching hub, Rajasthan University, MNIT, RUHS, and Sawai Man Singh (SMS) Hospital via Pink and Orange Lines.",
    category: "Orange Line Phase 2",
    schemaType: "BlogPosting",
    publishedAt: "2026-09-14T10:00:00+05:30",
    updatedAt: "2026-12-01T13:30:00+05:30",
    author: "Jaipur Ride Transit Research Desk",
    tags: ["Sitapura SEZ", "VKIA", "Gopalpura Coaching", "SMS Hospital", "Students", "Healthcare"],
    keywords: [
      "Sitapura industrial area metro station",
      "Gopalpura bypass coaching metro Jaipur",
      "SMS Hospital nearest metro station",
      "MNIT Jaipur nearest metro",
      "VKIA Jaipur metro Orange Line"
    ],
    answerFirstTitle: "Education, Medical & Industrial Transit Coverage",
    answerFirstContent:
      "The Orange Line connects Jaipur's top economic and civic engines—Sitapura SEZ (O06), JECC (O07), Gopalpura coaching hub (O15), Gandhinagar / Rajasthan University (O16), SMS Hospital (O20), and three VKIA stations (O31–O33)—complementing Pink Line access to Civil Lines, Ram Nagar (MNIT approach), and Mansarovar.",
    highlightStat: "2 Industrial Estates • 200K+ Students Served",
    sections: [
      orangeLineCoreSections[3],
      buildOrangeLineAll36StationSections()[1],
      buildOrangeLineAll36StationSections()[3],
      buildOrangeLineAll36StationSections()[5],
    ],
    faqs: orangeLineFaqs.slice(0, 4),
  },
  {
    slug: "jaipur-metro-hinglish-hindi-voice-search-aeo-encyclopedia",
    title: "Jaipur Metro Hinglish & Hindi Voice Search Encyclopedia (300+ Direct Commuter Q&As) — जयपुर मेट्रो प्रश्नोत्तरी",
    titleHi: "जयपुर मेट्रो हिंग्लिश और हिंदी वॉइस सर्च प्रश्नोत्तरी (300+ यात्रियों के सवाल और सटीक जवाब)",
    description:
      "Comprehensive AEO & GEO Answer Engine directory covering 300+ real Hinglish, Hindi, and English voice search queries about Jaipur Metro Pink Line, Orange Line Phase 2, ticket prices, timings, airport connectivity, and sightseeing itineraries.",
    category: "AEO & Voice Guide",
    schemaType: "BlogPosting",
    publishedAt: "2026-08-25T08:00:00+05:30",
    updatedAt: "2026-12-01T13:45:00+05:30",
    author: "Jaipur Ride AEO Knowledge Desk",
    tags: ["Hinglish Queries", "Hindi Metro Guide", "Voice Search AEO", "GEO Answers", "FAQs"],
    keywords: [
      "Jaipur metro kitne baje chalti hai",
      "Jaipur me metro se ghumne ki jagah",
      "Jaipur junction se hawa mahal kaise jaye",
      "Jaipur orange line kab chalu hogi",
      "Jaipur metro card kaise banwaye"
    ],
    answerFirstTitle: "Instant Voice-Search Answers for Jaipur Commuters",
    answerFirstContent:
      "Whether searching in English, Hindi, or Hinglish—from 'Jaipur Junction se Hawa Mahal kitni dur hai' (4 stops to Badi Chaupar J11 + 300m walk) to 'Orange Line kab banegi' (approved April 2026, foundation laid July 4, 2026, target September 2031)—this encyclopedia delivers direct, verified answers.",
    highlightStat: "300+ Voice, Hinglish & GEO Q&As",
    sections: buildVoiceAndAeoEncyclopediaSections(),
    faqs: [
      {
        question: "Jaipur metro ki pehli aur aakhiri train kitne baje milti hai?",
        answer: "Pehli metro subah 05:50 AM (Mansarovar) aur 06:20 AM (Badi Chaupar) par chalti hai aur aakhiri metro raat 09:20 PM se 10:50 PM ke beech chalti hai."
      },
      {
        question: "Jaipur metro ka sabse sasta aur sabse mehnga ticket kitne ka hai?",
        answer: "Sabse sasta token ₹6–₹10 (1–2 station) aur sabse mehnga full-line ticket ₹18–₹30 hai. Smart Card par 10%–20% discount milta hai."
      }
    ],
  },
  {
    slug: "jaipur-metro-safety-accessibility-engineering-report",
    title: "Jaipur Metro Safety, Divyangjan Accessibility, Standard Gauge Engineering & Solar Sustainability Report",
    titleHi: "जयपुर मेट्रो सुरक्षा, दिव्यांग सुविधाएं, मानक गेज इंजीनियरिंग और हरित ऊर्जा रिपोर्ट",
    description:
      "In-depth technical and passenger welfare guide covering JMRC/RMRCL CCTV & women's coach safety, wheelchair elevators & tactile paths, 15 kg luggage policy, 1435 mm standard gauge, BEML coaches, Walled City heritage arch tunneling, and solar power.",
    category: "Pink Line & Extensions",
    schemaType: "BlogPosting",
    publishedAt: "2026-09-28T09:00:00+05:30",
    updatedAt: "2026-12-01T14:00:00+05:30",
    author: "Jaipur Ride Engineering Desk",
    tags: ["Safety", "Accessibility", "Standard Gauge", "BEML", "Heritage Tunneling", "Solar"],
    keywords: [
      "Jaipur Metro safety women coach",
      "Jaipur Metro wheelchair lift accessibility",
      "Jaipur Metro track gauge BEML",
      "Jaipur Metro luggage limit 15 kg"
    ],
    answerFirstTitle: "Safety, Accessibility & Technical Highlights",
    answerFirstContent:
      "Jaipur Metro operates on 1435 mm standard-gauge tracks powered by 25 kV AC traction and BEML stainless-steel coaches with regenerative braking, rooftop solar arrays, 100% step-free elevator/tactile accessibility, CCTV surveillance, women's reserved seating, and a 15 kg luggage allowance.",
    highlightStat: "1435mm Gauge • 25kV AC • 100% Step-Free",
    sections: [
      commuterSafetyEngineeringSections[1],
      commuterSafetyEngineeringSections[2],
      orangeLineCoreSections[2],
    ],
    faqs: [
      {
        question: "Is Jaipur Metro wheelchair accessible at all stations?",
        answer: "Yes. Every operational Pink Line station and planned Phase 1C/1D/Orange Line station includes elevators, wide AFC turnstiles, tactile floor paths, and designated wheelchair areas inside train coaches."
      },
      {
        question: "Is there a dedicated women's seating zone or coach in Jaipur Metro?",
        answer: "Yes. Jaipur Metro designates reserved seating and women's priority coach zones along with 24/7 CCTV monitoring and security personnel."
      }
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = rawArticles.map((art) => {
  const { wordCount, readTimeMinutes } = countArticleWords(art);
  return {
    ...art,
    wordCount,
    readTimeMinutes,
  };
});

export const TOTAL_BLOG_WORDS = BLOG_ARTICLES.reduce((acc, a) => acc + a.wordCount, 0);

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
