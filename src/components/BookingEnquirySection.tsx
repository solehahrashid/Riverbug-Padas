import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  FileDown,
  Info,
  MessageCircle,
} from 'lucide-react';
import { PADAS_CONFIG, isConfiguredValue } from '../config/padasConfig';
import {
  DAY_PACKAGES,
  MULTI_DAY_PACKAGES,
  estimatePricePerPerson,
  getPackageDisplayName,
  isSingleGuestBlocked,
  type EnquiryPackageId,
  type StationChoice,
} from '../data/padasData';

type BookingEnquirySectionProps = {
  selectedPackageFromPage: EnquiryPackageId | null;
  selectionTimestamp: number;
};

type TransferOption = 'yes' | 'no' | 'confirm';

type FormErrors = Partial<Record<
  'name' | 'email' | 'phone' | 'travelDate' | 'guests' | 'packageId',
  string
>>;

export function BookingEnquirySection({
  selectedPackageFromPage,
  selectionTimestamp,
}: BookingEnquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [guests, setGuests] = useState<string>('2');
  const [station, setStation] = useState<StationChoice>('Beaufort');
  const [packageId, setPackageId] = useState<EnquiryPackageId>('beaufort-meet');
  const [hotelTransfer, setHotelTransfer] = useState<TransferOption>('no');
  const [isGroupBooking, setIsGroupBooking] = useState(false);
  const [requests, setRequests] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [liabilityNotice, setLiabilityNotice] = useState(false);

  const guestCount = Math.max(0, Number.parseInt(guests, 10) || 0);
  const singleGuestBlocked = isSingleGuestBlocked(packageId);

  // Sync package choice clicked from Packages or Multi-Day sections.
  useEffect(() => {
    if (!selectedPackageFromPage) return;
    setPackageId(selectedPackageFromPage);
    setPreparedMessage(null);
    setErrors({});

    if (selectedPackageFromPage === 'group-enquiry') {
      setIsGroupBooking(true);
      setHotelTransfer('confirm');
      return;
    }

    setIsGroupBooking(false);
    const dayPkg = DAY_PACKAGES.find((p) => p.id === selectedPackageFromPage);
    if (dayPkg) {
      setStation(dayPkg.station);
      setHotelTransfer(dayPkg.includesTransfer ? 'yes' : 'no');
      if (dayPkg.includesTransfer && (Number.parseInt(guests, 10) || 0) < 2) {
        setGuests('2');
      }
      return;
    }

    const multiPkg = MULTI_DAY_PACKAGES.find((m) => m.id === selectedPackageFromPage);
    if (multiPkg) {
      setHotelTransfer('no');
      if ((Number.parseInt(guests, 10) || 0) < 2) {
        setGuests('2');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPackageFromPage, selectionTimestamp]);

  const handlePackageChange = (nextPkg: EnquiryPackageId) => {
    setPackageId(nextPkg);
    setPreparedMessage(null);
    setErrors((prev) => ({ ...prev, guests: undefined, packageId: undefined }));

    if (nextPkg === 'group-enquiry') {
      setIsGroupBooking(true);
      setHotelTransfer('confirm');
      return;
    }

    const dayPkg = DAY_PACKAGES.find((p) => p.id === nextPkg);
    if (dayPkg) {
      setStation(dayPkg.station);
      setHotelTransfer(dayPkg.includesTransfer ? 'yes' : 'no');
    } else {
      setHotelTransfer('no');
    }
  };

  const handleStationChange = (nextStation: StationChoice) => {
    setStation(nextStation);
    setPreparedMessage(null);
    if (packageId === 'group-enquiry') return;
    const isDay = DAY_PACKAGES.some((p) => p.id === packageId);
    if (isDay) {
      const wantsTransfer = hotelTransfer === 'yes';
      const nextDayId: EnquiryPackageId =
        nextStation === 'Beaufort'
          ? wantsTransfer
            ? 'beaufort-transfer'
            : 'beaufort-meet'
          : wantsTransfer
            ? 'tenom-transfer'
            : 'tenom-meet';
      setPackageId(nextDayId);
    }
  };

  const handleTransferChange = (nextTransfer: TransferOption) => {
    setHotelTransfer(nextTransfer);
    setPreparedMessage(null);
    if (packageId === 'group-enquiry') return;
    const isDay = DAY_PACKAGES.some((p) => p.id === packageId);
    if (isDay && (nextTransfer === 'yes' || nextTransfer === 'no')) {
      const nextDayId: EnquiryPackageId =
        station === 'Beaufort'
          ? nextTransfer === 'yes'
            ? 'beaufort-transfer'
            : 'beaufort-meet'
          : nextTransfer === 'yes'
            ? 'tenom-transfer'
            : 'tenom-meet';
      setPackageId(nextDayId);
    }
  };

  const handleGroupToggle = (checked: boolean) => {
    setIsGroupBooking(checked);
    setPreparedMessage(null);
    if (checked && packageId !== 'group-enquiry') {
      // Allow keeping a specific package or switching to generic group enquiry.
    } else if (!checked && packageId === 'group-enquiry') {
      setPackageId(station === 'Beaufort' ? 'beaufort-meet' : 'tenom-meet');
      setHotelTransfer('no');
    }
  };

  const perPersonEstimate = useMemo(
    () => estimatePricePerPerson(packageId, guestCount),
    [packageId, guestCount]
  );

  const estimatedTotal =
    perPersonEstimate !== null && guestCount > 0 ? perPersonEstimate * guestCount : null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      next.name = 'Please enter your full name.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
    }

    if (!/^[+\d\s()-]{7,20}$/.test(trimmedPhone)) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!travelDate) {
      next.travelDate = 'Please select your preferred travel date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${travelDate}T00:00:00`);
      if (Number.isNaN(chosen.getTime()) || chosen < today) {
        next.travelDate = 'Please choose today or a future date.';
      }
    }

    if (!Number.isFinite(guestCount) || guestCount < 1) {
      next.guests = 'Please enter at least 1 guest.';
    } else if (singleGuestBlocked && guestCount === 1) {
      next.guests =
        '1-guest bookings are not available for transfer or multi-day packages. Please enter 2 or more guests, or choose a Meet at Beaufort / Meet at Tenom package.';
    }

    return next;
  };

  const buildWhatsAppMessage = (): string => {
    const transferLabel =
      hotelTransfer === 'yes'
        ? 'Yes (return KK hotel transfer)'
        : hotelTransfer === 'no'
          ? 'No (self-drive / meet at station)'
          : 'Please advise';

    const lines = [
      'Hello Riverbug Padas, I would like to enquire about a Padas River rafting trip.',
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred Date: ${travelDate}`,
      `Number of Guests: ${guestCount}`,
      `Group Booking: ${isGroupBooking ? 'Yes' : 'No'}`,
      `Departure Station: ${station}`,
      `Package: ${getPackageDisplayName(packageId)}`,
      `Hotel Transfer: ${transferLabel}`,
    ];

    if (perPersonEstimate !== null && estimatedTotal !== null) {
      lines.push(
        `Displayed Rate Estimate (subject to confirmation): RM${perPersonEstimate} per person (RM${estimatedTotal} total for ${guestCount})`
      );
    }

    if (requests.trim()) {
      lines.push(`Special Requests / Notes: ${requests.trim()}`);
    }

    lines.push(
      '',
      'Please confirm availability, meeting point/time, included activities, and payment instructions.'
    );

    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setCopied(false);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const message = buildWhatsAppMessage();
    setPreparedMessage(message);
  };

  const hasWhatsAppNumber = isConfiguredValue(PADAS_CONFIG.whatsappNumberPlaceholder);
  const whatsAppHref = preparedMessage
    ? `https://wa.me/${PADAS_CONFIG.whatsappNumberPlaceholder}?text=${encodeURIComponent(
        preparedMessage
      )}`
    : '#';

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const hasLiabilityUrl = isConfiguredValue(PADAS_CONFIG.liabilityFormUrlPlaceholder);

  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="border-t border-[#183B32]/10 bg-[#183B32] py-16 text-[#F5F1E8] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Context & Liability Placeholder */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#D9C7A3]">Booking Enquiry</p>
            <h2
              id="book-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-white"
            >
              Send your trip enquiry via WhatsApp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F5F1E8]/82">
              This form prepares a prefilled WhatsApp enquiry for the Riverbug Padas team.
              Submitting here does not confirm a booking or process payment.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm leading-relaxed text-[#F5F1E8]/82">
              <p>
                <strong className="font-semibold text-[#D9C7A3]">Minimum guest rule:</strong>{' '}
                1-guest bookings are not available for return KK hotel transfer packages or
                multi-day adventures.
              </p>
              <p>
                <strong className="font-semibold text-[#D9C7A3]">Health & flight notice:</strong>{' '}
                Mention any medical conditions, swimming concerns, or same-day flight plans in the
                requests field before confirming.
              </p>
              <p>
                <strong className="font-semibold text-[#D9C7A3]">WhatsApp contact:</strong>{' '}
                {hasWhatsAppNumber
                  ? PADAS_CONFIG.whatsappNumberPlaceholder
                  : PADAS_CONFIG.whatsappDisplayPlaceholder}
              </p>
            </div>

            {/* Liability Release Form Download Placeholder */}
            <div className="mt-8 rounded-sm border border-[#D9C7A3]/30 bg-[#122D26] p-5">
              <h3 className="font-display text-lg font-bold text-white">
                Liability release form
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]/78">
                Download link placeholder for guests to review before their trip. The official
                Riverbug PDF is not hosted here yet.
              </p>
              {hasLiabilityUrl ? (
                <a
                  href={PADAS_CONFIG.liabilityFormUrlPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#D9C7A3] px-4 py-2 text-sm font-semibold text-[#D9C7A3] transition-colors hover:bg-[#D9C7A3] hover:text-[#183B32]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Liability Release Form (PDF)
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setLiabilityNotice(true)}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-dashed border-[#D9C7A3]/60 px-4 py-2 text-left text-sm font-semibold text-[#D9C7A3] transition-colors hover:bg-white/8"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Liability Release Form PDF (Placeholder)
                </button>
              )}

              {liabilityNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-xs leading-relaxed text-[#D9C7A3]/90"
                >
                  Placeholder only: attach the official Riverbug liability release PDF URL in{' '}
                  <code>src/config/padasConfig.ts</code> before launch.
                </p>
              )}
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm bg-[#F5F1E8] p-6 text-[#202824] sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-name" className="block text-sm font-semibold text-[#183B32]">
                    Full name <span className="text-[#397B63]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 text-xs font-medium text-[#8B2E24]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-email" className="block text-sm font-semibold text-[#183B32]">
                    Email address <span className="text-[#397B63]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 text-xs font-medium text-[#8B2E24]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-[#183B32]">
                    Phone / WhatsApp <span className="text-[#397B63]">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                    placeholder="+60 ..."
                  />
                  {errors.phone && (
                    <p id="err-phone" className="mt-1.5 text-xs font-medium text-[#8B2E24]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-date" className="block text-sm font-semibold text-[#183B32]">
                    Travel date <span className="text-[#397B63]">*</span>
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    aria-invalid={Boolean(errors.travelDate)}
                    aria-describedby={errors.travelDate ? 'err-date' : undefined}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                  />
                  {errors.travelDate && (
                    <p id="err-date" className="mt-1.5 text-xs font-medium text-[#8B2E24]">
                      {errors.travelDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-package" className="block text-sm font-semibold text-[#183B32]">
                    Package <span className="text-[#397B63]">*</span>
                  </label>
                  <select
                    id="enquiry-package"
                    value={packageId}
                    onChange={(e) => handlePackageChange(e.target.value as EnquiryPackageId)}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                  >
                    <optgroup label="Day Rafting Packages">
                      {DAY_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Multi-Day Adventures (min 2 guests)">
                      {MULTI_DAY_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} ({pkg.duration}) — RM{pkg.pricePerPerson} per person
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Groups">
                      <option value="group-enquiry">Group Booking Enquiry</option>
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-station" className="block text-sm font-semibold text-[#183B32]">
                    Departure station
                  </label>
                  <select
                    id="enquiry-station"
                    value={station}
                    onChange={(e) => handleStationChange(e.target.value as StationChoice)}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                  >
                    <option value="Beaufort">Beaufort Station</option>
                    <option value="Tenom">Tenom Station</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-guests" className="block text-sm font-semibold text-[#183B32]">
                    Number of guests <span className="text-[#397B63]">*</span>
                  </label>
                  <input
                    id="enquiry-guests"
                    type="number"
                    min={1}
                    max={100}
                    value={guests}
                    onChange={(e) => {
                      setGuests(e.target.value);
                      setPreparedMessage(null);
                      if (errors.guests) setErrors((prev) => ({ ...prev, guests: undefined }));
                    }}
                    aria-invalid={Boolean(errors.guests) || (singleGuestBlocked && guestCount === 1)}
                    aria-describedby="guests-helper"
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                  />
                  {errors.guests ? (
                    <p id="guests-helper" className="mt-1.5 text-xs font-medium text-[#8B2E24]">
                      {errors.guests}
                    </p>
                  ) : singleGuestBlocked && guestCount === 1 ? (
                    <p
                      id="guests-helper"
                      className="mt-1.5 flex items-start gap-1 text-xs font-medium text-[#8B2E24]"
                    >
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        Minimum 2 guests required for this package. Increase guests or choose a
                        Meet at Beaufort / Meet at Tenom package.
                      </span>
                    </p>
                  ) : (
                    <p id="guests-helper" className="mt-1.5 text-xs text-[#202824]/65">
                      Minimum age 12.{' '}
                      {singleGuestBlocked
                        ? 'Minimum 2 guests for selected package.'
                        : '1 guest allowed for self-drive Meet packages.'}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-transfer" className="block text-sm font-semibold text-[#183B32]">
                    Hotel transfer (Kota Kinabalu)
                  </label>
                  <select
                    id="enquiry-transfer"
                    value={hotelTransfer}
                    onChange={(e) => handleTransferChange(e.target.value as TransferOption)}
                    className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                  >
                    <option value="no">No — Self-drive to station (7:00 am meet)</option>
                    <option value="yes">Yes — Return KK hotel transfer (4:00-4:30 am pickup)</option>
                    <option value="confirm">Not sure yet — Please advise</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="flex min-h-[42px] cursor-pointer items-center gap-3 rounded-sm border border-[#183B32]/15 bg-white px-3.5 py-2.5">
                    <input
                      type="checkbox"
                      checked={isGroupBooking}
                      onChange={(e) => handleGroupToggle(e.target.checked)}
                      className="h-4.5 w-4.5 shrink-0 accent-[#183B32]"
                    />
                    <span className="text-sm font-medium text-[#183B32]">
                      This is a group booking enquiry
                    </span>
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-requests" className="block text-sm font-semibold text-[#183B32]">
                    Special requests or questions
                  </label>
                  <textarea
                    id="enquiry-requests"
                    rows={3}
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#183B32]/25 bg-white px-3.5 py-2.5 text-sm text-[#202824] focus:border-[#397B63] focus:outline-none focus:ring-2 focus:ring-[#397B63]/30"
                    placeholder="Medical conditions, non-swimmer questions, same-day flight time, luggage storage, or group notes."
                  />
                </div>
              </div>

              {/* Rate Estimate Summary */}
              <div className="mt-6 flex flex-col gap-1 rounded-sm border border-[#183B32]/14 bg-white px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[#202824]/78">
                  Displayed rate estimate{' '}
                  <span className="text-xs text-[#202824]/55">(pending team confirmation)</span>
                </span>
                <span className="font-display text-lg font-bold tabular-nums text-[#183B32]">
                  {singleGuestBlocked && guestCount === 1
                    ? 'Not available for 1 guest'
                    : perPersonEstimate !== null && estimatedTotal !== null
                      ? `RM${perPersonEstimate} × ${guestCount} = RM${estimatedTotal}`
                      : 'Confirm on enquiry'}
                </span>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[#183B32] px-6 py-3 text-base font-semibold text-[#F5F1E8] transition-colors hover:bg-[#397B63]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Prepare WhatsApp Enquiry
                </button>
                <p className="mt-2.5 text-center text-xs text-[#202824]/65">
                  No booking or payment is processed on this page.
                </p>
              </div>

              {/* Prefilled WhatsApp Message Preview (NEVER a fake booking confirmation) */}
              {preparedMessage && (
                <div
                  role="region"
                  aria-live="polite"
                  aria-label="Prepared WhatsApp enquiry message"
                  className="mt-7 rounded-sm border border-[#397B63]/40 bg-white p-5"
                >
                  <div className="flex items-start gap-2.5 text-[#183B32]">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#397B63]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#183B32]">
                        Enquiry message ready — not a confirmed booking
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#202824]/75 sm:text-sm">
                        Review your prefilled WhatsApp message below. Availability, final pricing,
                        and payment instructions are confirmed directly by Riverbug Padas.
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-sm border border-[#183B32]/12 bg-[#F5F1E8] p-3.5 font-sans text-xs leading-relaxed text-[#202824] sm:text-sm">
                    {preparedMessage}
                  </pre>

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    {hasWhatsAppNumber ? (
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#397B63] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#183B32]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Open in WhatsApp
                      </a>
                    ) : (
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(preparedMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#397B63] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#183B32]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Share via WhatsApp
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#183B32]/30 px-5 py-2.5 text-sm font-semibold text-[#183B32] transition-colors hover:bg-[#F5F1E8]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#397B63]" aria-hidden="true" />
                          Copied Message
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>

                  {!hasWhatsAppNumber && (
                    <p className="mt-3 text-xs text-[#202824]/65">
                      Configuration note: Replace{' '}
                      <code className="rounded bg-[#F5F1E8] px-1 py-0.5">
                        whatsappNumberPlaceholder
                      </code>{' '}
                      in{' '}
                      <code className="rounded bg-[#F5F1E8] px-1 py-0.5">
                        src/config/padasConfig.ts
                      </code>{' '}
                      to direct this button straight to the official Riverbug Padas WhatsApp line.
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
