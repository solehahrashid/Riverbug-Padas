import { useState, type KeyboardEvent } from 'react';
import { CAMPS, type CampId } from '../data/padasData';
import { PlaceholderMedia } from './PlaceholderMedia';

export function CampsSection() {
  const [activeCamp, setActiveCamp] = useState<CampId>('pangie');
  const current = CAMPS.find((c) => c.id === activeCamp) ?? CAMPS[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx = (idx + 1) % CAMPS.length;
      setActiveCamp(CAMPS[nextIdx].id);
    }
  };

  return (
    <section
      id="camps"
      aria-labelledby="camps-heading"
      className="border-t border-[#183B32]/10 bg-[#F5F1E8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#397B63]">Riverside Camps</p>
            <h2
              id="camps-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
            >
              Pangie and Rayoh Station Camps
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select Riverbug Padas camp"
            className="inline-flex w-full rounded-sm border border-[#183B32]/18 bg-white p-1 sm:w-auto"
          >
            {CAMPS.map((camp, idx) => {
              const selected = camp.id === activeCamp;
              return (
                <button
                  key={camp.id}
                  id={`camp-tab-${camp.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`camp-panel-${camp.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveCamp(camp.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`min-h-[44px] flex-1 rounded-sm px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-5 ${
                    selected
                      ? 'bg-[#183B32] text-[#F5F1E8]'
                      : 'text-[#183B32] hover:bg-[#F5F1E8]'
                  }`}
                >
                  {camp.name}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`camp-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`camp-tab-${current.id}`}
          className="mt-10"
        >
          <div className="mb-8 flex flex-col gap-2 border-b border-[#183B32]/12 pb-6 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#397B63]">{current.role}</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#183B32]">
                {current.name}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#202824]/80 sm:text-base">
              {current.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {current.facilities.map((facility, idx) => (
              <figure key={facility.id} className="flex flex-col">
                <div className="overflow-hidden rounded-sm">
                  <PlaceholderMedia
                    label={`${current.name} · ${facility.label}`}
                    alt={facility.alt}
                    aspect="aspect-[4/3]"
                    tone={idx % 2 === 0 ? 'sand' : 'river'}
                    compact
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="block font-display text-base font-bold text-[#183B32]">
                    {facility.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#202824]/72 sm:text-sm">
                    {facility.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
