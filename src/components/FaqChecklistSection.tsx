import { useEffect, useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { FAQS, PACKING_ITEMS, type PackingItem } from '../data/padasData';

const STORAGE_KEY = 'riverbug-padas-packing-checklist-v1';
const GROUPS: PackingItem['group'][] = ['Wear', 'Bring', 'Optional / Confirm'];

export function FaqChecklistSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors (private browsing, quota limits).
    }
  }, [checkedIds]);

  const toggleChecklistItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => setCheckedIds([]);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="border-t border-[#183B32]/10 bg-[#F5F1E8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#397B63]">Frequently Asked Questions</p>
            <h2
              id="faqs-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-tight text-[#183B32]"
            >
              Know before you go
            </h2>

            <div className="mt-8 divide-y divide-[#183B32]/14 border-t border-b border-[#183B32]/14">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${faq.id}-panel`}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#183B32] transition-colors hover:text-[#397B63] sm:text-lg"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#397B63] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`${faq.id}-panel`}
                        role="region"
                        aria-label={faq.question}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#202824]/82 sm:text-base"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tickable Packing Checklist */}
          <aside
            aria-labelledby="packing-heading"
            className="lg:col-span-5"
          >
            <div className="rounded-sm border border-[#183B32]/14 bg-white p-6 sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#397B63]">Packing Checklist</p>
                  <h3
                    id="packing-heading"
                    className="mt-1 font-display text-2xl font-bold text-[#183B32]"
                  >
                    Tick as you pack
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetChecklist}
                  disabled={checkedIds.length === 0}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold text-[#397B63] transition-colors hover:bg-[#F5F1E8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <p className="mt-2 text-xs text-[#202824]/70 tabular-nums sm:text-sm">
                {checkedIds.length} of {PACKING_ITEMS.length} items checked · Saved on this device
              </p>

              <div className="mt-6 space-y-6">
                {GROUPS.map((group) => {
                  const items = PACKING_ITEMS.filter((item) => item.group === group);
                  return (
                    <div key={group}>
                      <h4 className="border-b border-[#183B32]/10 pb-2 text-xs font-semibold tracking-wide text-[#397B63]">
                        {group}
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {items.map((item) => {
                          const checked = checkedIds.includes(item.id);
                          return (
                            <li key={item.id}>
                              <label className="flex min-h-[40px] cursor-pointer items-start gap-3 rounded-sm px-1 py-1.5 transition-colors hover:bg-[#F5F1E8]/70">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleChecklistItem(item.id)}
                                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#183B32]"
                                />
                                <span className="text-sm leading-snug">
                                  <span
                                    className={`block ${
                                      checked
                                        ? 'text-[#202824]/50 line-through'
                                        : 'font-medium text-[#183B32]'
                                    }`}
                                  >
                                    {item.label}
                                  </span>
                                  {item.note && (
                                    <span className="mt-0.5 block text-xs text-[#202824]/60">
                                      {item.note}
                                    </span>
                                  )}
                                </span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
