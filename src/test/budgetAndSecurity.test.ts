import { describe, expect, it } from 'vitest';
import { calculateTripBudget, formatCurrency } from '../utils/budget';
import {
  escapeXml,
  sanitizeCardField,
  safeStorageGet,
  safeStorageSet,
} from '../utils/security';

describe('calculateTripBudget', () => {
  it('calculates peak surge, room splitting, and Mumbai flight fallback to train', () => {
    const result = calculateTripBudget({
      originId: 'mumbai',
      travelers: 4,
      nights: 3,
      stayTier: 'midrange',
      travelMode: 'flight', // Mumbai has no domestic flight to Ozar in model -> falls back to train
      isPeakAmrit: true,
    });

    expect(result.effectiveMode).toBe('train');
    expect(result.roomsNeeded).toBe(2);
    expect(result.stayCost).toBe(2 * 3 * 7200);
    expect(result.travelCost).toBe(550 * 2 * 4);
    expect(result.totalBudget).toBeGreaterThan(result.stayCost + result.travelCost);
    expect(result.perPerson).toBe(Math.round(result.totalBudget / 4));
  });

  it('reduces stay and shuttle costs for off-peak Parvasnan dates', () => {
    const peak = calculateTripBudget({
      originId: 'delhi',
      travelers: 2,
      nights: 2,
      stayTier: 'tent',
      travelMode: 'flight',
      isPeakAmrit: true,
    });
    const calm = calculateTripBudget({
      originId: 'delhi',
      travelers: 2,
      nights: 2,
      stayTier: 'tent',
      travelMode: 'flight',
      isPeakAmrit: false,
    });

    expect(peak.effectiveMode).toBe('flight');
    expect(calm.totalBudget).toBeLessThan(peak.totalBudget);
  });

  it('formats INR and converted NRI currencies cleanly', () => {
    expect(formatCurrency(38100, 'INR')).toBe('₹38,100');
    expect(formatCurrency(10000, 'USD')).toBe('$118');
    expect(formatCurrency(10000, 'GBP')).toBe('£93');
    expect(formatCurrency(10000, 'EUR')).toBe('€110');
  });
});

describe('security utilities', () => {
  it('escapes XML/SVG metacharacters and strips control chars to prevent injection', () => {
    const malicious = '<script>alert("xss")</script>\u0000 & \'test\'';
    const escaped = escapeXml(malicious, 100);
    expect(escaped).not.toContain('<');
    expect(escaped).not.toContain('>');
    expect(escaped).not.toContain('\u0000');
    expect(escaped).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
    expect(escaped).toContain('&amp; &#39;test&#39;');
  });

  it('clamps field length and strips ASCII control chars', () => {
    expect(sanitizeCardField('Hello\n\tWorld', 8)).toBe('HelloWor');
  });

  it('safely validates localStorage JSON and falls back on malformed or invalid schemas', () => {
    const isStringArray = (v: unknown): v is string[] =>
      Array.isArray(v) && v.every((i) => typeof i === 'string');

    window.localStorage.setItem('bad_json', '{broken');
    expect(safeStorageGet('bad_json', isStringArray, ['fallback'])).toEqual(['fallback']);

    window.localStorage.setItem('bad_shape', JSON.stringify({ __proto__: 'bad', count: 1 }));
    expect(safeStorageGet('bad_shape', isStringArray, ['fallback'])).toEqual(['fallback']);

    safeStorageSet('good_data', ['rain1', 'doc1']);
    expect(safeStorageGet('good_data', isStringArray, [])).toEqual(['rain1', 'doc1']);
  });
});
