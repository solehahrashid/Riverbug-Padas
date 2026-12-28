export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Packages', href: '#packages' },
  { label: 'Multi-Day', href: '#multi-day' },
  { label: 'Camps', href: '#camps' },
  { label: 'Safety', href: '#safety' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQs', href: '#faqs' },
];

export const EXPERIENCE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Historic Sabah State Railway',
    description:
      'Travel past local villages and forest along the historic railway line beside the Padas River.',
    photoLabel: 'Photo Placeholder · Historic Sabah State Railway',
    photoAlt:
      'Placeholder for Riverbug Padas photo of the historic Sabah State Railway passing villages and forest along the Padas River.',
    aspect: 'aspect-[4/3]' as const,
  },
  {
    index: '02',
    title: 'White-Water Rafting',
    description:
      'Grade III-IV rapids lasting about 1.5-2 hours across ten main rapids, depending on river conditions.',
    photoLabel: 'Photo Placeholder · Grade III-IV Rapids',
    photoAlt:
      'Placeholder for Riverbug Padas photo of guests rafting Grade III-IV white-water rapids on the Padas River in Sabah.',
    aspect: 'aspect-[4/3]' as const,
  },
  {
    index: '03',
    title: 'Riverside Camping and Glamping',
    description:
      'Extend your Padas journey overnight beside the river valley surrounded by Sabah forest.',
    photoLabel: 'Photo Placeholder · Riverside Camping & Glamping',
    photoAlt:
      'Placeholder for Riverbug Padas photo of riverside camping and glamping setup at Pangi.',
    aspect: 'aspect-[4/3]' as const,
  },
];

export const OVERNIGHT_ACTIVITIES = [
  'Riverside fishing',
  'Native cooking (such as with cassava)',
  'Murut-inspired social celebrations',
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    timing: '4:00-4:30 am pickup / 7:00 am station meet',
    title: 'Hotel pickup or station meeting',
    description:
      "Hotel pickup in Kota Kinabalu takes place between 4:00 and 4:30 am. Self-drive guests meet at the station at 7:00 am. Beaufort is about 2 hours' drive from KK, and Tenom is about 3 hours' drive.",
  },
  {
    step: '02',
    timing: 'Morning rail departure',
    title: 'Train journey alongside the Padas River',
    description:
      'Board the historic Sabah State Railway for the scenic rail journey tracing the Padas River past villages and forest.',
  },
  {
    step: '03',
    timing: 'Arrival at start camp',
    title: 'Riverbug Pangie Station Camp',
    description:
      'Leave luggage, collect rafting gear, and attend the safety and paddle command briefing before launching.',
  },
  {
    step: '04',
    timing: 'Approx. 1.5-2 hours on the water',
    title: 'Raft the Padas River',
    description:
      'Navigate ten main rapids. Actual duration depends on river conditions. Rapid names range from Merry-Go-Round to BBQ Corner.',
  },
  {
    step: '05',
    timing: 'Arrival at finish camp',
    title: 'Riverbug Rayoh Station Camp',
    description:
      'Come off the river to freshen up and enjoy a local lunch at Rayoh Station Camp.',
  },
  {
    step: '06',
    timing: 'Estimated afternoon return',
    title: 'Return by train and transfer',
    description:
      'Return by train to the same station you started from. Hotel-transfer guests are driven back to Kota Kinabalu.',
  },
];

export type StationChoice = 'Beaufort' | 'Tenom';

export type DayPackageId =
  | 'beaufort-meet'
  | 'beaufort-transfer'
  | 'tenom-meet'
  | 'tenom-transfer';

export type MultiDayPackageId = 'raft-camp-2d1n' | 'raft-trek-3d2n';

export type EnquiryPackageId = DayPackageId | MultiDayPackageId | 'group-enquiry';

export type DayPackage = {
  id: DayPackageId;
  name: string;
  station: StationChoice;
  includesTransfer: boolean;
  oneGuest: number | null;
  twoGuests: number;
  threePlusGuests: number;
  summary: string;
};

export const DAY_PACKAGES: DayPackage[] = [
  {
    id: 'beaufort-meet',
    name: 'Meet at Beaufort',
    station: 'Beaufort',
    includesTransfer: false,
    oneGuest: 295,
    twoGuests: 245,
    threePlusGuests: 245,
    summary: 'Self-drive to Beaufort Station. Return by train to Beaufort.',
  },
  {
    id: 'beaufort-transfer',
    name: 'Beaufort with return KK hotel transfer',
    station: 'Beaufort',
    includesTransfer: true,
    oneGuest: null,
    twoGuests: 460,
    threePlusGuests: 390,
    summary: 'Includes return road transfer from Kota Kinabalu hotel via Beaufort Station.',
  },
  {
    id: 'tenom-meet',
    name: 'Meet at Tenom',
    station: 'Tenom',
    includesTransfer: false,
    oneGuest: 295,
    twoGuests: 245,
    threePlusGuests: 245,
    summary: 'Self-drive to Tenom Station. Return by train to Tenom.',
  },
  {
    id: 'tenom-transfer',
    name: 'Tenom with return KK hotel transfer',
    station: 'Tenom',
    includesTransfer: true,
    oneGuest: null,
    twoGuests: 620,
    threePlusGuests: 495,
    summary: 'Includes return road transfer from Kota Kinabalu hotel via Tenom Station.',
  },
];

export const PACKAGE_INCLUSIONS = [
  'River guide',
  'Certified rafting equipment',
  'Train tickets',
  'Lunch',
  'Shower and toilet',
  'Photographer service',
  'Entrance fee',
  'Insurance',
  'E-certificate',
];

export type MultiDayPackage = {
  id: MultiDayPackageId;
  name: string;
  duration: string;
  pricePerPerson: number;
  minGuests: number;
  photoLabel: string;
  photoAlt: string;
};

export const MULTI_DAY_PACKAGES: MultiDayPackage[] = [
  {
    id: 'raft-camp-2d1n',
    name: 'Raft & Camp',
    duration: '2D1N',
    pricePerPerson: 450,
    minGuests: 2,
    photoLabel: 'Photo Placeholder · Raft & Camp (2D1N)',
    photoAlt:
      'Placeholder for Riverbug Padas Raft & Camp 2D1N photo at Riverbug Pangi Basecamp.',
  },
  {
    id: 'raft-trek-3d2n',
    name: 'Raft & Trek',
    duration: '3D2N',
    pricePerPerson: 660,
    minGuests: 2,
    photoLabel: 'Photo Placeholder · Raft & Trek (3D2N)',
    photoAlt:
      'Placeholder for Riverbug Padas Raft & Trek 3D2N photo at Riverbug Pangi Basecamp.',
  },
];

export const MULTI_DAY_INCLUSIONS = [
  'Accommodation at Riverbug Pangi Basecamp',
  'Return train transfers',
  'Meals',
  'Rafting',
  'Pangi Village walk',
  'Murut welcome dance',
  'Storytelling by a local Murut Tribal Master',
  'Bonfire',
  'Activity coordination',
];

export type CampId = 'pangie' | 'rayoh';

export type CampData = {
  id: CampId;
  name: string;
  role: string;
  description: string;
  facilities: {
    id: string;
    label: string;
    caption: string;
    alt: string;
  }[];
};

export const CAMPS: CampData[] = [
  {
    id: 'pangie',
    name: 'Pangie Station Camp',
    role: 'Rafting start camp',
    description:
      'Arrival point where guests leave luggage, collect rafting gear, and attend the safety and paddle command briefing before entering the Padas River.',
    facilities: [
      {
        id: 'pangie-toilets',
        label: 'Toilets',
        caption: 'Photo placeholder for toilet facilities at Pangie Station Camp.',
        alt: 'Placeholder for photo of toilet facilities at Riverbug Pangie Station Camp.',
      },
      {
        id: 'pangie-changing',
        label: 'Changing Areas',
        caption: 'Photo placeholder for changing areas at Pangie Station Camp.',
        alt: 'Placeholder for photo of changing areas at Riverbug Pangie Station Camp.',
      },
      {
        id: 'pangie-dining',
        label: 'Dining Area',
        caption: 'Photo placeholder for dining space at Pangie Station Camp.',
        alt: 'Placeholder for photo of dining area at Riverbug Pangie Station Camp.',
      },
      {
        id: 'pangie-other',
        label: 'Other Facilities',
        caption:
          'Photo placeholder for additional Pangie Station Camp facilities. Confirm available amenities before publishing.',
        alt: 'Placeholder for photo of other facilities at Riverbug Pangie Station Camp.',
      },
    ],
  },
  {
    id: 'rayoh',
    name: 'Rayoh Station Camp',
    role: 'Rafting end camp',
    description:
      'Finish point on the river where guests freshen up and enjoy a local lunch before boarding the return train.',
    facilities: [
      {
        id: 'rayoh-toilets',
        label: 'Toilets',
        caption: 'Photo placeholder for toilet facilities at Rayoh Station Camp.',
        alt: 'Placeholder for photo of toilet facilities at Riverbug Rayoh Station Camp.',
      },
      {
        id: 'rayoh-changing',
        label: 'Changing Areas',
        caption: 'Photo placeholder for changing areas at Rayoh Station Camp.',
        alt: 'Placeholder for photo of changing areas at Riverbug Rayoh Station Camp.',
      },
      {
        id: 'rayoh-dining',
        label: 'Dining Area',
        caption: 'Photo placeholder for dining space at Rayoh Station Camp.',
        alt: 'Placeholder for photo of dining area at Riverbug Rayoh Station Camp.',
      },
      {
        id: 'rayoh-other',
        label: 'Other Facilities',
        caption:
          'Photo placeholder for additional Rayoh Station Camp facilities. Confirm available amenities before publishing.',
        alt: 'Placeholder for photo of other facilities at Riverbug Rayoh Station Camp.',
      },
    ],
  },
];

export type StationLocation = {
  key: 'beaufort' | 'tenom' | 'pangi' | 'rayoh';
  name: string;
  role: string;
  note: string;
  mapLabel: string;
};

export const STATION_LOCATIONS: StationLocation[] = [
  {
    key: 'beaufort',
    name: 'Beaufort Station',
    role: 'Departure',
    note: "About 2 hours' drive from Kota Kinabalu. Self-drive guests meet at 7:00 am.",
    mapLabel: 'Beaufort Station · Google Maps link placeholder',
  },
  {
    key: 'tenom',
    name: 'Tenom Station',
    role: 'Departure',
    note: "About 3 hours' drive from Kota Kinabalu. Self-drive guests meet at 7:00 am.",
    mapLabel: 'Tenom Station · Google Maps link placeholder',
  },
  {
    key: 'pangi',
    name: 'Pangi Station',
    role: 'Rafting start',
    note: 'Starting point along the Padas River line for gear collection and safety briefing.',
    mapLabel: 'Pangi Station · Google Maps link placeholder',
  },
  {
    key: 'rayoh',
    name: 'Rayoh Station',
    role: 'Rafting end',
    note: 'Ending point for the rafting stretch to freshen up, have lunch, and board the return train.',
    mapLabel: 'Rayoh Station · Google Maps link placeholder',
  },
];

export type GalleryItem = {
  id: string;
  kind: 'photo' | 'video';
  title: string;
  caption: string;
  alt: string;
  aspect: 'aspect-[16/10]' | 'aspect-[4/3]';
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    kind: 'photo',
    title: 'Sabah State Railway Approach',
    caption: 'Photo placeholder — Replace with verified Riverbug photo of the train ride alongside the Padas River.',
    alt: 'Placeholder for Padas River rafting train journey photograph.',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    kind: 'photo',
    title: 'Padas River Grade III-IV Rapids',
    caption: 'Photo placeholder — Replace with verified Riverbug action photo from one of the ten main rapids.',
    alt: 'Placeholder for white water rafting Sabah Grade III-IV rapid photograph.',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    kind: 'video',
    title: 'Trip Highlight Reel',
    caption: 'Video placeholder — Replace with verified Riverbug Padas video footage (train, briefing, rapids, Rayoh lunch).',
    alt: 'Placeholder for Riverbug Padas highlight video.',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    kind: 'photo',
    title: 'Safety & Paddle Briefing',
    caption: 'Photo placeholder — Replace with verified Riverbug photo at Pangie Station Camp briefing area.',
    alt: 'Placeholder for safety briefing photograph at Pangie Station Camp.',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    kind: 'photo',
    title: 'Pangi Basecamp Evening',
    caption: 'Photo placeholder — Replace with verified Riverbug photo of overnight camping or bonfire setting.',
    alt: 'Placeholder for Riverbug Pangi Basecamp evening photograph.',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    kind: 'video',
    title: 'On-Board Rapid Sequence',
    caption: 'Video placeholder — Replace with verified Riverbug rapid run clip.',
    alt: 'Placeholder for Padas River rapid run video clip.',
    aspect: 'aspect-[16/10]',
  },
];

export const REVIEW_PLACEHOLDERS = [
  {
    id: 'rev-1',
    slotLabel: 'Verified Review Slot 01',
    prompt: 'Replace with a real guest review from Google Reviews, including verified reviewer name, travel date, and rating.',
  },
  {
    id: 'rev-2',
    slotLabel: 'Verified Review Slot 02',
    prompt: 'Replace with a real guest review from Google Reviews, including verified reviewer name, travel date, and rating.',
  },
  {
    id: 'rev-3',
    slotLabel: 'Verified Review Slot 03',
    prompt: 'Replace with a real guest review from Google Reviews, including verified reviewer name, travel date, and rating.',
  },
];

export const FAQS = [
  {
    id: 'faq-swim',
    question: "Can't swim?",
    answer:
      'Tell the team before booking so they can advise. Everyone must wear a life jacket and follow the guide; being able to swim does not replace this.',
  },
  {
    id: 'faq-wear',
    question: 'What to wear?',
    answer:
      'Quick-drying clothes and secure footwear. No heavy denim, loose slippers or loose jewellery.',
  },
  {
    id: 'faq-bring',
    question: 'What to bring?',
    answer: 'Change of clothes, towel, sunscreen, small amount of cash, and a waterproof bag.',
  },
  {
    id: 'faq-phone',
    question: 'Phone or camera?',
    answer:
      'It may get wet, damaged or lost. Use a waterproof case with a secure attachment; a pouch alone may not be enough.',
  },
  {
    id: 'faq-bags',
    question: 'Bags and valuables?',
    answer:
      'The guide will advise about dropping bags at the ending point. Confirm storage before the trip and leave valuables behind.',
  },
  {
    id: 'faq-train',
    question: 'Train tickets?',
    answer: 'Train tickets are included in the rafting packages.',
  },
  {
    id: 'faq-missed',
    question: 'Late or missed train?',
    answer:
      'Contact reservations immediately. You may be unable to join, and there is no refund for a missed train.',
  },
  {
    id: 'faq-rain',
    question: 'Rain?',
    answer: 'It does not automatically cancel the trip. The team assesses conditions.',
  },
  {
    id: 'faq-return',
    question: 'Return time?',
    answer: 'An estimate only, so keep your evening flexible.',
  },
  {
    id: 'faq-flight',
    question: 'Same-day flight?',
    answer:
      'Not recommended. Tell the team your flight time before confirming.',
  },
];

export type PackingItem = {
  id: string;
  label: string;
  group: 'Wear' | 'Bring' | 'Optional / Confirm';
  note?: string;
};

export const PACKING_ITEMS: PackingItem[] = [
  { id: 'wear-quickdry', label: 'Quick-drying clothes', group: 'Wear', note: 'Avoid heavy denim' },
  { id: 'wear-footwear', label: 'Secure footwear', group: 'Wear', note: 'Avoid loose slippers' },
  { id: 'wear-no-jewellery', label: 'Remove loose jewellery', group: 'Wear' },
  { id: 'bring-change', label: 'Change of clothes', group: 'Bring' },
  { id: 'bring-towel', label: 'Towel', group: 'Bring' },
  { id: 'bring-sunscreen', label: 'Sunscreen', group: 'Bring' },
  { id: 'bring-cash', label: 'Small amount of cash', group: 'Bring' },
  { id: 'bring-drybag', label: 'Waterproof bag', group: 'Bring' },
  {
    id: 'opt-camera',
    label: 'Waterproof case with secure attachment (if bringing phone or camera)',
    group: 'Optional / Confirm',
    note: 'A pouch alone may not be enough',
  },
  {
    id: 'opt-confirmation',
    label: 'Booking confirmation (check meeting point and time)',
    group: 'Optional / Confirm',
  },
  {
    id: 'opt-valuables',
    label: 'Leave valuables behind',
    group: 'Optional / Confirm',
  },
];

export function estimatePricePerPerson(
  pkgId: EnquiryPackageId,
  guests: number
): number | null {
  if (pkgId === 'group-enquiry') return null;
  const day = DAY_PACKAGES.find((p) => p.id === pkgId);
  if (day) {
    if (guests <= 1) return day.oneGuest;
    if (guests === 2) return day.twoGuests;
    return day.threePlusGuests;
  }
  const multi = MULTI_DAY_PACKAGES.find((m) => m.id === pkgId);
  if (multi) {
    if (guests < multi.minGuests) return null;
    return multi.pricePerPerson;
  }
  return null;
}

export function isSingleGuestBlocked(pkgId: EnquiryPackageId): boolean {
  return (
    pkgId === 'beaufort-transfer' ||
    pkgId === 'tenom-transfer' ||
    pkgId === 'raft-camp-2d1n' ||
    pkgId === 'raft-trek-3d2n'
  );
}

export function getPackageDisplayName(pkgId: EnquiryPackageId): string {
  if (pkgId === 'group-enquiry') return 'Group Booking Enquiry';
  const day = DAY_PACKAGES.find((p) => p.id === pkgId);
  if (day) return day.name;
  const multi = MULTI_DAY_PACKAGES.find((m) => m.id === pkgId);
  if (multi) return `${multi.name} (${multi.duration})`;
  return pkgId;
}
