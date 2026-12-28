import { useState } from 'react';
import { MapPin, ExternalLink, Info } from 'lucide-react';
import { PADAS_CONFIG, isConfiguredValue } from '../config/padasConfig';
import { STATION_LOCATIONS, type StationLocation } from '../data/padasData';

export function LocationsSection() {
  const [notice, setNotice] = useState<string | null>(null);

  const handlePlaceholderMap = (station: StationLocation) => {
    setNotice(
      `Google Maps link for ${station.name} is a placeholder. Add the verified URL in src/config/padasConfig.ts before launch.`
    );
  };

  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="border-t border-[#183B32]/10 bg-[#F5F1E8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#397B63]">Locations</p>
            <h2
              id="locations-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
            >
              Four stations along the route
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#202824]/80">
            Always check your booking confirmation for your exact meeting point and departure time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATION_LOCATIONS.map((station) => {
            const url = PADAS_CONFIG.stationMapUrls[station.key];
            const hasUrl = isConfiguredValue(url);

            return (
              <article
                key={station.key}
                className="flex flex-col justify-between rounded-sm border border-[#183B32]/14 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#397B63]">{station.role}</span>
                    <MapPin className="h-4 w-4 text-[#183B32]/60" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#183B32]">
                    {station.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#202824]/78">
                    {station.note}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#183B32]/10 pt-4">
                  {hasUrl ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#183B32] underline-offset-4 hover:text-[#397B63] hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlaceholderMap(station)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-left text-sm font-medium text-[#397B63] underline decoration-dashed underline-offset-4 transition-colors hover:text-[#183B32]"
                    >
                      Google Maps link placeholder
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex items-start justify-between gap-4 rounded-sm border border-[#397B63]/30 bg-white px-4 py-3 text-sm text-[#183B32]"
          >
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#397B63]" aria-hidden="true" />
              <p>{notice}</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 text-xs font-semibold text-[#397B63] underline-offset-2 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
