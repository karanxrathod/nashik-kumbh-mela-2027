import { useState } from 'react';
import { AlertOctagon, ShieldAlert, Copy, Check, ExternalLink } from 'lucide-react';
import {
  FIRST_TIMER_MISTAKES,
  TRIMBAK_PUJAS,
  PHRASEBOOK,
  REFERENCE_SOURCES,
} from '../data/planningData';
import { Accordion } from './Accordion';

export function GuideSafetyPujas() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  function copyPhrase(idx: number, text: string) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-2xl p-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A3412]">
          Step 06 · Final Readiness, Safety &amp; References
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
          Safety Protocols, Pitfalls &amp; Trimbakeshwar Pujas
        </h1>
        <p className="text-sm text-[#44403C] max-w-3xl">
          Avoid the six classic first-timer mistakes and follow monsoon river protocols. Expand the
          drawers below for hereditary Trimbak pujas, Marathi/Hindi phrases, and verified sources.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 min-w-0 grid sm:grid-cols-2 gap-4">
          {FIRST_TIMER_MISTAKES.map((item, idx) => (
            <div key={item.mistake} className="glass-panel rounded-xl p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-bold text-[#9A3412] uppercase tracking-wider">
                <AlertOctagon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Pitfall 0{idx + 1}</span>
              </div>
              <h2 className="font-serif text-lg font-bold text-[#1C1917]">{item.mistake}</h2>
              <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">{item.fix}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 min-w-0 glass-panel rounded-2xl p-6 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#14535C]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
              Monsoon, River &amp; Health Rules
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-[#44403C]">
            <li>
              <strong>Hold Safety Chains on Ghats:</strong> August rains swell Godavari currents.
              Bathe strictly at open, lifeguard-supervised ghats.
            </li>
            <li>
              <strong>Drink Only Sealed / Filtered Water:</strong> Use free Mela kiosks or sealed
              bottles to prevent monsoon waterborne illness.
            </li>
            <li>
              <strong>Medical Posts on Foot:</strong> Temporary 3-bed ICU units &amp; OPD clinics
              operate at Gandhi Talao, Talkuteshwar, Kapila Sangam, Ramtirth &amp; Rail Stations. Call{' '}
              <strong>112</strong>.
            </li>
            <li>
              <strong>Zero Drones or Heavy Valuables:</strong> Follow one-way police barricades and
              ask consent before photographing Sadhus.
            </li>
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <Accordion
          title="Special Simhastha Pujas at Trimbakeshwar (Tamrapatradhari Purohits)"
          subtitle="Narayan Nagbali, Tripindi Shraddha, Kaal Sarp Dosh Shanti & Rudrabhishek timing guidance"
          badge="4 Rituals"
        >
          <p className="text-xs sm:text-sm text-[#44403C]">
            Ancestral and shanti pujas at Trimbakeshwar are performed by hereditary{' '}
            <strong>Tamrapatradhari Purohits</strong>. Always book on non-Amrit Snan dates.
          </p>
          <div className="grid md:grid-cols-2 gap-3 pt-1">
            {TRIMBAK_PUJAS.map((puja) => (
              <div key={puja.name} className="p-4 rounded-xl glass-panel-soft space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-sm text-[#1C1917]">{puja.name}</div>
                  <span className="text-[11px] font-semibold text-[#14535C]">{puja.duration}</span>
                </div>
                <p className="text-xs text-[#44403C]">{puja.purpose}</p>
                <p className="text-[11px] text-[#57534E]">{puja.note}</p>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion
          title="Essential Marathi & Hindi Pilgrim Phrasebook"
          subtitle="Tap-to-copy practical phrases for shared autos, shuttle stands & family meeting points"
          badge="Bilingual"
        >
          <div className="grid md:grid-cols-2 gap-3 pt-1">
            {PHRASEBOOK.map((p, idx) => (
              <div key={p.en} className="p-3.5 rounded-xl glass-panel-soft text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#1C1917]">{p.en}</span>
                  <button
                    type="button"
                    onClick={() => copyPhrase(idx, `${p.mr} (${p.hi})`)}
                    className="text-[#14535C] inline-flex items-center gap-1 font-semibold shrink-0"
                  >
                    {copiedIdx === idx ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {copiedIdx === idx ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="text-[#9A3412] font-medium">MR: {p.mr}</div>
                <div className="text-[#57534E]">HI: {p.hi}</div>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion
          title="All 10 Synthesized Reference Guides & Official Portals"
          subtitle="Direct links to the Maharashtra NTKMA portal, stay guides, puja guides & extended calendars"
          badge="10 Sources"
        >
          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            {REFERENCE_SOURCES.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl glass-panel-soft hover:bg-white/90 transition-colors flex flex-col justify-between gap-1.5"
              >
                <div className="text-xs font-bold text-[#1C1917] flex items-start justify-between gap-2">
                  <span>{src.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#14535C] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-[11px] text-[#57534E] leading-snug">{src.focus}</p>
              </a>
            ))}
          </div>
        </Accordion>
      </div>
    </div>
  );
}
