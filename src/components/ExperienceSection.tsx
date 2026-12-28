import { EXPERIENCE_HIGHLIGHTS, OVERNIGHT_ACTIVITIES } from '../data/padasData';
import { PlaceholderMedia } from './PlaceholderMedia';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#F5F1E8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#397B63]">The Padas Experience</p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
          >
            Railway, rapids, and riverside stay
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#202824]/80 sm:text-lg">
            Every trip into the Padas gorge combines historic rail travel, continuous white-water
            action, and the option to linger overnight along the river.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {EXPERIENCE_HIGHLIGHTS.map((item, idx) => (
            <article key={item.index} className="flex flex-col">
              <div className="overflow-hidden rounded-sm">
                <PlaceholderMedia
                  label={item.photoLabel}
                  alt={item.photoAlt}
                  aspect={item.aspect}
                  tone={idx === 1 ? 'river' : idx === 2 ? 'sand' : 'forest'}
                />
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-sm font-semibold tabular-nums text-[#397B63]">
                  {item.index}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#183B32]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 text-base leading-relaxed text-[#202824]/80">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-sm border border-[#183B32]/14 bg-white p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#397B63]">Overnight guests only</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#183B32]">
                Riverside cultural evenings
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#202824]/75 sm:text-base">
                These activities are reserved for overnight stays only. Please confirm with the
                Riverbug team which activities your specific stay includes before booking.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {OVERNIGHT_ACTIVITIES.map((activity, idx) => (
                <li
                  key={activity}
                  className="border-t border-[#183B32]/15 pt-4 text-sm font-medium text-[#183B32] sm:text-base"
                >
                  <span className="block text-xs tabular-nums text-[#397B63]">
                    0{idx + 1}
                  </span>
                  <span className="mt-1 block">{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
