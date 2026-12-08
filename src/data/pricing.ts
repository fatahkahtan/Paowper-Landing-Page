export const WHATSAPP_BASE = 'https://wa.me/62895803015533';
export const INSTAGRAM_URL = 'https://www.instagram.com/paowper.booth/';

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export interface ClassicPackage {
  duration: string;
  price: string;
  popular?: boolean;
  inclusions: string[];
  whatsappMessage: string;
}

export interface MingleTier {
  duration: string;
  price: string;
  whatsappMessage: string;
}

export const CLASSIC_PACKAGES: ClassicPackage[] = [
  {
    duration: '2 Jam',
    price: 'Rp1.500.000',
    inclusions: [
      'Classic Photobooth (dengan box)',
      'Thermal photo printing',
      'Custom photo frames',
      'Digital delivery & professional crew',
    ],
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Classic Photobooth 2 Jam (Rp1.500.000).',
  },
  {
    duration: '3 Jam',
    price: 'Rp2.350.000',
    popular: true,
    inclusions: [
      'Classic Photobooth (dengan box)',
      'Thermal photo printing',
      'Custom photo frames',
      'Digital delivery & professional crew',
    ],
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Classic Photobooth 3 Jam (Rp2.350.000).',
  },
  {
    duration: '4 Jam',
    price: 'Rp2.999.000',
    inclusions: [
      'Classic Photobooth (dengan box)',
      'Thermal photo printing',
      'Custom photo frames',
      'Digital delivery & professional crew',
    ],
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Classic Photobooth 4 Jam (Rp2.999.000).',
  },
];

export const MINGLE_NO_PRINT_TIERS: MingleTier[] = [
  {
    duration: '2 Jam',
    price: 'Rp999.000',
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Mingle Photobooth Tanpa Cetak 2 Jam (Rp999.000).',
  },
  {
    duration: '3 Jam',
    price: 'Rp1.500.000',
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Mingle Photobooth Tanpa Cetak 3 Jam (Rp1.500.000).',
  },
  {
    duration: '6 Jam',
    price: 'Rp2.750.000',
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Mingle Photobooth Tanpa Cetak 6 Jam (Rp2.750.000).',
  },
];

export const MINGLE_WITH_PRINT_TIERS: MingleTier[] = [
  {
    duration: '2 Jam',
    price: 'Rp1.750.000',
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Mingle Photobooth + Cetak Foto 2 Jam (Rp1.750.000).',
  },
  {
    duration: '3 Jam',
    price: 'Rp2.500.000',
    whatsappMessage: 'Halo Paowper.Booth, saya ingin booking Mingle Photobooth + Cetak Foto 3 Jam (Rp2.500.000).',
  },
];

export const PER_PRINT_OPTIONS = {
  heading: 'Mau dihitung per orang atau per cetak?',
  over50: 'Cetak > 50 pcs = Rp15.000 / pcs',
  under50: 'Cetak < 50 pcs = Rp10.000 / pcs',
  whatsappMessage: 'Halo Paowper.Booth, saya ingin tanya paket hitung per orang atau per cetak.',
} as const;
