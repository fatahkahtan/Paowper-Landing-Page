export type PortfolioCategory = 'bride' | 'maids' | 'rame';

export interface MediaAsset {
  id: string;
  cloudinaryPublicId: string;
  localSourcePath: string;
  alt: string;
  width: number;
  height: number;
  category?: PortfolioCategory;
  categoryLabel?: string;
  layoutVariant?: 'featured' | 'wide' | 'standard';
  ariaLabel?: string;
}

const CLOUDINARY_CLOUD_NAME =
  import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || 'CLOUDINARY_CLOUD_NAME_PENDING';

export function isCloudinaryConfigured(): boolean {
  return CLOUDINARY_CLOUD_NAME !== 'CLOUDINARY_CLOUD_NAME_PENDING';
}

/**
 * Builds a public Cloudinary delivery URL with automatic format & quality optimization.
 * Never includes API keys or private credentials.
 */
export function getCloudinaryUrl(publicId: string, width = 1200): string {
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_${width}/${publicId}`;
}

export const BRAND_LOGOS = {
  iconNavy: '/logos/logo-icon-biru.svg',
  iconCream: '/logos/logo-icon-cream.svg',
} as const;

export const HERO_MEDIA: Record<'main' | 'secondary' | 'accent', MediaAsset> = {
  main: {
    id: 'HERO_MAIN_01',
    cloudinaryPublicId: 'paowper/ui/1',
    localSourcePath: 'UI Photo/1.webp',
    alt: 'Bride and groom posing playfully in white attire against a green wall',
    width: 1200,
    height: 800,
  },
  secondary: {
    id: 'HERO_COLLAGE_02',
    cloudinaryPublicId: 'paowper/ui/2',
    localSourcePath: 'UI Photo/2.webp',
    alt: 'Event crew and newlyweds smiling closely together at twilight',
    width: 1200,
    height: 800,
  },
  accent: {
    id: 'HERO_COLLAGE_03',
    cloudinaryPublicId: 'paowper/ui/3',
    localSourcePath: 'UI Photo/3.webp',
    alt: 'Bride and bridesmaids posing under white garden drapes',
    width: 1200,
    height: 800,
  },
};

export const SERVICE_MEDIA: Record<'classic' | 'mingle', MediaAsset> = {
  classic: {
    id: 'CLASSIC_SERVICE_01',
    cloudinaryPublicId: 'paowper/ui/4',
    localSourcePath: 'UI Photo/4.webp',
    alt: 'Paowper Classic photobooth box in action with guests posing',
    width: 900,
    height: 1600,
  },
  mingle: {
    id: 'MINGLE_SERVICE_01',
    cloudinaryPublicId: 'paowper/ui/5',
    localSourcePath: 'UI Photo/5.webp',
    alt: 'Mingle Photobooth handheld Canon DSLR with Godox flash and iPad rig',
    width: 900,
    height: 1600,
  },
};

export interface ExperienceItem {
  tag: string;
  title: string;
  description: string;
  isWide?: boolean;
  isPortrait?: boolean;
  media: MediaAsset;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    tag: '01 / Photo Quality',
    title: 'DSLR clarity & flattering flash',
    description: 'Authentic skin tones, crisp focus, and balanced lighting—indoors, outdoors, or at twilight.',
    isWide: true,
    media: {
      id: 'EXPERIENCE_QUALITY_01',
      cloudinaryPublicId: 'paowper/ui/6',
      localSourcePath: 'UI Photo/6.webp',
      alt: 'Couple smiling at twilight by the sea in crisp DSLR flash lighting',
      width: 1200,
      height: 800,
    },
  },
  {
    tag: '02 / Guest Interaction',
    title: 'Zero awkward poses',
    description: 'Our crew keeps the mood warm and approachable so every group leaves laughing.',
    media: {
      id: 'EXPERIENCE_INTERACTION_01',
      cloudinaryPublicId: 'paowper/ui/7',
      localSourcePath: 'UI Photo/7.webp',
      alt: 'Groom and friends wearing colorful sunglasses and posing playfully',
      width: 1200,
      height: 800,
    },
  },
  {
    tag: '03 / Photo Strips',
    title: 'Instant thermal strips',
    description: 'Crisp, durable photo strips guests can hold and take home right away.',
    isPortrait: true,
    media: {
      id: 'EXPERIENCE_FRAME_01',
      cloudinaryPublicId: 'paowper/ui/8',
      localSourcePath: 'UI Photo/8.webp',
      alt: 'Fanned out Paowper.Booth custom printed photo strips at an outdoor wedding',
      width: 900,
      height: 1600,
    },
  },
  {
    tag: '04 / Custom Frames',
    title: 'Tailored print layouts',
    description: 'Custom photo frames designed to match your celebration’s names, date, and visual tone.',
    isPortrait: true,
    media: {
      id: 'EXPERIENCE_PRINT_01',
      cloudinaryPublicId: 'paowper/ui/9',
      localSourcePath: 'UI Photo/9.webp',
      alt: 'Paowper.Booth custom printed frames and photo strips for a Javanese wedding',
      width: 900,
      height: 1600,
    },
  },
  {
    tag: '05 / Digital Access',
    title: 'Prints in hand, copies online',
    description: 'Guests take home printed keepsakes while digital photo delivery keeps every shot accessible.',
    media: {
      id: 'EXPERIENCE_DIGITAL_01',
      cloudinaryPublicId: 'paowper/ui/10',
      localSourcePath: 'UI Photo/10.webp',
      alt: 'Smiling family posing together in front of a sparkling red sequin backdrop',
      width: 1200,
      height: 800,
    },
  },
];

export const PORTFOLIO_MEDIA: MediaAsset[] = [
  {
    id: 'PORTFOLIO_BRIDE_01',
    cloudinaryPublicId: 'paowper/portfolio/bride-01',
    localSourcePath: 'UI Photo/Bride1 (1).webp',
    alt: 'Couple in maroon Javanese attire forming a heart',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Bride',
    layoutVariant: 'featured',
    ariaLabel: 'Open maroon Javanese couple portrait in lightbox',
  },
  {
    id: 'PORTFOLIO_MAIDS_01',
    cloudinaryPublicId: 'paowper/portfolio/maids-01',
    localSourcePath: 'UI Photo/Maids (1).webp',
    alt: 'Five bridesmaids in brown attire posing against red sequin backdrop',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Open bridesmaids red sequin photo in lightbox',
  },
  {
    id: 'PORTFOLIO_RAME_01',
    cloudinaryPublicId: 'paowper/portfolio/rame-01',
    localSourcePath: 'UI Photo/Rame (1).webp',
    alt: 'Groom kissing bride while bridesmaids react playfully',
    width: 1200,
    height: 800,
    category: 'rame',
    categoryLabel: 'Rame-rame',
    layoutVariant: 'standard',
    ariaLabel: 'Open couple and bridesmaids candid reaction in lightbox',
  },
  {
    id: 'PORTFOLIO_BRIDE_02',
    cloudinaryPublicId: 'paowper/portfolio/bride-02',
    localSourcePath: 'UI Photo/Bride1 (2).webp',
    alt: 'Couple in white wedding attire waving happily with guests',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Bride',
    layoutVariant: 'wide',
    ariaLabel: 'Open white attire couple with family waving in lightbox',
  },
  {
    id: 'PORTFOLIO_MAIDS_02',
    cloudinaryPublicId: 'paowper/portfolio/maids-02',
    localSourcePath: 'UI Photo/Maids (2).webp',
    alt: 'Eight bridesmaids posing with playful expressions',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'wide',
    ariaLabel: 'Open eight bridesmaids drapery photo in lightbox',
  },
  {
    id: 'PORTFOLIO_RAME_02',
    cloudinaryPublicId: 'paowper/portfolio/rame-02',
    localSourcePath: 'UI Photo/Rame (2).webp',
    alt: 'Five guests in floral kebaya and olive sashes',
    width: 1200,
    height: 800,
    category: 'rame',
    categoryLabel: 'Rame-rame',
    layoutVariant: 'standard',
    ariaLabel: 'Open olive kebaya bridesmaids group in lightbox',
  },
  {
    id: 'PORTFOLIO_BRIDE_03',
    cloudinaryPublicId: 'paowper/portfolio/bride-03',
    localSourcePath: 'UI Photo/Bride1 (3).webp',
    alt: 'Groom kissing bride on the cheek with surprised expression',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Bride',
    layoutVariant: 'standard',
    ariaLabel: 'Open couple cheek kiss surprised pose in lightbox',
  },
  {
    id: 'PORTFOLIO_MAIDS_03',
    cloudinaryPublicId: 'paowper/portfolio/maids-03',
    localSourcePath: 'UI Photo/Maids (3).webp',
    alt: 'Eight bridesmaids smiling together in cream drapery',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Open bridesmaids smiling group portrait in lightbox',
  },
  {
    id: 'PORTFOLIO_RAME_03',
    cloudinaryPublicId: 'paowper/portfolio/rame-03',
    localSourcePath: 'UI Photo/Rame (3).webp',
    alt: 'Couple and bridesmaids celebrating outdoors with soap bubbles',
    width: 1200,
    height: 800,
    category: 'rame',
    categoryLabel: 'Rame-rame',
    layoutVariant: 'standard',
    ariaLabel: 'Open outdoor bubble celebration group in lightbox',
  },
  {
    id: 'PORTFOLIO_BRIDE_04',
    cloudinaryPublicId: 'paowper/portfolio/bride-04',
    localSourcePath: 'UI Photo/Bride1 (4).webp',
    alt: 'Couple in black and gold Javanese attire making playful faces',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Bride',
    layoutVariant: 'standard',
    ariaLabel: 'Open black and gold Javanese couple candid in lightbox',
  },
  {
    id: 'PORTFOLIO_MAIDS_04',
    cloudinaryPublicId: 'paowper/portfolio/maids-04',
    localSourcePath: 'UI Photo/Maids (4).webp',
    alt: 'Bride and bridesmaids posing under evening string lights',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Open evening string lights bridesmaids in lightbox',
  },
  {
    id: 'PORTFOLIO_BRIDE_05',
    cloudinaryPublicId: 'paowper/portfolio/bride-05',
    localSourcePath: 'UI Photo/Bride1 (5).webp',
    alt: 'Couple in white wedding attire making photo frame gesture',
    width: 1200,
    height: 800,
    category: 'bride',
    categoryLabel: 'Bride',
    layoutVariant: 'standard',
    ariaLabel: 'Open couple framing fingers pose in lightbox',
  },
  {
    id: 'PORTFOLIO_MAIDS_05',
    cloudinaryPublicId: 'paowper/portfolio/maids-05',
    localSourcePath: 'UI Photo/Maids (5).webp',
    alt: 'Bridesmaids posing warmly under outdoor night lights',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Open night garden bridesmaids candid in lightbox',
  },
  {
    id: 'PORTFOLIO_MAIDS_06',
    cloudinaryPublicId: 'paowper/portfolio/maids-06',
    localSourcePath: 'UI Photo/Maids (6).webp',
    alt: 'Bride and bridesmaids making heart gesture under garden drapes',
    width: 1200,
    height: 800,
    category: 'maids',
    categoryLabel: 'Bridesmaids',
    layoutVariant: 'standard',
    ariaLabel: 'Open garden drape bridesmaids heart pose in lightbox',
  },
];
