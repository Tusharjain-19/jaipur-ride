import stationsData from "@/data/stations.json";
import orangeLineData from "@/data/orange-line.json";
import tourismData from "@/data/tourism.json";
import nearbyPlacesData from "@/data/jaipur_ride_nearby_places_3km.json";
import routesData from "@/data/routes.json";
import faresData from "@/data/fares.json";
import faqData from "@/data/faq.json";
import seoDb from "@/data/seo-knowledge-base.json";
import { BlogSection } from "./types";

interface PinkStation {
  id: string;
  name: string;
  nameHi: string;
  code: string;
  type: string;
  platforms: number;
  opened: string;
  facilities: string[];
  connectivity: string[];
  timings: { firstTrain: string; lastTrain: string };
  location: { lat: number; lon: number; mapsLink: string };
}

interface OrangeStation {
  id: string;
  seq: number;
  name: string;
  nameHi: string;
  type: string;
  zone: string;
  lat: number;
  lon: number;
  landmarks: string;
  summary: string;
}

const pinkStations = stationsData as PinkStation[];
const orangeStations = orangeLineData.stations as OrangeStation[];

function computePinkFare(stopsCount: number): { cashFare: number; cardFare: number } {
  const rule =
    faresData.rules.find((r) => stopsCount >= r.minStations && stopsCount <= r.maxStations) ||
    faresData.rules[faresData.rules.length - 1];
  const cashFare = rule.cashFare;
  const cardFare = Math.round(cashFare * (1 - faresData.discounts.smartCard) * 100) / 100;
  return { cashFare, cardFare };
}

function computePinkDistanceAndTime(fromIdx: number, toIdx: number): { distanceKm: number; durationMin: number } {
  const start = Math.min(fromIdx, toIdx);
  const end = Math.max(fromIdx, toIdx);
  let totalDist = 0;
  let totalSec = 0;
  const connections = routesData.connections as Record<string, { timeToNext: number; distanceToNext: number }>;
  for (let i = start; i < end; i++) {
    const key = `${pinkStations[i].code}-${pinkStations[i + 1].code}`;
    const conn = connections[key];
    if (conn) {
      totalDist += conn.distanceToNext;
      totalSec += conn.timeToNext + 25;
    }
  }
  return {
    distanceKm: Math.round(totalDist * 10) / 10,
    durationMin: Math.max(2, Math.round(totalSec / 60)),
  };
}

export function buildOrangeLineAll36StationSections(): BlogSection[] {
  const sections: BlogSection[] = [];
  const zones = Array.from(new Set(orangeStations.map((s) => s.zone)));

  sections.push({
    id: "orange-line-master-table",
    heading: "Complete 36-Station Sequence & GEO Coordinate Table (South to North: Prahladpura to Todi Mod)",
    headingHi: "ऑरेंज लाइन के सभी 36 स्टेशनों की सूची और जीपीएस निर्देशांक",
    paragraphs: [
      "The Jaipur Metro Orange Line (Phase 2) spans roughly 41 kilometers along Jaipur's central North–South axis, linking Prahladpura in the south (near Sitapura Industrial Area and the Southern Ring Road) to Todi Mod in the north (along Sikar Road NH-52 beyond VKIA and Harmada). Below is the complete sequential station registry covering all 36 planned stations—34 elevated and 2 underground—along with zone classifications, approximate geographic coordinates, and primary neighborhood landmarks."
    ],
    table: {
      headers: ["Seq", "Code", "Station Name (EN / HI)", "Type", "Zone", "Lat / Lon", "Key Landmarks"],
      rows: orangeStations.map((st) => [
        String(st.seq),
        st.id,
        `${st.name} (${st.nameHi})`,
        st.type,
        st.zone,
        `${st.lat.toFixed(4)}, ${st.lon.toFixed(4)}`,
        st.landmarks,
      ]),
    },
  });

  // Group stations into detailed corridor chapters (6 stations per chapter = 6 deep sections)
  for (let i = 0; i < orangeStations.length; i += 6) {
    const chunk = orangeStations.slice(i, i + 6);
    const startSt = chunk[0];
    const endSt = chunk[chunk.length - 1];
    const paragraphs: string[] = [];
    const bullets: string[] = [];

    for (const st of chunk) {
      const approxMinsFromSouth = Math.round((st.seq - 1) * 1.85);
      const approxMinsFromNorth = Math.round((36 - st.seq) * 1.85);
      const toChandpoleStops = Math.abs(24 - st.seq);
      const isUnderground = st.type.toLowerCase().includes("underground");
      const isInterchange = st.type.toLowerCase().includes("interchange");

      paragraphs.push(
        `${st.seq}. ${st.name} (${st.nameHi}) — Station Code ${st.id} [${st.type} | Zone: ${st.zone}]: Located near geographic coordinates ${st.lat.toFixed(4)}° N, ${st.lon.toFixed(4)}° E, ${st.name} serves ${st.landmarks}. ${st.summary} Commuters boarding at ${st.name} will sit approximately ${approxMinsFromSouth} minutes north of Prahladpura (O01) and ${approxMinsFromNorth} minutes south of Todi Mod (O36), with ${toChandpoleStops} intermediate stops to the central Chandpole Pink Line interchange (${st.seq <= 24 ? "northbound direction" : "southbound direction"}). ${
          isUnderground
            ? "As part of the specialized underground tunnel segment near Jaipur International Airport and Sanganer, this station is engineered with full climate-controlled concourses, high-speed escalators, and step-free elevators built beneath existing road rights-of-way."
            : "Constructed on a modern elevated viaduct along the central road median, the station minimizes surface traffic footprints while offering dedicated pick-up/drop-off bays for city buses, e-rickshaws, and two-wheeler parking."
        } ${
          isInterchange
            ? "Crucially, this node functions as a multi-line interchange gateway linking the North–South Orange Line directly to the East–West Pink Line toward Badi Chaupar, Hawa Mahal, Sindhi Camp, Jaipur Junction, and Mansarovar."
            : "Last-mile integration connects surrounding residential sectors, commercial markets, and institutional campuses directly to Jaipur's unified metro grid."
        }`
      );

      bullets.push(
        `${st.id} ${st.name} (${st.nameHi}): ${st.zone} — ${st.landmarks} [Approx. ${approxMinsFromSouth} min from Prahladpura / ${toChandpoleStops} stops to Chandpole Interchange]`
      );
    }

    sections.push({
      id: `orange-corridor-${startSt.id.toLowerCase()}-${endSt.id.toLowerCase()}`,
      heading: `Stations ${startSt.seq}–${endSt.seq}: ${startSt.name} to ${endSt.name} Detailed Catchment & Transit Analysis`,
      headingHi: `स्टेशन ${startSt.seq}–${endSt.seq}: ${startSt.nameHi} से ${endSt.nameHi} विस्तृत विश्लेषण`,
      paragraphs,
      bullets,
    });
  }

  // Extra zone synthesis section
  sections.push({
    id: "orange-zone-connectivity-matrix",
    heading: "Corridor Zone-Wise Commuter Impact Across All 36 Orange Line Stations",
    paragraphs: [
      `Across its ${zones.length} distinct urban planning zones (${zones.slice(0, 8).join(", ")}, and northern VKIA/Harmada), the Orange Line connects residential neighborhoods, educational institutions, hospitals, government secretariats, and industrial clusters that previously lacked any high-capacity rail link.`,
      "By placing stations roughly every 1.1 kilometers on average along Tonk Road, Station Road, and Sikar Road, RMRCL ensures walkable 10-to-15 minute catchment circles for over 1.2 million Jaipur residents, while feeder e-rickshaws and JCTSL electric buses expand the practical service radius by 3 to 5 kilometers on either side of the corridor."
    ],
  });

  return sections;
}

export function buildAirportTransitSections(): BlogSection[] {
  const keyDestinations = [
    { name: "Sitapura Industrial Area & JECC", line: "Orange Line (South)", stops: "5–6 stops", estTime: "10–12 min", current2026: "Cab / JCTSL Bus via Tonk Road (~20 min)" },
    { name: "Patrika Gate / Jawahar Circle", line: "Orange Line (O13 B-2 Bypass)", stops: "1 stop", estTime: "3 min", current2026: "5 min walk / auto from Airport Terminal" },
    { name: "Durgapura & Gopalpura Coaching Hub", line: "Orange Line (O14–O15)", stops: "2–3 stops", estTime: "5–7 min", current2026: "15–20 min auto/cab via Tonk Road" },
    { name: "Gandhinagar Jaipur Railway Station", line: "Orange Line (O16)", stops: "4 stops", estTime: "9 min", current2026: "20–25 min cab via JLN Marg / Tonk Road" },
    { name: "SMS Hospital & Rambagh Circle", line: "Orange Line (O18–O20)", stops: "6–8 stops", estTime: "13–17 min", current2026: "25–35 min cab depending on Tonk Road traffic" },
    { name: "Jaipur Junction & Sindhi Camp ISBT", line: "Orange (O23 Khasa Kothi) + Pink (J07/J08)", stops: "11 stops", estTime: "23 min", current2026: "Mansarovar Metro (9.8 km cab) + 12 min Pink Line" },
    { name: "Hawa Mahal & City Palace (Badi Chaupar)", line: "Orange → Pink Interchange (O24/J09 → J11)", stops: "12 + 2 stops", estTime: "30–34 min", current2026: "Cab to Mansarovar (20 min) + Pink Line to J11 (25 min)" },
    { name: "Vidhyadhar Nagar & VKIA Industrial Belt", line: "Orange Line (O29–O33)", stops: "17–21 stops", estTime: "36–44 min", current2026: "55–75 min cross-city cab via JLN/Sikar Rd" },
  ];

  const paragraphs = keyDestinations.map(
    (d) =>
      `Jaipur International Airport (JAI / O12) to ${d.name}: Once the Orange Line underground Airport station opens, passengers exiting Terminal 2 arrivals will descend into the climate-controlled twin-tunnel concourse and reach ${d.name} via ${d.line} in approximately ${d.estTime} (${d.stops}), eliminating Tonk Road and B-2 Bypass signal delays. In 2026 while Phase 2 is under construction, travelers can use the interim route: ${d.current2026}.`
  );

  return [
    {
      id: "airport-to-jaipur-destinations",
      heading: "Airport-to-City Transit Matrix: Direct Orange Line Routes vs 2026 Interim Connections",
      headingHi: "जयपुर एयरपोर्ट से शहर के प्रमुख स्थानों तक मेट्रो रूट तुलना",
      paragraphs,
      table: {
        headers: ["Destination Hub", "Future Orange / Interchange Route", "Stops", "Future Metro Time", "2026 Interim Transit Option"],
        rows: keyDestinations.map((d) => [d.name, d.line, d.stops, d.estTime, d.current2026]),
      },
    },
    {
      id: "airport-traveler-practical-tips",
      heading: "Practical Baggage, Ticketing & Late-Night Arrival Tips for Flyers at Jaipur Airport",
      paragraphs: [
        "Air travelers carrying standard cabin or check-in suitcases should note Jaipur Metro's baggage policy: personal luggage up to 15 kg (maximum dimensions 80 cm × 50 cm × 30 cm) travels free of charge after passing through station X-ray scanners. Both Pink Line stations today and future Orange Line underground airport concourses feature extra-wide swing gates beside standard turnstiles for passengers with wheeled trolleys and wheelchairs.",
        "For early-morning departures before 05:50 AM or late-night flights landing after 10:50 PM when metro services pause for overnight track inspection, travelers should rely on prepaid airport taxis, verified ride-hailing cabs (Uber/Ola), or RSRTC/JCTSL night shuttle coaches."
      ],
    },
  ];
}

export function buildPinkLine11StationsAndNearbySections(): BlogSection[] {
  const sections: BlogSection[] = [];
  const placesByStation: Record<string, typeof nearbyPlacesData.places> = {};
  for (const p of nearbyPlacesData.places) {
    if (!placesByStation[p.nearestStation]) placesByStation[p.nearestStation] = [];
    placesByStation[p.nearestStation].push(p);
  }

  sections.push({
    id: "pink-line-geo-master-table",
    heading: "Pink Line (J01–J11) Verified GPS Coordinates, Timings & Infrastructure Matrix",
    paragraphs: [
      "Every operational station on the Jaipur Metro Pink Line (Phase 1A & 1B) is documented below with verified latitude/longitude coordinates, first and last train timings, station elevation type, and core accessibility facilities."
    ],
    table: {
      headers: ["Code", "Station (EN / HI)", "Type", "Opened", "First / Last Train", "GPS Coordinates", "Core Facilities"],
      rows: pinkStations.map((st) => [
        st.code,
        `${st.name} (${st.nameHi})`,
        st.type,
        st.opened,
        `${st.timings.firstTrain} – ${st.timings.lastTrain}`,
        `${st.location.lat}, ${st.location.lon}`,
        st.facilities.join(", "),
      ]),
    },
  });

  for (const st of pinkStations) {
    const nearby = placesByStation[st.code] || [];
    const attractions = tourismData.filter((t) => t.stationId === st.code);
    const paragraphs: string[] = [
      `${st.name} Metro Station (${st.nameHi}, Code: ${st.code}) is an ${st.type.toLowerCase()} station on the Jaipur Metro Pink Line opened in ${st.opened}, operating across ${st.platforms} passenger platforms. Positioned at exact GPS coordinates ${st.location.lat}° N, ${st.location.lon}° E, the station serves its first train at ${st.timings.firstTrain} hours and its final daily departure at ${st.timings.lastTrain} hours.`,
      `On-site commuter amenities at ${st.name} include ${st.facilities.join(", ")}. Outside the AFC concourse exits, passengers benefit from immediate multi-modal last-mile links including ${st.connectivity.join(", ")}.`,
    ];

    if (nearby.length > 0) {
      const placeSummaries = nearby
        .map((np) => `${np.name} (${np.category.replace(/_/g, " ")}, ${np.distanceKm} km away at ${np.address})`)
        .join("; ");
      paragraphs.push(
        `Verified 3-Kilometer Locality Directory for ${st.name} (${st.code}): Based on Jaipur Ride's deduplicated 3 km nearest-station radius dataset, ${nearby.length} major civic, healthcare, shopping, and heritage destinations are closest to ${st.name}: ${placeSummaries}.`
      );
    }

    if (attractions.length > 0) {
      const attNames = attractions.slice(0, 8).map((a) => `${a.name} (${a.distance_km} km, ${a.entry_fee})`).join(", ");
      paragraphs.push(
        `Tourism & Heritage Access from ${st.name}: Sightseers disembarking at ${st.code} enjoy direct access to key attractions such as ${attNames}, making ${st.name} an essential node for heritage and bazaar itineraries.`
      );
    }

    const bullets = nearby.map(
      (np) => `${np.name} [${np.category.replace(/_/g, " ")}] — ${np.distanceKm} km from ${st.name} (${st.code}) | Address: ${np.address}`
    );

    sections.push({
      id: `pink-station-${st.code.toLowerCase()}`,
      heading: `${st.code}: ${st.name} (${st.nameHi}) — Complete Station & 3km Locality Guide`,
      headingHi: `${st.code}: ${st.nameHi} मेट्रो स्टेशन एवं आसपास के स्थान`,
      paragraphs,
      bullets: bullets.length > 0 ? bullets : undefined,
    });
  }

  return sections;
}

export function buildTouristEncyclopediaSections(): BlogSection[] {
  const sections: BlogSection[] = [];
  const stationMap = Object.fromEntries(pinkStations.map((s) => [s.id, s]));

  // Highlighted Iconic Heritage Monuments first
  const heritage = tourismData.filter((t) => !t.id.startsWith("p0"));
  const localityPlaces = tourismData.filter((t) => t.id.startsWith("p0"));

  sections.push({
    id: "heritage-monuments-complete-matrix",
    heading: "Jaipur Heritage Monuments & Iconic Attractions by Nearest Metro Station",
    headingHi: "जयपुर के प्रमुख ऐतिहासिक स्थल और निकटतम मेट्रो स्टेशन",
    paragraphs: [
      `Jaipur Ride maps ${tourismData.length} tourist landmarks, forts, palaces, temples, parks, hospitals, and bustling shopping bazaars across the Pink City to their nearest Jaipur Metro stations. Using the metro eliminates Walled City parking headaches and cuts inter-monument travel costs dramatically.`
    ],
    table: {
      headers: ["Attraction (EN / HI)", "Category", "Nearest Metro", "Distance", "Walk / Drive", "Entry Fee", "Best Time"],
      rows: heritage.map((att) => {
        const st = stationMap[att.stationId];
        return [
          `${att.name} (${att.nameHi})`,
          att.type,
          st ? `${st.name} (${st.code})` : att.stationId,
          `${att.distance_km} km`,
          att.walk_time_min ? `${att.walk_time_min} min walk` : `${att.approx_drive_time_min || 15} min auto/cab`,
          att.entry_fee,
          att.best_time,
        ];
      }),
    },
  });

  // Detailed narrative guide for every iconic attraction
  const heritageParagraphs: string[] = [];
  for (const att of heritage) {
    const st = stationMap[att.stationId];
    const stationLabel = st ? `${st.name} (${st.nameHi}, Code ${st.code})` : att.stationId;
    const transitMode = att.walk_time_min
      ? `a pleasant ${att.walk_time_min}-minute walk covering ${att.distance_km} km from the station exit gates`
      : `a ${att.approx_drive_time_min || 15}-minute auto-rickshaw, e-rickshaw, or cab ride covering ${att.approx_drive_distance_km || att.distance_km} km from ${stationLabel}`;
    heritageParagraphs.push(
      `${att.name} (${att.nameHi}) — ${att.type}: ${att.description} Nearest Metro Station: Board the Jaipur Metro Pink Line to ${stationLabel}, then take ${transitMode}. Visitor Essentials: Entry fees are listed as ${att.entry_fee}, and the recommended visiting window is ${att.best_time}. Hindi Overview: ${att.descriptionHi}`
    );
  }

  sections.push({
    id: "iconic-monuments-detailed-guides",
    heading: "Step-by-Step Bilingual Transit Guides for Jaipur's Flagship Forts, Palaces & Museums",
    paragraphs: heritageParagraphs,
  });

  // Group the remaining 50+ mapped local spots by station
  const groupedLocal: Record<string, typeof localityPlaces> = {};
  for (const item of localityPlaces) {
    if (!groupedLocal[item.stationId]) groupedLocal[item.stationId] = [];
    groupedLocal[item.stationId].push(item);
  }

  for (const [stId, items] of Object.entries(groupedLocal)) {
    const st = stationMap[stId];
    const stLabel = st ? `${st.name} (${st.code})` : stId;
    const paragraphs = items.map(
      (item) =>
        `${item.name} (${item.type}): ${item.description} Positioned ${item.distance_km} km from ${stLabel} (${
          item.walk_time_min ? `${item.walk_time_min} min walk` : `${item.approx_drive_time_min || 10} min ride`
        }), it offers ${item.entry_fee} access with ideal visiting hours around ${item.best_time}. ${item.descriptionHi}`
    );

    sections.push({
      id: `local-places-${stId.toLowerCase()}`,
      heading: `Markets, Parks, Hospitals & Civic Landmarks Near ${stLabel}`,
      paragraphs,
    });
  }

  // Curated 1-day, 2-day, 3-day itineraries
  sections.push({
    id: "curated-metro-itineraries",
    heading: "1-Day, 2-Day & 3-Day Jaipur Sightseeing Itineraries Using the Metro",
    headingHi: "जयपुर मेट्रो से 1-दिन, 2-दिन और 3-दिन का यात्रा कार्यक्रम",
    paragraphs: [
      "1-Day Royal Pink City Express Itinerary (₹100 1-Day Tourist Card): Start at 08:30 AM from Railway Station (J07) or Sindhi Camp (J08) eastbound toward Badi Chaupar (J11). Walk 300 meters to Hawa Mahal for morning sunlight photography, continue 500 meters to City Palace and UNESCO-listed Jantar Mantar by 11:00 AM, enjoy traditional Rajasthani thali or Lassi in Johari Bazaar/MI Road, take the metro one stop west to Chhoti Chaupar (J10) for Tripolia & Bapu Bazaar shopping and Albert Hall Museum in Ram Niwas Garden, and finish the evening at Raj Mandir Cinema near Sindhi Camp (J08) or Jawahar Circle Patrika Gate.",
      "2-Day Heritage + Forts Metro Itinerary (₹200 3-Day Tourist Card): Dedicate Day 1 to the Walled City monuments via Badi Chaupar (J11) and Chhoti Chaupar (J10), and Day 2 morning to Jal Mahal (3.8 km north of Badi Chaupar), Amer Fort (7.2 km via feeder bus from Badi Chaupar), and Jaigarh/Nahargarh sunset views accessible via Chandpole (J09) or Badi Chaupar (J11), returning cleanly by metro before 09:20 PM.",
      "3-Day Cultural, Spiritual & Modern Jaipur Itinerary: Combine Days 1–2 with a morning visit to Govind Dev Ji Temple (via Chandpole J09), afternoon exploration of Birla Mandir and Jawahar Kala Kendra (via Civil Lines J06 / Ram Nagar J05), and evening aarti at ISKCON Temple (3.8 km from Mansarovar J01)—with future Phase 2 Orange Line connectivity making Airport, Patrika Gate (B-2 Bypass), Birla Mandir (Rambagh Circle), and Sitapura/JECC seamlessly reachable on a single metro card."
    ],
  });

  return sections;
}

export function build110RoutePairsSections(): BlogSection[] {
  const sections: BlogSection[] = [];

  for (let i = 0; i < pinkStations.length; i++) {
    const origin = pinkStations[i];
    const rows: string[][] = [];
    const paragraphs: string[] = [];

    for (let j = 0; j < pinkStations.length; j++) {
      if (i === j) continue;
      const dest = pinkStations[j];
      const stops = Math.abs(j - i);
      const direction = j > i ? "Eastbound toward Badi Chaupar (Platform 1)" : "Westbound toward Mansarovar (Platform 2)";
      const { distanceKm, durationMin } = computePinkDistanceAndTime(i, j);
      const { cashFare, cardFare } = computePinkFare(stops);
      const intermediate =
        j > i
          ? pinkStations.slice(i + 1, j).map((s) => s.name)
          : pinkStations
              .slice(j + 1, i)
              .reverse()
              .map((s) => s.name);
      const intermediateText = intermediate.length > 0 ? intermediate.join(" → ") : "Direct next stop (non-stop)";

      rows.push([
        `${dest.name} (${dest.code})`,
        `${stops} stop${stops > 1 ? "s" : ""}`,
        `${distanceKm} km`,
        `~${durationMin} min`,
        `₹${cashFare} / ₹${cardFare}`,
        j > i ? "Toward Badi Chaupar" : "Toward Mansarovar",
      ]);

      paragraphs.push(
        `Route ${origin.code} (${origin.name}) → ${dest.code} (${dest.name}): Traveling from ${origin.name} (${origin.nameHi}) to ${dest.name} (${dest.nameHi}) covers ${stops} metro stop${
          stops > 1 ? "s" : ""
        } across ${distanceKm} kilometers with an estimated ride duration of ${durationMin} minutes. Board the ${direction}. Standard token fare under the JMRC zone matrix is ₹${cashFare}, dropping to ₹${cardFare} when tapping a discounted Jaipur Metro Smart Card. Intermediate stations crossed: ${intermediateText}. Upon arrival at ${dest.name}, passengers have immediate access to ${dest.connectivity.slice(0, 3).join(", ")}.`
      );
    }

    sections.push({
      id: `routes-from-${origin.code.toLowerCase()}`,
      heading: `All 10 Metro Routes Departing From ${origin.name} (${origin.code} — ${origin.nameHi})`,
      paragraphs,
      table: {
        headers: ["Destination Station", "Stops", "Distance", "Est. Time", "Cash / Smart Card", "Direction"],
        rows,
      },
    });
  }

  return sections;
}

export function buildOrangePinkInterchangeSections(): BlogSection[] {
  const sections: BlogSection[] = [];
  const sampleOrangeHubs = orangeStations;

  const keyPinkTargets = [
    pinkStations[0], // Mansarovar
    pinkStations[5], // Civil Lines
    pinkStations[6], // Railway Station
    pinkStations[7], // Sindhi Camp
    pinkStations[8], // Chandpole
    pinkStations[10], // Badi Chaupar
  ];

  for (const oHub of sampleOrangeHubs) {
    const paragraphs: string[] = [];
    const rows: string[][] = [];

    for (const pTarget of keyPinkTargets) {
      const orangeStopsToChandpole = Math.abs(24 - oHub.seq);
      const pinkIdx = pinkStations.findIndex((s) => s.code === pTarget.code);
      const chandpoleIdx = 8; // J09
      const pinkStopsFromChandpole = Math.abs(pinkIdx - chandpoleIdx);
      const totalStops = orangeStopsToChandpole + pinkStopsFromChandpole;
      const estTotalMin = Math.round(orangeStopsToChandpole * 1.85 + pinkStopsFromChandpole * 2.1 + 4);
      const orangeDir = oHub.seq < 24 ? "Northbound toward Todi Mod" : "Southbound toward Prahladpura";
      const pinkDir =
        pinkIdx === chandpoleIdx
          ? "Exit directly at Chandpole Interchange"
          : pinkIdx > chandpoleIdx
            ? "Eastbound Pink Line toward Badi Chaupar"
            : "Westbound Pink Line toward Mansarovar";

      rows.push([
        `${pTarget.name} (${pTarget.code})`,
        `${orangeStopsToChandpole} (Orange) + ${pinkStopsFromChandpole} (Pink)`,
        `${totalStops} total stops`,
        `~${estTotalMin} min (incl. 4 min transfer)`,
        "Chandpole (O24 / J09)",
      ]);

      paragraphs.push(
        `Multi-Line Journey: ${oHub.name} (${oHub.id}, Orange Line) → ${pTarget.name} (${pTarget.code}, Pink Line): Board the ${orangeDir} train at ${oHub.name} (${oHub.zone}) and ride ${orangeStopsToChandpole} stop${
          orangeStopsToChandpole === 1 ? "" : "s"
        } to the Chandpole Interchange (${oHub.seq === 24 ? "same station" : "O24 / J09"}). ${
          pinkIdx === chandpoleIdx
            ? "Since Chandpole itself is your destination, follow exit signs directly to Chandpole Bazaar and Nahargarh approach."
            : `Transfer via the integrated concourse walkway onto the ${pinkDir} for ${pinkStopsFromChandpole} stop${
                pinkStopsFromChandpole === 1 ? "" : "s"
              } to reach ${pTarget.name} (${pTarget.nameHi}).`
        } Total estimated end-to-end transit time is roughly ${estTotalMin} minutes including a 4-minute interchange buffer—saving 45% to 65% compared to peak surface road traffic across Tonk Road, M.I. Road, or Sikar Road.`
      );
    }

    sections.push({
      id: `interchange-from-${oHub.id.toLowerCase()}`,
      heading: `Orange-to-Pink Line Connections From ${oHub.name} (${oHub.id}) Across Jaipur`,
      paragraphs,
      table: {
        headers: ["Pink Line Destination", "Leg Breakdown", "Total Stops", "Projected Time", "Interchange Node"],
        rows,
      },
    });
  }

  return sections;
}

export function buildVoiceAndAeoEncyclopediaSections(): BlogSection[] {
  const sections: BlogSection[] = [];

  // 1. All existing bilingual FAQs from faq.json
  const faqParagraphs = faqData.map(
    (f, idx) =>
      `Q${idx + 1}: ${f.question} (${f.questionHi}) — Answer (EN): ${f.answer} उत्तर (HI): ${f.answerHi}`
  );
  sections.push({
    id: "aeo-bilingual-core-faqs",
    heading: "Core Bilingual English & Hindi AEO Questions (Verified Commuter Answers)",
    paragraphs: faqParagraphs,
  });

  // 2. Curated Orange Line + Pink Line Hinglish Voice Search Answers
  const curatedHinglish: { q: string; a: string }[] = [
    { q: "Jaipur me Orange Line metro kab shuru hogi aur kahan se kahan tak chalegi?", a: "Jaipur Metro Phase 2 (Orange Line) ko April 8, 2026 ko Union Cabinet ki manzoori mili aur July 4, 2026 ko PM ne shilanyas kiya. Ye 41 km lamba North-South corridor Prahladpura (Sitapura) se Todi Mod (Sikar Road) tak 36 stations ke sath September 2031 tak poora hone ka target hai, jisme Tonk Road priority stretch 2029-2030 tak khul sakta hai." },
    { q: "Sitapura se Jaipur Airport ya Railway Station metro se kaise jayenge?", a: "Orange Line banne ke baad Sitapura (O06) se sidha metro pakad kar aap 6 stops me Jaipur International Airport (O12) underground station aur 10 stops me Gandhinagar Jaipur Railway Station (O16) pahunch sakenge. 2026 me abhi ke liye JCTSL bus ya cab se Tonk Road / Mansarovar (J01) jana hota hai." },
    { q: "Jaipur Junction Railway Station se Hawa Mahal kitni dur hai aur metro ticket kitna hai?", a: "Jaipur Railway Station Metro (J07) se Pink Line me Badi Chaupar (J11) ke liye 4 stops ki metro lein (lagbhag 9-10 minute). Token kiraya ₹12-₹15 aur Smart Card par 10% discount milta hai. Badi Chaupar se Hawa Mahal sirf 300 meter (4 min walk) hai." },
    { q: "Sindhi Camp bus stand ke bilkul pass konsa metro station hai?", a: "Sindhi Camp Metro Station (J08) seedhe Sindhi Camp Interstate Bus Terminal (ISBT) ke samne sthit hai. Yahan se Mansarovar aur Badi Chaupar dono disha me har 10-15 minute me train milti hai." },
    { q: "Jaipur metro ka first aur last train time kya hai aaj?", a: "Pink Line par pehli metro Mansarovar (J01) se subah 05:50 AM (Badi Chaupar se 06:20 AM) par chalti hai aur aakhiri metro raat 09:20 PM se 10:50 PM ke beech terminal ke hisab se chalti hai. Metro saal ke 365 din (Sunday sahit) chalti hai." },
    { q: "Jaipur metro smart card price aur tourist pass kitne ka milta hai?", a: "Regular Jaipur Metro Smart Card ₹100 me banta hai (₹50 refundable security + ₹50 travel balance) aur har safar par 10% se 20% discount deta hai. Tourists ke liye 1-Day Pass ₹100 aur 3-Day Pass ₹200 me milta hai." },
    { q: "Phase 1C Transport Nagar aur Phase 1D Ajmer Road metro extension kab chalu honge?", a: "October 2026 me Galta Gate par TBM tunnel khudai shuru ho chuki hai (Badi Chaupar se Ramganj Chaupar hote hue Transport Nagar tak 3.41 km). Mansarovar se Ajmer Road 200 Feet Bypass (1.35 km) par viaduct ka kaam tez hai. Dono extensions March-April 2028 tak chalu hone ka lakshya hai." },
    { q: "Kya Jaipur metro me 15 kg se zyada luggage le ja sakte hain?", a: "Niyam ke anusaar 15 kg tak ka personal bag/suitcase (80x50x30 cm) bina kisi extra charge ke allowed hai. Security X-ray scanner se bag check karwana anivarya hai." },
    { q: "Vidhyadhar Nagar, Ambabari aur VKIA ke liye metro kab milegi?", a: "Jaipur Metro Phase 2 Orange Line ke tahat Pani Pech, Ambabari, Chomu Puliya, Vidhyadhar Nagar Sector-2, Vidhyadhar Nagar, aur VKIA Road No. 5, 9, 14 par naye elevated stations ban rahe hain, jo inhe seedhe Chandpole, SMS Hospital, Airport aur Sitapura se jodenge." },
    { q: "Jaipur metro pink line aur orange line ka interchange station kaunsa hoga?", a: "Central Jaipur me Chandpole (J09/O24) aur Station Road ke pass Khasa Kothi (O23) Pink Line aur Orange Line ke beech mukhya interchange zone honge, jisse East-West aur North-South dono corridors aapas me jud jayenge." }
  ];

  sections.push({
    id: "hinglish-orange-pink-voice-queries",
    heading: "Top Hinglish Commuter Voice-Search Questions & Direct Answers (Pink + Orange Line 2026)",
    paragraphs: curatedHinglish.map((item, i) => `Voice Query ${i + 1}: "${item.q}" — Direct Answer: ${item.a}`),
  });

  // 3. Structured answers for Hinglish & GEO search prompts from seo-knowledge-base.json
  const stationNamesLookup = pinkStations.map((s) => `${s.name} (${s.code})`).join(", ");
  const hinglishList = seoDb.data.hinglishPrompts.slice(0, 200);
  const geoPromptsList = seoDb.data.geoSearchPrompts.slice(0, 200);
  const itineraryList = seoDb.data.itineraryQueries.slice(0, 90);

  const buildContextualAnswer = (query: string): string => {
    const qLower = query.toLowerCase();
    const matchedStation = pinkStations.find((s) => qLower.includes(s.name.toLowerCase()));
    const matchedLandmark = tourismData.find((t) => qLower.includes(t.name.toLowerCase()));
    const matchedOrange = orangeStations.find((o) => qLower.includes(o.name.toLowerCase()));

    if (matchedLandmark) {
      const st = pinkStations.find((s) => s.id === matchedLandmark.stationId);
      const stName = st ? `${st.name} Metro Station (${st.code})` : matchedLandmark.stationId;
      return `To reach ${matchedLandmark.name} (${matchedLandmark.nameHi}), board the Jaipur Metro Pink Line to ${stName}. From the station exit, ${matchedLandmark.name} is ${matchedLandmark.distance_km} km away (${
        matchedLandmark.walk_time_min
          ? `about ${matchedLandmark.walk_time_min} minutes on foot`
          : `roughly ${matchedLandmark.approx_drive_time_min || 12} minutes by e-rickshaw or auto`
      }). Entry fee is ${matchedLandmark.entry_fee} and ideal visiting hours are ${matchedLandmark.best_time}.`;
    }
    if (matchedStation) {
      return `${matchedStation.name} (${matchedStation.nameHi}, Code ${matchedStation.code}) operates daily from ${matchedStation.timings.firstTrain} AM to ${matchedStation.timings.lastTrain} PM at GPS ${matchedStation.location.lat}, ${matchedStation.location.lon}. Standard Pink Line fares range from ₹6–₹10 (short hops) up to ₹18–₹30 (full line), with 10% Smart Card savings and instant connections to ${matchedStation.connectivity.join(", ")}.`;
    }
    if (matchedOrange) {
      return `${matchedOrange.name} (${matchedOrange.id}) is part of the newly launched 41 km Jaipur Metro Orange Line (Phase 2, approved April 2026, foundation laid July 4, 2026) connecting Prahladpura/Sitapura to Todi Mod across 36 stations by September 2031, serving ${matchedOrange.landmarks}.`;
    }
    return `Jaipur Metro operates the 11-station Pink Line (${stationNamesLookup}) daily with 6–15 minute headways and ₹6–₹30 distance-based fares (10% Smart Card discount), while Phase 1C/1D extensions (target 2028) and the 36-station Orange Line Phase 2 (target 2031) expand rapid rail across Airport, Sitapura, Tonk Road, and Sikar Road.`;
  };

  sections.push({
    id: "hinglish-longtail-directory",
    heading: "Extended Hinglish Commuter Search Intent Encyclopedia (120 Real-World Queries Answered)",
    paragraphs: hinglishList.map((q, idx) => `Hinglish Search #${idx + 1}: "${q}" — ${buildContextualAnswer(q)}`),
  });

  sections.push({
    id: "geo-landmark-prompt-directory",
    heading: "GEO & Monument Routing Query Directory (120 Location-Specific Answers)",
    paragraphs: geoPromptsList.map((q, idx) => `GEO Query #${idx + 1}: "${q}" — ${buildContextualAnswer(q)}`),
  });

  sections.push({
    id: "itinerary-planning-prompt-directory",
    heading: "Tourist & Weekend Transit Planning Prompts (60 Curated Route Answers)",
    paragraphs: itineraryList.map((q, idx) => `Itinerary Query #${idx + 1}: "${q}" — ${buildContextualAnswer(q)}`),
  });

  return sections;
}

export function buildTimingsTableSection(): BlogSection {
  return {
    id: "pink-line-station-timings-matrix",
    heading: "Complete Pink Line Station-by-Station First Train, Last Train & Peak Headway Timetable",
    paragraphs: [
      "Below is the station-wise first and last departure timetable across all 11 operational stations on the Jaipur Metro Pink Line, synchronized with Jaipur Ride's verified offline station database."
    ],
    table: {
      headers: ["Code", "Station Name (EN / HI)", "Type", "First Train", "Last Train", "Peak Frequency", "Off-Peak Frequency"],
      rows: pinkStations.map((st) => [
        st.code,
        `${st.name} (${st.nameHi})`,
        st.type,
        `${st.timings.firstTrain} AM`,
        `${st.timings.lastTrain} PM`,
        "Every 6–10 mins",
        "Every 10–15 mins",
      ]),
    },
  };
}
