import { ArrowDownRight, Camera } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[92vh] items-end overflow-hidden bg-[#183B32] pt-20 text-white sm:min-h-[88vh]"
    >
      {/* Background Hero Media Placeholder with Topographic River Contours */}
      <div
        role="img"
        aria-label="Placeholder for Riverbug Padas hero photograph showing the historic Sabah State Railway and Grade III-IV white-water rapids on the Padas River."
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <svg
          aria-hidden="true"
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <rect width="1440" height="900" fill="#183B32" />
          <path
            d="M-60 660 C220 520, 420 760, 740 540 C1020 350, 1180 510, 1520 310"
            stroke="#397B63"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          <path
            d="M-60 560 C210 420, 440 650, 760 440 C1040 260, 1190 400, 1520 210"
            stroke="#D9C7A3"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M-60 760 C250 640, 450 850, 790 650 C1060 490, 1220 620, 1520 440"
            stroke="#D9C7A3"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
          <path
            d="M-60 460 C200 320, 430 530, 770 330 C1050 160, 1200 280, 1520 110"
            stroke="#397B63"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          <path
            d="M-60 860 C280 740, 510 920, 840 760 C1100 630, 1260 720, 1520 580"
            stroke="#397B63"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path
            d="M900 -40 C860 190, 1080 280, 940 520 C840 690, 960 820, 920 960"
            stroke="#D9C7A3"
            strokeOpacity="0.12"
            strokeWidth="1.25"
            strokeDasharray="10 12"
          />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-[#122D26]/95 via-[#183B32]/55 to-[#183B32]/30" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="animate-fade-up text-sm font-medium tracking-wide text-[#D9C7A3] sm:text-base">
              A Journey into Wild Sabah
            </p>
            <h1
              id="hero-title"
              className="animate-fade-up mt-3 font-display text-[clamp(2.75rem,6vw,5.25rem)] font-bold leading-[1.03] tracking-tight text-white"
            >
              Riverbug Padas
            </h1>
            <p className="animate-fade-up-delay mt-5 max-w-xl text-base leading-relaxed text-[#F5F1E8]/90 sm:text-lg">
              A historic train ride. Powerful Grade III-IV rapids. A place where time seems to
              stand still.
            </p>

            <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#packages"
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#D9C7A3] px-6 py-3 text-sm font-semibold text-[#183B32] whitespace-nowrap transition-colors hover:bg-white sm:text-base"
              >
                Explore Packages
              </a>
              <a
                href="#book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#F5F1E8]/45 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white/10 sm:text-base"
              >
                Book Your Adventure
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="animate-fade-up-delay-2 lg:col-span-5">
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-sm border border-dashed border-[#D9C7A3]/45 bg-[#122D26]/55 p-6 text-center backdrop-blur-[2px]">
              <Camera className="mb-3 h-7 w-7 text-[#D9C7A3]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#F5F1E8] sm:text-base">
                Hero Photo Placeholder
              </p>
              <p className="mt-1.5 max-w-[34ch] text-xs leading-relaxed text-[#D9C7A3]/90">
                Padas River Grade III-IV rapids or Sabah State Railway arrival. Replace with
                verified Riverbug photography (16:9 or 16:10).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-6 text-sm text-[#F5F1E8]/85">
          <span>Sabah, Malaysia</span>
          <span aria-hidden="true" className="text-[#D9C7A3]">·</span>
          <span>Grade III-IV Rapids</span>
          <span aria-hidden="true" className="text-[#D9C7A3]">·</span>
          <span>Ten Main Rapids</span>
          <span aria-hidden="true" className="text-[#D9C7A3]">·</span>
          <span>Minimum Age 12</span>
        </div>
      </div>
    </section>
  );
}
