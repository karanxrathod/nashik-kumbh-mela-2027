export interface OriginProfile {
  id: string;
  city: string;
  distanceKm: number;
  trainCostPerHead: number;
  flightCostPerHead: number;
  roadCostGroup: number;
  travelTip: string;
}

export interface ItineraryTemplate {
  id: string;
  name: string;
  duration: string;
  idealFor: string;
  days: {
    day: string;
    title: string;
    morning: string;
    afternoon: string;
    evening: string;
    bufferNote: string;
  }[];
}

export interface ReachRoute {
  id: string;
  mode: string;
  hubName: string;
  distanceToRamkund: string;
  distanceToTrimbak: string;
  normalTime: string;
  snanDayPlan: string;
  outerParkingHint: string;
  localConnect: string;
}

export interface ChecklistItem {
  id: string;
  category: 'Monsoon & Footwear' | 'Documents & Safety' | 'Elders & Medical' | 'Snan & Temple Etiquette';
  text: string;
  why: string;
}

export interface PujaItem {
  name: string;
  purpose: string;
  duration: string;
  note: string;
}

export const ORIGIN_PROFILES: OriginProfile[] = [
  {
    id: 'mumbai',
    city: 'Mumbai / Thane',
    distanceKm: 170,
    trainCostPerHead: 550,
    flightCostPerHead: 0,
    roadCostGroup: 4800,
    travelTip: 'Vande Bharat / Panchavati Express (3–4 hrs to Nashik Rd or Deolali). Kasara Ghat slows road traffic in heavy monsoon rain.',
  },
  {
    id: 'pune',
    city: 'Pune',
    distanceKm: 210,
    trainCostPerHead: 650,
    flightCostPerHead: 0,
    roadCostGroup: 5500,
    travelTip: 'MSRTC Shivneri/Shivshahi buses via NH-60 (5–6 hrs) or Pune–Nashik trains. Park at Moh/Chincholi Outer Lots on Snan days.',
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad / Surat',
    distanceKm: 420,
    trainCostPerHead: 1100,
    flightCostPerHead: 5800,
    roadCostGroup: 9500,
    travelTip: 'Surat–Saputara–Nashik road route or overnight trains; Peth Rd (Ramshej) outer parking handles Gujarat vehicles.',
  },
  {
    id: 'delhi',
    city: 'Delhi NCR',
    distanceKm: 1220,
    trainCostPerHead: 2200,
    flightCostPerHead: 7200,
    roadCostGroup: 22000,
    travelTip: 'Direct flights to Ozar (ISK) when operating, or fly Mumbai (BOM) + expressway cab, or Punjab Mail / Rajdhani specials to Nashik Rd.',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad / Bengaluru',
    distanceKm: 730,
    trainCostPerHead: 1850,
    flightCostPerHead: 6500,
    roadCostGroup: 16500,
    travelTip: 'Check Ozar (ISK) direct seasonal flights from HYD/BLR or fly Pune/Mumbai and continue by train/cab.',
  },
];

export const ITINERARY_TEMPLATES: ItineraryTemplate[] = [
  {
    id: '2n3d',
    name: 'Essential Snan Weekend (2N / 3D)',
    duration: '2 Nights · 3 Days',
    idealFor: 'Mumbai, Pune & Gujarat weekenders focused on one primary bath + Trimbakeshwar darshan.',
    days: [
      {
        day: 'Day 1',
        title: 'Early Arrival & Godavari Evening Aarti',
        morning: 'Arrive in Nashik by mid-afternoon (never on Snan morning). Check into Panchavati or Gangapur Rd stay.',
        afternoon: 'Walk the approach path to Ramkund in daylight so you know barricades, shoe stands & meeting points.',
        evening: 'Attend the serene evening Godavari Maha Aarti at Ramkund; hydrate & lay out waterproof snan kit.',
        bufferNote: 'Keep dinner light and sleep by 9 PM for 4 AM start.',
      },
      {
        day: 'Day 2',
        title: 'Dawn Amrit / Parva Snan & Panchavati Circuit',
        morning: '3:30–4:30 AM walk to allotted ghat (hold safety chains on slippery steps). Witness Akhada darshan.',
        afternoon: 'Rest at hotel 11 AM–3 PM; later visit Kalaram Temple, Kapaleshwar & Tapovan Sadhugram bhajans.',
        evening: 'Simple satvik bhojan or langar visit; confirm next morning MSRTC/cab route to Trimbak.',
        bufferNote: 'Do NOT schedule a train or flight out on Day 2.',
      },
      {
        day: 'Day 3',
        title: 'Trimbakeshwar Jyotirlinga & Departure',
        morning: 'Depart 6 AM to Trimbakeshwar (28–30 km). Take Kushavarta Tirth holy dip & Jyotirlinga darshan.',
        afternoon: 'Optional Brahmagiri foothill walk / local prasad lunch; return to Nashik Rd station or highway.',
        evening: 'Depart homeward with 3-hour buffer for monsoon road slowdowns.',
        bufferNote: 'Skip Sita Gufa narrow steps if travelling with elders or knee issues.',
      },
    ],
  },
  {
    id: '3n4d',
    name: 'Nashik + Trimbak + Shirdi Circuit (3N / 4D)',
    duration: '3 Nights · 4 Days',
    idealFor: 'Families & outstation pilgrims combining Godavari Snan, Jyotirlinga & Sai Baba Darshan.',
    days: [
      {
        day: 'Day 1',
        title: 'Settle In, Panchavati Walk & Evening Aarti',
        morning: 'Arrive via Nashik Road Rail / Ozar Airport; settle into College Rd or Panchavati base.',
        afternoon: 'Visit Muktidham Marble Temple (if near Nashik Rd) or Someshwar / Anandvalli ghats.',
        evening: 'Godavari Aarti at Ramkund & fix a clear family landmark meeting point.',
        bufferNote: 'Verify lift/hot water and store ID photocopies in zip pouches.',
      },
      {
        day: 'Day 2',
        title: 'Main Sacred Bath & Sadhugram Immersion',
        morning: 'Pre-dawn Ramkund / Tapovan Ghat bath. Witness Vaishnava Akhada processions if on Amrit Snan.',
        afternoon: 'Rest indoors during midday heat/rain; attend afternoon Satsang & Pravachan at Sadhugram.',
        evening: 'Kalaram Mandir darshan & Panchavati heritage lanes.',
        bufferNote: 'Expect 2–4 km walking across pedestrian zones.',
      },
      {
        day: 'Day 3',
        title: 'Dedicated Trimbakeshwar Day',
        morning: 'Early MSRTC bus from New CBS (45 mins) or cab to Trimbakeshwar; Kushavarta Tirth bath.',
        afternoon: 'Trimbakeshwar Jyotirlinga darshan (or scheduled Tamrapatradhari Pitru Puja).',
        evening: 'Drive ~90 km (2–2.5 hrs) to Shirdi for overnight rest near Sai Temple.',
        bufferNote: 'Never rush Trimbakeshwar + Shirdi if visiting on 12 Sep Shaiva Snan.',
      },
      {
        day: 'Day 4',
        title: 'Shirdi Sai Baba Darshan & Departure',
        morning: 'Morning Sai Baba Samadhi Mandir darshan and Dwarkamai visit.',
        afternoon: 'Depart via Shirdi Airport, Kopargaon/Manmad rail, or return to Nashik/Mumbai/Pune highway.',
        evening: 'Journey ends comfortably.',
        bufferNote: 'Book Shirdi darshan pass online in advance.',
      },
    ],
  },
  {
    id: '4n5d',
    name: 'Dual-Site Akhada & Heritage Immersion (4N / 5D)',
    duration: '4 Nights · 5 Days',
    idealFor: 'NRI pilgrims, senior-paced groups, and seekers attending both Nashik (11 Sep) & Trimbak (12 Sep) baths.',
    days: [
      {
        day: 'Day 1',
        title: 'Unrushed Arrival & Orientation',
        morning: 'Fly into Mumbai (BOM) or Ozar (ISK); check into Gangapur Rd hotel or Tapovan Royal Tent.',
        afternoon: 'Hydrate, pick up local SIM/emergency cards, and orient near Anandvalli Ghat.',
        evening: 'Sunset tea by Godavari and quiet evening Aarti.',
        bufferNote: 'Zero tight transit buffers on arrival day.',
      },
      {
        day: 'Day 2',
        title: 'Nashik Ghats, Panchavati & Sadhugram',
        morning: 'Morning bath at Ramkund / Kapila Sangam; walk Tapovan Sadhugram lanes & community kitchens.',
        afternoon: 'Pandavleni Caves (ancient Buddhist rock-cut caves) or Sula/Someshwar monsoon breather.',
        evening: 'Evening bhajan program in Panchavati.',
        bufferNote: 'Swap Pandavleni stairs for restful temple darshan if seniors need recovery.',
      },
      {
        day: 'Day 3',
        title: 'Nashik Amrit Snan (e.g. 11 Sep Vaishnava Bath)',
        morning: 'Pre-dawn Vaishnava Akhada procession viewing & sacred Snan at Ramkund.',
        afternoon: 'Full afternoon rest & hot meal back at hotel/tent.',
        evening: 'Pack light overnight bag for Trimbakeshwar side.',
        bufferNote: 'Leave heavy luggage at primary Nashik hotel if doing 1 overnight in Trimbak.',
      },
      {
        day: 'Day 4',
        title: 'Trimbakeshwar & Kushavarta Tirth (e.g. 12 Sep Shaiva Bath)',
        morning: 'Early transfer to Trimbakeshwar; witness Shaiva & Naga Sadhu Akhadas at Kushavarta Kund.',
        afternoon: 'Trimbakeshwar Jyotirlinga darshan once peak morning crowd clears.',
        evening: 'Optional transfer to Shirdi or return to Nashik after peak corridor opens.',
        bufferNote: 'Carry poncho & non-slip trekking sandals for Brahmagiri showers.',
      },
      {
        day: 'Day 5',
        title: 'Shirdi / Vineyard / Calm Departure',
        morning: 'Leisurely breakfast; quick stop at Shirdi (90 km) or Gargoti Mineral Museum / Sula.',
        afternoon: 'Board afternoon/evening train or flight out of Nashik Rd / Ozar / Mumbai.',
        evening: 'Safe return.',
        bufferNote: 'Double-check satellite rail boarding station (Deolali vs Nashik Rd).',
      },
    ],
  },
];

export const REACH_ROUTES: ReachRoute[] = [
  {
    id: 'train-nk',
    mode: 'Train (Primary)',
    hubName: 'Nashik Road Railway Station (NK)',
    distanceToRamkund: '8–10 km',
    distanceToTrimbak: '38–40 km',
    normalTime: '20–30 min to Panchavati · 60 min to Trimbak',
    snanDayPlan:
      'Walk ~200m outside station gate to main road for Citilinc buses (towards Nimani/Panchavati) or shared autos. Ignore inflated tout rates at exit.',
    outerParkingHint: 'Satellite Mela Specials may terminate at Deolali (Mumbai side) or Odha / Kherwadi / Kasbe Sukene (North/Bhusawal side).',
    localConnect: 'For Trimbakeshwar: take city bus/auto to New CBS (Thakkar Bazar), then MSRTC direct bus (~45 min).',
  },
  {
    id: 'air-isk',
    mode: 'Flight (Regional)',
    hubName: 'Nashik (Ozar) Airport (ISK)',
    distanceToRamkund: '20 km NE',
    distanceToTrimbak: '48 km',
    normalTime: '35–45 min to city',
    snanDayPlan:
      'New integrated terminal scaled to 1,000 pax/hr. Pre-book taxi through airport desk or hotel; expect diversions via Chh. Sambhajinagar / Dhule approach.',
    outerParkingHint: 'Ozar Airport Parking & Dhakambe / Madsangvi corridors host temporary medical camps & shuttle nodes.',
    localConnect: 'Verify live domestic flight availability (DEL/BLR/HYD) well ahead; fallback is Mumbai (BOM).',
  },
  {
    id: 'air-bom-pnq',
    mode: 'Flight (Major Hubs)',
    hubName: 'Mumbai (BOM · 170 km) or Pune (PNQ · 210 km)',
    distanceToRamkund: '170 km (BOM) / 210 km (PNQ)',
    distanceToTrimbak: '166 km (BOM) / 240 km (PNQ)',
    normalTime: '4–5 hrs by road or 3.5 hrs by train from Mumbai',
    snanDayPlan:
      'Prefer Central Railway train (CSMT/Dadar/LTT → Nashik Rd) over highway cabs right before Amrit Snan to avoid Kasara Ghat monsoon jams.',
    outerParkingHint: 'Mumbai cars hold at Rajur Bahula (Mumbai Rd); Pune cars hold at Moh / Chincholi (Pune Rd) before taking Mela shuttles.',
    localConnect: 'Arrive at least 24–48 hours before your bathing morning.',
  },
  {
    id: 'road-car',
    mode: 'Self-Drive / Private Coach',
    hubName: 'NH-160 (Mumbai), NH-60 (Pune), Agra Hwy (Dhule) & Gujarat (Peth)',
    distanceToRamkund: '8–16 km outer holding belt',
    distanceToTrimbak: 'Vehicles held outside Trimbak perimeter',
    normalTime: 'Varies sharply with monsoon & diversions',
    snanDayPlan:
      'STRICT NO-VEHICLE ZONE within 5–10 km of Ramkund & Kushavarta on Amrit Snan days. Private cars MUST park at outer Tier-1 Park-and-Ride lots.',
    outerParkingHint:
      'Rajur Bahula (Mumbai Rd) · Moh & Chincholi (Pune Rd) · Bardi (Sambhajinagar Rd) · Ramshej (Peth Rd) · Dhakambe (Dindori Rd) · Tomato Market (Gangapur Rd).',
    localConnect: 'MSRTC & Citilinc electric shuttles ferry pilgrims to inner drop points; plan 2–4 km final walk.',
  },
];

export const PACKING_ITEMS: ChecklistItem[] = [
  { id: 'rain1', category: 'Monsoon & Footwear', text: 'Raincoat or Poncho (NOT an umbrella)', why: 'Umbrellas poke others and break in dense crowd queues.' },
  { id: 'rain2', category: 'Monsoon & Footwear', text: 'Non-slip rubber sandals / trekking floaters', why: 'Wet stone steps at Ramkund & Kushavarta are slick during Aug–Sep monsoon.' },
  { id: 'rain3', category: 'Monsoon & Footwear', text: '2 pairs quick-dry modest clothes + dry change bag', why: 'Synthetic/cotton-blend dries fast in Nashik humidity.' },
  { id: 'rain4', category: 'Monsoon & Footwear', text: 'Zip-lock waterproof pouch for phone & cash', why: 'Protects phone & ID from downpours and Godavari splashes.' },
  { id: 'doc1', category: 'Documents & Safety', text: 'Photocopies of Govt ID + printed hotel & train bookings', why: 'Network congestion or dead batteries can block digital tickets.' },
  { id: 'doc2', category: 'Documents & Safety', text: '10,000+ mAh charged Power Bank & short cable', why: 'Long 8–12 hr ghat & shuttle days drain phone batteries quickly.' },
  { id: 'doc3', category: 'Documents & Safety', text: 'Pocket Family Meeting-Point & Emergency I-Card', why: 'Essential if elders or children get separated in crowd holding zones.' },
  { id: 'doc4', category: 'Documents & Safety', text: 'Small emergency cash in small notes (₹100/₹50/₹20)', why: 'UPI can lag in dense crowds for autos, prasad & water.' },
  { id: 'med1', category: 'Elders & Medical', text: '5-day supply of regular prescription medicines', why: 'Keep strictly in hand carry, never in hotel luggage.' },
  { id: 'med2', category: 'Elders & Medical', text: 'ORS electrolytes, antiseptic band-aids & blister tape', why: 'Covers 2–4 km wet walks and humid crowd fatigue.' },
  { id: 'med3', category: 'Elders & Medical', text: 'Lightweight folding walking stick or knee support', why: 'Verify ground-floor room & lift before checking in.' },
  { id: 'snan1', category: 'Snan & Temple Etiquette', text: 'Compact quick-dry microfiber towel & small brass/steel lota', why: 'Light to carry through pedestrian security lanes.' },
  { id: 'snan2', category: 'Snan & Temple Etiquette', text: 'Zero expensive gold jewellery or large backpacks', why: 'Prohibited/risky in heavy bathing zones; keep valuables in hotel safe.' },
  { id: 'snan3', category: 'Snan & Temple Etiquette', text: 'Modest temple attire (Check Trimbakeshwar inner sanctum rules)', why: 'Required for Jyotirlinga darshan and respectful Akhada visits.' },
];

export const TRIMBAK_PUJAS: PujaItem[] = [
  {
    name: 'Narayan Nagbali Puja',
    purpose: 'Performed for Pitru Dosh, ancestral peace & removal of obstacles from untimely family passing.',
    duration: '3 Days (best planned on non-Amrit Snan days)',
    note: 'Exclusively conducted by hereditary Tamrapatradhari Purohits of Trimbakeshwar.',
  },
  {
    name: 'Tripindi Shraddha',
    purpose: 'Ancestral tarpan & satisfaction for the preceding three generations; very common on Bhadrapada Purnima.',
    duration: '2–3 Hours (Morning)',
    note: 'Book verified Guruji & muhurat months ahead during Simhastha.',
  },
  {
    name: 'Kaal Sarp Dosh Shanti',
    purpose: 'Vedic shanti ritual performed beside Kushavarta Tirth and Trimbakeshwar shrine.',
    duration: '2–3 Hours',
    note: 'Avoid scheduling on 02 Aug, 31 Aug, or 12 Sep when movement is sealed.',
  },
  {
    name: 'Maha Mrityunjaya Jaap & Rudrabhishek',
    purpose: 'Prayers for health, longevity & Lord Shiva’s grace at the tri-faced Jyotirlinga (Brahma, Vishnu, Mahesh).',
    duration: '1–4 Hours',
    note: 'Separate temple entry & security checks apply; no VIP pass skips security.',
  },
];

export const PHRASEBOOK = [
  { en: 'Where is the shuttle bus for Ramkund / Panchavati?', hi: 'Ramkund / Panchavati ke liye shuttle bus kahan se milegi?', mr: 'रामकुंड / पंचवटीसाठी शटल बस कुठे मिळेल?' },
  { en: 'Where is the nearest medical camp / drinking water?', hi: 'Sabse paas medical camp / peene ka paani kahan hai?', mr: 'जवळचे वैद्यकीय केंद्र / पिण्याचे पाणी कुठे आहे?' },
  { en: 'What is the shared auto fare to New CBS?', hi: 'New CBS ke liye shared auto ka kiraya kitna hai?', mr: 'नवीन सीबीएससाठी शेअर रिक्षाचे भाडे किती आहे?' },
  { en: 'Our family meeting point is Kalaram Temple Gate.', hi: 'Humare parivar ke milne ki jagah Kalaram Mandir Gate hai.', mr: 'आमच्या कुटुंबाची भेटण्याची जागा काळाराम मंदिर गेट आहे.' },
];

export const FIRST_TIMER_MISTAKES = [
  {
    mistake: 'Arriving on the morning of an Amrit Snan',
    fix: 'Roads seal before dawn and highway buffers stretch hours. Always arrive 24–48 hours earlier (at latest the afternoon before).',
  },
  {
    mistake: 'Choosing luxury 8 km out assuming cabs reach the ghat',
    fix: 'On Snan mornings, private cars stop at outer Park-and-Ride lots. Proximity beats luxury—or embrace the shuttle + 2–4 km walk.',
  },
  {
    mistake: 'Trying to visit Trimbakeshwar Jyotirlinga on 31 Aug or 12 Sep',
    fix: 'Combine your Bath on one day and do Jyotirlinga darshan on a quiet weekday or Parvasnan when temple queues are a fraction.',
  },
  {
    mistake: 'Assuming Nashik & Trimbakeshwar are one walking campus',
    fix: 'They sit 28–30 km apart. Dedicate separate days to Ramkund (Nashik) and Kushavarta (Trimbakeshwar).',
  },
  {
    mistake: 'Buying "VIP Bathing Passes" from WhatsApp agents',
    fix: 'Entry and bathing at both Ramkund and Kushavarta are 100% free. Do not pay middlemen for fake snan tickets.',
  },
  {
    mistake: 'Packing umbrellas & slippery leather shoes in August',
    fix: 'August–September is heavy Maharashtra monsoon. Bring a poncho and high-grip floaters for slick stone steps.',
  },
];

export const REFERENCE_SOURCES = [
  {
    name: 'Nashik–Trimbakeshwar Simhastha Official Portal (NTKMA)',
    url: 'https://simhasthamahakumbh.maharashtra.gov.in/',
    focus: 'Official Amrit Snan dates, 126-place infrastructure map, medical camps, parking belts & free entry notices',
  },
  {
    name: "The First-Timer's Guide (Official Portal)",
    url: 'https://simhasthamahakumbh.maharashtra.gov.in/the-first-timers-guide',
    focus: 'Dual Kumbh orientation, 15–20 crore scale expectations, 6 common mistakes & crowd/bathing etiquette',
  },
  {
    name: 'Nashik Kumbh Mela Local Guide',
    url: 'https://nashikkumbhmela.co.in/plan-your-visit/',
    focus: '36-year resident insights on Amrit Snan vs Parvasnans, dharamshalas, rail/air transit & hygiene',
  },
  {
    name: 'Thrill On Hills — Trip Plan & Itineraries',
    url: 'https://thrillonhills.com/travel-guides/nashik-trimbakeshwar-kumbh-how-to-reach-stay',
    focus: 'Neighborhood comparison & ready-to-use 2N/3D, 3N/4D (with Shirdi) and 4N/5D plans',
  },
  {
    name: 'House of Ullassa — Group & Senior Logistics',
    url: 'https://houseofullassa.com/nashik-kumbh-mela-2027-travel-guide/',
    focus: 'Senior lift/accessibility checks, 3-tier parking model, 2-acre private tent rules & Ozar terminal updates',
  },
  {
    name: 'NSK Kumbh Mela — Stay & Planning Tools',
    url: 'https://nskkumbhmela.com/stay',
    focus: '6-tier accommodation tariff matrix, 377-acre Sadhugram Tent City, surge timeline & digital pilgrim tools',
  },
  {
    name: 'Pulp Hotels — Distance & Tent Verification Guide',
    url: 'https://pulphotels.com/kumbh-mela-nashik',
    focus: 'Exact km mapping to Ramkund/Trimbak, Deluxe/Luxury/Royal tent tiers & anti-scam tent booking checks',
  },
  {
    name: 'KaraBook — Traveler-Type Stay & 7 Payment Checks',
    url: 'https://karabook.in/blogs/nashik-kumbh-mela-2027-where-to-stay-booking-guide',
    focus: 'Tailoring stays for solo travelers, elders, small groups & 10+ joint families + pre-payment checklist',
  },
  {
    name: 'Kiomoi — Complete 2026–2028 Snan Calendar',
    url: 'https://www.kiomoi.com/travel-articles/nashik-kumbh-mela-2027-dates-places-snan-&-pilgrimage-guide-237',
    focus: 'Extended Parvasnans including Rishi Panchami, Bhadrapada Purnima, Kartik, Mouni Amavasya & Maha Shivratri',
  },
  {
    name: 'Trimbakeshwar.org — Shaiva Akhadas & Pujas Guide',
    url: 'https://www.trimbakeshwar.org/articles/nashik-kumbh-mela-2027',
    focus: 'Shaiva Akhadas at Kushavarta, MSRTC New CBS bus routes & hereditary Tamrapatradhari pujas',
  },
];
