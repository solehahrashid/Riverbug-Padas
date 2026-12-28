import { Check, ArrowRight } from 'lucide-react';
import {
  DAY_PACKAGES,
  PACKAGE_INCLUSIONS,
  type DayPackage,
  type EnquiryPackageId,
} from '../data/padasData';

type PackagesSectionProps = {
  onSelectPackage: (pkgId: EnquiryPackageId) => void;
};

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const formatPrice = (value: number | null) =>
    value === null ? 'Not available' : `RM${value}`;

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="bg-[#F5F1E8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#397B63]">
              Rafting Packages · RM per person
            </p>
            <h2
              id="packages-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
            >
              Choose your station and transfer
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#202824]/75">
            Hotel transfers are included only in the two KK hotel transfer packages.
          </p>
        </div>

        {/* Four Package Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {DAY_PACKAGES.map((pkg: DayPackage) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded-sm border border-[#183B32]/14 bg-white p-6 transition-colors hover:border-[#397B63]"
            >
              <div>
                <p className="text-xs font-medium text-[#397B63]">
                  {pkg.station} Station · {pkg.includesTransfer ? 'KK hotel transfer' : 'Self-drive meet'}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#183B32]">
                  {pkg.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202824]/75">
                  {pkg.summary}
                </p>

                <dl className="mt-6 divide-y divide-[#183B32]/10 border-t border-b border-[#183B32]/10 text-sm">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#202824]/75">1 guest</dt>
                    <dd
                      className={`font-semibold tabular-nums ${
                        pkg.oneGuest === null ? 'text-[#202824]/50' : 'text-[#183B32]'
                      }`}
                    >
                      {formatPrice(pkg.oneGuest)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#202824]/75">2 guests</dt>
                    <dd className="font-semibold tabular-nums text-[#183B32]">
                      {formatPrice(pkg.twoGuests)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#202824]/75">
                      {pkg.includesTransfer ? '3 or more guests' : '2 or more guests'}
                    </dt>
                    <dd className="font-semibold tabular-nums text-[#183B32]">
                      {formatPrice(pkg.threePlusGuests)}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg.id)}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#183B32] px-4 py-2.5 text-sm font-semibold text-[#F5F1E8] whitespace-nowrap transition-colors hover:bg-[#397B63]"
              >
                Select for Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Shared Inclusions */}
        <div className="mt-10 rounded-sm border border-[#183B32]/14 bg-[#EDE6D6]/70 p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold text-[#183B32] sm:text-xl">
            All four rafting packages include
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {PACKAGE_INCLUSIONS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#202824] sm:text-base">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#397B63]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile-friendly Comparison Table */}
        <div className="mt-14">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-bold text-[#183B32]">
              Package comparison table
            </h3>
            <p className="text-xs text-[#202824]/65 sm:text-sm">
              Prices in RM per person · Scroll horizontally on smaller screens if needed
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-sm border border-[#183B32]/14 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison of Riverbug Padas day rafting packages in Malaysian Ringgit per person
              </caption>
              <thead>
                <tr className="border-b border-[#183B32]/14 bg-[#183B32] text-[#F5F1E8]">
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Package
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Station
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    KK Hotel Transfer
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right font-semibold tabular-nums">
                    1 Guest
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right font-semibold tabular-nums">
                    2 Guests
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold tabular-nums">
                    3+ Guests
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#183B32]/10">
                {DAY_PACKAGES.map((pkg) => (
                  <tr key={pkg.id} className="transition-colors hover:bg-[#F5F1E8]/60">
                    <th scope="row" className="px-5 py-4 font-semibold text-[#183B32]">
                      {pkg.name}
                    </th>
                    <td className="px-4 py-4 text-[#202824]/80">{pkg.station}</td>
                    <td className="px-4 py-4 text-[#202824]/80">
                      {pkg.includesTransfer ? 'Included' : 'Not included'}
                    </td>
                    <td
                      className={`px-4 py-4 text-right tabular-nums ${
                        pkg.oneGuest === null
                          ? 'text-[#202824]/50'
                          : 'font-medium text-[#183B32]'
                      }`}
                    >
                      {formatPrice(pkg.oneGuest)}
                    </td>
                    <td className="px-4 py-4 text-right font-medium tabular-nums text-[#183B32]">
                      {formatPrice(pkg.twoGuests)}
                    </td>
                    <td className="px-5 py-4 text-right font-medium tabular-nums text-[#183B32]">
                      {formatPrice(pkg.threePlusGuests)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
