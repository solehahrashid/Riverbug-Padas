import { ArrowRight, Check } from 'lucide-react';
import {
  MULTI_DAY_INCLUSIONS,
  MULTI_DAY_PACKAGES,
  type EnquiryPackageId,
} from '../data/padasData';
import { PlaceholderMedia } from './PlaceholderMedia';

type MultiDaySectionProps = {
  onSelectPackage: (pkgId: EnquiryPackageId) => void;
};

export function MultiDaySection({ onSelectPackage }: MultiDaySectionProps) {
  return (
    <section
      id="multi-day"
      aria-labelledby="multi-day-heading"
      className="border-t border-[#183B32]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#397B63]">
              Multi-Day Adventures · Minimum 2 guests
            </p>
            <h2
              id="multi-day-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
            >
              Stay overnight at Pangi Basecamp
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#202824]/75">
            1-guest bookings are not available for multi-day packages. Please confirm exact
            schedules and activity inclusions with reservations before booking.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {MULTI_DAY_PACKAGES.map((pkg, idx) => (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-sm border border-[#183B32]/14 bg-[#F5F1E8]"
            >
              <PlaceholderMedia
                label={pkg.photoLabel}
                alt={pkg.photoAlt}
                aspect="aspect-[16/10]"
                tone={idx === 0 ? 'forest' : 'river'}
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-[#397B63]">
                      {pkg.duration} · Minimum {pkg.minGuests} guests
                    </p>
                    <p className="font-display text-2xl font-bold tabular-nums text-[#183B32]">
                      RM{pkg.pricePerPerson}
                      <span className="ml-1 font-sans text-xs font-normal text-[#202824]/70">
                        per person
                      </span>
                    </p>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#183B32] sm:text-3xl">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#202824]/78 sm:text-base">
                    Detailed day-by-day timing and route notes are confirmed directly with the
                    Riverbug reservations team upon enquiry.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#183B32] px-5 py-3 text-sm font-semibold text-[#F5F1E8] whitespace-nowrap transition-colors hover:bg-[#397B63] sm:w-auto sm:self-start"
                >
                  Enquire About {pkg.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-sm border border-[#183B32]/14 bg-[#F5F1E8] p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold text-[#183B32] sm:text-xl">
            Both multi-day packages include
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {MULTI_DAY_INCLUSIONS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#202824] sm:text-base">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#397B63]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[#183B32]/10 pt-4 text-xs text-[#202824]/70 sm:text-sm">
            Note: Additional overnight activities (such as riverside fishing, native cooking, or
            Murut-inspired social celebrations) must be confirmed with the team for your stay.
          </p>
        </div>
      </div>
    </section>
  );
}
