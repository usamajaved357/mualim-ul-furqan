import { site } from '@/config/site';

/**
 * Build a wa.me deep link with an optional pre-filled message.
 * Falls back to the booking anchor when no number is configured.
 */
export function buildWhatsAppLink(message?: string, number: string = site.contact.whatsappNumber): string {
  const digits = number.replace(/\D/g, '');
  if (!digits) return '/book';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappMessages = {
  general: 'Assalamu alaikum, I would like to know more about your Quran classes.',
  trial: 'Assalamu alaikum, I would like to book a free trial class.',
  fees: 'Assalamu alaikum, I would like to know the fees for your Quran classes.',
} as const;

/** Pre-filled enquiry about one course, e.g. "… about your Tajweed classes." */
export function courseEnquiry(course: string): string {
  return `Assalamu alaikum, I would like to know more about your ${course} classes.`;
}
