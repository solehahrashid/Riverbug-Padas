import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/padasData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-[#183B32]/12 bg-[#F5F1E8]/96 backdrop-blur-md text-[#183B32]'
          : 'border-white/12 bg-[#183B32]/82 backdrop-blur-sm text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 sm:text-xl"
        >
          Riverbug Padas
        </a>

        <nav
          aria-label="Padas River sections"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:underline ${
                scrolled
                  ? 'text-[#202824]/85 hover:text-[#183B32]'
                  : 'text-white/90 hover:text-[#D9C7A3]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#book"
            onClick={() => setMenuOpen(false)}
            className={`hidden items-center justify-center rounded-sm px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors sm:inline-flex ${
              scrolled
                ? 'bg-[#183B32] text-[#F5F1E8] hover:bg-[#397B63]'
                : 'bg-[#D9C7A3] text-[#183B32] hover:bg-white'
            }`}
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-padas-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-sm lg:hidden ${
              scrolled || menuOpen
                ? 'text-[#183B32] hover:bg-[#183B32]/8'
                : 'text-white hover:bg-white/12'
            }`}
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-padas-nav"
          aria-label="Mobile Padas River sections"
          className="border-t border-[#183B32]/12 bg-[#F5F1E8] px-4 py-4 lg:hidden"
        >
          <ul className="divide-y divide-[#183B32]/10">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center text-base font-medium text-[#183B32] transition-colors hover:text-[#397B63]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#book"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#183B32] px-5 py-3 text-base font-semibold text-[#F5F1E8] transition-colors hover:bg-[#397B63]"
              >
                Book Now
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
