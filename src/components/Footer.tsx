import { PADAS_CONFIG } from '../config/padasConfig';
import { NAV_ITEMS } from '../data/padasData';

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#122D26] py-12 text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="font-display text-xl font-bold text-white">
              Riverbug Padas
            </a>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#F5F1E8]/72">
              Padas River rafting pages for Riverbug Padas, Sabah, Malaysia. Part of the larger
              Riverbug website.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wide text-[#D9C7A3]">Padas Sections</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#F5F1E8]/80 underline-offset-4 transition-colors hover:text-[#D9C7A3] hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="text-[#F5F1E8]/80 underline-offset-4 transition-colors hover:text-[#D9C7A3] hover:underline"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#D9C7A3]">
              Contact Placeholders
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#F5F1E8]/72">
              <li>{PADAS_CONFIG.whatsappDisplayPlaceholder}</li>
              <li>{PADAS_CONFIG.emailPlaceholder}</li>
              <li>{PADAS_CONFIG.socialPlaceholder}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-[#F5F1E8]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Riverbug Padas · Sabah, Malaysia</p>
          <p>Verify all placeholder media, map links, contacts, and PDF links before publishing.</p>
        </div>
      </div>
    </footer>
  );
}
