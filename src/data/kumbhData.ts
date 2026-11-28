export type SnanCategory = 'ceremonial' | 'amrit' | 'parvasnan';
export type CrowdLevel = 'extreme' | 'high' | 'moderate' | 'calm';

export interface SnanEvent {
  id: string;
  dateISO: string;
  displayDate: string;
  weekday: string;
  title: string;
  tithi: string;
  category: SnanCategory;
  location: string;
  siteKey: 'both' | 'nashik' | 'trimbak';
  tradition: string;
  crowd: CrowdLevel;
  summary: string;
  elderAdvice: string;
}

export interface AkhadaInfo {
  name: string;
  tradition: 'Shaiva' | 'Vaishnava' | 'Udasin & Nirmal';
  bathingSite: string;
  keyFeature: string;
}

export interface FacilityNode {
  id: string;
  name: string;
  shortLabel: string;
  labelPos?: 'top' | 'bottom';
  category: 'ghat' | 'temple' | 'parking_inner' | 'parking_outer' | 'transit' | 'medical';
  zone: 'Nashik Core (Panchavati)' | 'Godavari Downstream / Tapovan' | 'Outer Ring & Highways' | 'Rail Corridor' | 'Trimbakeshwar Hub';
  subType: string;
  distanceNote: string;
  snanDayNote: string;
  mapX: number;
  mapY: number;
}

export interface StayZone {
  id: string;
  name: string;
  tierType: string;
  distanceToRamkund: string;
  distanceToTrimbak: string;
  peakTariffINR: string;
  offPeakTariffINR: string;
  bookBy: string;
  inventoryNote: string;
  accessibilityScore: 'High (Elevators & Cab Access)' | 'Moderate (Flat Walk / Shuttle)' | 'Caution (Narrow Lanes / Stairs)';
  bestFor: string[];
  avoidIf: string;
  highlights: string[];
  tags: ('solo' | 'family' | 'elders' | 'joint' | 'shaiva' | 'tent')[];
}

export const SNAN_EVENTS: SnanEvent[] = [
  {
    id: 'dhwajarohan',
    dateISO: '2026-10-31T12:02:00+05:30',
    displayDate: '31 Oct 2026',
    weekday: 'Saturday',
    title: 'Dhwajarohan (Ceremonial Flag Hoisting)',
    tithi: 'Dhwaj Parva · Brihaspati Simha Rashi',
    category: 'ceremonial',
    location: 'Ramtirth (Ramkund), Nashik & Kushavarta Tirth, Trimbakeshwar',
    siteKey: 'both',
    tradition: 'All Akhadas & Civil Authorities',
    crowd: 'high',
    summary:
      'Formal 12:02 PM hoisting of the Simhastha Dharma Dhwaj marking the official opening of the 21-month Simhastha Parva.',
    elderAdvice: 'Festival begins gently after flag hoisting; Nov 2026–Jun 2027 is peaceful for elders.',
  },
  {
    id: 'mela-open',
    dateISO: '2027-06-15T06:00:00+05:30',
    displayDate: '15 Jun 2027',
    weekday: 'Tuesday',
    title: 'Major Mela Period Begins (NTKMA Window)',
    tithi: 'Mela Operations & Shuttle Activation',
    category: 'ceremonial',
    location: 'Nashik Sadhugram (Tapovan) & Trimbakeshwar',
    siteKey: 'both',
    tradition: 'Civic & Akhada Camp Readiness',
    crowd: 'moderate',
    summary:
      'Official start of peak-season Kumbh Mela operations, medical posts, temporary tent cities, and holding zones.',
    elderAdvice: 'Ideal early window before monsoon peaks and August crowd surges.',
  },
  {
    id: 'guru-purnima',
    dateISO: '2027-07-18T05:30:00+05:30',
    displayDate: '18 Jul 2027',
    weekday: 'Sunday',
    title: 'Guru Purnima (Ashadha Purnima)',
    tithi: 'Ashadha Shukla Purnima',
    category: 'parvasnan',
    location: 'Ramkund, Panchavati & Kushavarta Tirth',
    siteKey: 'both',
    tradition: 'Universal Devotees & Ashrams',
    crowd: 'high',
    summary:
      'Honouring spiritual preceptors; opens the dense Shravan–Bhadrapada sacred bathing season ahead of the Akhada flag hoisting on 24 Jul.',
    elderAdvice: 'Good early alternative to Amrit Snan if visiting ashram gurus.',
  },
  {
    id: 'nagar-pradakshina',
    dateISO: '2027-07-29T06:00:00+05:30',
    displayDate: '29 Jul 2027',
    weekday: 'Thursday',
    title: 'Nagar Pradakshina & Kamika Ekadashi',
    tithi: 'Ashadha Krishna Ekadashi',
    category: 'ceremonial',
    location: 'Panchavati & Old Nashik Heritage Circuit',
    siteKey: 'nashik',
    tradition: 'Nashik City Procession',
    crowd: 'high',
    summary:
      'Traditional sacred circumambulation around Nashik city streets and ghats just four days prior to the First Amrit Snan.',
    elderAdvice: 'Arrive early morning; expect partial inner-city road closures along the procession loop.',
  },
  {
    id: 'amrit-snan-1',
    dateISO: '2027-08-02T04:00:00+05:30',
    displayDate: '02 Aug 2027',
    weekday: 'Monday',
    title: 'First Amrit Snan (Shahi Snan)',
    tithi: 'Ashadha Somvati Amavasya',
    category: 'amrit',
    location: 'Ramkund (Nashik) & Kushavarta Tirth (Trimbakeshwar)',
    siteKey: 'both',
    tradition: 'Vaishnava at Ramkund · Shaiva at Kushavarta',
    crowd: 'extreme',
    summary:
      'First royal processional bath of the 13 Akhadas. Because Amavasya falls on a Monday (Somvati), devotional turnout is exceptionally heavy.',
    elderAdvice: 'Strict No-Vehicle Zones & 2–4 km walking. Elders should arrive by 31 Jul or pick a Parvasnan instead.',
  },
  {
    id: 'shravan-ekadashi',
    dateISO: '2027-08-12T06:00:00+05:30',
    displayDate: '12 Aug 2027',
    weekday: 'Thursday',
    title: 'Shravan Putrada Ekadashi',
    tithi: 'Shravana Shukla Ekadashi',
    category: 'parvasnan',
    location: 'Ramkund, Nashik & Kushavarta Tirth',
    siteKey: 'both',
    tradition: 'Vaishnava & Family Pilgrims',
    crowd: 'moderate',
    summary:
      'Mid-Shravan secondary Parvasnan offering peaceful morning access to the ghats and manageable temple queues.',
    elderAdvice: 'Strongly recommended for seniors and families with young children seeking a gentle Snan.',
  },
  {
    id: 'amrit-snan-2',
    dateISO: '2027-08-31T04:00:00+05:30',
    displayDate: '31 Aug 2027',
    weekday: 'Tuesday',
    title: 'Second Amrit Snan — Peak Main Bath',
    tithi: 'Shravana Amavasya',
    category: 'amrit',
    location: 'Ramkund (Nashik) & Kushavarta Tirth (Trimbakeshwar)',
    siteKey: 'both',
    tradition: 'All 13 Akhadas in Grand Procession',
    crowd: 'extreme',
    summary:
      'The single largest day of the 2027 Simhastha Kumbh Mela. Coincides with Shravan month rush at Trimbakeshwar Jyotirlinga.',
    elderAdvice: 'Book stay before April 2027; arrive 48 hours early; avoid travelling between Nashik & Trimbak on this day.',
  },
  {
    id: 'rishi-panchami',
    dateISO: '2027-09-05T06:00:00+05:30',
    displayDate: '05 Sep 2027',
    weekday: 'Sunday',
    title: 'Rishi Panchami Parvasnan',
    tithi: 'Bhadrapada Shukla Panchami',
    category: 'parvasnan',
    location: 'Ramkund (Nashik) & Kushavarta Tirth (Trimbakeshwar)',
    siteKey: 'both',
    tradition: 'Saptarishi Worship & Purification Rites',
    crowd: 'high',
    summary:
      'Important sacred bathing and purification ritual day honoring the Saptarishis, sitting between the 2nd and 3rd Amrit Snans.',
    elderAdvice: 'Much calmer than Amrit Snan mornings, though weekend traffic requires morning buffer.',
  },
  {
    id: 'amrit-snan-3-nashik',
    dateISO: '2027-09-11T04:00:00+05:30',
    displayDate: '11 Sep 2027',
    weekday: 'Saturday',
    title: 'Third Amrit Snan (Vaishnava — Nashik)',
    tithi: 'Bhadrapada Shukla Ekadashi',
    category: 'amrit',
    location: 'Ramtirth / Ramkund, Panchavati, Nashik',
    siteKey: 'nashik',
    tradition: 'Vaishnava Ani Akhadas (Digambar, Nirvani, Nirmohi)',
    crowd: 'extreme',
    summary:
      'Closing royal bath on the Nashik side led by the three Vaishnava Akhadas from Tapovan Sadhugram to Ramkund.',
    elderAdvice: 'Stay in Panchavati or Gangapur Rd; watch Akhada procession routes before public ghat entry opens.',
  },
  {
    id: 'amrit-snan-3-trimbak',
    dateISO: '2027-09-12T04:00:00+05:30',
    displayDate: '12 Sep 2027',
    weekday: 'Sunday',
    title: 'Third Amrit Snan (Shaiva — Trimbakeshwar)',
    tithi: 'Bhadrapada Shukla Dwadashi',
    category: 'amrit',
    location: 'Kushavarta Tirth, Trimbakeshwar',
    siteKey: 'trimbak',
    tradition: '7 Shaiva Akhadas (incl. Naga Sadhus) & Udasin Orders',
    crowd: 'extreme',
    summary:
      'Closing royal bath exclusively at Trimbakeshwar. Famous for the dramatic Naga Sadhu processions marching to Kushavarta Kund.',
    elderAdvice: 'Do NOT plan a day drive from Nashik on 12 Sep; stay in Trimbakeshwar town or skip Jyotirlinga queue for next day.',
  },
  {
    id: 'bhadrapada-purnima',
    dateISO: '2027-09-15T06:00:00+05:30',
    displayDate: '15 Sep 2027',
    weekday: 'Wednesday',
    title: 'Bhadrapada Purnima (Pitru Paksha Prelude)',
    tithi: 'Bhadrapada Shukla Purnima',
    category: 'parvasnan',
    location: 'Ramkund & Kushavarta Tirth',
    siteKey: 'both',
    tradition: 'Ancestral Tarpan, Tripindi & Full Moon Snan',
    crowd: 'moderate',
    summary:
      'Full moon auspicious dip favoured by families performing Shraddha, Narayan Nagbali, and Tripindi ancestral pujas.',
    elderAdvice: 'Excellent balance of sacred merit and lower crowd stress right after the 3rd Amrit Snan.',
  },
  {
    id: 'kartik-purnima',
    dateISO: '2027-11-14T06:00:00+05:30',
    displayDate: '14 Nov 2027',
    weekday: 'Sunday',
    title: 'Kartik Purnima (Dev Deepavali at Godavari)',
    tithi: 'Kartika Shukla Purnima',
    category: 'parvasnan',
    location: 'Ramkund, Godavari Ghats & Kushavarta',
    siteKey: 'both',
    tradition: 'Lamp Offering & Post-Monsoon Bath',
    crowd: 'moderate',
    summary:
      'Dry, cool weather after monsoon retreats; thousands of diyas float along the Godavari banks during evening Aarti.',
    elderAdvice: 'Top pick for seniors and NRI visitors preferring dry paths and clear skies.',
  },
  {
    id: 'mauni-amavasya-2028',
    dateISO: '2028-01-26T06:00:00+05:30',
    displayDate: '26 Jan 2028',
    weekday: 'Wednesday',
    title: 'Mouni Amavasya & Vasant Panchami Window',
    tithi: 'Magha Amavasya (Vasant Panchami: 01 Feb 2028)',
    category: 'parvasnan',
    location: 'Ramkund & Kushavarta Tirth',
    siteKey: 'both',
    tradition: 'Silent Meditation & Winter Bath',
    crowd: 'calm',
    summary:
      'Crisp winter bathing days followed by Ganga Godavari Mahotsav (08 Feb 2028) and Maha Shivratri at Trimbakeshwar (27 Feb 2028).',
    elderAdvice: 'Cool mornings (~12–15°C); zero monsoon slipperiness.',
  },
  {
    id: 'maha-shivratri-2028',
    dateISO: '2028-02-27T05:30:00+05:30',
    displayDate: '27 Feb 2028',
    weekday: 'Sunday',
    title: 'Maha Shivratri at Trimbakeshwar',
    tithi: 'Phalguna Krishna Chaturdashi',
    category: 'parvasnan',
    location: 'Kushavarta Tirth & Trimbakeshwar Jyotirlinga',
    siteKey: 'trimbak',
    tradition: 'Shaiva Worship & Night Vigil',
    crowd: 'high',
    summary:
      'Major Shiva observance within the Simhastha year; Ganga Dussehra Utsav follows 25 May–02 Jun 2028.',
    elderAdvice: 'Expect long Jyotirlinga darshan queues; bathe at Kushavarta early.',
  },
  {
    id: 'dhwajavatarana',
    dateISO: '2028-07-24T12:00:00+05:30',
    displayDate: '24 Jul 2028',
    weekday: 'Monday',
    title: 'Dhwajavatarana (Flag Lowering — Official Close)',
    tithi: 'Closing Ceremony of Simhastha 2027 Cycle',
    category: 'ceremonial',
    location: 'Nashik & Trimbakeshwar',
    siteKey: 'both',
    tradition: 'All Akhadas & NTKMA',
    crowd: 'moderate',
    summary:
      'Ceremonial lowering of the sacred Dharma Dhwaj concluding the 21-month Simhastha Parva. The next Nashik Simhastha returns in 2039.',
    elderAdvice: 'Calm concluding ceremony.',
  },
];

export const AKHADAS: AkhadaInfo[] = [
  {
    name: 'Shri Panchadashnam Juna Akhada',
    tradition: 'Shaiva',
    bathingSite: 'Kushavarta Tirth, Trimbakeshwar',
    keyFeature: 'Largest Shaiva order with the largest contingent of Naga Sadhus; leads grand dawn processions.',
  },
  {
    name: 'Shri Panchayati Niranjani Akhada',
    tradition: 'Shaiva',
    bathingSite: 'Kushavarta Tirth, Trimbakeshwar',
    keyFeature: 'Prominent scholarly & ascetic Dashanami order with large Trimbak camps.',
  },
  {
    name: 'Shri Panchayati Mahanirvani Akhada',
    tradition: 'Shaiva',
    bathingSite: 'Kushavarta Tirth, Trimbakeshwar',
    keyFeature: 'Ancient Dashanami Sannyasi order central to Trimbakeshwar Shahi processions.',
  },
  {
    name: 'Shri Panchayati Atal, Avahan, Anand & Panchagni Akhadas',
    tradition: 'Shaiva',
    bathingSite: 'Kushavarta Tirth, Trimbakeshwar',
    keyFeature: 'Four historic Dashanami Shaiva orders participating together on 02 Aug, 31 Aug & 12 Sep 2027.',
  },
  {
    name: 'Shri Digambar Ani Akhada',
    tradition: 'Vaishnava',
    bathingSite: 'Ramtirth (Ramkund), Panchavati, Nashik',
    keyFeature: 'Major Bairagi Vaishnava order camping in Tapovan Sadhugram and marching to Ramkund.',
  },
  {
    name: 'Shri Nirvani Ani & Shri Nirmohi Ani Akhadas',
    tradition: 'Vaishnava',
    bathingSite: 'Ramtirth (Ramkund), Panchavati, Nashik',
    keyFeature: 'Two Vaishnava Ani orders bathing at Ramkund on 02 Aug, 31 Aug & 11 Sep 2027.',
  },
  {
    name: 'Shri Bada Udasin, Naya Udasin & Nirmal Panchayati Akhadas',
    tradition: 'Udasin & Nirmal',
    bathingSite: 'Kushavarta Tirth, Trimbakeshwar',
    keyFeature: 'Three Udasin & Nirmal monastic orders worshipping Guru Granth Sahib & Udasi lineage.',
  },
];

export const FACILITY_NODES: FacilityNode[] = [
  {
    id: 'ramtirth',
    name: 'Ramtirth / Ramkund Ghat',
    shortLabel: 'Ramtirth / Ramkund',
    labelPos: 'top',
    category: 'ghat',
    zone: 'Nashik Core (Panchavati)',
    subType: 'Primary Vaishnava Bathing Kund (Left Bank)',
    distanceNote: '0 km (Focal Point of Nashik Kumbh)',
    snanDayNote: 'Vaishnava Akhadas bathe first; public entry via barricaded one-way queues. Pedestrian-only (2–4 km approach).',
    mapX: 60,
    mapY: 46,
  },
  {
    id: 'kushavarta',
    name: 'Kushavarta Tirth & Trimbakeshwar Jyotirlinga',
    shortLabel: 'Kushavarta & Trimbak',
    labelPos: 'top',
    category: 'ghat',
    zone: 'Trimbakeshwar Hub',
    subType: 'Sacred Godavari Resurgence Tank & Jyotirlinga',
    distanceNote: '28–30 km west of Nashik via Trimbak Rd',
    snanDayNote: 'Shaiva & Naga Sadhu Akhadas bathe here (incl. exclusive 12 Sep bath). Inner town sealed to cars on Snan days.',
    mapX: 16,
    mapY: 50,
  },
  {
    id: 'gandhi-talao',
    name: 'Gandhi Talao & Ahilyabai Holkar Ghats',
    shortLabel: 'Gandhi Talao Ghat',
    labelPos: 'bottom',
    category: 'ghat',
    zone: 'Nashik Core (Panchavati)',
    subType: 'Left & Right Bank Ghats + 3-Bed Temp ICU',
    distanceNote: '0.3–0.6 km downstream of Ramkund',
    snanDayNote: 'Wider step frontage with safety chains and temporary 3-bed ICU medical camp nearby.',
    mapX: 67,
    mapY: 60,
  },
  {
    id: 'kapila-takli',
    name: 'Kapila Sangam, Takli Sangam & Tapovan Ghats',
    shortLabel: 'Kapila & Takli Sangam',
    labelPos: 'bottom',
    category: 'ghat',
    zone: 'Godavari Downstream / Tapovan',
    subType: 'Confluence Ghats + Temp ICU Camps',
    distanceNote: '2.2–3.5 km from Ramkund near Sadhugram',
    snanDayNote: 'Less bottlenecked than main Ramkund stone tank; directly beside the 377-acre Sadhugram camp grounds.',
    mapX: 80,
    mapY: 62,
  },
  {
    id: 'anandvalli',
    name: 'Anandvalli & Talkuteshwar Ghats',
    shortLabel: 'Anandvalli Ghat',
    labelPos: 'top',
    category: 'ghat',
    zone: 'Nashik Core (Panchavati)',
    subType: 'Upstream Left/Right Bank Ghats + Temp ICU',
    distanceNote: '2.5–4.5 km upstream towards Gangapur Rd',
    snanDayNote: 'Calm upstream Godavari access; convenient if staying on Gangapur Road or College Road.',
    mapX: 43,
    mapY: 38,
  },
  {
    id: 'sadhugram-tapovan',
    name: 'Tapovan Sadhugram (377-Acre Tent & Akhada Zone)',
    shortLabel: 'Tapovan Sadhugram',
    labelPos: 'top',
    category: 'temple',
    zone: 'Godavari Downstream / Tapovan',
    subType: 'Official Ascetic Township & Tent City Hub',
    distanceNote: '1.8–2.5 km east of Ramkund',
    snanDayNote: 'Houses Vaishnava Akhadas, free langars/annakshetras, official tents, and Tapovan Mela Hospital.',
    mapX: 80,
    mapY: 40,
  },
  {
    id: 'panchavati-temples',
    name: 'Kalaram Mandir, Sita Gufa & Kapaleshwar',
    shortLabel: 'Kalaram & Panchavati',
    labelPos: 'top',
    category: 'temple',
    zone: 'Nashik Core (Panchavati)',
    subType: 'Ramayana Heritage Precinct + OPD Clinics',
    distanceNote: '0.3–0.8 km from Ramkund',
    snanDayNote: 'Narrow old-city alleys; Sita Gufa has a tight narrow staircase (skip if claustrophobic or mobility-limited).',
    mapX: 60,
    mapY: 29,
  },
  {
    id: 'nashik-road-rail',
    name: 'Nashik Road Railway Station (NK)',
    shortLabel: 'Nashik Rd Rail (NK)',
    labelPos: 'bottom',
    category: 'transit',
    zone: 'Rail Corridor',
    subType: 'Primary Central Railway Hub + OPD Medical Post',
    distanceNote: '8–10 km SE of Ramkund · 38–40 km from Trimbak',
    snanDayNote: 'Walk ~200m to main road for Citilinc buses / shared autos to Panchavati or New CBS (for Trimbak MSRTC buses).',
    mapX: 86,
    mapY: 79,
  },
  {
    id: 'satellite-rail',
    name: 'Satellite Rail Stations: Deolali, Odha, Kherwadi & Kasbe Sukene',
    shortLabel: 'Deolali / Odha Rail',
    labelPos: 'top',
    category: 'transit',
    zone: 'Rail Corridor',
    subType: 'Mela Special Train Decongestion Terminals + 3-Bed Camps',
    distanceNote: '10–25 km around Nashik rail ring',
    snanDayNote: 'Used by Central Railway Kumbh Specials to split Mumbai (Deolali) and North/Bhusawal (Odha/Sukene) arrivals.',
    mapX: 91,
    mapY: 54,
  },
  {
    id: 'ozar-airport',
    name: 'Nashik (Ozar) Airport (ISK)',
    shortLabel: 'Ozar Airport (ISK)',
    labelPos: 'top',
    category: 'transit',
    zone: 'Outer Ring & Highways',
    subType: 'Domestic Airport (New 1,000 pax/hr Terminal) + Medical Camp',
    distanceNote: '20 km NE of Nashik city',
    snanDayNote: 'Limited direct flights; most international/pan-India flyers connect via Mumbai (170 km) or Pune (210 km).',
    mapX: 85,
    mapY: 16,
  },
  {
    id: 'inner-parking',
    name: 'Inner Parking Belt (Mahamarg, ISP Ground, Idgah Maidan, NMC School)',
    shortLabel: 'Inner Parking Belt',
    labelPos: 'bottom',
    category: 'parking_inner',
    zone: 'Outer Ring & Highways',
    subType: 'Tier-2 Inner Buffer Parking + OPD Clinics',
    distanceNote: '3–6 km ring from core ghats',
    snanDayNote: 'Accessible on moderate days; on Amrit Snan days private cars are held further out at Rajur Bahula / Moh / Dhakambe.',
    mapX: 46,
    mapY: 70,
  },
  {
    id: 'outer-park-ride',
    name: 'Outer Park & Ride Lots (Rajur Bahula, Chincholi, Bardi, Ramshej, Dhakambe, Tomato Market)',
    shortLabel: 'Outer Park & Ride Lots',
    labelPos: 'bottom',
    category: 'parking_outer',
    zone: 'Outer Ring & Highways',
    subType: 'Tier-1 Highway Holding Grounds + MSRTC Electric Shuttles',
    distanceNote: '8–16 km highway perimeter',
    snanDayNote: 'Mandatory park-and-ride for cars & tourist coaches arriving from Mumbai, Pune, Dhule, Sambhajinagar & Peth on Snan days.',
    mapX: 34,
    mapY: 84,
  },
  {
    id: 'hospitals-network',
    name: 'Mela Medical Grid (Civil, Bytco, Tapovan Hospital, Apollo, Ashoka Medicover, Sahyadri)',
    shortLabel: 'Hospitals & ICU Grid',
    labelPos: 'bottom',
    category: 'medical',
    zone: 'Nashik Core (Panchavati)',
    subType: 'Govt/NMC Hospitals, Multispeciality Care & 20+ Ghat OPD/ICU Posts',
    distanceNote: '0.2–6 km across all corridors',
    snanDayNote: 'Emergency Helpline 112. Temporary 3-bed ICU units operate right along Gandhi Talao, Talkuteshwar & Kapila ghats.',
    mapX: 50,
    mapY: 54,
  },
];

export const STAY_ZONES: StayZone[] = [
  {
    id: 'panchavati-dharamshala',
    name: 'Panchavati & Old Nashik Dharamshalas',
    tierType: 'Trust-Run Dharamshala / Ashram',
    distanceToRamkund: '5–15 min walk (0.3–1.2 km)',
    distanceToTrimbak: '28 km (via CBS shuttle)',
    peakTariffINR: '₹400 – ₹2,500 / night',
    offPeakTariffINR: '₹300 – ₹1,000 / night',
    bookBy: '5–6 months ahead (by Mar 2027)',
    inventoryNote: '18+ audited trust dharamshalas; strict gate timings & satvik rules.',
    accessibilityScore: 'Caution (Narrow Lanes / Stairs)',
    bestFor: ['Solo spiritual seekers', 'Budget devotees', 'Early-morning Snan walkers'],
    avoidIf: 'Travelling with elders 70+ or infants needing elevators & attached Western baths.',
    highlights: [
      'Shortest possible pre-dawn walk to Ramkund & Kalaram Temple',
      'Authentic ashram routine with bhajans and simple prasad meals',
      'Requires direct trust verification or advance offline/online registration',
    ],
    tags: ['solo'],
  },
  {
    id: 'panchavati-hotel',
    name: 'Panchavati / Old Nashik Hotels',
    tierType: 'Budget & Mid-Range City Hotel',
    distanceToRamkund: '10–25 min walk (0.8–2 km)',
    distanceToTrimbak: '28 km',
    peakTariffINR: '₹3,000 – ₹8,500+ / night',
    offPeakTariffINR: '₹1,500 – ₹3,500 / night',
    bookBy: '4–5 months ahead (by Apr 2027)',
    inventoryNote: '~180 hotels inside walking zone; fastest to sell out for 2 Aug & 31 Aug.',
    accessibilityScore: 'Moderate (Flat Walk / Shuttle)',
    bestFor: ['Families wanting Ramkund walkability', 'First-timers on 2N/3D Snan plans'],
    avoidIf: 'Expecting private car door-drop on Amrit Snan days (pedestrian-only NVZ).',
    highlights: [
      'Walk straight to Ramkund before dawn without depending on shuttle queues',
      'Many properties provide early-morning tea/milk before 4 AM snan departures',
      'Confirm ground-floor or lift availability before paying deposits',
    ],
    tags: ['family', 'solo'],
  },
  {
    id: 'sadhugram-tent-city',
    name: 'Tapovan Sadhugram & Approved Tent Cities',
    tierType: 'Government & 2-Acre+ Private Swiss Tents (Deluxe / Luxury / Royal)',
    distanceToRamkund: '1.5–3 km walk / Mela shuttle',
    distanceToTrimbak: '30 km',
    peakTariffINR: '₹1,500 – ₹12,000+ / night',
    offPeakTariffINR: '₹1,200 – ₹6,000 / night',
    bookBy: '3–4 months ahead (opens ~90 days prior)',
    inventoryNote: '377-acre Sadhugram plus NTKMA-permitted private tent cities (Mar–Dec 2027).',
    accessibilityScore: 'Moderate (Flat Walk / Shuttle)',
    bestFor: ['Immersive Kumbh atmosphere', 'NRI & comfort travellers (Royal/Luxury tents)', 'Small groups'],
    avoidIf: 'Operator cannot prove raised wooden platforms, waterproof roofing & NTKMA approval.',
    highlights: [
      'Deluxe (twin beds), Luxury (four-poster), and Royal (wooden deck sit-out) formats',
      'Meals on site, 24/7 camp security, medical post proximity & power backup',
      'Crucial monsoon check: insist on raised plinths above rainwater runoff',
    ],
    tags: ['tent', 'family', 'solo'],
  },
  {
    id: 'gangapur-college-rd',
    name: 'College Road, Gangapur Road & Mumbai Naka',
    tierType: 'Mid-Range, Business & Premium Hotels',
    distanceToRamkund: '4–8 km (15–30 min cab/shuttle)',
    distanceToTrimbak: '26–30 km',
    peakTariffINR: '₹5,000 – ₹18,000 / night',
    offPeakTariffINR: '₹2,800 – ₹7,500 / night',
    bookBy: '3–4 months ahead',
    inventoryNote: '25+ full-service premium hotels with elevators, generators & full restaurants.',
    accessibilityScore: 'High (Elevators & Cab Access)',
    bestFor: ['Senior citizens & toddlers', 'Comfort-first families', 'NRI guests'],
    avoidIf: 'Unwilling to walk the final 2–4 km from inner shuttle drop on Amrit Snan days.',
    highlights: [
      'Verified lifts, wide bathrooms, medical support & peaceful sleep away from loudspeakers',
      'Closest urban corridor to Anandvalli Ghat (quieter upstream Godavari bathing)',
      'Several premium hotels coordinate group Mela drop shuttles to inner perimeter',
    ],
    tags: ['elders', 'family'],
  },
  {
    id: 'nashik-road-area',
    name: 'Nashik Road Station Zone',
    tierType: 'Transit Hotels & Family Lodges',
    distanceToRamkund: '8–10 km (Citilinc bus / auto)',
    distanceToTrimbak: '38–40 km (via New CBS)',
    peakTariffINR: '₹2,000 – ₹6,000 / night',
    offPeakTariffINR: '₹1,200 – ₹3,000 / night',
    bookBy: '3 months ahead',
    inventoryNote: 'Best rail arrival base with Muktidham Temple & Sinnar Phata OPD clinics nearby.',
    accessibilityScore: 'High (Elevators & Cab Access)',
    bestFor: ['Short train-based 2N trips', 'Elders prioritizing easy station exit & quiet nights'],
    avoidIf: 'Attending 4 AM Ramkund bath without pre-arranged night transfer.',
    highlights: [
      'Zero bottleneck reaching morning trains or Deolali satellite station departures',
      'Direct Mumbai–Pune highway connectivity & lower peak price inflation than Panchavati',
    ],
    tags: ['elders', 'solo', 'family'],
  },
  {
    id: 'trimbakeshwar-town',
    name: 'Trimbakeshwar Town (Kushavarta Precinct)',
    tierType: 'Temple Lodges, Guesthouses & Trust Stays',
    distanceToRamkund: '28–30 km east',
    distanceToTrimbak: '0.2–1 km walk to Kushavarta & Temple',
    peakTariffINR: '₹2,000 – ₹6,500 / night',
    offPeakTariffINR: '₹1,000 – ₹3,000 / night',
    bookBy: '6 months ahead (strict scarcity)',
    inventoryNote: 'Only ~60 formal hotels in this compact hill town; heavy August rain & mist.',
    accessibilityScore: 'Caution (Narrow Lanes / Stairs)',
    bestFor: ['12 Sep Shaiva Amrit Snan (Naga Sadhus)', 'Tamrapatradhari Pitru Pujas'],
    avoidIf: 'General Vaishnava / Nashik visitors (better to stay in Nashik and do a non-Snan day trip).',
    highlights: [
      'Walkable to Kushavarta Kund and Trimbakeshwar Jyotirlinga dawn darshan',
      'Avoids the jammed 28 km Nashik–Trimbak corridor on 31 Aug & 12 Sep',
    ],
    tags: ['shaiva'],
  },
  {
    id: 'outskirts-villas',
    name: 'Outskirts Farmhouses, Villas & Shirdi/Igatpuri Corridor',
    tierType: 'Entire Villas, Resort Cottages & Homestays',
    distanceToRamkund: '10–45 km (Shirdi ~90 km)',
    distanceToTrimbak: '20–55 km',
    peakTariffINR: '₹2,500 – ₹15,000 (or ₹18k+ whole villa)',
    offPeakTariffINR: '₹1,800 – ₹8,000',
    bookBy: '3–4 months ahead',
    inventoryNote: 'Best per-head value for joint families of 8–15 travelling together.',
    accessibilityScore: 'High (Elevators & Cab Access)',
    bestFor: ['Joint families (10+ members) needing kitchen & common hall', 'Friend groups'],
    avoidIf: 'Solo travelers relying solely on late-night public transport.',
    highlights: [
      'Shared kitchen for home-cooked elder-friendly meals and flexible rest hours',
      'Easy access to outer highway parking & Sula/Someshwar monsoon circuits',
    ],
    tags: ['joint', 'family'],
  },
];

export const SEVEN_PAYMENT_CHECKS = [
  {
    title: '1. Verify Official / Legitimate Listing',
    detail:
      'Fake hotel & tent city clones spike before every Kumbh. Never wire money to unverified WhatsApp numbers; cross-check GST/address or NTKMA tent permissions.',
  },
  {
    title: '2. Confirm Actual Ghat & Shuttle Distance',
    detail:
      'Ignore vague claims like "near ghats." Ask for exact Google pin distance to Ramkund, Kushavarta, and the nearest official shuttle pickup stand.',
  },
  {
    title: '3. Check Amrit Snan Vehicle Restrictions',
    detail:
      'Private cabs cannot enter Panchavati or inner Trimbak on Snan days. Verify where your car can legally park and how much walking remains.',
  },
  {
    title: '4. Demand Written Cancellation & Reschedule Policy',
    detail:
      'Tithi adjustments or monsoon delays happen. Get refund rules in writing (aggregator bookings often carry 7-day windows; direct peak bookings can be non-refundable).',
  },
  {
    title: '5. Verify Monsoon & Utility Readiness (Especially Tents)',
    detail:
      'August–September brings heavy Nashik rain. Confirm raised wooden plinths, waterproof outer fly, hot water geyser, drinking water & generator backup.',
  },
  {
    title: '6. Confirm Exact Headcount, Beds & Elder Access',
    detail:
      'Verify elevator presence or ground-floor room allocation, Western toilets, and whether children/extra mattresses incur hidden check-in surcharges.',
  },
  {
    title: '7. Remember: Bathing & Ghat Entry Are 100% Free',
    detail:
      'The Government of Maharashtra issues NO paid "VIP Bathing Passes" for Ramkund or Kushavarta. Any site selling snan tickets is fraudulent.',
  },
];
