import { AlertTriangle } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/padasData';

export function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="bg-[#183B32] py-16 text-[#F5F1E8] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm font-medium text-[#D9C7A3]">Journey Timeline</p>
            <h2
              id="journey-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-tight text-white"
            >
              From station platform to Rayoh Camp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F5F1E8]/80">
              Your full day follows the historic Sabah State Railway schedule alongside the Padas
              River.
            </p>

            <div className="mt-8 rounded-sm border border-[#D9C7A3]/35 bg-[#122D26] p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D9C7A3]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#D9C7A3]">
                    Important railway notice
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]/88">
                    Railway operations may change departure locations and times, even on the day.
                    Returning to a different station cannot be arranged. Return times are
                    estimates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ol className="divide-y divide-white/14 lg:col-span-8">
            {JOURNEY_STEPS.map((item) => (
              <li
                key={item.step}
                className="grid grid-cols-1 gap-2 py-7 first:pt-0 sm:grid-cols-12 sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-4 sm:flex-col sm:gap-1">
                  <span className="font-display text-2xl font-bold tabular-nums text-[#D9C7A3]">
                    {item.step}
                  </span>
                  <span className="text-xs leading-snug text-[#F5F1E8]/70 sm:text-sm">
                    {item.timing}
                  </span>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#F5F1E8]/82">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
