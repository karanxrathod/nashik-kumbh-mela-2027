import { ORIGIN_PROFILES } from '../data/planningData';

export type StayTierId = 'dharamshala' | 'tent' | 'midrange' | 'premium';
export type CurrencyCode = 'INR' | 'USD' | 'GBP' | 'EUR';
export type TravelMode = 'train' | 'flight' | 'road';

export const STAY_RATES: Record<StayTierId, { label: string; offPeak: number; peak: number }> = {
  dharamshala: { label: 'Dharamshala / Trust Room', offPeak: 1100, peak: 2200 },
  tent: { label: 'Sadhugram / Approved Swiss Tent', offPeak: 2800, peak: 5200 },
  midrange: { label: 'Mid-Range Hotel (Panchavati / Nashik Rd)', offPeak: 3500, peak: 7200 },
  premium: { label: 'Premium Hotel / Villa (Gangapur Rd)', offPeak: 7500, peak: 14500 },
};

export const FX_RATES: Record<CurrencyCode, { symbol: string; perINR: number }> = {
  INR: { symbol: '₹', perINR: 1 },
  USD: { symbol: '$', perINR: 0.0118 },
  GBP: { symbol: '£', perINR: 0.0093 },
  EUR: { symbol: '€', perINR: 0.011 },
};

export interface BudgetInput {
  originId: string;
  travelers: number;
  nights: number;
  stayTier: StayTierId;
  travelMode: TravelMode;
  isPeakAmrit: boolean;
}

export interface BudgetBreakdown {
  roomsNeeded: number;
  effectiveMode: TravelMode;
  stayCost: number;
  travelCost: number;
  foodCost: number;
  localShuttleCost: number;
  totalBudget: number;
  perPerson: number;
}

/**
 * Computes itemized INR trip cost estimates factoring room sharing, travel mode fallbacks,
 * and Amrit Snan accommodation/shuttle surges.
 */
export function calculateTripBudget(input: BudgetInput): BudgetBreakdown {
  const travelers = Math.max(1, Math.min(20, Math.round(input.travelers)));
  const nights = Math.max(1, Math.min(14, Math.round(input.nights)));
  const origin = ORIGIN_PROFILES.find((o) => o.id === input.originId) ?? ORIGIN_PROFILES[0];

  const roomsNeeded = Math.max(1, Math.ceil(travelers / 3));
  const nightlyRate = input.isPeakAmrit
    ? STAY_RATES[input.stayTier].peak
    : STAY_RATES[input.stayTier].offPeak;
  const stayCost = roomsNeeded * nights * nightlyRate;

  const effectiveMode: TravelMode =
    input.travelMode === 'flight' && origin.flightCostPerHead === 0 ? 'train' : input.travelMode;

  const travelCost =
    effectiveMode === 'train'
      ? origin.trainCostPerHead * 2 * travelers
      : effectiveMode === 'flight'
      ? origin.flightCostPerHead * 2 * travelers
      : origin.roadCostGroup * Math.max(1, Math.ceil(travelers / 5));

  const foodCost = travelers * (nights + 1) * (input.stayTier === 'premium' ? 1100 : 550);
  const localShuttleCost =
    travelers * (nights + 1) * (input.isPeakAmrit ? 450 : 280) + (nights >= 2 ? 1200 : 600);

  const totalBudget = stayCost + travelCost + foodCost + localShuttleCost;

  return {
    roomsNeeded,
    effectiveMode,
    stayCost,
    travelCost,
    foodCost,
    localShuttleCost,
    totalBudget,
    perPerson: Math.round(totalBudget / travelers),
  };
}

/**
 * Formats an INR value into the selected display currency using deterministic tabular symbols.
 */
export function formatCurrency(inrAmount: number, currency: CurrencyCode): string {
  const { symbol, perINR } = FX_RATES[currency];
  const converted = Math.round(inrAmount * perINR);
  return `${symbol}${converted.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')}`;
}
