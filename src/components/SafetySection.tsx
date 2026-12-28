import { ShieldCheck, AlertCircle, HeartPulse, CloudRain } from 'lucide-react';

export function SafetySection() {
  return (
    <section
      id="safety"
      aria-labelledby="safety-heading"
      className="border-t border-[#183B32]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#397B63]">Safety and Suitability</p>
          <h2
            id="safety-heading"
            className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
          >
            Prepared guides, informed guests
          </h2>
        </div>

        {/* Prominent Cancellation Commitment */}
        <div className="mt-10 rounded-sm bg-[#183B32] p-7 text-white sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9C7A3]/18 text-[#D9C7A3]">
              <CloudRain className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#D9C7A3]">Weather and water-level policy</p>
              <p className="mt-2 font-display text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl">
                If bad weather or unsafe water levels make conditions unsuitable, we cancel the
                tour. Guest safety comes first.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-sm border border-[#183B32]/14 bg-[#F5F1E8] p-6 sm:p-7">
            <ShieldCheck className="h-6 w-6 text-[#397B63]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-bold text-[#183B32]">
              Certified guides and gear
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#202824]/82 sm:text-base">
              Guides bring more than 20 years of rafting experience, with International Rafting
              Federation (IRF) certification. Certified equipment and a safety briefing are
              provided before every trip.
            </p>
          </div>

          <div className="rounded-sm border border-[#183B32]/14 bg-[#F5F1E8] p-6 sm:p-7">
            <AlertCircle className="h-6 w-6 text-[#397B63]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-bold text-[#183B32]">
              Age and fitness requirements
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#202824]/82 sm:text-base">
              Minimum age is 12. Participants must be physically fit, in good health, able to
              paddle actively, work as a team, and follow guide instructions. Previous experience
              is an advantage.
            </p>
          </div>

          <div className="rounded-sm border border-[#183B32]/14 bg-[#F5F1E8] p-6 sm:p-7">
            <HeartPulse className="h-6 w-6 text-[#397B63]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-bold text-[#183B32]">
              Medical suitability
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#202824]/82 sm:text-base">
              Guests with heart conditions are discouraged from joining. Anyone with a medical
              condition or unsure of their fitness should contact the team before booking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
