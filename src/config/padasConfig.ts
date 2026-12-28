/**
 * Central configuration for Riverbug Padas placeholder links and contacts.
 * Replace these clearly labelled placeholders with official Riverbug details before launch.
 */
export const PADAS_CONFIG = {
  /** Replace with official WhatsApp number in international format, digits only (e.g. "60123456789"). */
  whatsappNumberPlaceholder: '',
  whatsappDisplayPlaceholder: '[WhatsApp Number Placeholder]',

  /** Replace with official reservations email address. */
  emailPlaceholder: '[Reservations Email Placeholder]',

  /** Replace with official Google Reviews URL. */
  googleReviewsUrlPlaceholder: '',

  /** Replace with official liability release form PDF URL. */
  liabilityFormUrlPlaceholder: '',

  /** Replace with verified Google Maps URLs for each station. */
  stationMapUrls: {
    beaufort: '',
    tenom: '',
    pangi: '',
    rayoh: '',
  },

  /** Replace with official social media URLs if needed for the footer. */
  socialPlaceholder: '[Official Social Links Placeholder]',
} as const;

export function isConfiguredValue(value: string): boolean {
  return value.trim().length > 0;
}
