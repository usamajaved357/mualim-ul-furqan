import { openingHours } from '@/config/hours';
import { site } from '@/config/site';
import { describeHours } from '@/lib/timezone';

export const faqs = [
  {
    q: 'How old does my child need to be?',
    a: 'Children usually start from age 5. Adults of any age are very welcome, including complete beginners.',
  },
  {
    q: 'What do we need for the classes?',
    a: 'A phone, tablet or laptop with a camera, headphones if possible, and a stable internet connection. Classes run on Google Meet (open the link in your browser or the free Meet app, no account needed) or as a WhatsApp video call, whichever you choose when you book.',
  },
  {
    q: 'Which times are available?',
    a: `Classes run ${describeHours(openingHours, openingHours.timeZone, new Date())} ${openingHours.place} time. The booking calendar converts this to your own time zone and shows every open slot, and your confirmation is emailed as soon as you book.`,
  },
  {
    q: "Can I sit in on my child's class?",
    a: 'Yes, always. Join the class from anywhere, or sit beside your child. Nothing happens behind closed doors.',
  },
  {
    q: 'Do you offer Hifz (Quran memorisation) classes?',
    a: 'Yes. Hifz runs five days a week in 45-minute one-on-one lessons, each with new memorisation (sabaq), recent revision (sabqi) and long-term revision (manzil). Students need to read the Quran fluently first; if they are not there yet, we start with Nazra. Book a free assessment to agree a realistic pace.',
  },
  {
    q: 'Are classes recorded?',
    a: 'Only if you ask. A recording can be shared with you privately so your child can practise along at home.',
  },
  {
    q: 'Do you have a female teacher?',
    a: 'Not yet. Classes for sisters and girls with a female teacher are coming soon, in sha Allah. Join the waiting list on WhatsApp.',
  },
  {
    q: 'How much do classes cost?',
    a: `Fees depend on the course and how many classes a week suit you. Message us on WhatsApp or email ${site.contact.email} and we will share a plan for your family. Your first 30-minute class is free either way.`,
  },
  {
    q: 'How do I pay?',
    a: "Monthly, in advance, through a Payoneer payment request. You only pay after the free class, once you've chosen a plan, and you can stop any time before your next month starts.",
  },
] as const;
