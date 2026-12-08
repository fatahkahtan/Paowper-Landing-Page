export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is the difference between Paowper Classic and Mingle Photobooth?',
    answer:
      'Paowper Classic is a dedicated DSLR photobooth station with thermal photo printing, custom photo frames, and digital delivery. Mingle Photobooth requires no conventional booth—our crew approaches guests directly for candid interactions, flexible coverage, plus short videos and boomerang content.',
  },
  {
    id: 'faq-2',
    question: 'Where is Paowper.Booth based?',
    answer:
      'Paowper.Booth is based in Situbondo, Indonesia. Contact us via WhatsApp with your event date and venue details to check availability.',
  },
  {
    id: 'faq-3',
    question: 'What is included in Paowper Classic packages?',
    answer:
      'All Paowper Classic packages include a DSLR photobooth, thermal photo printing, unlimited photo printing according to the approved package inclusions, custom photo frames, digital photo delivery, and a professional crew on site.',
  },
  {
    id: 'faq-4',
    question: 'Can we customize the photo frame design?',
    answer:
      'Yes. Custom photo frames are included in Paowper Classic so your prints align with your event’s theme and details.',
  },
  {
    id: 'faq-5',
    question: 'How do we book Paowper.Booth for our event?',
    answer:
      'Click any WhatsApp button on this page to message us directly with your preferred service, duration, date, and venue. Our team will confirm availability and guide you through the next steps.',
  },
];
